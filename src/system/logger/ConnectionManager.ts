import * as net from 'net'

export class ConnectionManager {
  private socket: net.Socket | null = null
  private reconnectTimeout: NodeJS.Timeout | null = null
  private connectionAttempts = 0
  private maxConnectionAttempts = 10
  private lastConnectionTime = 0

  /**
   * Флаг «закрытие инициировано нами» (close() / safeReconnect /
   * performGracefulReconnect). Нужен, чтобы socket.on('close')
   * не планировал лишний reconnect после штатного destroy().
   */
  private intentionalClose = false

  /**
   * Защита от параллельных performGracefulReconnect.
   */
  private reconnecting = false

  /**
   * Троттлинг TTL-реконнектов: не чаще раза в 10с, даже если
   * connectionTTL меньше. Без него TTL=2s создаёт шторм подключений
   * (5 подов × 0.5 реконнекта/с = 2.5 TCP/с), агент троттлит/закрывает,
   * и connectionAttempts исчерпывается за ~20с.
   */
  private lastTtlReconnectTime = 0

  /**
   * Страховочный таймер на 'connect': если событие 'connect'
   * не пришло за socketTimeout — уничтожаем сокет и планируем
   * reconnect. Защита от зависания в состоянии «сокет создан,
   * но не подключён».
   */
  private connectTimer: NodeJS.Timeout | null = null

  constructor(
    private config: {
      host: string
      port: number
      socketTimeout: number
      reconnectionDelay: number
      maxConnectionAttempts?: number
    },
    private originalConsole: any
  ) {
    this.maxConnectionAttempts = config.maxConnectionAttempts || 10
  }

  /**
   * Создаёт сокет и ждёт фактического подключения.
   *
   * Возвращает Promise<boolean>:
   *  - true  — событие 'connect' получено (сокет реально подключён);
   *  - false — 'error' / 'timeout' / 'close' до 'connect' / страховочный
   *            connectTimer.
   *
   * Half-open probe: при достижении maxConnectionAttempts НЕ выходим
   * до создания сокета (это был регресс — пустой цикл «проб», ни одна
   * из которых не является реальной попыткой). Вместо этого сбрасываем
   * счётчик в max - 1 и реально пытаемся подключиться. После успешного
   * 'connect' счётчик сбрасывается в 0; при неудаче — снова max, и
   * следующий probe через calculateReconnectDelay() (до 30с).
   */
  connect(): Promise<boolean> {
    if (this.socket) {
      this.intentionalClose = true
      try {
        this.socket.destroy()
      } catch {
        /* ignore */
      }
      this.socket = null
    }

    if (this.connectionAttempts >= this.maxConnectionAttempts) {
      this.originalConsole.warn(
        `[TSLG] Max connection attempts (${this.maxConnectionAttempts}) reached. ` +
        `Performing half-open probe now (next retry in ${this.calculateReconnectDelay()}ms if it fails).`
      )
      this.connectionAttempts = this.maxConnectionAttempts - 1
    }

    this.connectionAttempts++

    return new Promise<boolean>((resolve) => {
      let settled = false
      const settle = (ok: boolean) => {
        if (settled) return
        settled = true
        if (this.connectTimer) {
          clearTimeout(this.connectTimer)
          this.connectTimer = null
        }
        resolve(ok)
      }

      try {
        this.intentionalClose = false
        this.originalConsole.log(
          `[TSLG] Attempting to connect to TSLG agent at ${this.config.host}:${this.config.port} (attempt ${this.connectionAttempts})`
        )

        this.socket = net.createConnection({
          host: this.config.host,
          port: this.config.port,
          timeout: this.config.socketTimeout
        })

        this.connectTimer = setTimeout(() => {
          this.originalConsole.error(
            `[TSLG] Connect timeout after ${this.config.socketTimeout}ms`
          )
          if (this.socket) {
            this.intentionalClose = true
            try {
              this.socket.destroy()
            } catch {
              /* ignore */
            }
            this.socket = null
          }
          settle(false)
          this.scheduleReconnect()
        }, this.config.socketTimeout)
        if (typeof this.connectTimer.unref === 'function') {
          this.connectTimer.unref()
        }

        this.setupSocketEventHandlers(settle)
        this.socket.setTimeout(this.config.socketTimeout)
        this.socket.setKeepAlive(true, 60000)
      } catch (error) {
        this.originalConsole.error(
          '[TSLG] Failed to create TSLG connection:',
          error
        )
        settle(false)
        this.scheduleReconnect()
      }
    })
  }

  private setupSocketEventHandlers(settleConnect: (ok: boolean) => void) {
    if (!this.socket) return

    this.socket.on('connect', () => {
      this.lastConnectionTime = Date.now()
      this.connectionAttempts = 0
      this.originalConsole.log(
        `[TSLG] Connected successfully to ${this.config.host}:${this.config.port}`
      )
      settleConnect(true)
    })

    this.socket.on('error', (error) => {
      this.originalConsole.error(`[TSLG] Connection error: ${error.message}`)
      settleConnect(false)
      this.scheduleReconnect()
    })

    this.socket.on('close', (hadError) => {
      if (this.intentionalClose) {
        this.intentionalClose = false
        settleConnect(false)
        return
      }

      this.originalConsole.log(
        `[TSLG] Connection closed${hadError ? ' with error' : ''}`
      )
      settleConnect(false)
      this.scheduleReconnect()
    })

    this.socket.on('timeout', () => {
      this.originalConsole.error('[TSLG] Connection timeout')
      settleConnect(false)
      this.safeReconnect()
    })
  }

  private scheduleReconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
      this.reconnectTimeout = null
    }

    const delay = this.calculateReconnectDelay()
    this.originalConsole.log(`[TSLG] Scheduling reconnect in ${delay}ms`)

    this.reconnectTimeout = setTimeout(() => {
      this.reconnectTimeout = null
      void this.connect()
    }, delay)
    if (typeof this.reconnectTimeout.unref === 'function') {
      this.reconnectTimeout.unref()
    }
  }

  private calculateReconnectDelay(): number {
    const baseDelay = this.config.reconnectionDelay
    const maxDelay = 30000
    const exponent = Math.max(0, Math.min(this.connectionAttempts - 1, 10))
    const delay = Math.min(baseDelay * Math.pow(1.5, exponent), maxDelay)
    return delay
  }

  private safeReconnect() {
    if (this.socket) {
      this.intentionalClose = true
      this.socket.removeAllListeners('error')
      this.socket.removeAllListeners('close')
      this.socket.removeAllListeners('timeout')
      this.socket.removeAllListeners('connect')
      try {
        this.socket.destroy()
      } catch {
        /* ignore */
      }
      this.socket = null
    }
    this.scheduleReconnect()
  }

  isConnected(): boolean {
    return !!(this.socket && !this.socket.destroyed && this.socket.writable)
  }

  write(data: string): boolean {
    if (!this.isConnected()) {
      return false
    }

    try {
      const ok = this.socket!.write(data)
      if (ok) {
        this.connectionAttempts = 0
      }
      return ok
    } catch (error) {
      this.originalConsole.error('[TSLG] Error writing to socket:', error)
      return false
    }
  }

  close(): void {
    this.intentionalClose = true

    if (this.connectTimer) {
      clearTimeout(this.connectTimer)
      this.connectTimer = null
    }
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
      this.reconnectTimeout = null
    }

    if (this.socket) {
      this.socket.removeAllListeners('error')
      this.socket.removeAllListeners('close')
      this.socket.removeAllListeners('timeout')
      this.socket.removeAllListeners('connect')
      try {
        this.socket.destroy()
      } catch {
        /* ignore */
      }
      this.socket = null
    }
  }

  getLastConnectionTime(): number {
    return this.lastConnectionTime
  }

  getConnectionAttempts(): number {
    return this.connectionAttempts
  }
}
