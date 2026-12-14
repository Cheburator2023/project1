# Semantic Versioning Changelog

# [1.74.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.73.0...v1.74.0) (2026-12-14)


### Bug Fixes

* Баг. Восстановление задачи после отката модели ([6d495c6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d495c618ecb4265b96f8b0064c5bbfef728dac1))
* Баг. Восстановление задачи после отката модели ([a4eb9cd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a4eb9cdea47cc8ec87116f4c1349007f1da4cdcc))
* Доработка правил редактирования атрибутов мониторинга ([1754918](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1754918e207ea9a6b6b654cf8b16363fecf6bf35))
* доработка стрим исполнитель для трех моделей ([de4f6c7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/de4f6c78173d42faa30fc1515348b4ce37b6b927))
* исправление атрибутов ([9fff943](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9fff943282d9381d84637fa10ef92b5405a373a4))


### Features

* отчет о разработке 4.0 ([2865b6f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2865b6fc591819026c5765e2d3805bbf265b3275))

# [1.73.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.72.0...v1.73.0) (2026-12-09)


### Bug Fixes

* актуализация значений Стрим Исполнитель ([50ab559](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/50ab5592afebad7c56ac5d7ddae45e29990e18c6))
* загрузил значения для атрибута проект ([5f26636](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5f266368a3914242e1b64fe4a9fe44a055a84ee9))
* корректировки и зануление атрибутов ([a721d6c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a721d6c488c74101537bceb7c2aa44ff9b3e5395))
* наследование род модели 3.0 ([f1ffa43](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f1ffa433961bbbcc040fabb3c5b1591f37594921))


### Features

* enhance artefact editing permissions and model version handling ([5a603fa](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5a603fa65182cd0372ab7f4d116da433cac8efa6))
* enhance model version handling and permissions in artefact service ([a397ae8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a397ae80055850a6425b23078fd8f5926e8790d0))
* Актуализация справочников команд ([dac42ff](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/dac42ff259136dcaf5a1bc5165864625640852dc))
* Актуализация справочников команд ([3f843b8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3f843b8555645d504ef1ddc3da2ac95629f3fdaa))
* наследование род модели ([2098a35](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2098a35b903f53da212545f88e1d213fc4276dec))

# [1.72.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.71.0...v1.72.0) (2026-12-07)


### Bug Fixes

* актуализация значений Стрим Исполнитель ([cc6acc9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cc6acc9ee9f1eb1d418498d51dea2c4a185af85f))
* вернул забытую transaction ([7da0253](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7da02538afefb1a1dc444763e32de75d3268cf4e))
* восстановить экземпляр процесса после отката модели (COMMON-210) ([d82b337](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d82b337554fe4da21c517c1703af24a5550ea6ba))
* закрывал только активную запись артефакта при сохранении ([cf872c6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cf872c6942363f76a1f5414e5833c256db95bc73))
* историю стрим исполнитель для sum читать по artefact_id 7 ([4ce520c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4ce520cc7cbcca3b04e7b329297f055ce0ea1cbd))
* отчет о разработке 3.0 ([6233a54](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6233a54db981c691cc455b4ec3f91e31468b2240))
* отчет о разработки ([01e3436](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/01e3436b69315d7a7c71c9c86041fc2d1cba6724))
* подразделение разработки и вендор тоже читать по sum artefact_id 7 ([7a59e44](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7a59e441d63b8bd93bf678fd12eca2fbf872dacd))
* поправил маршрутизацию для 8 атрибутов и порядок бэкфила отсечки ([205f7a1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/205f7a15b7c7f995cc88782db69e492ef07c3a0b))
* поправил неверный sum id у target и добавил явный маппинг истории для target и data_source_description ([f863ea9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f863ea91e81d035afa4ab0e917c4c4a1d4a39b0f))
* пофиксил миграцию для отчета по разработке ([0a39b32](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0a39b32546a88b25659a735bbd9b006789ea8a09))
* ролевая для отчета по разработке ([0a45310](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0a453109b6bebf236c825c0eda255de0bcc4a095))
* убрал потерю старых записей истории мрмс при частичной синхронизации ([c00e365](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c00e365e848b91345e2cc090830410dd3a883a7d))
* убрал потерю старых записей истории мрмс при частичной синхронизации ([ad5c896](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ad5c89655eed443f81b6c7c708b2770699551a39))
* убрал случайно измененные правильно синхронзиции у атрибутов ([38d51c4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/38d51c4732120b51c91e5751bf57fc9e4d8c1a01))


### Features

* добавил миграцию artefact_history_source для 10 атрибутов и механизм для target и data_source_description ([b6182e4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b6182e42a7c25533a4f3e9e61b0098bd1455222b))
* завёл миграции artefact_history_source и cutover в автоматический мигратор ([8019be4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8019be4800bfc5cd1582592201f3ef81cd593d3c))
* история для цифрового помощника и наличие персональных данных ([7552e91](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7552e911f930c98f30e89c9a3cd6f5e26ca52b8b))
* отчет по разработке ([9ab1e44](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9ab1e4477aa94add5dc2911fdda8f298109a23de))
* убрал дубли двойной записи в merge и вернул историю сум до cutover в partial_sync ([07b70ae](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/07b70aeaea77fe8f7ded859f21ae078bd4807a3a))

# [1.71.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.70.0...v1.71.0) (2026-12-03)


### Bug Fixes

* дублирование значения поля индикатора модели ([1c1c6f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1c1c6f7c70424edd76b6acc0d1ebfde4fc9ed412))
* исправление дублирования значения в справочнике атрибута "Индикатор модели" ([6baa8a7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6baa8a795ac34390d810d758b0d300a19987f704))
* миграция для версия модели ([ba4c81d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ba4c81d2dcaff16ae8ef54a1f11e1fb13d42745d))
* скрипт для версии модели ([5c8059d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5c8059dbf93dbe07a6ef09946711349f29e7aadf))


### Features

* корректировка этапов и статусов моделей, очистка дат и сброс попыток пересчёта ([e53b247](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e53b2470d810f08f50eca494581659b67502aa5f))

# [1.70.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.69.1...v1.70.0) (2026-11-27)


### Bug Fixes

* доработки теста для истории цифрового помощника ([ebda324](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ebda3247489ecd58656aa7110e57aaa53c6433a3))


### Features

* добавление новых полей ЦП и персональные данные ([f1ffd82](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f1ffd82459bbb55c5a73f78b48ceb85143d95773))
* добавление новых полей ЦП и персональные данные ([f84552f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f84552f9f7798ae9ef8b57a27f19ba664513472b))

## [1.69.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.69.0...v1.69.1) (2026-11-19)


### Bug Fixes

* clear the release date and model artefacts ([3350250](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3350250189980ceb4bb3f76d67ceea572b1daf9f))
* preserve artefact history and backfill assessment value ([0bfed0a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0bfed0af13224155ae19ad93c6ee210fc9c60438))
* seed recalibration models and status overrides ([81cecf2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/81cecf23a1f4f26f52602cb01d88cbd7a28f8e92))

# [1.69.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.68.0...v1.69.0) (2026-11-17)


### Features

* typo feat ([b9b90bd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b9b90bd1ff412a8153ec1fc8c2b22b74de804d7a))

# [1.68.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.67.1...v1.68.0) (2026-11-05)


### Features

* add migration to preserve rfd during model rollback ([69ea421](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/69ea42195eabe5d94007da8b07092798b7ca3c44))

## [1.67.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.67.0...v1.67.1) (2026-11-05)


### Bug Fixes

* apply COMMON-178 artefact editing exceptions ([c794da6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c794da6b7572f3ca58b278961f979b5ab1e0c918))

# [1.67.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.6...v1.67.0) (2026-11-05)


### Bug Fixes

* залипание данных в полях аллокации ([24b20c0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/24b20c0555450925347973b8e22aa6edc8eb4adf))
* залипание данных в полях аллокации ([4c17f59](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4c17f59b751cc3f3b2c3b55bf2e46b7ccd84f5ee))
* поправил синтаксис values в скрипте миграции стрима ([b07792f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b07792fadbc8898e5b9d406820b807513b2361f7))
* проверка на дробный процент в аллокациях ([1baddfe](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1baddfe3d52a46897ed0f15cc2f9ad50988eb8d2))
* проверка объединения веток 16 и 26 ([2c0f947](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2c0f9479990c77b5227245503a8c53d46215ed2c))
* сделал стрим-исполнитель (2074) single select ([22d9ae6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/22d9ae65cdd6c9e72592964c176a0679532f0712))


### Features

* include PRJ-COMMON-26 changes in the first release ([5e377fc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5e377fca38c1d28343da7e451135b36e943d4be1))
* добавил ai-модели партнерств в справочник стрим-исполнитель (2074) ([a96a3b1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a96a3b15d63be3711b908f62ea8b02ec6fb39a43))
* добавил скрипт миграции стрима партнерств в ai и rnd ([423fe97](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/423fe9725558ee64415259a15e18df0fe5898239))
* добавил стрим ai-модели партнерств в фильтрацию ds ([0621e77](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0621e77ded78a93ccf8136f0ec0f3e4a552db487))
* добавление/изменение роли Бизнес партнер и Бизнес партнер стримовой ([18f3f1e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/18f3f1e871e527b3aadef663b1376d1ca59714ec))
* добавление/изменение роли Бизнес партнер и Бизнес партнер стримовой ([9bab77b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9bab77b0fc87f659992ff9ca2e8c4a698f1c3558))
* добавление/изменение роли Бизнес партнер и Бизнес партнер стримовой ([8882c0d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8882c0dcd258489e2bae72dc4e366432d5c7f51a))
* завёл миграцию стрима партнерств в ai и rnd в автоматический мигратор ([542aff7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/542aff71940bd73247bce0da79018495a8748afb))
* завёл сум-миграции стрима партнерств в ai и rnd в автоматический мигратор ([565a7e8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/565a7e80cecb0b73335fb0c3224d1209d53a89de))
* фильтрация Бизнес партнер стримовой и настройка доступа к редактированию ([d87b7a9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d87b7a9415abcba73b79b402f8d0b8c2455a9650))

## [1.66.6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.5...v1.66.6) (2026-11-02)


### Bug Fixes

* add migration to resolve duplicate implementation decisions ([03d06ce](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/03d06ce9093822d70fdde8975693f22d5633a3a4))

## [1.66.5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.4...v1.66.5) (2026-10-29)


### Bug Fixes

* add migrations for model artefact and status corrections ([bc1fd75](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bc1fd75c6033ed22bcbb2d0b3b629b80655763bc))

## [1.66.4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.3...v1.66.4) (2026-10-26)


### Bug Fixes

* add and register migration to correct model stages and statuses in sum ([f18ba79](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f18ba79e424e4344b7ff6147f591c3188bac8651))

## [1.66.3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.2...v1.66.3) (2026-10-22)


### Bug Fixes

* исправление bpmn_instances в рамках инцидентов ([3ff11b4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3ff11b43f7bf620c3aa2fe4f8404f7dbb44752bf))

## [1.66.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.1...v1.66.2) (2026-10-20)


### Bug Fixes

* add migration 025 to clear model artefacts and register it ([202946f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/202946f6348c2997456a49a14d3356f48592dfd0))
* исправление bpmn_instances ([d6ba9eb](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d6ba9ebc0edc3b7ce245677a8a3001ab510b8ca7))

## [1.66.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.66.0...v1.66.1) (2026-10-13)


### Bug Fixes

* register migrations 021 and 022 and add migration 023 for model artefact cleanup ([28a4dc3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/28a4dc38044d03cf8ccf513c7860715806c3be29))

# [1.66.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.65.0...v1.66.0) (2026-10-09)


### Features

* Настроил логирование для управления DEBUG ([a0bd381](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a0bd381550f7b9f84bc565d3800a0d264006bdaf))

# [1.65.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.64.1...v1.65.0) (2026-10-07)


### Bug Fixes

* clear epic 04 artefacts and correct model stages and statuses ([b641ff5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b641ff559ff4e4d1de6175d1fe98d1b335ffcbbf))


### Features

* add moduleNameMapper to TypeScript configuration, remove outdated CSV file, and implement unit tests for model creation and quarterly confirmation services ([6a374c1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6a374c14b287270126bc8708dc6ae1b6153ad740))
* Поправил сообщение в логах ([b9bc3b0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b9bc3b04ef375ba3bf2f2538f53da57c7b0eaf79))
* Реализовал подключения к бд через TLS и mTLS, с обратной совместимостью ([26f207e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/26f207ea175612db9aac7c9c23435114542f3bb7))

## [1.64.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.64.0...v1.64.1) (2026-10-01)


### Bug Fixes

* дублирую usage в реестр при редактировании и чиню данные 2 моделей миграцией ([1977746](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1977746f28f3b43cb3c25bf5eb514c8e8ec27c40))
* изменил дату ([a88326b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a88326b6d56a10fcaa8140b2a5f6dbe33e3a4bef))

# [1.64.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.63.0...v1.64.0) (2026-09-29)


### Bug Fixes

* repair request closure artefact corrections ([574831c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/574831cd6c66b3938f5bd7c7c32bc090d5954fe5))


### Features

* add SQL migration for correcting monitoring artefact labels ([bad490e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bad490e65116386b9894762977306049ce2a231d))
* добавить поддержку валидации названия модели в сервисе квартального подтверждения ([591b213](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/591b21328ea6d97ae5b8260d9cde9f472bf4fede))

# [1.63.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.62.0...v1.63.0) (2026-09-24)


### Features

* clear release dates and epic 04 and 12 attributes ([32ddf07](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/32ddf07fb2a68c3ec6784c0e93f80fbfd8351d2c))

# [1.62.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.61.0...v1.62.0) (2026-09-22)


### Features

* correct model stages and statuses and clear validity and decommission date attributes ([075ca71](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/075ca711adc3c1daf9afc293c9a5b9214fcbc9c2))

# [1.61.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.60.1...v1.61.0) (2026-09-16)


### Features

* add sum model state corrections and reset recalc queue attempts ([c9a1fae](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c9a1fae75c6a716a8602e7c24c28f1b000a7f080))

## [1.60.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.60.0...v1.60.1) (2026-09-14)


### Bug Fixes

* typo fix ([44f5b20](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/44f5b2068417afd28a10f72dbd23149bbbc21823))

# [1.60.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.59.0...v1.60.0) (2026-09-10)


### Features

* add migrations for artefact cleanup and edit access ([fc76825](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/fc7682557aaab781e1d3a25d9224a8496fa64555))

# [1.59.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.58.1...v1.59.0) (2026-09-03)


### Features

* add cross-database startup migrations for model corrections ([d91de8a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d91de8a966948b966bb8e35c167b03d77eefaf58))

## [1.58.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.58.0...v1.58.1) (2026-09-01)


### Bug Fixes

* в реестре брать название модели дадм из сум ([7caf30c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7caf30c68a25b47bdd9455628ec5aba761c2353f))

# [1.58.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.57.3...v1.58.0) (2026-08-31)


### Features

* add startup sql migration runner ([37bef29](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/37bef29f48d32e2a711cabb341cc5d4e2dec907d))

## [1.57.3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.57.2...v1.57.3) (2026-08-20)


### Bug Fixes

* исправил фильтр реестра для департамента с запятой в названии ([e4737d5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e4737d59b447595ea75d1006ec50e406887fd35e))
* исправить название артефакта 2057 importance_changes ([98947da](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/98947daefe3c28fc375b1073e15c70c1b2c5cdf9))

## [1.57.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.57.1...v1.57.2) (2026-08-06)


### Bug Fixes

* для заполненного квартала на аллокации показываю статус заполнено ([f6efb94](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f6efb94be12eb0f240edd7392d7a66cf00209d16))
* на аллокации показываю значения usage с формы редактирования ([ed75c7c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ed75c7c4fcb3c40cfdbb76039b086bfa9e011d22))

## [1.57.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.57.0...v1.57.1) (2026-07-31)


### Bug Fixes

* исключил архив и ошибку заведения из списка аллокации ([e0e4405](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e0e44059c2ccfe631cea4bdf4c1e3389e0f608d3))
* продлил заполнение q2 2026 на аллокации до 15 августа ([e563a4d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e563a4d992a8f57628b720cd6283ba28496379a0))


### Reverts

* откатил merge feature/artefact-history ([8853eca](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8853eca8883bebfe28ce64339adf263918b0958d))

# [1.57.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.56.0...v1.57.0) (2026-07-28)


### Bug Fixes

* возвращать пустую историю при отсутствии artefact_history_source ([f0eb0af](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f0eb0af6ac8a4bf73c1ffd4cb9fb955d9c3237e3))
* обновил матрицу источников истории атрибутов ([c2ca0b1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c2ca0b186150737a829e07e6f85a1e7118437ef2))
* убрал legacy fallback cutover для partial_sync ([e6f0b1b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e6f0b1b1541fe74e24067bd56706412595831ed4))


### Features

* backfill cutover и история remove_decision только из сурм ([ded473c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ded473c8279d5ca2ca718cb2582c2bd7d719edf8))
* partial_sync и cutover для истории изменений атрибутов ([f979a20](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f979a20dad8d3de13a4da83f024ddcbfbb221008))
* источник изменения в ответе истории атрибутов ([0962298](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0962298f2d760119d0c6d3dcda79d9f45344b5d2))
* явный merge в матрице history_source для split-write полей ([c88d65f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c88d65f54267ec74d0b52c6ee048f0946969265b))

# [1.56.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.55.1...v1.56.0) (2026-07-13)


### Bug Fixes

* add-audit ([64ea090](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/64ea0901b8aed0035052b141addb39248502b6ee))
* select active quarter by nearest deadline ([fd5b107](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/fd5b10709513920632e521b8b82956a5ca22ad87))


### Features

* Доработка логики блокировки артефактов для изменённой схемы inegration_model ([0e837c2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0e837c2773590f27edd83adce9e43d18e72742ee))

## [1.55.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.55.0...v1.55.1) (2026-06-16)


### Bug Fixes

* filtering alloc fix ([df1ff36](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/df1ff364dd105f60e59616f1a759ecde791391b6))

# [1.55.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.54.0...v1.55.0) (2026-05-29)


### Bug Fixes

* исправление формулы распред моделей по этапам жцм ([aba5f9c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/aba5f9cdb889102d487818e33e79e882c5df0551))
* убрал жёсткую привязку к sumd ([05bbe00](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/05bbe001b91c4d91f9358465900debe225c50339))
* фиксы по метрикам и фильтру режим эксплуатации ([9709e72](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9709e72c5ca7ac8212248ec025c48d681c2f5f6f))


### Features

* новый механизм model_status и model_stage ([9ea0524](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9ea0524021969d3b2fdbee36c1fb2ee1892fe958))
* ограничение редактирования атрибутов ([4e1df63](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4e1df639e1d6c2b9c1bdaf3338a2763bf10beaa4))
* ограничение редактирования атрибутов, fix ([a5e2449](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a5e24495f942e783d1765bf4c33604d8c246774b))
* ограничение редактирования атрибутов, список исключений ([c49eebb](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c49eebb789f7e6f3bc87751cd30f2c8084ae1db7))
* ограничение редактирования атрибутов, список исключений ([253c376](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/253c3767d6d432bb14d1e10b6062d19360bf5716))

# [1.54.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.53.1...v1.54.0) (2026-05-26)


### Features

* enhance quarterly confirmation service with allocation filtering and candidate fetching ([64c45a8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/64c45a8e3776e2cbb5cc947cfffbb63ad13df2de))

## [1.53.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.53.0...v1.53.1) (2026-05-26)


### Bug Fixes

* fix-secret-env ([bdf7b19](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bdf7b19022f8e0d00d46ffe4bb66a226c7906e60))

# [1.53.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.5...v1.53.0) (2026-05-18)


### Features

* add endpoint to list PIM usage records and implement corresponding service method ([050c9ce](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/050c9ce6b3b3fef840efdd6b58cbe6bcbdb2b532))
* enhance quarterly confirmation service with prefill source resolution and data augmentation ([aca3173](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/aca3173f2bcac4a93e3cdf7b64ba0e434778cffb))

## [1.52.5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.4...v1.52.5) (2026-05-18)

## [1.52.4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.3...v1.52.4) (2026-05-15)

## [1.52.3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.2...v1.52.3) (2026-05-14)

## [1.52.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.1...v1.52.2) (2026-05-14)

## [1.52.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.52.0...v1.52.1) (2026-05-14)

# [1.52.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.51.1...v1.52.0) (2026-05-14)


### Bug Fixes

* update SQL logic in QuarterlyConfirmationService for improved label handling ([8b7d104](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8b7d104af9e57bccb36d9bf426ed9c08f7ba9dc5))


### Features

* add parseUsageFlag method and enhance quarterly confirmation logic ([ac5aa55](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ac5aa557f0aed68b3dd75dec24afa70fc752513e))
* enhance business customer matching in QuarterlyConfirmationService ([feee063](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/feee06365af8fd14ad30244cee0da5362d163599))
* enhance quarterly confirmation logic with registry card integration ([7c5be05](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7c5be0557daf193d3b83becd122d3f580264cde7))

## [1.51.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.51.0...v1.51.1) (2026-05-13)


### Bug Fixes

* remove unnecessary comment from README.md ([9f2ebfe](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9f2ebfee1c0cd4701f97d16b585d451ea51a646f))

# [1.51.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.50.0...v1.51.0) (2026-05-13)


### Bug Fixes

* alloc bug fixes ([010fb05](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/010fb057a5de7f3a01dcdad7eb29344af67f6e58))
* quarterly confirmation controller and service fix ([6112db7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6112db78f50be178f92524ba5326dd947f4b13a8))
* update model_source handling in QuarterlyConfirmationService ([439a605](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/439a6057767db6f356e84cc3ff5c6a9a2e1c9bf5))
* исправлена дата maxDate для активного квартала в QuarterlyConfirmationService ([4ce7f47](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4ce7f476d51e73299cd182a0ece2c4c47c52963c))


### Features

* add quarterly confirmation module and PIM usage tracking ([6d2b7e4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d2b7e4d24e3ba5e40a09f331a192f041f14a102))
* create migration for models_pim_usage and update usage tables ([b99e6d6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b99e6d6763ed0c12d90ff68d231663ae17b0ec47))
* enhance usage update logic in UsageService and QuarterlyConfirmationService ([9a3392a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9a3392af728f12ae92dd5d85caeacfb1c6be351b))
* implement seed PIM usage endpoint and enhance logging ([1671f62](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1671f622c04e2be1c8c28012fe8084159d8ad098))
* integrate SumDatabaseModule into QuarterlyConfirmationService ([2f01cc9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2f01cc9aa58693395a3bd77c65bd179252db546a))

# [1.50.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.49.0...v1.50.0) (2026-05-07)


### Features

* ограничение редактирования атрибутов, список исключений ([422e2c9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/422e2c973c20ec8ec66d105342fe9342dce046bf))

# [1.49.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.48.0...v1.49.0) (2026-05-04)


### Features

* ограничение редактирования атрибутов ([f0ce689](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f0ce6897a301c48530184f18afe9b0880f27abd3))
* ограничение редактирования атрибутов, fix ([5cdc30e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5cdc30e442c0cc6ef3ee5dff373f9205bbfecb8d))
* ограничение редактирования атрибутов, список исключений ([87df037](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/87df03715c8c2b17d1a312cc195e0b08d41774ae))
* ограничение редактирования атрибутов, список исключений ([bffde1e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bffde1e9bae94e0e751cc36be31c7d1c181e0bb1))

# [1.48.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.47.1...v1.48.0) (2026-04-29)


### Features

* implement artefact type overrides for enhanced artefact processing ([a58106d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a58106d4177d19370b134219b2762c182dbb0877))

## [1.47.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.47.0...v1.47.1) (2026-04-22)


### Bug Fixes

* добавлены артефакты epic для роли ds_lead и удалены отладочные логи ([22d4f55](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/22d4f5539ad412b9abc1316d235f06afb9958482))

# [1.47.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.46.0...v1.47.0) (2026-04-20)


### Bug Fixes

* enhance SQL migration for artefact source roles uniqueness ([a2f4922](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a2f49223660f6463a8926bcf6cc0798f4e72baa9))
* update SQL migration to enhance artefact edit permissions ([592018e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/592018e47626fa018d3d9e0afe1535a5a09ba73b))


### Features

* add source resolution logic to artefacts controller ([56cd5c0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/56cd5c036310b20a98729c7067152f91b6d60306))

# [1.46.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.45.1...v1.46.0) (2026-04-14)


### Bug Fixes

* add final safeguard to SQL migration for artefact source roles ([58f7ae8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/58f7ae8a7eec2bc2128f96a71a80b8b51066601e))
* enhance artefact role permissions and introduce user group matching ([d063593](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d0635939dea07055394afc09a42f716489fafd4a))
* enhance SQL migration for artefact permissions and roles ([360501a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/360501a8bc67641ef1fd187f403d1f10c5c18599))
* enhance SQL migration for business customer artefact roles ([d858c6d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d858c6dea92a45653115fa6d834fd2bb4cfff191))
* enhance SQL migration for business_customer role handling ([f72df29](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f72df29ca62e6d279fe10ad94b971dca5fa380c4))
* update model alias in JSON configuration ([03120d1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/03120d12754a42ac855f12032981f7114aed6164))
* update SQL migration for artefact roles and permissions ([6dd2028](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6dd20284c254cb147657472597f39910466eaa5c))
* update SQL migration for artefact roles and permissions ([8dae244](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8dae244d1400139fe696ce7e7b9c8e05a0541c67))
* update SQL migration to enforce deny permissions for business customer epic fields ([351f553](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/351f5538ccc7dbd4c1a9469d8ad9d5c77737b6db))
* update SQL migration to include additional business customer artefact roles ([6e25661](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6e25661dbfb2026e627ec1476d4cb47fa629cbd0))
* оптимизация загрузки шаблонов и улучшение обработки ошибок ([9726ffb](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9726ffb20372911871f8e8f51c4c54068bd82b9f))
* улучшение обработки ошибок при загрузке шаблонов ([85b6c7a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/85b6c7aceb866158bdea44bfe450d00354331c77))


### Features

* add new CSV and SQL migration for artefact permissions and role verification ([50eb131](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/50eb13122e8fa7bd18f64559c7b31e0ff7e524a8))
* add SQL migration for business customer artefact roles ([8db0a3d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8db0a3d10f7ac0639206eb809be7758942b224a1))
* enhance artefact rating model handler with value checking logic ([10dd824](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/10dd8242f21b59d5d13cf84d233678710e16bcba))

## [1.45.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.45.0...v1.45.1) (2026-04-10)


### Bug Fixes

* add-deployment-sidecar-audit ([02292f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/02292f7c321818e32079733e24b3132102427fde))
* add-values-audit ([adea457](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/adea45766497cbdaaafd16f67c6bc2401534498e))

# [1.45.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.44.2...v1.45.0) (2026-03-04)


### Features

* update assignment contractor artefact processing ([82471b7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/82471b784c44f403fff4942a0e89127db07fe13c))

## [1.44.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.44.1...v1.44.2) (2026-02-18)


### Bug Fixes

* history fetching for active model artefact ([5d79570](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5d795708d97546e6f5c79281eb57ba1aac05e80d))

## [1.44.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.44.0...v1.44.1) (2026-01-29)


### Bug Fixes

* processing update date artefact ([cb9d8e9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cb9d8e967a23d6a1a1a934d8fa3a4e4458926431))

# [1.44.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.43.0...v1.44.0) (2026-01-28)


### Features

* improve processing update date artefact ([2883703](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/28837034cbba6102a2741053e454af84bc6a69c1))

# [1.43.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.42.3...v1.43.0) (2026-01-20)


### Features

* add update date artefact history ([2dff6d4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2dff6d4f90e84ff4338e6dae799ec135e041534c))

## [1.42.3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.42.2...v1.42.3) (2026-01-19)


### Bug Fixes

* template mode prop added ([4731175](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/473117522334209fb51eaac648e3741e499245a3))

## [1.42.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.42.1...v1.42.2) (2026-01-19)


### Bug Fixes

* getmodels prop added ([bb5812b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bb5812bc187a542ab3e746620dee3b7da8c0708e))
* Добавил группы ([46c853d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/46c853dfe2691065f9db25499264d34a2a97aaa7))

## [1.42.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.42.0...v1.42.1) (2026-01-15)


### Bug Fixes

* Добавил статусы ([9bc3ad5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9bc3ad527b12e3cb217e6038ed104bdd2a575a13))

# [1.42.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.41.1...v1.42.0) (2026-01-15)


### Features

* refactor model filtering by exploitation modes ([73c9bdb](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/73c9bdb2f34bb226286b642152784aae06c7a88f))

# [1.41.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.40.1...v1.41.0) (2025-12-29)


### Bug Fixes

* Поправил заголовок в JSON ([41cf686](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/41cf686205a94b61de23a13def616208e33c78e2))


### Features

* Добавил JsonReport ([9cb22a7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9cb22a77f7ee13a206f5f6abfae2860499727178))
* Добавил ModelFetcherService ([5c0146f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5c0146fd70ee53a205f69dbc93a2f9296cfdf289))
* Добавил public ([bb95b3f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bb95b3f0a8ad558a0b7f864768546296ca26b2b0))
* добавил ReportDataDto ([739c7a9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/739c7a956584cc1e4a98c7bb3822ca5c28d88803))
* добавил ReportDataService ([3a88455](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3a8845585e1e02fe1a015e1c25b1792a09b1a3a3))
* Добавил обработку ошибки ([6bfdf5c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6bfdf5cebc151beaaa82bfb61390fc7f1beed3a8))
* Добавил обработку ошибки ([4aed3ea](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4aed3ead1743e35201b70129c1880dd4e25600a9))
* Добавил фильтр по группам ([acf9d40](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/acf9d4093fadb2f70957ced9a7e443226a66cb8e))
* Добавил эндпоинт авторизации ([98849cf](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/98849cff57ebfc31aa5247a39167dd5b43b15822))
* Исправил поля авторизации ([b3e4ee0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b3e4ee0b40285853e4133e5de6eb8679edf7515c))
* Обновил роль ([7d20ef5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7d20ef5b341372fb9a906044582041ff7806f623))
* поправил ReportDataService ([6d82354](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d82354ac3000c0b6f653781e6e97e03b717fdac))
* поправил ReportDataService ([d20fddc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d20fddcbb1b49c48f3e63359c9401126a93b2e5c))
* Поправил конфиг Swagger ([416d06a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/416d06ae2903289609478fac99c3cb8cbd49178e))
* Поправил обработку ошибки ([f8836f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f8836f76bd2b2cc1bad2ae8a154e6f2f0df0d99c))
* Поправил получение отчета ([0502a02](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0502a02c5c4631042a95d61a88cb8643073527ac))
* поправил фильтрацию в ReportDataService ([56f3d7f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/56f3d7fb7dfecd941319ab5206e2a436ce8a5cf5))
* поправил фильтрацию в ReportService ([de92f2b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/de92f2bf57756edec7804817a0e919b4ec48daad))
* почистил ReportService ([4637650](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/463765088cb4c50df5ceca924ea60eba6aac877c))
* Рефакторинг сервиса ([347e874](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/347e87456a8cdd4719d19a16423e609883b3fb55))
* Рефакторинг сервиса ([ec43678](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec4367825d17926011784f0568bd450c09556420))
* Убрал Roles ([c18e4ba](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c18e4ba13e45b7f09cee784b928d3b51accbd144))
* убрал лишнее ([9ec5705](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9ec570561c85c7712ad781e51188aa548f5ccf13))

# [1.41.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.40.1...v1.41.0) (2025-12-29)


### Bug Fixes

* Поправил заголовок в JSON ([41cf686](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/41cf686205a94b61de23a13def616208e33c78e2))


### Features

* Добавил JsonReport ([9cb22a7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9cb22a77f7ee13a206f5f6abfae2860499727178))
* Добавил ModelFetcherService ([5c0146f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5c0146fd70ee53a205f69dbc93a2f9296cfdf289))
* Добавил public ([bb95b3f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bb95b3f0a8ad558a0b7f864768546296ca26b2b0))
* добавил ReportDataDto ([739c7a9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/739c7a956584cc1e4a98c7bb3822ca5c28d88803))
* добавил ReportDataService ([3a88455](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3a8845585e1e02fe1a015e1c25b1792a09b1a3a3))
* Добавил обработку ошибки ([6bfdf5c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6bfdf5cebc151beaaa82bfb61390fc7f1beed3a8))
* Добавил обработку ошибки ([4aed3ea](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4aed3ead1743e35201b70129c1880dd4e25600a9))
* Добавил фильтр по группам ([acf9d40](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/acf9d4093fadb2f70957ced9a7e443226a66cb8e))
* Добавил эндпоинт авторизации ([98849cf](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/98849cff57ebfc31aa5247a39167dd5b43b15822))
* Исправил поля авторизации ([b3e4ee0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b3e4ee0b40285853e4133e5de6eb8679edf7515c))
* Обновил роль ([7d20ef5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7d20ef5b341372fb9a906044582041ff7806f623))
* поправил ReportDataService ([6d82354](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d82354ac3000c0b6f653781e6e97e03b717fdac))
* поправил ReportDataService ([d20fddc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d20fddcbb1b49c48f3e63359c9401126a93b2e5c))
* Поправил конфиг Swagger ([416d06a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/416d06ae2903289609478fac99c3cb8cbd49178e))
* Поправил обработку ошибки ([f8836f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f8836f76bd2b2cc1bad2ae8a154e6f2f0df0d99c))
* Поправил получение отчета ([0502a02](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0502a02c5c4631042a95d61a88cb8643073527ac))
* поправил фильтрацию в ReportDataService ([56f3d7f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/56f3d7fb7dfecd941319ab5206e2a436ce8a5cf5))
* поправил фильтрацию в ReportService ([de92f2b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/de92f2bf57756edec7804817a0e919b4ec48daad))
* почистил ReportService ([4637650](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/463765088cb4c50df5ceca924ea60eba6aac877c))
* Рефакторинг сервиса ([347e874](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/347e87456a8cdd4719d19a16423e609883b3fb55))
* Рефакторинг сервиса ([ec43678](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec4367825d17926011784f0568bd450c09556420))
* Убрал Roles ([c18e4ba](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c18e4ba13e45b7f09cee784b928d3b51accbd144))
* убрал лишнее ([9ec5705](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9ec570561c85c7712ad781e51188aa548f5ccf13))

# [1.41.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.40.1...v1.41.0) (2025-12-18)


### Features

* Добавил JsonReport ([9cb22a7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9cb22a77f7ee13a206f5f6abfae2860499727178))
* Добавил ModelFetcherService ([5c0146f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5c0146fd70ee53a205f69dbc93a2f9296cfdf289))
* Добавил public ([bb95b3f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bb95b3f0a8ad558a0b7f864768546296ca26b2b0))
* добавил ReportDataDto ([739c7a9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/739c7a956584cc1e4a98c7bb3822ca5c28d88803))
* добавил ReportDataService ([3a88455](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3a8845585e1e02fe1a015e1c25b1792a09b1a3a3))
* Добавил обработку ошибки ([6bfdf5c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6bfdf5cebc151beaaa82bfb61390fc7f1beed3a8))
* Добавил обработку ошибки ([4aed3ea](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4aed3ead1743e35201b70129c1880dd4e25600a9))
* Добавил фильтр по группам ([acf9d40](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/acf9d4093fadb2f70957ced9a7e443226a66cb8e))
* Добавил эндпоинт авторизации ([98849cf](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/98849cff57ebfc31aa5247a39167dd5b43b15822))
* Исправил поля авторизации ([b3e4ee0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b3e4ee0b40285853e4133e5de6eb8679edf7515c))
* Обновил роль ([7d20ef5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7d20ef5b341372fb9a906044582041ff7806f623))
* поправил ReportDataService ([6d82354](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d82354ac3000c0b6f653781e6e97e03b717fdac))
* поправил ReportDataService ([d20fddc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d20fddcbb1b49c48f3e63359c9401126a93b2e5c))
* Поправил конфиг Swagger ([416d06a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/416d06ae2903289609478fac99c3cb8cbd49178e))
* Поправил обработку ошибки ([f8836f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f8836f76bd2b2cc1bad2ae8a154e6f2f0df0d99c))
* Поправил получение отчета ([0502a02](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0502a02c5c4631042a95d61a88cb8643073527ac))
* поправил фильтрацию в ReportDataService ([56f3d7f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/56f3d7fb7dfecd941319ab5206e2a436ce8a5cf5))
* поправил фильтрацию в ReportService ([de92f2b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/de92f2bf57756edec7804817a0e919b4ec48daad))
* почистил ReportService ([4637650](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/463765088cb4c50df5ceca924ea60eba6aac877c))
* Рефакторинг сервиса ([347e874](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/347e87456a8cdd4719d19a16423e609883b3fb55))
* Рефакторинг сервиса ([ec43678](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec4367825d17926011784f0568bd450c09556420))
* Убрал Roles ([c18e4ba](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c18e4ba13e45b7f09cee784b928d3b51accbd144))
* убрал лишнее ([9ec5705](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9ec570561c85c7712ad781e51188aa548f5ccf13))

# [1.41.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.40.1...v1.41.0) (2025-12-18)


### Features

* Добавил JsonReport ([9cb22a7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9cb22a77f7ee13a206f5f6abfae2860499727178))
* Добавил ModelFetcherService ([5c0146f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5c0146fd70ee53a205f69dbc93a2f9296cfdf289))
* Добавил public ([bb95b3f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bb95b3f0a8ad558a0b7f864768546296ca26b2b0))
* добавил ReportDataDto ([739c7a9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/739c7a956584cc1e4a98c7bb3822ca5c28d88803))
* добавил ReportDataService ([3a88455](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/3a8845585e1e02fe1a015e1c25b1792a09b1a3a3))
* Добавил обработку ошибки ([6bfdf5c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6bfdf5cebc151beaaa82bfb61390fc7f1beed3a8))
* Добавил обработку ошибки ([4aed3ea](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4aed3ead1743e35201b70129c1880dd4e25600a9))
* Добавил фильтр по группам ([acf9d40](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/acf9d4093fadb2f70957ced9a7e443226a66cb8e))
* Добавил эндпоинт авторизации ([98849cf](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/98849cff57ebfc31aa5247a39167dd5b43b15822))
* Исправил поля авторизации ([b3e4ee0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b3e4ee0b40285853e4133e5de6eb8679edf7515c))
* Обновил роль ([7d20ef5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7d20ef5b341372fb9a906044582041ff7806f623))
* поправил ReportDataService ([6d82354](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6d82354ac3000c0b6f653781e6e97e03b717fdac))
* поправил ReportDataService ([d20fddc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d20fddcbb1b49c48f3e63359c9401126a93b2e5c))
* Поправил конфиг Swagger ([416d06a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/416d06ae2903289609478fac99c3cb8cbd49178e))
* Поправил обработку ошибки ([f8836f7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f8836f76bd2b2cc1bad2ae8a154e6f2f0df0d99c))
* Поправил получение отчета ([0502a02](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0502a02c5c4631042a95d61a88cb8643073527ac))
* поправил фильтрацию в ReportDataService ([56f3d7f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/56f3d7fb7dfecd941319ab5206e2a436ce8a5cf5))
* поправил фильтрацию в ReportService ([de92f2b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/de92f2bf57756edec7804817a0e919b4ec48daad))
* почистил ReportService ([4637650](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/463765088cb4c50df5ceca924ea60eba6aac877c))
* Рефакторинг сервиса ([347e874](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/347e87456a8cdd4719d19a16423e609883b3fb55))
* Рефакторинг сервиса ([ec43678](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec4367825d17926011784f0568bd450c09556420))
* Убрал Roles ([c18e4ba](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c18e4ba13e45b7f09cee784b928d3b51accbd144))

## [1.40.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.40.0...v1.40.1) (2025-12-04)


### Bug Fixes

* typo fix ([bfa0a1b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bfa0a1b16de2eed52c9bc7fadf255410bb4792d2))

# [1.40.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.39.3...v1.40.0) (2025-12-03)


### Features

* add temporary constant for tech label with history stored only in sum rm ([a44cd2e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a44cd2ea96886c954f2f2d8cca5d6878f82b41b4))

## [1.39.3](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.39.2...v1.39.3) (2025-12-03)


### Bug Fixes

* query params processing for artefact_value saving ([692d629](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/692d629f98dab1157a5a7c9fc73856a69b501cf1))

## [1.39.2](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.39.1...v1.39.2) (2025-12-01)


### Bug Fixes

* typo fix 2 ([c32779c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c32779c5b9997bd2c0fc6e39b9ac4e0c41f621f1))

# [1.39.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.38.0...v1.39.0) (2025-12-01)


### Bug Fixes

* escape single quotes in artefact_string_value to prevent SQL errors ([2a10c47](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2a10c470b2b93e52b782c0ba3afab3c5f19c832b))
* rename artefact tech label from model_risk to model_risk_coefficient ([e5bd923](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e5bd923e579b2aa9775132e8c001d24bb6c6f015))
* saving artefacts with values ([8ef1f8b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8ef1f8bea2192b91d42827395a549f39d83d831c))
* typo fix ([313ad7a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/313ad7ab1b37916450b906d051b84223325c765c))


### Features

* add new artefacts for getModels query ([cb5d306](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cb5d3069f65f677965e3a783b2e033f7e4358fa3))
* add new artefacts for getModels query ([d6d86d6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d6d86d67b375fe5a7151e9377f8ce39916a89337))
* typo fix ([c8634e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c8634e103f8e6bd9edc1d208a69a84a43af26bcf))
* update sync for buiseness_process_name artefact ([bf92332](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bf92332614cea9fe7fbc2bbebd8e870884520a15))
* защита витрины от ошибок ([6ae7004](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6ae7004baeea7e1c043a8fdd03ed1974d9d4a16b))
* настраиваем расписание и чистим логи ([e4c89e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e4c89e1c4a274c97e40b7737cb365393937739df))
* настраиваемое расписание до минут ([1d084cd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1d084cd3b1e490d4ecb413a38a093f7530c8c190))
* убрать safe wrapper и шумные логи ([60634af](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/60634afa0772d36f81415f3bc4547648e1f697f9))
* **model-risk:** add model risk calculation feature for reports ([4f4a4b4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4f4a4b41c76d605dc14f57cad53fa04324186bd4))

# [1.39.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.38.0...v1.39.0) (2025-12-01)


### Bug Fixes

* escape single quotes in artefact_string_value to prevent SQL errors ([2a10c47](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2a10c470b2b93e52b782c0ba3afab3c5f19c832b))
* rename artefact tech label from model_risk to model_risk_coefficient ([e5bd923](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e5bd923e579b2aa9775132e8c001d24bb6c6f015))
* saving artefacts with values ([8ef1f8b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8ef1f8bea2192b91d42827395a549f39d83d831c))


### Features

* add new artefacts for getModels query ([cb5d306](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cb5d3069f65f677965e3a783b2e033f7e4358fa3))
* add new artefacts for getModels query ([d6d86d6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d6d86d67b375fe5a7151e9377f8ce39916a89337))
* typo fix ([c8634e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c8634e103f8e6bd9edc1d208a69a84a43af26bcf))
* update sync for buiseness_process_name artefact ([bf92332](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bf92332614cea9fe7fbc2bbebd8e870884520a15))
* защита витрины от ошибок ([6ae7004](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6ae7004baeea7e1c043a8fdd03ed1974d9d4a16b))
* настраиваем расписание и чистим логи ([e4c89e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e4c89e1c4a274c97e40b7737cb365393937739df))
* настраиваемое расписание до минут ([1d084cd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1d084cd3b1e490d4ecb413a38a093f7530c8c190))
* убрать safe wrapper и шумные логи ([60634af](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/60634afa0772d36f81415f3bc4547648e1f697f9))
* **model-risk:** add model risk calculation feature for reports ([4f4a4b4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4f4a4b41c76d605dc14f57cad53fa04324186bd4))

# [1.39.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.38.0...v1.39.0) (2025-12-01)


### Bug Fixes

* escape single quotes in artefact_string_value to prevent SQL errors ([2a10c47](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2a10c470b2b93e52b782c0ba3afab3c5f19c832b))
* rename artefact tech label from model_risk to model_risk_coefficient ([e5bd923](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e5bd923e579b2aa9775132e8c001d24bb6c6f015))
* saving artefacts with values ([8ef1f8b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8ef1f8bea2192b91d42827395a549f39d83d831c))


### Features

* add new artefacts for getModels query ([cb5d306](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cb5d3069f65f677965e3a783b2e033f7e4358fa3))
* add new artefacts for getModels query ([d6d86d6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d6d86d67b375fe5a7151e9377f8ce39916a89337))
* typo fix ([c8634e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c8634e103f8e6bd9edc1d208a69a84a43af26bcf))
* update sync for buiseness_process_name artefact ([bf92332](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bf92332614cea9fe7fbc2bbebd8e870884520a15))
* защита витрины от ошибок ([6ae7004](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6ae7004baeea7e1c043a8fdd03ed1974d9d4a16b))
* настраиваем расписание и чистим логи ([e4c89e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e4c89e1c4a274c97e40b7737cb365393937739df))
* настраиваемое расписание до минут ([1d084cd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1d084cd3b1e490d4ecb413a38a093f7530c8c190))
* убрать safe wrapper и шумные логи ([60634af](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/60634afa0772d36f81415f3bc4547648e1f697f9))
* **model-risk:** add model risk calculation feature for reports ([4f4a4b4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4f4a4b41c76d605dc14f57cad53fa04324186bd4))

# [1.39.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.38.0...v1.39.0) (2025-12-01)


### Bug Fixes

* escape single quotes in artefact_string_value to prevent SQL errors ([2a10c47](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2a10c470b2b93e52b782c0ba3afab3c5f19c832b))
* rename artefact tech label from model_risk to model_risk_coefficient ([e5bd923](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e5bd923e579b2aa9775132e8c001d24bb6c6f015))
* saving artefacts with values ([8ef1f8b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8ef1f8bea2192b91d42827395a549f39d83d831c))


### Features

* add new artefacts for getModels query ([cb5d306](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cb5d3069f65f677965e3a783b2e033f7e4358fa3))
* add new artefacts for getModels query ([d6d86d6](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d6d86d67b375fe5a7151e9377f8ce39916a89337))
* update sync for buiseness_process_name artefact ([bf92332](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/bf92332614cea9fe7fbc2bbebd8e870884520a15))
* защита витрины от ошибок ([6ae7004](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/6ae7004baeea7e1c043a8fdd03ed1974d9d4a16b))
* настраиваем расписание и чистим логи ([e4c89e1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e4c89e1c4a274c97e40b7737cb365393937739df))
* настраиваемое расписание до минут ([1d084cd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1d084cd3b1e490d4ecb413a38a093f7530c8c190))
* убрать safe wrapper и шумные логи ([60634af](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/60634afa0772d36f81415f3bc4547648e1f697f9))
* **model-risk:** add model risk calculation feature for reports ([4f4a4b4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4f4a4b41c76d605dc14f57cad53fa04324186bd4))

# [1.39.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.38.0...v1.39.0) (2025-11-26)


### Features

* защита витрины от ошибок ([cdf804f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cdf804f2bde7e89607bd524ffeb42b7a0f89bf23))
* настраиваем расписание и чистим логи ([9b8b264](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9b8b264293aa2055661d8abf16d852648dc512b3))
* настраиваемое расписание до минут ([93ca4fc](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/93ca4fca51234b507134e587f86072273245c408))
* убрать safe wrapper и шумные логи ([cbb9165](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cbb91655ae5648429843d67f3cdcd228c07cf533))

# [1.38.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.37.1...v1.38.0) (2025-11-12)


### Features

* исправление дубликатов в поле подразделение владельца модели ([cfaa66d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cfaa66d7e1c9f8a2d2dbfd0e45426fa4ab9633d8))

## [1.37.1](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.37.0...v1.37.1) (2025-10-31)


### Bug Fixes

* **metrics:** change default useDatamart to false and increase timeout ([e8e12f0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e8e12f02357be710ade7233361db31e46e05bad5))

# [1.37.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.36.0...v1.37.0) (2025-10-31)


### Bug Fixes

* cache fix ([f9aead0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f9aead0052466766a59e7870038fdf055559b213))
* cache fix ([d81ed6d](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d81ed6ddb5ac24b57e086d2ed44525a472fa014c))
* **api:** improve null value filtering for 'not-null' marker ([51871ec](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/51871ec0107b55f8d243697931a2977ebb265c27))
* deps ([e70a37a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e70a37a3c403ecd14f7112c553673ad0495a35f8))
* fix for sync remove_decision artefact ([0080432](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0080432d2b251b756dd3b91ea9140be7b518f2dd))
* graceful degradation для би витрин и флаг отключения ([ef44687](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ef44687d7b3dac650a90878bf7e481d04635bc6c))
* **api.service:** prevent empty arrays from being processed in filter ([c156833](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/c156833f088fc7166a7936f3a6df4be0d4264c7a))
* **controllers:** improve error handling with status codes and stack traces ([8d1a8ba](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/8d1a8ba92ed503a7a952b882580e9eee74696096))
* **models:** add missing 'status' case to artefact updates ([17de024](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/17de024fdcb550443dd99f88f5f264badf0383e6))
* **models:** change date filtering logic to use create_date only ([1149287](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1149287c0dddd72a9353871ad0565afaa9762cd0))
* **models:** correct date filtering logic to use >= instead of between ([fb88721](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/fb88721987ee77f616a0a0c829c17ea322b71099))
* **models:** revert 'status' case to artefact updates ([cd60553](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cd605534ff7c9470179a17a540ee942a773058cf))
* **models:** use update_date instead of create_date when filtering models ([b0b6094](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b0b6094099fa295b43cbae4ec065c57db309afb4))
* **sql:** correct timestamp format and rename status column ([ea4c737](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ea4c7373282d6d3bad101855d305a350cb106247))
* **sql:** correct timestamp format in SQL queries and remove unused business_status ([eb967f4](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/eb967f4ea6e05bb16871a32b33ff1a7de5022bb4))
* date filter fix ([a87df88](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/a87df889400c6b3bad73b0ce5a47180922ad9827))
* filtering fix ([59a962c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/59a962c2562d5e41cd2afd4a00b752ee45ae4d3d))
* remove extra spaces in the department directory ([470d07f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/470d07f8caae28fb486cff5b98d956eaeb0fc4f8))
* фикс остаток конфликтов ([66c339b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/66c339bb02f5533e92af216865af880d1d9d4903))


### Features

* **cache:** implement universal caching system with monitoring ([cba6c0e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/cba6c0efc5a6ef869fdd5ba371ad3bba3a363c40))
* **database-schema:** add database schema module and endpoint ([f0ffe4c](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/f0ffe4c2827367814dc9b31f74155434c5ef392c))
* **metrics:** add request timeout handling for metrics endpoints ([7c83ab7](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7c83ab7c177cfd4b844a5f29d8b323787c49934a))
* **models:** add useCache option and refactor model filtering ([761b234](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/761b234157a033adab04670a5f6684d05f6b82c9))
* **models-cache:** add configurable cache toggle via MODEL_CACHE_ENABLED ([7486191](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/748619106a297ddb9a33ec1c1ce26325ca806b8e))
* add developing_model_reason artefact ID mappings and update merge strategies ([ec6862b](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec6862b092c31fc7a7fd32fe728a4db587d7dc20))
* add ModelMergeService for artefacts merging logic ([7f925c9](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7f925c91fd7fa5a7bb74f5864d2930e9762af74b))
* add service and controller for managing artefact realizations ([4308ca8](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/4308ca8afdda66ae60423b735415912e09c6815e))
* add SSL connection for data bases ([af4d327](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/af4d3273a45fb4af03125c5d20456ef1e94ab5df))
* bi витрина ([d2822d5](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/d2822d5c35b8ede68dfd9c2970ceec1354652bdc))
* bi витрина - get models ([589643e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/589643e6edf4368a726f7d12f5ab0f64b8b5388e))
* enhance artefact-realizations API to support historical data retrieval ([177a894](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/177a89428a82be0afe25926b418d9327bf0b1267))
* implement god mode and template migration system ([9e00d40](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9e00d4013f4454e8003d598ac499f0288e272cbb))
* implement ModelMergePrefetchService for optimized artefact merging ([1eb1446](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/1eb1446f5c7e726d757b898d77333ec31b86360d))
* introduce service for default artefact values on model creation ([2243b42](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/2243b4250101da398f700951f4c77ccfd2b8273f))
* new template types as in ag-grid model ([da98617](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/da98617f2af414a6ed30cf6b678f3b7a50425383))
* update get model sql query ([450691e](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/450691e55dea5a39bc17ba059849938c1aabcb9a))
* витрина для активных задач пользователя ([455c82a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/455c82a97e8c119998970a3dd305fbb43473f4e2))
* синхронизация артефакта Решение о внедрении ([37f9afe](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/37f9afe27c0b129e397e0b5448351553c8594cb3))
* создал запрос к витрине для расчета метрик ([e6ad16a](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/e6ad16adbc0beca4d0294e951cfca4cf7a851168))

# [1.36.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.35.0...v1.36.0) (2025-10-17)


### Features

* добавлена синхронизация significance_validity и model_name_validation из сум в сурм ([b653863](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b653863e75e62323b9697036e170494cb9fea1b4))

# [1.35.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.34.0...v1.35.0) (2025-10-10)


### Features

* Добавил TSLGlogger ([b883c2f](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b883c2f64035c5a8980f23220366e1ca9a5e7b9c))
* Добавил очистку буфера ([714a027](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/714a027cf49a69f71287024217f6a2a7bcef21ac))
* Добавил пользователя ([7defaab](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7defaab966a5b3a166e4b538b8ab7db33d103d2f))
* Добавил уровень логирования в env ([7aca610](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/7aca61004de7b8abf74e479def3923a82b9f0f74))
* Поправил env ([568e3dd](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/568e3ddafb1db58cb2583f8c0765a0ca201fff5a))
* Поправил вывод логов в консоль ([42dae14](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/42dae14e463ec8ec45ce52eb2ddd47ad95344768))
* Поправил вывод логов в консоль ([0bf9bea](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/0bf9bea171748dee9c8de59f82bf1685df3b4cfa))
* Поправил вывод логов консоль ([9aa40ae](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/9aa40ae63a4110df9281b21685549fa3a7fe4abf))
* Поправил логи TSLGlogger ([af8d810](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/af8d810bb02bf250a2a558a8cbc58bc67e84ea72))
* Поправил санитаизацию ([b69d765](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/b69d76501ad9a8c0d9d7f252d1e7aa8f0ae8abd9))
* Рефакторинг TSLGLogger ([157d328](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/157d328dbf47f85addae98b0553d4a2bcaa6c6dd))

# [1.34.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.33.0...v1.34.0) (2025-09-30)


### Features

* изменение схемы продуктивизация ([ec76cda](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/ec76cdab2d4a3cec6f4c73dcd68eca7bf510f223))

# [1.33.0](https://git.sfera.inno.local:7999/SUMD/mrms-backend/compare/v1.32.0...v1.33.0) (2025-09-16)


### Features

* add sorting for artefact values by sort_order ([5d83ebf](https://git.sfera.inno.local:7999/SUMD/mrms-backend/commit/5d83ebf314759b014d37b9e9affdcbf0e76d93dd))

# [1.32.0](https://git.sfera.inno.local/sumd/mrms-backend/compare/v1.31.0...v1.32.0) (2025-09-08)


### Features

* add developing_model_reason artefact ID mappings and update merge strategies ([4b777e2](https://git.sfera.inno.local/sumd/mrms-backend/commit/4b777e2d6413215a1652dfb4609ebc63516f9525))
* enhance artefact-realizations API to support historical data retrieval ([c1cbf52](https://git.sfera.inno.local/sumd/mrms-backend/commit/c1cbf52b0f73056f3f56760cfc781eed98537132))

# [1.31.0](https://git.sfera.inno.local/sumd/mrms-backend/compare/v1.30.0...v1.31.0) (2025-09-01)


### Bug Fixes

* исправил добавленные даты в выгрузку delt ([a14a4e4](https://git.sfera.inno.local/sumd/mrms-backend/commit/a14a4e4e3bbe7a4ce26b0ed15e8f401e169a5ddf))


### Features

* добавлены атрибты в выгрузку delt и переименование на past ([9d61134](https://git.sfera.inno.local/sumd/mrms-backend/commit/9d611348fa57de59fe210e730fb1b9c2a3291125))
* исправлена логика расчета delt-ы ([6f8ba90](https://git.sfera.inno.local/sumd/mrms-backend/commit/6f8ba902ded4277a6e3a61d3c92ddf524c9470b3))
* исправление выгрузки метрики моделей с финальным статусом ([2e079f2](https://git.sfera.inno.local/sumd/mrms-backend/commit/2e079f2a13c426124746791c10981eeed6b88c83))
* логика прироста для моделей с финальным статусом ([e70fa5e](https://git.sfera.inno.local/sumd/mrms-backend/commit/e70fa5e71c068123f6f0517a13722dc3e5a36425))

# [1.30.0](https://git.sfera.inno.local/sumd/mrms-backend/compare/v1.29.1...v1.30.0) (2025-08-21)


### Features

* add ModelMergeService for artefacts merging logic ([9f27d65](https://git.sfera.inno.local/sumd/mrms-backend/commit/9f27d656e3d950237e554d332a7c9a4059a6ba36))
* add service and controller for managing artefact realizations ([ad5bb59](https://git.sfera.inno.local/sumd/mrms-backend/commit/ad5bb59c44e334147af394d647fa219a264cf5a3))
* implement ModelMergePrefetchService for optimized artefact merging ([cc7d4d6](https://git.sfera.inno.local/sumd/mrms-backend/commit/cc7d4d686e96905a58f6225c78009959065c350b))
* introduce service for default artefact values on model creation ([bde4312](https://git.sfera.inno.local/sumd/mrms-backend/commit/bde4312989a3e12f5a5677dc391a05143f246c5a))

## [1.29.1](https://git.sfera.inno.local/sumd/mrms-backend/compare/v1.29.0...v1.29.1) (2025-08-12)


### Bug Fixes

* удалил кеш ([9229724](https://git.sfera.inno.local/sumd/mrms-backend/commit/92297241a3925cd60cbde9fe9e7d369ebe814499))

# [1.29.0](https://git.sfera.inno.local/sumd/mrms-backend/compare/v1.28.0...v1.29.0) (2025-08-11)


### Bug Fixes

* добавил отрицательные значения для delt, исправил логику delt для виджетов модели на мониторинге и кол-во моделей, выведенных из эксп., добавил фильтрацию для метрик на ошибку заведения ([e855de7](https://git.sfera.inno.local/sumd/mrms-backend/commit/e855de73139d7b21475bc64c8ca2430fee7bfe0b))
* отключил кеш ([90473c2](https://git.sfera.inno.local/sumd/mrms-backend/commit/90473c220038387147bed7eb94e9381bb18698d5))
* пофиксл баг по виджету динамика моделей с фин статусом ([10abc6e](https://git.sfera.inno.local/sumd/mrms-backend/commit/10abc6ef713aaef8f7509d1b79e4cb54e42a04e2))
* сделана новая логика фильтрации метрки на ошибку заведения и ожидает удаления ([01cb373](https://git.sfera.inno.local/sumd/mrms-backend/commit/01cb3733ae4963eb2113f62e0ee5e5ce5ac887c8))


### Features

* правки по виджету распределение и транзит состояния ([26c239b](https://git.sfera.inno.local/sumd/mrms-backend/commit/26c239bbb07a57829ec5da168e4f0b6e13fa0b8c))
* приросты в виджете модели с финальным статусом ([e081aec](https://git.sfera.inno.local/sumd/mrms-backend/commit/e081aecbe53a56e36e68dda79e902856b6330212))
* приросты в виджете модели с финальным статусом ([40a9837](https://git.sfera.inno.local/sumd/mrms-backend/commit/40a983713662d549f0f42a1062c708c6026b8a11))

# [1.28.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.27.0...v1.28.0) (2025-08-05)


### Features

* дашборды и доработка определения статусов ([95062bf](https://git.sfera.inno.local/SUMD/mrms-backend/commit/95062bf8eb31977eec5a3e8a21c44a9eaa6bf0a9))

# [1.27.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.26.3...v1.27.0) (2025-08-04)


### Features

* новая логика прироста + выгрзука ([f9a2388](https://git.sfera.inno.local/SUMD/mrms-backend/commit/f9a2388e7bf5bb06e1ffc2bcc380332da87a5067))

## [1.26.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.26.1...v1.26.2) (2025-07-28)


### Bug Fixes

* исправил логику дублирования модели в динамике моделей с фин статусом ([75bdab1](https://git.sfera.inno.local/SUMD/mrms-backend/commit/75bdab14a0932edf09753377c6ad913b4ba50533))

## [1.26.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.26.0...v1.26.1) (2025-07-23)


### Bug Fixes

* final-status-by-month-metric ([4dcf095](https://git.sfera.inno.local/SUMD/mrms-backend/commit/4dcf095c4a953efa747f0f219d8c0085a5e5eb25))

## [1.25.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.25.0...v1.25.1) (2025-05-30)


### Bug Fixes

* фикс end date - 5 дней ([2b55436](https://git.sfera.inno.local/SUMD/mrms-backend/commit/2b55436a8e84c6f72e8f968e080045a6fe9ee1a3))

# [1.25.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.24.0...v1.25.0) (2025-05-29)


### Features

* кол-во моделей которые не продвигаются больше 5 дней ([2690e86](https://git.sfera.inno.local/SUMD/mrms-backend/commit/2690e86921a4f11cf308d4fcf48664360f541e34))

# [1.24.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.23.1...v1.24.0) (2025-05-26)


### Features

* метрика - активные задачи пользователей ([ea3a79f](https://git.sfera.inno.local/SUMD/mrms-backend/commit/ea3a79f6e840be7a14483c21e0c273b7fb26b27b))

## [1.23.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.23.0...v1.23.1) (2025-05-20)


### Bug Fixes

* исправлена логика формирования на основе bmpn_inctance_id ([15513de](https://git.sfera.inno.local/SUMD/mrms-backend/commit/15513dea5cfea2c544f2e49a98b9989e5313026d))

# [1.23.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.22.0...v1.23.0) (2025-05-19)


### Features

* получение активных задач пользователей ([9b721bc](https://git.sfera.inno.local/SUMD/mrms-backend/commit/9b721bc878f5ae5b3cd9c86be74525caf11dfe5d))

# [1.22.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.21.0...v1.22.0) (2025-05-13)


### Features

* add SSL connection for data bases ([fab7b1f](https://git.sfera.inno.local/SUMD/mrms-backend/commit/fab7b1fe3bc04cd7d5283fd902e6278d0ce4874c))

# [1.21.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.20.2...v1.21.0) (2025-04-29)


### Features

* export excel row data metrics aggregator ([5d5d008](https://git.sfera.inno.local/SUMD/mrms-backend/commit/5d5d008fe7b94c9faa392b77ef2cbcd4cd2b4dec))
* tasks dashbaords ([deffaac](https://git.sfera.inno.local/SUMD/mrms-backend/commit/deffaac1877008846cfad5838f35fe26ed63de6d))
* tasks dashbaords ([47da101](https://git.sfera.inno.local/SUMD/mrms-backend/commit/47da1010667bcb2bd8135795c3a8020d1dc4b058))

## [1.20.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.20.1...v1.20.2) (2025-04-24)


### Bug Fixes

* add check artefactsForUpdate length ([353efe6](https://git.sfera.inno.local/SUMD/mrms-backend/commit/353efe60cc5555f48509acd8a4cb251baa8c7cf8))
* set model_id for artefact when creating a model ([0e8dec4](https://git.sfera.inno.local/SUMD/mrms-backend/commit/0e8dec405c0e4048dbfe55ac647e4fa60f65f265))
* update model_id for artefact when creating a model ([17a1bbf](https://git.sfera.inno.local/SUMD/mrms-backend/commit/17a1bbffe5ffcbef2af74de5d597f1cd0686da59))
* update model_id for artefact when creating a model ([df2bd66](https://git.sfera.inno.local/SUMD/mrms-backend/commit/df2bd6637ab28b8c84470f2095bb2ad68a5828bb))

## [1.20.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.20.0...v1.20.1) (2025-04-21)


### Bug Fixes

* add ignoreModeFilter for getModels request ([eac0567](https://git.sfera.inno.local/SUMD/mrms-backend/commit/eac0567832102b8e68fde5b6aff9ae17a405e48c))

# [1.20.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.19.0...v1.20.0) (2025-04-11)


### Features

* improve filter model by mode ([5222462](https://git.sfera.inno.local/SUMD/mrms-backend/commit/52224620ae7bc135c24b45abbc85d8452112dd47))

# [1.19.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.18.1...v1.19.0) (2025-04-10)


### Features

* add dto model transform ([5594dc4](https://git.sfera.inno.local/SUMD/mrms-backend/commit/5594dc4c598c1069b6ea88a6960fddde5adc6709))
* add filter for archived models ([b6a82f4](https://git.sfera.inno.local/SUMD/mrms-backend/commit/b6a82f480dac4f90f0cff60b141a986b362291b2))
* add sorting for filter templates ([89372bf](https://git.sfera.inno.local/SUMD/mrms-backend/commit/89372bf674ee99ab2ed8f6d4c372f2f2e82c7b6c))
* improve filter model by mode ([7b18246](https://git.sfera.inno.local/SUMD/mrms-backend/commit/7b18246d62b39ddc0ae6911c2cc0e2a660b2dcf1))
* improve filter template sorting by pin, id and ownership ([59f8e22](https://git.sfera.inno.local/SUMD/mrms-backend/commit/59f8e228c725b1e7b95dde62a459897875806b15))
* new attributes ([b1b9f44](https://git.sfera.inno.local/SUMD/mrms-backend/commit/b1b9f442c16b36c4209a8a69a14e168d7d226bb5))

## [1.18.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.18.0...v1.18.1) (2025-04-04)


### Bug Fixes

* editing previous quarter in previous year ([ae2619d](https://git.sfera.inno.local/SUMD/mrms-backend/commit/ae2619de94e4a5842798157eba0890bc8907a158))

# [1.18.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.17.0...v1.18.0) (2025-03-28)


### Features

* **docker:** up version ([47ef1d3](https://git.sfera.inno.local/SUMD/mrms-backend/commit/47ef1d3ab27c73e6f916f735ef24c01d1e1ad4c2))

# [1.17.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.16.4...v1.17.0) (2025-03-21)


### Features

* **dockerfile:** up version ([83c5a78](https://git.sfera.inno.local/SUMD/mrms-backend/commit/83c5a78fbc085559668fca2cc1bf723796dc9122))

## [1.16.4](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.16.3...v1.16.4) (2025-03-21)


### Bug Fixes

* exclude error in metrics api ([865a399](https://git.sfera.inno.local/SUMD/mrms-backend/commit/865a3991a748c0d373256987af3dcb59af1e607b))

## [1.16.3](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.16.2...v1.16.3) (2025-03-20)


### Bug Fixes

* add console log for mrm metrics ([3ba08bc](https://git.sfera.inno.local/SUMD/mrms-backend/commit/3ba08bcd7ccda8c79435f84484471a785f0cecdb))

## [1.16.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.16.1...v1.16.2) (2025-03-17)


### Bug Fixes

* can edit allocation ([dd64280](https://git.sfera.inno.local/SUMD/mrms-backend/commit/dd642801d13eea15ddd580c66cb73ed24efbffd5))
* mrm metric ([17d937f](https://git.sfera.inno.local/SUMD/mrms-backend/commit/17d937f3311ab75cb47d96fb60955247bb7f301b))

## [1.16.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.16.0...v1.16.1) (2025-03-13)


### Bug Fixes

* metrics final status ([5bef4f6](https://git.sfera.inno.local/SUMD/mrms-backend/commit/5bef4f600ed8e3b7b44982d0a9add1fce48c3e67))

# [1.16.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.15.1...v1.16.0) (2025-03-10)


### Features

* allocation q4 ([d8161b8](https://git.sfera.inno.local/SUMD/mrms-backend/commit/d8161b860b94e3337c639b0b6629bb7ffd5a6267))

## [1.15.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.15.0...v1.15.1) (2025-02-28)


### Bug Fixes

* can edit allocation ([b850c48](https://git.sfera.inno.local/SUMD/mrms-backend/commit/b850c48de8c65bba3026c7c4d37420b17ab10034))
* can edit allocation ([072e32f](https://git.sfera.inno.local/SUMD/mrms-backend/commit/072e32fa997fbb69c798505653c7f5909bb0b7db))
* can edit allocation ([358c838](https://git.sfera.inno.local/SUMD/mrms-backend/commit/358c838604a24925b3d70f336772a0dd1bea4899))

# [1.15.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.14.0...v1.15.0) (2025-02-26)


### Bug Fixes

* add artefact id 905 in sum ([c109601](https://git.sfera.inno.local/SUMD/mrms-backend/commit/c109601fd7542600d39d6a5fd2a899195b277ffd))
* get model history ([2357fe2](https://git.sfera.inno.local/SUMD/mrms-backend/commit/2357fe2d36f062d7b2076cba8f765c1302ec288c))
* model desc from automl ([783d6e7](https://git.sfera.inno.local/SUMD/mrms-backend/commit/783d6e701b18a181d431116f236c382f627d1314))


### Features

* artefact model desc ([86699e7](https://git.sfera.inno.local/SUMD/mrms-backend/commit/86699e71f34a00d0a1ea468a7b509e28e19a50e8))

# [1.14.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.5...v1.14.0) (2025-02-21)


### Features

* add creation surrogate model ([7c4ef3c](https://git.sfera.inno.local/SUMD/mrms-backend/commit/7c4ef3cfce91855373b38f0b7d71270da604fddf))

## [1.13.5](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.4...v1.13.5) (2025-02-19)


### Bug Fixes

* delete console.log ([2591718](https://git.sfera.inno.local/SUMD/mrms-backend/commit/2591718ec6841337231a96d3f01db54e14f2125d))

## [1.13.4](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.3...v1.13.4) (2025-02-19)


### Bug Fixes

* add console.log ([89cd2f4](https://git.sfera.inno.local/SUMD/mrms-backend/commit/89cd2f4f6d7f4b76125b6ab9a765767bde085e11))

## [1.13.3](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.2...v1.13.3) (2025-02-19)

## [1.13.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.1...v1.13.2) (2025-02-19)


### Bug Fixes

* query tasks ([5df23de](https://git.sfera.inno.local/SUMD/mrms-backend/commit/5df23de8ca445a9c52c983a21ff9ed18489501b0))

## [1.13.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.13.0...v1.13.1) (2025-02-18)


### Bug Fixes

* query tasks ([10a4ec1](https://git.sfera.inno.local/SUMD/mrms-backend/commit/10a4ec1c51888183679ee5c70851377d3e162024))
* query tasks ([13404d6](https://git.sfera.inno.local/SUMD/mrms-backend/commit/13404d6286ba69c245f683aaebbee48a74d9ec2f))
* query tasks ([1aeab50](https://git.sfera.inno.local/SUMD/mrms-backend/commit/1aeab50a302d9f0387f564def85c363caff8c286))

# [1.13.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.12.1...v1.13.0) (2025-02-17)


### Bug Fixes

* query tasks ([c62d51d](https://git.sfera.inno.local/SUMD/mrms-backend/commit/c62d51d841b861a421b5b1810d87803890528b91))


### Features

* can edit artefact ([7f10037](https://git.sfera.inno.local/SUMD/mrms-backend/commit/7f100379ff747dea75c6871b15240b44280bd309))

## [1.12.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.12.0...v1.12.1) (2025-02-12)


### Bug Fixes

* update business customer customer department mapping ([cf491e3](https://git.sfera.inno.local/SUMD/mrms-backend/commit/cf491e3f5a2b94c6785185fc6952004ca03b6938))

# [1.12.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.11.2...v1.12.0) (2025-02-07)


### Features

* add model allocation factory ([d176017](https://git.sfera.inno.local/SUMD/mrms-backend/commit/d1760174d030adb64a00196bc0f583f7cffaf3a1))

## [1.11.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.11.1...v1.11.2) (2025-02-05)

# [1.11.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.10.1...v1.11.0) (2025-01-27)


### Features

* dashboards task ([2fb146e](https://git.sfera.inno.local/SUMD/mrms-backend/commit/2fb146ed1e54495e0cb6fb22dc680302cd1c9527))
* dashboards task ([23ebbd3](https://git.sfera.inno.local/SUMD/mrms-backend/commit/23ebbd3591cb21665fafb97b2e3de96101f38506))
* dashboards_tasks ([415d337](https://git.sfera.inno.local/SUMD/mrms-backend/commit/415d337ce111f612fe291ff54587d46080f014ba))
* dashboards_tasks ([c4ad0a7](https://git.sfera.inno.local/SUMD/mrms-backend/commit/c4ad0a7546deb11c515ef6500f38da262c9e7d50))

## [1.10.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.10.0...v1.10.1) (2024-12-24)

# [1.10.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.9.0...v1.10.0) (2024-12-24)


### Features

* delete model ([15760e8](https://git.sfera.inno.local/SUMD/mrms-backend/commit/15760e89d4d3a529260a29111f34ed721c61de6f))
* determine lifecycle stages ([552b34f](https://git.sfera.inno.local/SUMD/mrms-backend/commit/552b34fd8352d1b371afc89cc7f322a4a8f98c4b))

# [1.9.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.8.4...v1.9.0) (2024-12-12)


### Features

* up proj version ([e741c0a](https://git.sfera.inno.local/SUMD/mrms-backend/commit/e741c0a8048350374b1a8b731a2149aaddc30b15))

## [1.8.4](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.8.3...v1.8.4) (2024-12-11)

## [1.8.3](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.8.2...v1.8.3) (2024-12-09)

## [1.8.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.8.1...v1.8.2) (2024-12-09)

## [1.8.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.8.0...v1.8.1) (2024-12-09)

# [1.8.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.7.1...v1.8.0) (2024-12-09)


### Bug Fixes

* Revert package-lock.json ([0d33b80](https://git.sfera.inno.local/SUMD/mrms-backend/commit/0d33b8051726692767e9d118a0a50fb7ffd714dd))


### Features

* determine lifecycle stages ([4cfbf9d](https://git.sfera.inno.local/SUMD/mrms-backend/commit/4cfbf9dade4ce19a9167f3b26789bde8b8ec73ff))
* determine lifecycle stages ([577f492](https://git.sfera.inno.local/SUMD/mrms-backend/commit/577f492d4af30d1874b0446d1387915a8f84c2ac))

## [1.7.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.7.0...v1.7.1) (2024-12-05)

# [1.7.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.6.4...v1.7.0) (2024-12-04)


### Features

* creator update model ([7d5a1e5](https://git.sfera.inno.local/SUMD/mrms-backend/commit/7d5a1e5e15f48e06e6d3dcf08334256899a985de))
* delete model ([0400d47](https://git.sfera.inno.local/SUMD/mrms-backend/commit/0400d474e229bfa1896b264ddd9ac38d7eee9388))
* delete model ([8212cac](https://git.sfera.inno.local/SUMD/mrms-backend/commit/8212cac18b11e4a42172ab27c8705925df02b74b))
* delete_model / add artefacts ([0edb241](https://git.sfera.inno.local/SUMD/mrms-backend/commit/0edb241e533de428cd5e8d47ccdf24772ee63f45))
* update the calculation of camunda task dependent metrics ([1234b02](https://git.sfera.inno.local/SUMD/mrms-backend/commit/1234b021c4f8915bd43f4ac70f6a66682183c200))

## [1.6.4](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.6.3...v1.6.4) (2024-11-28)

## [1.6.3](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.6.2...v1.6.3) (2024-11-25)

## [1.6.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.6.1...v1.6.2) (2024-11-22)

## [1.6.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.6.0...v1.6.1) (2024-11-22)

# [1.6.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.14...v1.6.0) (2024-11-20)


### Features

* major updates for metrics module ([522a056](https://git.sfera.inno.local/SUMD/mrms-backend/commit/522a0562954e4c2a0884cc32752b1ca5a439d276))

## [1.5.14](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.13...v1.5.14) (2024-11-14)

## [1.5.13](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.12...v1.5.13) (2024-11-13)

## [1.5.12](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.11...v1.5.12) (2024-11-12)

## [1.5.11](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.10...v1.5.11) (2024-11-03)

## [1.5.10](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.9...v1.5.10) (2024-11-01)


### Bug Fixes

* Дашборды. Доработана фильтрация по стримам для диаграммы "динамика моделей по стримам" ([c82ec24](https://git.sfera.inno.local/SUMD/mrms-backend/commit/c82ec245af4777e147780b6db099d1526e46d00f))

## [1.5.9](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.8...v1.5.9) (2024-10-30)

## [1.5.8](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.7...v1.5.8) (2024-10-30)

## [1.5.7](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.6...v1.5.7) (2024-10-24)

## [1.5.6](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.5...v1.5.6) (2024-10-22)

## [1.5.5](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.4...v1.5.5) (2024-10-18)


### Bug Fixes

* **metrics:** fix dash fields ([d98fb9a](https://git.sfera.inno.local/SUMD/mrms-backend/commit/d98fb9a530bb5ac2f7511c9a57497f4130d8db0b))

## [1.5.4](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.3...v1.5.4) (2024-10-17)


### Bug Fixes

* **report:** requests to sum db ([7a57755](https://git.sfera.inno.local/SUMD/mrms-backend/commit/7a5775574f26473631fc4206360d1424c692b477))

## [1.5.3](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.2...v1.5.3) (2024-10-15)


### Bug Fixes

* **dashboard:** change logic ([f2d5afa](https://git.sfera.inno.local/SUMD/mrms-backend/commit/f2d5afa17e2a6214f911acfda4262d89de7c263b))

## [1.5.2](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.1...v1.5.2) (2024-10-12)


### Bug Fixes

* **metrics:** add create date to metrics and console logs ([821e1cf](https://git.sfera.inno.local/SUMD/mrms-backend/commit/821e1cfdd4d89e80d04b3eaaed8dbb6478449746))

## [1.5.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.5.0...v1.5.1) (2024-10-12)


### Bug Fixes

* **datetime:** add new datetime formats ([ab4b2dd](https://git.sfera.inno.local/SUMD/mrms-backend/commit/ab4b2dd803c31bb723f692d3b453ef00f6f735c0))

# [1.5.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.4.1...v1.5.0) (2024-10-11)


### Features

* Добавление обработки даты с часовым поясом в parsedDate ([de3b7d7](https://git.sfera.inno.local/SUMD/mrms-backend/commit/de3b7d76e6f46925f0d4e2759c708614ff8f779d))

## [1.4.1](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.4.0...v1.4.1) (2024-10-10)


### Bug Fixes

* Фикс бага - разработанные модели ([5b2b513](https://git.sfera.inno.local/SUMD/mrms-backend/commit/5b2b513314b890704b25d6e04bbb22426539bdf4))

# [1.4.0](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.36...v1.4.0) (2024-10-09)


### Features

* Дашборды. Новое поле date_of_introduction_into_operation. Fix ([235aace](https://git.sfera.inno.local/SUMD/mrms-backend/commit/235aace68fa86a781bf184bdaf39a80a480542e2))

## [1.3.36](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.35...v1.3.36) (2024-10-03)

## [1.3.35](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.34...v1.3.35) (2024-10-03)

## [1.3.34](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.33...v1.3.34) (2024-09-25)

## [1.3.33](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.32...v1.3.33) (2024-09-22)

## [1.3.32](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.31...v1.3.32) (2024-09-18)

## [1.3.31](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.30...v1.3.31) (2024-09-17)

## [1.3.30](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.29...v1.3.30) (2024-09-16)

## [1.3.29](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.28...v1.3.29) (2024-09-16)

## [1.3.28](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.27...v1.3.28) (2024-09-16)

## [1.3.27](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.26...v1.3.27) (2024-09-16)

## [1.3.26](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.25...v1.3.26) (2024-09-13)

## [1.3.25](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.24...v1.3.25) (2024-09-12)

## [1.3.24](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.23...v1.3.24) (2024-09-11)

## [1.3.23](https://git.sfera.inno.local/SUMD/mrms-backend/compare/v1.3.22...v1.3.23) (2024-09-03)

## [1.3.22](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.21...v1.3.22) (2024-07-16)

## [1.3.21](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.20...v1.3.21) (2024-07-15)

## [1.3.20](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.19...v1.3.20) (2024-07-15)

## [1.3.19](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.18...v1.3.19) (2024-06-07)

## [1.3.18](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.17...v1.3.18) (2024-06-07)

## [1.3.17](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.16...v1.3.17) (2024-05-31)

## [1.3.16](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.15...v1.3.16) (2024-05-15)

## [1.3.15](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.14...v1.3.15) (2024-04-26)

## [1.3.14](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.13...v1.3.14) (2024-04-24)

## [1.3.13](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.12...v1.3.13) (2024-04-16)

## [1.3.12](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.11...v1.3.12) (2024-04-01)


### Bug Fixes

* third wave dadm ([3f3cc94](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/3f3cc9435dd99f5fb695dee03c540536dcd3fcc0))

## [1.3.11](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.10...v1.3.11) (2024-03-21)

## [1.3.10](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.9...v1.3.10) (2024-03-18)

## [1.3.9](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.8...v1.3.9) (2024-03-18)

## [1.3.8](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.7...v1.3.8) (2024-03-18)

## [1.3.7](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.6...v1.3.7) (2024-03-18)

## [1.3.6](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.5...v1.3.6) (2024-02-22)

## [1.3.5](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.4...v1.3.5) (2024-01-31)


### Bug Fixes

* fix sum models data ([e47069e](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/e47069eb62a9c7edff020e105fc8a3c928dacb40))

## [1.3.4](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.3...v1.3.4) (2024-01-30)


### Bug Fixes

* fix sum models data ([303834d](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/303834d1ef5d0f39d8a32d8522a73d6434bd0b39))

## [1.3.3](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.2...v1.3.3) (2024-01-25)


### Bug Fixes

* update data and artefacts ([9ac7471](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/9ac747125e8fcde7b7e497c5c1a6e9930ed889a4))
* update data and artefacts ([7f468a9](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/7f468a96b98053b2b0a3701adff279e4d2b26a45))

## [1.3.2](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.1...v1.3.2) (2024-01-24)


### Bug Fixes

* update data and artefacts ([343f2eb](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/343f2ebf1d70b737c663f9be8694b49200d3bfd3))

## [1.3.1](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.3.0...v1.3.1) (2024-01-23)


### Bug Fixes

* add model update date ([0b07d98](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/0b07d98de9c1b557974f21967cc95d73def02253))

# [1.3.0](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.8...v1.3.0) (2024-01-11)


### Features

* merge mrm and sum models ([2b7b327](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/2b7b3275aa6f0dd0ab5f97b793225232e2beded9))

## [1.2.8](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.7...v1.2.8) (2023-12-27)

## [1.2.7](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.6...v1.2.7) (2023-12-26)

## [1.2.6](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.5...v1.2.6) (2023-12-06)


### Bug Fixes

* **liquibase:** end delimiter in migrations ([c08cfb9](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/c08cfb939341cc634650272cfa99bfc09e6c2b76))

## [1.2.5](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.4...v1.2.5) (2023-12-06)


### Bug Fixes

* **liquibase:** move sql scripts for new tables to liquibase folder ([e562efe](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/e562efe7f874a05ad140be8e184efecd82da9dc9))

## [1.2.4](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.3...v1.2.4) (2023-12-04)


### Bug Fixes

* fix modelList ([56a0b10](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/56a0b106f6271c2a2d5907904fc21535b4a628aa))

## [1.2.3](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.2...v1.2.3) (2023-12-04)


### Bug Fixes

* modelList ([0011145](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/0011145b3d8e673f6f6acc7f3e1d03f9230cdb70))

## [1.2.2](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.1...v1.2.2) (2023-12-04)


### Bug Fixes

* dependencies ([4a6a522](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/4a6a52237c9a51568e15fb0e15fa00bd81326777))

## [1.2.1](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.2.0...v1.2.1) (2023-12-03)


### Bug Fixes

* add attr modelList ([675fe79](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/675fe796ee2a73ce8ae97c426665dfafffc8cab1))

# [1.2.0](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.1.3...v1.2.0) (2023-12-03)


### Bug Fixes

* model list sum ([7c36aa5](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/7c36aa593ddfc7ba2400a73fb7ed190b90e0f568))
* **routes:** revert add api prefix ([839d216](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/839d2166b7b21866c8d46a8785f652931900cd3c))


### Features

* init mrm db ([1185069](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/1185069a03e5b099ca19e3ab00e82c85221f4469))

## [1.1.3](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.1.2...v1.1.3) (2023-11-09)


### Bug Fixes

* **routes:** revert add api prefix ([0383113](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/0383113c589de896ab9909bd303c6cc8b75a4233))

## [1.1.2](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.1.1...v1.1.2) (2023-11-07)

## [1.1.1](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.1.0...v1.1.1) (2023-10-27)

# [1.1.0](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.5...v1.1.0) (2023-10-24)


### Features

* **liquibase:** update liquibase migrations ([474be70](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/474be7076f2ec24581d446026c7f8995f589b581))

## [1.0.5](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.4...v1.0.5) (2023-09-20)

## [1.0.4](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.3...v1.0.4) (2023-09-18)

## [1.0.3](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.2...v1.0.3) (2023-09-13)

## [1.0.2](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.1...v1.0.2) (2023-09-13)

## [1.0.1](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/compare/v1.0.0...v1.0.1) (2023-09-12)


### Bug Fixes

* **npm:** change npm package dependencies ([6ccff06](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/6ccff0608764a4dc718a22218511e77f7f3d2059))

# 1.0.0 (2023-06-29)


### Features

* initial commit v1.1 ([5b250cf](https://bitbucket.region.vtb.ru/scm/sumd/mrms-backend/commit/5b250cfaf62b0435dbeba16a6dde1646450cfd99))

Идентификатор версии модели	Идентификатор модели в системе	Версия модели
0002c0a3-bbce-11ec-bac6-0242ac11000d	2449	1
0013539e-d9d5-11eb-8c85-0242ac11000d	1668	5
0013a67e-86ba-11ed-a9f8-0a5801050287	3582	1
00d41ba3-8154-11ed-a9f8-0a5801050287	3544	1
00da3abd-bb12-11ec-bac6-0242ac11000d	2044	3
0117501f-7d4e-11ee-b98a-0a580104034e	6781	2
011b6a58-3e03-11eb-859e-0242ac11000c	1001	1
012cab63-c2e4-11ed-a9f8-0a5801050287	3984	2
015bd0ad-9329-11ed-a9f8-0a5801050287	3641	1
01cf57bb-05ce-11ec-b149-0242ac11000d	1829	1
01edcbeb-883c-11ed-a9f8-0a5801050287	3601	1
02565884-6b42-11ed-a9f8-0a5801050287	2481	3
02884f7e-2930-11ed-bcf6-0a58010403c1	3031	1
02f6836e-c21e-11ec-8343-0242ac11000d	2541	1
031632d6-07fd-11ed-8325-0a580107050e	2847	1
03754f86-4709-11ec-80d2-0242ac11000d	2061	1
047eca87-b133-11ed-a9f8-0a5801050287	3824	1
04b1838c-292e-11ed-bcf6-0a58010403c1	3026	1
04bdbba0-a934-11ed-a9f8-0a5801050287	3747	1
04bdbe9d-ba74-11ed-a9f8-0a5801050287	3909	1
0520be10-5c68-11ee-9d0f-0a5801010611	5841	1
05518d30-cda2-11ed-a97c-0a5801020269	4091	1
05b43932-7f12-11ee-b98a-0a580104034e	4046	2
05b9fa78-5c4f-11ee-9d0f-0a5801010611	5561	1
05dc362b-4bdc-11ee-9d0f-0a5801010611	1762	3
05e12f3c-c8b6-11ed-a97c-0a5801020269	4051	1
061b94b5-05d0-11ec-b149-0242ac11000d	1832	1
063aa0f8-293e-11ed-bcf6-0a58010403c1	2770	2
065ea64c-9055-11ee-9a6d-0a58010403cb	1506	3
06700e85-ba6a-11ed-a9f8-0a5801050287	3901	1
06afc395-7d4d-11ee-b98a-0a580104034e	6781	1
06be4a7c-7097-11ed-a9f8-0a5801050287	3429	1
0737252f-719a-11ed-a9f8-0a5801050287	2772	3
07e6facb-6a96-11ed-a9f8-0a5801050287	3381	1
082b5584-7fb1-11ed-a9f8-0a5801050287	1539	2
082f8fae-cca8-11ed-a97c-0a5801020269	4101	1
0845e930-4930-11ec-80d2-0242ac11000d	2071	1
085a197a-5795-11ee-9d0f-0a5801010611	5201	1
08665faf-197c-11ee-8670-0a5801010376	4581	1
08f15fa7-b692-11ed-a9f8-0a5801050287	3872	1
091d6c66-7093-11ed-a9f8-0a5801050287	3424	1
091f4506-02ba-11ed-8325-0a580107050e	2810	1
093a8500-bf12-11ed-a9f8-0a5801050287	3968	1
09b1896e-747c-11ed-a9f8-0a5801050287	3482	1
0a07d65e-3f2c-11ed-9e5c-0a5801060347	3107	2
0a1e746a-e345-11ed-870d-0a5801030275	4283	1
0a5827fc-4a28-11ed-89eb-0a5801060416	3143	1
0a7829fb-bb14-11ec-bac6-0242ac11000d	2461	1
0a991b26-74b2-11ed-a9f8-0a5801050287	3126	2
0adbd5ac-ce2e-11ed-a97c-0a5801020269	4120	1
0ae7915c-9d29-11eb-8c85-0242ac11000d	1363	1
0b1a46e5-6a9b-11ed-a9f8-0a5801050287	3373	1
0b6e1b4e-f48b-11ed-8670-0a5801010376	4344	1
0bc7b5a2-ab89-11ed-a9f8-0a5801050287	3761	1
0becf25e-b942-11eb-8c85-0242ac11000d	1530	1
0c093b7d-359a-11ec-80d2-0242ac11000d	2004	1
0c0ccab2-b24e-11eb-8c85-0242ac11000d	1489	1
0c212534-9056-11ee-9a6d-0a58010403cb	1503	3
0c47fc00-30b5-11eb-9480-0242ac120002	329	1
0c5f0280-cab0-11eb-8c85-0242ac11000d	1607	1
0cfb278f-c823-11ed-a97c-0a5801020269	4050	1
0d874f3e-264e-11ee-8670-0a5801010376	4626	1
0dc3d10c-0d9c-11ee-8670-0a5801010376	4504	1
0dcc1f36-556d-11ec-80d2-0242ac11000d	2105	1
0e21a9c4-b81e-11ed-a9f8-0a5801050287	3888	1
0e4d76a4-3126-11ee-9d0f-0a5801010611	4642	1
0e9a9efe-c408-11ed-a9f8-0a5801050287	3985	1
0eb9fe8e-4bdd-11ee-9d0f-0a5801010611	2070	2
0ebc8e47-05cf-11ec-b149-0242ac11000d	1831	1
0f07867a-7096-11ed-a9f8-0a5801050287	3441	1
0f4379e3-7fb2-11ed-a9f8-0a5801050287	1505	2
0fe12ac1-d82f-11ec-aca9-0a58010006b2	2707	1
10d22c72-8049-11ec-8b2f-0242ac11000d	2188	1
10e8ec2b-1ad1-11ec-b149-0242ac11000d	1929	1
10fdd7b9-601e-11ed-a9f8-0a5801050287	3284	1
11182134-bf0c-11ed-a9f8-0a5801050287	3964	1
113653de-e421-11ed-870d-0a5801030275	4284	1
1178b031-bbf0-11ec-bac6-0242ac11000d	1828	2
11d385d5-d820-11eb-8c85-0242ac11000d	1662	1
11dfc528-cd2e-11ec-8343-0242ac11000d	2601	1
1287e8f1-b79c-11eb-8c85-0242ac11000d	1522	1
12d5435c-6a99-11ed-a9f8-0a5801050287	3369	1
13036d22-359a-11ec-80d2-0242ac11000d	2005	1
133f7a21-c21d-11ec-8343-0242ac11000d	2521	1
13466482-3a6d-11ed-9e5c-0a5801060347	2188	2
1355d5ae-85c0-11ec-bac6-0242ac11000d	2204	1
13645a75-c48d-11ed-a97c-0a5801020269	4004	1
137cf9b4-40bc-11ed-9e5c-0a5801060347	3125	1
1384c9cb-a605-11ed-a9f8-0a5801050287	3701	1
13bac609-bbcd-11ec-bac6-0242ac11000d	2448	1
13fad53a-b132-11ed-a9f8-0a5801050287	3819	1
1464bc22-7fa9-11ed-a9f8-0a5801050287	1482	2
1485551a-7faf-11ed-a9f8-0a5801050287	1490	2
14864b28-5c6d-11ee-9d0f-0a5801010611	6001	1
14d9f1a2-b24f-11eb-8c85-0242ac11000d	1491	1
14ddd883-f97b-11ed-8670-0a5801010376	1624	3
14de8175-361d-11eb-9480-0242ac120002	332	1
14e88d90-56a5-11ec-80d2-0242ac11000d	2113	1
1546f97b-d832-11ec-aca9-0a58010006b2	2708	1
15c782e0-ba75-11ed-a9f8-0a5801050287	3920	1
1602d047-ff7d-11eb-b149-0242ac11000d	1807	1
16154276-b336-11eb-8c85-0242ac11000d	1510	1
1694cde6-3596-11ec-80d2-0242ac11000d	2001	1
16971c98-ae5f-11eb-8c85-0242ac11000d	1461	1
16ade23a-5641-11ec-80d2-0242ac11000d	2111	1
16e50490-6e5f-11ee-9d0f-0a5801010611	1828	6
171f969a-3efc-11ed-9e5c-0a5801060347	3103	1
1738cd4c-8045-11ec-8b2f-0242ac11000d	2185	1
175e656a-74b8-11ed-a9f8-0a5801050287	3500	1
1826d5fd-c216-11ec-8343-0242ac11000d	2401	2
186dfabb-3596-11ec-80d2-0242ac11000d	2002	1
1882ff50-dd00-11ed-8442-0a5801040253	4201	1
18dc6962-6bc9-11ed-a9f8-0a5801050287	3405	1
19b131a6-d2c0-11ed-a97c-0a5801020269	4182	1
1a8b63a0-bc33-11ed-a9f8-0a5801050287	3942	1
1afcef1a-b1ee-11ed-a9f8-0a5801050287	3838	1
1b297fb7-557d-11ec-80d2-0242ac11000d	2108	1
1bc8b214-154f-11ec-b149-0242ac11000d	1882	1
1bd93119-bbeb-11ec-bac6-0242ac11000d	2484	1
1bfa9860-d825-11ec-aca9-0a58010006b2	2704	1
1c4157a5-c1f3-11eb-8c85-0242ac11000d	1582	1
1c45ee6c-8040-11ec-8b2f-0242ac11000d	2183	1
1c6eaba8-292f-11ed-bcf6-0a58010403c1	3028	1
1c733b9d-b041-11ed-a9f8-0a5801050287	3801	1
1c73f244-7092-11ed-a9f8-0a5801050287	3421	1
1cc83019-413b-11ec-80d2-0242ac11000d	2044	1
1cd2c1a9-6014-11ed-a9f8-0a5801050287	3104	2
1cfecca0-5920-11ee-9d0f-0a5801010611	5261	1
1d1f8da6-c21d-11ec-8343-0242ac11000d	2522	1
1d4c0144-b745-11ed-a9f8-0a5801050287	3886	1
1ddaa507-971c-11ed-a9f8-0a5801050287	3663	1
1ddc3b4d-ae6e-11eb-8c85-0242ac11000d	1462	1
1df023fa-40a2-11ed-9e5c-0a5801060347	3124	1
1e6cb214-5c46-11ee-9d0f-0a5801010611	5421	1
1e9639e4-b694-11ed-a9f8-0a5801050287	3881	1
1ec5a694-6597-11ed-a9f8-0a5801050287	3343	1
1eca2fa4-883e-11ed-a9f8-0a5801050287	3622	1
1ef1d851-601c-11ed-a9f8-0a5801050287	3282	1
1f155346-807a-11ed-a9f8-0a5801050287	3543	1
1f1bf881-b584-11ec-bac6-0242ac11000d	2422	1
1f5ec3da-10b2-11ec-b149-0242ac11000d	1867	1
1f6a6b8f-cda1-11ed-a97c-0a5801020269	4111	1
1f6f1b90-02b3-11ed-8325-0a580107050e	2805	1
1f8990b9-07fe-11ed-8325-0a580107050e	2861	1
1f9fb09a-5b6f-11ed-89eb-0a5801060416	3242	1
1fb4f976-ba74-11ed-a9f8-0a5801050287	3910	1
1fdb8683-1f83-11ec-b149-0242ac11000d	1943	1
1ffbdc34-292d-11ed-bcf6-0a58010403c1	3024	1
20283001-b045-11ed-a9f8-0a5801050287	3813	1
20408bf2-dd01-11ed-8442-0a5801040253	4202	1
20664fc8-2928-11ed-bcf6-0a58010403c1	2766	2
209dab73-3d17-11ee-9d0f-0a5801010611	4701	1
20ae2f11-1788-11ec-b149-0242ac11000d	1902	1
20dcccc4-b1ed-11ed-a9f8-0a5801050287	3832	1
20e355b6-fd3b-11ec-8325-0a580107050e	2783	1
21229252-b255-11eb-8c85-0242ac11000d	1501	1
215096ea-b4c1-11ec-bac6-0242ac11000d	2404	1
21c17f05-389e-11ec-80d2-0242ac11000d	2012	1
220b7f41-b97e-11ed-a9f8-0a5801050287	3891	1
2219e415-3c01-11ee-9d0f-0a5801010611	4681	1
223cf4fe-40bd-11ed-9e5c-0a5801060347	3128	1
22a23e02-9ded-11eb-8c85-0242ac11000d	1384	1
22e0b12d-17b6-11ec-b149-0242ac11000d	1904	1
23295e76-b4d5-11ec-bac6-0242ac11000d	2406	1
234c9fbc-74b5-11ed-a9f8-0a5801050287	3494	1
23ab63df-bbcc-11ec-bac6-0242ac11000d	2445	1
23ac2048-2932-11ed-bcf6-0a58010403c1	3032	1
23b979e3-30af-11eb-9480-0242ac120002	328	1
23f40720-5581-11ec-80d2-0242ac11000d	2109	1
24462eaf-d2b7-11ec-aca9-0a58010006b2	2624	1
24595ef8-6020-11ed-a9f8-0a5801050287	3286	1
24616c05-b4d9-11ec-bac6-0242ac11000d	2407	1
247342fb-26a7-11ec-80d2-0242ac11000d	1961	1
24ea3f5c-c800-11ed-a97c-0a5801020269	4046	1
24fa201f-b044-11ed-a9f8-0a5801050287	3807	1
25149ea0-b133-11ed-a9f8-0a5801050287	3825	1
2583a736-b670-11ec-bac6-0242ac11000d	2410	1
25e8fb87-bbd0-11ec-bac6-0242ac11000d	2453	1
260b56b8-c5e6-11ec-8343-0242ac11000d	2561	1
2619f506-85b6-11ec-bac6-0242ac11000d	2202	1
2635b2a7-5c4b-11ee-9d0f-0a5801010611	5501	1
269e493c-d2be-11ed-a97c-0a5801020269	4181	1
26c91cf6-b93d-11eb-8c85-0242ac11000d	1526	1
27864a35-757c-11ed-a9f8-0a5801050287	3505	1
27ac1e42-601e-11ed-a9f8-0a5801050287	3262	1
27d0c603-b691-11ed-a9f8-0a5801050287	3864	1
285ce54b-ce2d-11ed-a97c-0a5801020269	4118	1
2913cc6a-d1f8-11eb-8c85-0242ac11000d	1642	1
295d8f2d-cd6d-11ed-a97c-0a5801020269	3887	2
2968fdc2-48ae-11ee-9d0f-0a5801010611	5141	1
296f1fa1-bbd1-11ec-bac6-0242ac11000d	2456	1
2a10c678-cd55-11ed-a97c-0a5801020269	4105	1
2a3e7238-d833-11ec-aca9-0a58010006b2	2709	1
2ac4a77f-211a-11ec-80d2-0242ac11000d	1945	1
2ac67b36-1088-11ec-b149-0242ac11000d	1863	1
2ad5f872-8d2b-11ee-9a6d-0a58010403cb	7021	1
2b017b30-db40-11ec-aca9-0a58010006b2	2721	1
2b3002f9-ba75-11ed-a9f8-0a5801050287	3921	1
2b67b485-d9d5-11eb-8c85-0242ac11000d	1668	6
2b9359fe-ba6a-11ed-a9f8-0a5801050287	3902	1
2c485322-5c6a-11ee-9d0f-0a5801010611	5901	1
2c65542b-a1db-11eb-8c85-0242ac11000d	1408	1
2c78044b-6a64-11ed-a9f8-0a5801050287	3362	1
2c99744e-3c18-11ee-9d0f-0a5801010611	4682	1
2d03d50a-60bb-11ed-a9f8-0a5801050287	3264	1
2d4d16e2-7fad-11ed-a9f8-0a5801050287	1492	2
2d537ba2-1039-11ee-8670-0a5801010376	4524	1
2d9805b2-74ba-11ed-a9f8-0a5801050287	3521	1
2dcc9378-a882-11ed-a9f8-0a5801050287	3722	1
2df9ca50-b743-11ed-a9f8-0a5801050287	3882	1
2dffcbcb-cca2-11ed-a97c-0a5801020269	4081	1
2e2ce643-bbe2-11ec-bac6-0242ac11000d	2459	1
2e5c64a0-b93e-11eb-8c85-0242ac11000d	1527	1
2ee0e226-7fa3-11ed-a9f8-0a5801050287	1484	2
2f02bcf4-3efd-11ed-9e5c-0a5801060347	3106	1
2f05864d-556d-11ec-80d2-0242ac11000d	2106	1
2f5b68a6-85e8-11ed-a9f8-0a5801050287	3581	1
2f8390b0-ba73-11ed-a9f8-0a5801050287	3904	1
2f9f704b-5c6e-11ee-9d0f-0a5801010611	6041	1
303f260f-61df-11ee-9d0f-0a5801010611	1540	3
30844b09-3d8e-11ed-9e5c-0a5801060347	1407	3
30dfe138-d9d2-11eb-8c85-0242ac11000d	1667	4
30f4eb1e-c246-11ed-a9f8-0a5801050287	2281	2
30f611fb-349b-11eb-9480-0242ac120002	331	1
3153b0fb-167f-11ee-8670-0a5801010376	4543	1
3173989a-2840-11ec-80d2-0242ac11000d	1962	1
3185a215-a1c6-11eb-8c85-0242ac11000d	1403	1
319ade1a-d2e5-11ed-a97c-0a5801020269	4183	1
31de773b-1aad-11ec-b149-0242ac11000d	1923	1
321adfcf-05c9-11ec-b149-0242ac11000d	1823	1
321c5331-9d30-11eb-8c85-0242ac11000d	1365	1
3241a235-2909-11ed-bcf6-0a58010403c1	1402	3
32695890-fb42-11eb-b149-0242ac11000d	1781	1
3274b404-02ad-11ed-8325-0a580107050e	2801	1
32a38d05-9258-11ed-a9f8-0a5801050287	1543	2
332cbb31-413e-11ec-80d2-0242ac11000d	2046	1
3391d97d-b95f-11eb-8c85-0242ac11000d	1540	1
3399c533-b132-11ed-a9f8-0a5801050287	3820	1
339b6638-5c5d-11ee-9d0f-0a5801010611	5781	1
3425c426-3f2a-11ed-9e5c-0a5801060347	2483	2
342a1c70-33c9-11eb-9480-0242ac120002	330	1
34526c9c-fd3a-11ec-8325-0a580107050e	2782	1
34926f36-ce2f-11ed-a97c-0a5801020269	4097	1
34bbaf1d-7fa5-11ed-a9f8-0a5801050287	1481	2
34bfa5c4-70e5-11ed-a9f8-0a5801050287	3431	1
34f8da04-6cce-11ed-a9f8-0a5801050287	3389	1
351f98c3-6e7b-11ee-9d0f-0a5801010611	6521	1
355cb9de-5c5c-11ee-9d0f-0a5801010611	5761	1
3625a0b3-07f9-11ed-8325-0a580107050e	2845	1
36345eca-c7f5-11ed-a97c-0a5801020269	4044	1
364141e3-e431-11ed-870d-0a5801030275	4287	1
368799cb-7968-11ee-b98a-0a580104034e	2301	3
36ef1a04-312e-11ee-9d0f-0a5801010611	3887	3
36ff2664-6b45-11ed-a9f8-0a5801050287	3404	1
37135227-72db-11ec-80d2-0242ac11000d	2141	1
373bd01a-b24b-11eb-8c85-0242ac11000d	1486	1
37822ad8-b744-11ed-a9f8-0a5801050287	3884	1
378832be-c244-11ec-8343-0242ac11000d	2522	2
37b41156-3a6c-11ed-9e5c-0a5801060347	1904	2
37d61afa-7fb5-11ed-a9f8-0a5801050287	3541	1
383ecb3e-d82d-11ec-aca9-0a58010006b2	2705	2
38d75e9e-1700-11ec-b149-0242ac11000d	1901	1
3923eb1d-6b34-11ed-a9f8-0a5801050287	1904	3
394a5576-3ae4-11ec-80d2-0242ac11000d	2021	1
39622c05-723d-11ed-a9f8-0a5801050287	3462	1
399bb8bf-0beb-11ed-8325-0a580107050e	2881	1
39c8d44c-1a1d-11ed-bcf6-0a58010403c1	2941	1
39c9616d-1abe-11ec-b149-0242ac11000d	1926	1
3a008c18-2580-11ee-8670-0a5801010376	4625	1
3a4408c2-34dc-11ed-9e5c-0a5801060347	2450	2
3a6ce20a-b81d-11ed-a9f8-0a5801050287	3887	1
3ab32684-b043-11ed-a9f8-0a5801050287	3804	1
3ab91482-067d-11ed-8325-0a580107050e	2842	1
3acd961a-7144-11ed-a9f8-0a5801050287	3433	1
3ad5e0e0-aecc-11ed-a9f8-0a5801050287	3781	1
3b986980-292b-11ed-bcf6-0a58010403c1	3023	1
3c097a08-883d-11ed-a9f8-0a5801050287	3603	1
3c4bcebc-4a30-11ed-89eb-0a5801060416	2044	5
3cc2b9a1-5641-11ec-80d2-0242ac11000d	2112	1
3cca1ec5-6395-11ee-9d0f-0a5801010611	6361	1
3d43880d-7094-11ed-a9f8-0a5801050287	3424	2
3d453a90-be58-11ed-a9f8-0a5801050287	3961	1
3d755bf6-8046-11ec-8b2f-0242ac11000d	2186	1
3d8325cd-d9cd-11eb-8c85-0242ac11000d	1666	2
3dbc56ae-c71f-11ed-a97c-0a5801020269	4042	1
3dbcfdce-8044-11ec-8b2f-0242ac11000d	1721	2
3ddd39da-7281-11ee-a457-0a58010402d9	6541	1
3deecef1-c91c-11eb-8c85-0242ac11000d	1602	1
3e031018-b98c-11eb-8c85-0242ac11000d	1548	1
3e090a40-34dd-11ed-9e5c-0a5801060347	2451	2
3e8ff207-291b-11ed-bcf6-0a58010403c1	1831	2
3e9f8e8f-ba74-11ed-a9f8-0a5801050287	3911	1
3ec37dc7-d838-11ec-aca9-0a58010006b2	2712	1
3ede2cad-723e-11ed-a9f8-0a5801050287	3464	1
3f2147bc-8276-11ec-8b2f-0242ac11000d	1405	2
3f4c8fc1-bbcb-11ec-bac6-0242ac11000d	2444	1
3f80515e-101e-11ec-b149-0242ac11000d	1861	1
3fbf3c0f-5c45-11ee-9d0f-0a5801010611	5381	1
3febb095-6a97-11ed-a9f8-0a5801050287	3366	1
401ff167-5581-11ec-80d2-0242ac11000d	2110	1
4027846e-651a-11ed-a9f8-0a5801050287	3342	3
402f1ac9-bbe0-11ec-bac6-0242ac11000d	2458	1
40fca49c-ce14-11ed-a97c-0a5801020269	4092	1
4126e575-b133-11ed-a9f8-0a5801050287	3826	1
4176870e-ba75-11ed-a9f8-0a5801050287	3922	1
42310683-2913-11ed-bcf6-0a58010403c1	3021	1
4233e8b8-ced4-11ed-a97c-0a5801020269	4125	1
423b4694-b254-11eb-8c85-0242ac11000d	1500	1
42a186d8-b044-11ed-a9f8-0a5801050287	3808	1
42f998a0-d9d4-11eb-8c85-0242ac11000d	1668	3
431fc448-ca03-11eb-8c85-0242ac11000d	1606	1
4333edfe-312d-11ee-9d0f-0a5801010611	3721	2
4335f316-bf9a-11eb-8c85-0242ac11000d	1562	1
434fcd22-3efb-11ed-9e5c-0a5801060347	3101	1
4366205a-b256-11eb-8c85-0242ac11000d	1503	1
43cef0a0-619c-11eb-991a-0242ac11000c	1024	1
43d978a1-8276-11ec-8b2f-0242ac11000d	1405	3
43fd9e2f-719a-11ed-a9f8-0a5801050287	3127	2
440033ab-4d6a-11ee-9d0f-0a5801010611	5181	1
440780fc-3a6a-11ed-9e5c-0a5801060347	2045	2
443d18ba-b045-11ed-a9f8-0a5801050287	3814	1
445ec613-fe81-11eb-b149-0242ac11000d	1804	1
4460c2cc-29fd-11ed-b6c0-0a58010205b6	3037	1
4486a4c9-bf10-11ed-a9f8-0a5801050287	3965	1
4492a8b9-c9f3-11eb-8c85-0242ac11000d	1605	1
44940069-5c6b-11ee-9d0f-0a5801010611	5941	1
44ef5acd-f96a-11ed-8670-0a5801010376	4383	1
455cb484-8155-11ed-a9f8-0a5801050287	3547	1
459e1783-7095-11ed-a9f8-0a5801050287	3425	1
45da2b89-f3fb-11ed-8670-0a5801010376	4342	1
45f06356-b258-11eb-8c85-0242ac11000d	1505	1
4660b6f8-c822-11ed-a97c-0a5801020269	4065	1
46d01828-293d-11ed-bcf6-0a58010403c1	2783	2
46e99d50-680e-11ee-9d0f-0a5801010611	6421	1
46e9ecee-6a65-11ed-a9f8-0a5801050287	3345	2
4710c489-ba73-11ed-a9f8-0a5801050287	3905	1
471b20db-b594-11ec-bac6-0242ac11000d	2424	1
4724f3b5-29fa-11ed-b6c0-0a58010205b6	3036	1
473b3217-d839-11ec-aca9-0a58010006b2	2713	1
47c24bf5-d9d1-11eb-8c85-0242ac11000d	1667	3
47fc3a7d-b306-11eb-8c85-0242ac11000d	1508	1
48011d59-d818-11ec-aca9-0a58010006b2	1927	3
482d61ac-b691-11ed-a9f8-0a5801050287	3865	1
48306494-556d-11ec-80d2-0242ac11000d	2107	1
48664e38-6a9c-11ed-a9f8-0a5801050287	3377	1
48cef2ad-8142-11ed-a9f8-0a5801050287	3561	1
49081a98-cda1-11ed-a97c-0a5801020269	4087	1
4947c92d-b1ed-11ed-a9f8-0a5801050287	3833	1
49a25140-40a1-11ed-9e5c-0a5801060347	3121	1
4a065c6c-37e2-11ec-80d2-0242ac11000d	2011	1
4a7d3f15-a1d5-11eb-8c85-0242ac11000d	1405	1
4aab9a59-bf12-11ed-a9f8-0a5801050287	3969	1
4aadfec7-ba6a-11ed-a9f8-0a5801050287	3903	1
4ac3c274-8043-11ec-8b2f-0242ac11000d	1522	2
4b5256ea-61e0-11ee-9d0f-0a5801010611	6301	1
4b687f92-74b7-11ed-a9f8-0a5801050287	3498	1
4b8b5f5d-7fb0-11ed-a9f8-0a5801050287	1503	2
4b9ddf33-a1d7-11eb-8c85-0242ac11000d	1406	1
4cacdabd-cd44-11ed-a97c-0a5801020269	4102	1
4cbdb9e4-470a-11ec-80d2-0242ac11000d	2063	1
4cf28126-d9d3-11eb-8c85-0242ac11000d	1668	1
4d12de28-d82e-11ec-aca9-0a58010006b2	2706	2
4d66aec1-c805-11ed-a97c-0a5801020269	4047	1
4dd5fc29-a3b5-11ec-bac6-0242ac11000d	2321	1
4dd6047a-7096-11ed-a9f8-0a5801050287	3427	1
4e1f5100-fd32-11ec-8325-0a580107050e	2762	1
4e27b59d-a1c0-11eb-8c85-0242ac11000d	1401	1
4e496cc2-8cfa-11ec-bac6-0242ac11000d	2225	1
4e6e84b8-b713-11ec-bac6-0242ac11000d	2411	1
4eb64f74-b943-11eb-8c85-0242ac11000d	1533	1
4eb9bfe6-d7e9-11eb-8c85-0242ac11000d	1661	1
4f076068-d267-11eb-8c85-0242ac11000d	1644	1
4f0dd355-cfc0-11ed-a97c-0a5801020269	4141	1
506de0ee-a1db-11eb-8c85-0242ac11000d	1409	1
508af21e-7fb3-11ed-a9f8-0a5801050287	1407	5
50e4e52a-d9cb-11ed-8442-0a5801040253	1526	3
5142048c-a1dc-11eb-8c85-0242ac11000d	1410	1
51456e8e-f7fb-11ed-8670-0a5801010376	4050	2
521a361f-47fd-11ec-80d2-0242ac11000d	2065	1
52420710-7faa-11ed-a9f8-0a5801050287	1496	2
527a6f3c-b132-11ed-a9f8-0a5801050287	3821	1
527dab47-bf11-11ed-a9f8-0a5801050287	3967	1
5294590c-cf71-11eb-8c85-0242ac11000d	1629	1
52cdfe33-b97f-11ed-a9f8-0a5801050287	3893	1
530da0a4-61de-11ee-9d0f-0a5801010611	1539	3
53143630-e3d3-11eb-8c85-0242ac11000d	1681	1
534e644e-6b08-11ed-a9f8-0a5801050287	3401	1
5372c66b-df72-11ed-870d-0a5801030275	3242	2
5386e345-fe80-11eb-b149-0242ac11000d	1802	1
539871d5-03eb-11ec-b149-0242ac11000d	1821	1
53a8176d-7d4e-11ee-b98a-0a580104034e	6801	1
53e709e6-34d2-11ed-9e5c-0a5801060347	3062	1
53f62102-4305-11ed-9e5c-0a5801060347	2459	2
5402030a-fd33-11ec-8325-0a580107050e	2764	1
542289ff-89b8-11ec-bac6-0242ac11000d	2222	1
543bdaef-02b8-11ed-8325-0a580107050e	2808	1
54b0be11-c4bf-11ed-a97c-0a5801020269	4022	1
54b2f3a8-ba74-11ed-a9f8-0a5801050287	3912	1
54c7969f-1abd-11ec-b149-0242ac11000d	1925	1
54d2b10c-3d17-11ee-9d0f-0a5801010611	4701	2
552b753e-b302-11eb-8c85-0242ac11000d	1507	1
557b08dc-d9d5-11eb-8c85-0242ac11000d	1668	7
55ae7f5d-740d-11ee-a457-0a58010402d9	4626	2
55f4de0f-3d8c-11ed-9e5c-0a5801060347	1407	2
56159373-c7f6-11ed-a97c-0a5801020269	4062	1
562c38f7-cea0-11eb-8c85-0242ac11000d	1626	1
56d7c93a-292e-11ed-bcf6-0a58010403c1	3027	1
56eb8d83-24a7-11ee-8670-0a5801010376	4622	1
57175928-9052-11ee-9a6d-0a58010403cb	1498	3
57731a9e-6ccd-11ed-a9f8-0a5801050287	3406	1
57f98b0a-7199-11ed-a9f8-0a5801050287	1721	4
58597aa8-5c67-11ee-9d0f-0a5801010611	5801	1
585d464f-5c54-11ee-9d0f-0a5801010611	5701	1
58727c45-0c23-11ed-8325-0a580107050e	2885	1
5877c558-7fac-11ed-a9f8-0a5801050287	1498	2
58a69ebb-05ca-11ec-b149-0242ac11000d	1825	1
591396a6-4d24-11ec-80d2-0242ac11000d	2081	1
59436f5d-6013-11ed-a9f8-0a5801050287	3102	2
595814b0-cd6c-11ed-a97c-0a5801020269	4085	1
59632863-d1f7-11eb-8c85-0242ac11000d	1641	1
599b128a-1f81-11ec-b149-0242ac11000d	1942	1
59bfae3f-f3f3-11ed-8670-0a5801010376	4341	1
59dc067d-07ff-11ed-8325-0a580107050e	2853	1
59f9697f-7fb1-11ed-a9f8-0a5801050287	1540	2
5aa51cb1-74bb-11ed-a9f8-0a5801050287	3523	1
5aa523d6-6977-11ed-a9f8-0a5801050287	3361	1
5b30a518-056e-11ee-8670-0a5801010376	4483	1
5bb4282d-fd35-11ec-8325-0a580107050e	2767	1
5bdcafb0-108f-11ec-b149-0242ac11000d	1865	1
5c146935-b96c-11eb-8c85-0242ac11000d	1542	1
5c35376e-7fab-11ed-a9f8-0a5801050287	1500	2
5c3e081e-c2e2-11ed-a9f8-0a5801050287	3984	1
5c545aef-47fe-11ec-80d2-0242ac11000d	2066	1
5d21db94-8d9b-11ec-bac6-0242ac11000d	2227	1
5d398123-fd3b-11ec-8325-0a580107050e	2784	1
5d407e2a-8041-11ec-8b2f-0242ac11000d	2184	1
5da1f69e-b252-11eb-8c85-0242ac11000d	1497	1
5e01910c-07fb-11ed-8325-0a580107050e	2846	1
5e344ba5-3f12-11ed-9e5c-0a5801060347	2460	2
5e4d842f-d9d2-11eb-8c85-0242ac11000d	1667	5
5e4e4396-a21a-11ed-a9f8-0a5801050287	3683	1
5ef0746a-3f00-11ed-9e5c-0a5801060347	1407	4
5f3f385d-2a7d-11ec-80d2-0242ac11000d	1981	1
5f46dc2d-b043-11ed-a9f8-0a5801050287	3805	1
5f7ebe20-6991-11ee-9d0f-0a5801010611	4022	2
5fe61677-6b0b-11ed-a9f8-0a5801050287	3403	1
5ff287d5-05cc-11ec-b149-0242ac11000d	1826	1
5ffd30ef-601d-11ed-a9f8-0a5801050287	3283	1
604b1805-7097-11ed-a9f8-0a5801050287	3428	2
6053992c-02b9-11ed-8325-0a580107050e	2821	1
607465c8-a3bd-11ec-bac6-0242ac11000d	2322	1
6085bf6f-6a96-11ed-a9f8-0a5801050287	3364	1
6086df81-6b0a-11ed-a9f8-0a5801050287	1529	2
60b3f7e3-1ac1-11ec-b149-0242ac11000d	1927	1
611a6edd-6cd5-11ee-9d0f-0a5801010611	6481	1
611f74e9-6a9b-11ed-a9f8-0a5801050287	3374	1
613fb3dc-34d0-11ed-9e5c-0a5801060347	2841	2
61848889-ce90-11eb-8c85-0242ac11000d	1622	1
619411a6-3112-11ee-9d0f-0a5801010611	4641	1
61a01def-7093-11ed-a9f8-0a5801050287	3421	2
61a7cb79-9317-11ec-bac6-0242ac11000d	2261	1
61bc8f3c-ce31-11ed-a97c-0a5801020269	4123	1
61becc8f-02ba-11ed-8325-0a580107050e	2811	1
61fe443f-b95e-11eb-8c85-0242ac11000d	1539	1
62091cc7-6014-11ed-a9f8-0a5801050287	3105	2
62a04d29-5c6c-11ee-9d0f-0a5801010611	5981	1
62a9a7e4-b28a-11ed-a9f8-0a5801050287	3841	1
62f2fc3c-c988-11ed-a97c-0a5801020269	4052	1
62fc0c29-6a95-11ed-a9f8-0a5801050287	3363	1
62fe021f-ce2c-11ed-a97c-0a5801020269	4094	1
631fae73-bbe8-11ec-bac6-0242ac11000d	2483	1
634ef24e-b133-11ed-a9f8-0a5801050287	3827	1
6404cafc-3f2c-11ed-9e5c-0a5801060347	2704	2
6419a9cc-2927-11ed-bcf6-0a58010403c1	2762	2
641d47c5-601a-11ed-a9f8-0a5801050287	3261	1
64242614-5c4a-11ee-9d0f-0a5801010611	5481	1
6424ec88-bc20-11ed-a9f8-0a5801050287	1407	7
64361f90-be28-11eb-8c85-0242ac11000d	1561	1
64ae2716-292f-11ed-bcf6-0a58010403c1	3029	1
64dfb185-67f6-11ec-80d2-0242ac11000d	2123	1
64e70be7-a1c3-11eb-8c85-0242ac11000d	1402	1
64ef4f77-5c78-11ee-9d0f-0a5801010611	6161	1
650e5864-b693-11ed-a9f8-0a5801050287	3877	1
65bb95f2-803f-11ec-8b2f-0242ac11000d	2182	1
662193aa-9d21-11eb-8c85-0242ac11000d	1361	1
662ec7f5-1081-11ec-b149-0242ac11000d	1862	1
6642577a-64c2-11ed-a9f8-0a5801050287	3341	1
664df5b3-d824-11ec-aca9-0a58010006b2	1522	3
66c2d325-74b5-11ed-a9f8-0a5801050287	3495	1
6744a9c4-3f2b-11ed-9e5c-0a5801060347	3107	1
67a6bf1d-d835-11ec-aca9-0a58010006b2	2710	1
67d8d0b6-02b2-11ed-8325-0a580107050e	2803	1
67e0ec3c-a2a1-11eb-8c85-0242ac11000d	1422	1
67f4c643-b045-11ed-a9f8-0a5801050287	3815	1
6804ba1c-293c-11ed-bcf6-0a58010403c1	2782	2
681d73c0-8154-11ed-a9f8-0a5801050287	3545	1
68396ade-9054-11ee-9a6d-0a58010403cb	1489	3
693e3c63-07fd-11ed-8325-0a580107050e	2848	1
6944df12-cf70-11eb-8c85-0242ac11000d	1627	1
6953a3c6-07fe-11ed-8325-0a580107050e	2850	1
699a2d18-b233-11eb-8c85-0242ac11000d	1481	1
69bdef8d-cfc7-11ed-a97c-0a5801020269	4162	1
69d20c15-9def-11eb-8c85-0242ac11000d	1385	1
69d27e9c-34de-11ed-9e5c-0a5801060347	2453	2
69f8a785-b691-11ed-a9f8-0a5801050287	3866	1
69f8c0e8-5c46-11ee-9d0f-0a5801010611	5441	1
6a4c3450-6519-11ed-a9f8-0a5801050287	3342	1
6a5391ea-5c43-11ee-9d0f-0a5801010611	5361	1
6a68c629-e5a1-11ed-870d-0a5801030275	4289	1
6a84e246-217f-11ed-bcf6-0a58010403c1	2981	1
6ac2a694-61f4-11ee-9d0f-0a5801010611	6321	1
6b385621-b2cc-11ed-a9f8-0a5801050287	3842	1
6b9eac0d-c821-11ed-a97c-0a5801020269	4049	1
6bac2bbc-b7ae-11eb-8c85-0242ac11000d	1524	1
6bd8b2bf-217f-11ed-bcf6-0a58010403c1	2982	1
6d13bd2a-b250-11eb-8c85-0242ac11000d	1493	1
6d36be48-b980-11ed-a9f8-0a5801050287	1386	2
6da1fcbb-d8d8-11eb-8c85-0242ac11000d	1664	1
6e2153f1-cda1-11ed-a97c-0a5801020269	4088	1
6edd6d2d-02b3-11ed-8325-0a580107050e	2806	1
6f163138-cda0-11ed-a97c-0a5801020269	4109	1
6f373ae0-3a6d-11ed-9e5c-0a5801060347	2189	2
6f514348-f0ca-11ed-8670-0a5801010376	4322	1
70354e1b-f13e-11eb-b149-0242ac11000d	1747	1
704b5b24-8b6f-11ec-bac6-0242ac11000d	2223	1
70b1de24-d9cd-11eb-8c85-0242ac11000d	1666	3
70b5f006-3f18-11ed-9e5c-0a5801060347	2481	2
70be5097-6a97-11ed-a9f8-0a5801050287	3367	1
70d0ee95-b97b-11ed-a9f8-0a5801050287	3890	1
710a9e65-c329-11ed-a9f8-0a5801050287	2044	6
71425e6d-bbcc-11ec-bac6-0242ac11000d	2446	1
714f73ba-34e9-11ed-9e5c-0a5801060347	2454	2
715fa785-5c4f-11ee-9d0f-0a5801010611	5581	1
717f3123-ce2b-11ed-a97c-0a5801020269	4116	1
71a69ad6-b041-11ed-a9f8-0a5801050287	3802	1
71aa7faf-b955-11eb-8c85-0242ac11000d	1537	1
71c4dada-d837-11ec-aca9-0a58010006b2	2711	1
71f4924a-af20-11eb-8c85-0242ac11000d	1463	1
71f5cc31-ba74-11ed-a9f8-0a5801050287	3913	1
723e92a0-85b9-11ec-bac6-0242ac11000d	1405	4
72729c6f-ce93-11eb-8c85-0242ac11000d	1623	1
729861ea-ce2e-11ed-a97c-0a5801020269	4095	1
72d1a216-b1ed-11ed-a9f8-0a5801050287	3834	1
72da440a-883e-11ed-a9f8-0a5801050287	3623	1
7335b68e-b236-11eb-8c85-0242ac11000d	1484	1
737a1be3-5795-11ee-9d0f-0a5801010611	5221	1
739c61ab-7fc4-11ee-b98a-0a580104034e	6901	1
73b08ac0-6a9e-11ed-a9f8-0a5801050287	3379	1
73c9940b-d9cf-11eb-8c85-0242ac11000d	1667	1
74247759-fd3a-11ec-8325-0a580107050e	2769	1
746e71cd-6b3f-11ed-a9f8-0a5801050287	2188	3
749ab890-74b6-11ed-a9f8-0a5801050287	3496	1
74a02f3a-804b-11ec-8b2f-0242ac11000d	2190	1
74c75832-ba73-11ed-a9f8-0a5801050287	3906	1
750246a5-6198-11ed-a9f8-0a5801050287	3301	1
7539693a-65c6-11ed-a9f8-0a5801050287	3345	1
753caafd-e9c6-11ed-8670-0a5801010376	4302	1
75a5376d-b044-11ed-a9f8-0a5801050287	3809	1
75dae427-7f60-11ec-8b2f-0242ac11000d	2181	1
75f7d3c1-9d5c-11eb-8c85-0242ac11000d	1382	1
75f7d9f3-d2ba-11ec-aca9-0a58010006b2	2641	1
761e87d7-cd85-11ed-a97c-0a5801020269	2301	2
77030155-bbd0-11ec-bac6-0242ac11000d	2454	1
777fe3ae-7fcc-11ee-b98a-0a580104034e	6921	1
77cbdd08-bfa5-11eb-8c85-0242ac11000d	1563	1
77f65127-c722-11ed-a97c-0a5801020269	1762	2
7844dfbf-8ffd-11ec-bac6-0242ac11000d	2241	1
78465da1-f135-11eb-b149-0242ac11000d	1745	1
785ff765-be66-11ed-a9f8-0a5801050287	3962	1
788a5e64-4a26-11ed-89eb-0a5801060416	3141	1
7892f3c5-ce2d-11ed-a97c-0a5801020269	4119	1
7895ace3-ba92-11ed-a9f8-0a5801050287	3927	1
789739e3-d9d5-11eb-8c85-0242ac11000d	1668	8
791ab028-ff84-11eb-b149-0242ac11000d	1808	1
79293428-217f-11ed-bcf6-0a58010403c1	2983	1
793521dd-6556-11eb-991a-0242ac11000c	1041	1
795f9745-bbe7-11ec-bac6-0242ac11000d	2482	1
7977b64b-ebd2-11eb-b149-0242ac11000d	1721	1
7987852b-7301-11ee-a457-0a58010402d9	6561	1
798a4fb9-293b-11ed-bcf6-0a58010403c1	2781	2
7a086441-bbce-11ec-bac6-0242ac11000d	2450	1
7a1a550e-c973-11eb-8c85-0242ac11000d	1604	1
7a4d46f2-6e5e-11ee-9d0f-0a5801010611	1828	5
7a634b50-6de5-11ee-9d0f-0a5801010611	6501	1
7a73a7ac-b989-11eb-8c85-0242ac11000d	1546	1
7ab04f5e-5c53-11ee-9d0f-0a5801010611	5681	1
7ad4aff4-1fa0-11ec-b149-0242ac11000d	1944	1
7af1c2bf-719a-11ed-a9f8-0a5801050287	3128	2
7af35381-b981-11ed-a9f8-0a5801050287	3894	1
7b0b7ed4-b690-11ed-a9f8-0a5801050287	3861	1
7b5937fa-5c69-11ee-9d0f-0a5801010611	5861	1
7b6d09f1-217f-11ed-bcf6-0a58010403c1	2984	1
7ba5df22-b0e5-11ec-bac6-0242ac11000d	2381	1
7be1696c-4be8-11ee-9d0f-0a5801010611	5161	1
7bf82230-a798-11ed-a9f8-0a5801050287	3721	1
7c1f1d51-e425-11ed-870d-0a5801030275	4285	1
7c7ea077-a370-11eb-8c85-0242ac11000d	1442	1
7c9ce7df-a9e7-11ec-bac6-0242ac11000d	2341	1
7ca49140-555a-11ec-80d2-0242ac11000d	2101	1
7cc9afac-680d-11ee-9d0f-0a5801010611	6401	1
7cdc4f42-b251-11eb-8c85-0242ac11000d	1495	1
7d42bb55-0c22-11ed-8325-0a580107050e	2883	1
7d432e10-b24e-11eb-8c85-0242ac11000d	1490	1
7d9ec6be-3f34-11ed-9e5c-0a5801060347	2203	4
7e24cce8-e42f-11ed-870d-0a5801030275	4286	1
7e71e191-cd55-11ed-a97c-0a5801020269	4106	1
7e922de6-b043-11ed-a9f8-0a5801050287	3806	1
7ee22026-34ca-11ed-9e5c-0a5801060347	1526	2
7eea4c97-24a2-11ee-8670-0a5801010376	4621	1
7f4c09ab-b79d-11eb-8c85-0242ac11000d	1523	1
7f95367e-723d-11ed-a9f8-0a5801050287	3463	1
800c537d-883c-11ed-a9f8-0a5801050287	3602	1
8015e7d1-f400-11ed-8670-0a5801010376	4343	1
802b4172-4a2f-11ed-89eb-0a5801060416	1921	2
81e686db-1729-11ed-bcf6-0a58010403c1	2921	1
822739ff-6a9a-11ed-a9f8-0a5801050287	3372	1
8255fa7d-36f6-11ec-80d2-0242ac11000d	2008	1
8256ad11-556c-11ec-80d2-0242ac11000d	2102	1
8275b4cf-bbfb-11ec-bac6-0242ac11000d	2486	1
82c75840-5c52-11ee-9d0f-0a5801010611	5641	1
82dfbc5d-2a04-11ed-b6c0-0a58010205b6	3038	1
82e5f38b-5c6e-11ee-9d0f-0a5801010611	6061	1
82f8d028-cd52-11ed-a97c-0a5801020269	4082	1
831030f3-a880-11ed-a9f8-0a5801050287	3745	1
831c5059-1d76-11ec-b149-0242ac11000d	1933	1
832de5cf-4138-11ec-80d2-0242ac11000d	2043	1
832e8020-b40d-11ec-bac6-0242ac11000d	2402	1
8399b28a-cda1-11ed-a97c-0a5801020269	4089	1
84da318a-056d-11ee-8670-0a5801010376	4482	1
84f48778-b942-11eb-8c85-0242ac11000d	1531	1
857993ad-cd6d-11ed-a97c-0a5801020269	3888	2
8582b4a5-b132-11ed-a9f8-0a5801050287	3822	1
85bf6530-1038-11ee-8670-0a5801010376	4522	1
87ab8251-0d9b-11ee-8670-0a5801010376	4501	1
885c8cb5-b1ef-11ed-a9f8-0a5801050287	3839	1
888bcdce-b691-11ed-a9f8-0a5801050287	3867	1
888f3067-b924-11ed-a9f8-0a5801050287	3889	1
893a001d-e7d2-11eb-8c85-0242ac11000d	1701	1
897388b2-bf12-11ed-a9f8-0a5801050287	3970	1
898d4ab7-b133-11ed-a9f8-0a5801050287	3828	1
89b8b5a3-fe4e-11eb-b149-0242ac11000d	1801	1
89ca4311-7fb7-11ed-a9f8-0a5801050287	1831	3
8a1e7dba-ba74-11ed-a9f8-0a5801050287	3914	1
8a6dc2e8-0bf7-11ed-8325-0a580107050e	2882	1
8b3cc1f9-b587-11ec-bac6-0242ac11000d	2423	1
8ba05629-787d-11ee-b98a-0a580104034e	6741	1
8bc7abec-5c58-11ee-9d0f-0a5801010611	5741	1
8c068630-d8b5-11eb-8c85-0242ac11000d	1663	1
8c240bda-b98a-11eb-8c85-0242ac11000d	1547	1
8c5153e6-bc32-11ed-a9f8-0a5801050287	3941	1
8c78f0d0-b692-11ed-a9f8-0a5801050287	3873	1
8c89319b-ba73-11ed-a9f8-0a5801050287	3907	1
8c905ac6-7092-11ed-a9f8-0a5801050287	3422	1
8ccc7031-fa83-11eb-b149-0242ac11000d	1402	2
8cd5f1f2-292a-11ed-bcf6-0a58010403c1	3022	1
8cee4c9e-40bc-11ed-9e5c-0a5801060347	3126	1
8d3e0661-6134-11ee-9d0f-0a5801010611	6281	1
8d8fc744-f5e8-11eb-b149-0242ac11000d	1762	1
8dc32f0d-b693-11ed-a9f8-0a5801050287	3878	1
8def8d82-492f-11ec-80d2-0242ac11000d	2070	1
8df5507a-5c74-11ee-9d0f-0a5801010611	6101	1
8df6f275-b79a-11eb-8c85-0242ac11000d	1521	1
8e0e2962-36f6-11ec-80d2-0242ac11000d	2009	1
8e9175cc-b24f-11eb-8c85-0242ac11000d	1492	1
8f25b267-5c77-11ee-9d0f-0a5801010611	6141	1
8f5373fd-d9d3-11eb-8c85-0242ac11000d	1668	2
90025459-6672-11ed-a9f8-0a5801050287	3346	1
90399ab3-e4f8-11ed-870d-0a5801030275	4288	1
9062eb6a-7144-11ed-a9f8-0a5801050287	3432	2
90aceeba-1732-11ee-8670-0a5801010376	4544	1
911726b5-257c-11ee-8670-0a5801010376	4623	1
911c7216-c807-11ed-a97c-0a5801020269	4048	1
9172bbc5-5c6d-11ee-9d0f-0a5801010611	6021	1
91e5eb5e-40a1-11ed-9e5c-0a5801060347	3122	1
921e3974-85bd-11ec-bac6-0242ac11000d	2203	1
92b48f87-bbee-11ec-bac6-0242ac11000d	2485	1
92b76115-e291-11ed-870d-0a5801030275	4281	1
92cf344d-05cd-11ec-b149-0242ac11000d	1828	1
931c0104-a871-11ed-a9f8-0a5801050287	3743	1
93737678-4bdc-11ee-9d0f-0a5801010611	2069	2
9442d887-67ab-11ec-80d2-0242ac11000d	2121	1
9457d563-6621-11eb-991a-0242ac11000c	1042	1
945f1d94-6a9b-11ed-a9f8-0a5801050287	3375	1
94711690-8049-11ec-8b2f-0242ac11000d	2189	1
94bd4b2a-3507-11ed-9e5c-0a5801060347	3063	1
94ca5374-74ba-11ed-a9f8-0a5801050287	3522	1
94d55260-5b7a-11ee-9d0f-0a5801010611	5281	1
94fd791e-3a69-11ed-9e5c-0a5801060347	1522	4
950f11ea-5136-11ed-89eb-0a5801060416	3201	1
9532252f-6b3a-11ed-a9f8-0a5801050287	2045	3
9538cba4-a21a-11ed-a9f8-0a5801050287	3684	1
95b07e22-d534-11ec-aca9-0a58010006b2	2661	1
95b5f483-359d-11ec-80d2-0242ac11000d	2006	1
95f8636f-05ef-11ee-8670-0a5801010376	4484	1
964429b2-292d-11ed-bcf6-0a58010403c1	3025	1
964836ae-be66-11ed-a9f8-0a5801050287	3963	1
964e2733-c172-11ed-a9f8-0a5801050287	3981	1
96c820ca-6a96-11ed-a9f8-0a5801050287	3365	1
9795476f-b131-11ed-a9f8-0a5801050287	3816	1
97ec34c0-fd3b-11ec-8325-0a580107050e	2770	1
982a249a-fdd6-11ec-8325-0a580107050e	2772	1
98c395cb-af03-11ec-bac6-0242ac11000d	2361	1
98c56e49-c796-11ec-8343-0242ac11000d	2581	1
98cae326-5c56-11ee-9d0f-0a5801010611	5721	1
9938394a-85bb-11ec-bac6-0242ac11000d	1927	2
996db494-740b-11ee-a457-0a58010402d9	4601	2
99ebb332-6a97-11ed-a9f8-0a5801050287	3382	1
9a088402-312e-11ee-9d0f-0a5801010611	3888	3
9a11513a-9055-11ee-9a6d-0a58010403cb	1505	3
9a124f4f-b1ed-11ed-a9f8-0a5801050287	3835	1
9b27b446-70e7-11ed-a9f8-0a5801050287	3442	1
9bafb5fc-b255-11eb-8c85-0242ac11000d	1502	1
9cb8c7f3-1d74-11ec-b149-0242ac11000d	1931	1
9cc7b74c-6a9c-11ed-a9f8-0a5801050287	3383	1
9d5c16e3-cda1-11ed-a97c-0a5801020269	4112	1
9d8a58fb-6a9e-11ed-a9f8-0a5801050287	3380	1
9dd349a6-cd54-11ed-a97c-0a5801020269	4103	1
9e1da156-b044-11ed-a9f8-0a5801050287	3810	1
9e337881-14a7-11ec-b149-0242ac11000d	1881	1
9e68f3dc-ba54-11ec-bac6-0242ac11000d	2442	1
9eaa2ac9-0e87-11ee-8670-0a5801010376	2459	3
9f1f08b5-c144-11eb-8c85-0242ac11000d	1581	1
9f42efc7-108d-11ec-b149-0242ac11000d	1864	1
9fa88c4e-9d36-11eb-8c85-0242ac11000d	1366	1
9fc80fe3-7159-11ed-a9f8-0a5801050287	3434	1
9fd6eb42-7faf-11ed-a9f8-0a5801050287	1489	2
9fde25f8-3efc-11ed-9e5c-0a5801060347	3104	1
a056aadd-f969-11ed-8670-0a5801010376	4401	1
a0d80114-b23a-11eb-8c85-0242ac11000d	1485	1
a0d8e52e-0a46-11ec-b149-0242ac11000d	1841	1
a0e25e3d-02b1-11ed-8325-0a580107050e	2802	1
a1423b38-b147-11ed-a9f8-0a5801050287	3829	1
a18e29a8-556c-11ec-80d2-0242ac11000d	2103	1
a1b09fa1-b731-11ec-bac6-0242ac11000d	2412	1
a243edb1-b690-11ed-a9f8-0a5801050287	3862	1
a24a4362-cd5a-11ed-a97c-0a5801020269	4107	1
a28707d2-1d75-11ec-b149-0242ac11000d	1932	1
a294ee0c-48ba-11ee-9d0f-0a5801010611	2281	3
a33615d4-9053-11ee-9a6d-0a58010403cb	1490	3
a36f1270-6bc8-11ed-a9f8-0a5801050287	3385	1
a38d38eb-6add-11eb-b0c4-0242ac11000c	1102	1
a3ec76bd-bbcf-11ec-bac6-0242ac11000d	2452	1
a40ab3b1-2915-11ed-bcf6-0a58010403c1	2203	3
a4145c25-6b40-11ed-a9f8-0a5801050287	2189	3
a4a95442-2926-11ed-bcf6-0a58010403c1	2761	2
a53fba73-5c45-11ee-9d0f-0a5801010611	5401	1
a58b4a82-5c42-11ee-9d0f-0a5801010611	5341	1
a5a773bc-c702-11ed-a97c-0a5801020269	4061	1
a5a8a9c3-ba74-11ed-a9f8-0a5801050287	3915	1
a5dc5d8b-3d94-11ed-9e5c-0a5801060347	3081	1
a6386f59-6b08-11ed-a9f8-0a5801050287	1527	2
a6402f2a-7097-11ed-a9f8-0a5801050287	3429	2
a6541791-6ad1-11eb-b0c4-0242ac11000c	1101	1
a68da252-c493-11ed-a97c-0a5801020269	4021	1
a6b138a3-1aa9-11ec-b149-0242ac11000d	1921	1
a6bb62f6-b253-11eb-8c85-0242ac11000d	1499	1
a6c550dc-5c67-11ee-9d0f-0a5801010611	5821	1
a6ce5418-359d-11ec-80d2-0242ac11000d	2007	1
a6f9f371-14c7-11ee-8670-0a5801010376	4541	1
a7173b3b-6144-11eb-991a-0242ac11000c	1021	1
a741ca37-ba75-11ed-a9f8-0a5801050287	3923	1
a747e329-b692-11ed-a9f8-0a5801050287	3874	1
a784d2aa-5c51-11ee-9d0f-0a5801010611	5621	1
a7a3603c-b311-11eb-8c85-0242ac11000d	1509	1
a7c9c003-b96e-11eb-8c85-0242ac11000d	1543	1
a8049a9d-ba40-11ec-bac6-0242ac11000d	2441	1
a80a8bca-7416-11ee-a457-0a58010402d9	6701	1
a81a7130-b941-11eb-8c85-0242ac11000d	1529	1
a86d050d-c2a6-11ed-a9f8-0a5801050287	3983	1
a8eaa43e-5c76-11ee-9d0f-0a5801010611	6121	1
a917c0f2-6a99-11ed-a9f8-0a5801050287	3370	1
a9828437-6690-11ed-a9f8-0a5801050287	3347	1
aa5a18f3-fdd7-11ec-8325-0a580107050e	2044	4
aa666e73-6b3d-11ed-a9f8-0a5801050287	2187	3
ab63eaad-05c9-11ec-b149-0242ac11000d	1824	1
abba3dd6-b24c-11eb-8c85-0242ac11000d	1488	1
aca3fcd8-491d-11ec-80d2-0242ac11000d	2068	1
accb6714-8046-11ec-8b2f-0242ac11000d	2187	1
acd9ca65-6014-11ed-a9f8-0a5801050287	3106	2
ace7c34e-5c6b-11ee-9d0f-0a5801010611	5961	1
ad1bffda-fd35-11ec-8325-0a580107050e	2768	1
ad5bc6e4-6b42-11ed-a9f8-0a5801050287	2460	3
ad7735c0-f13a-11eb-b149-0242ac11000d	1746	1
ad84bde0-3a6c-11ed-9e5c-0a5801060347	2187	2
ada1d2d7-b691-11ed-a9f8-0a5801050287	3868	1
ada1da65-dc07-11ec-aca9-0a58010006b2	2722	1
ade621d9-fe93-11eb-b149-0242ac11000d	1805	1
ae0a0d43-7fac-11ed-a9f8-0a5801050287	1497	2
ae42482f-883f-11ed-a9f8-0a5801050287	1624	2
ae624224-292f-11ed-bcf6-0a58010403c1	3030	1
ae701773-406c-11ec-80d2-0242ac11000d	2041	1
aecef0ef-7f21-11ee-b98a-0a580104034e	6861	1
af328284-a2e7-11eb-8c85-0242ac11000d	1441	1
affa06f0-8079-11ed-a9f8-0a5801050287	3542	1
affa1b3d-ce2c-11ed-a97c-0a5801020269	4117	1
afffb76c-7096-11ed-a9f8-0a5801050287	3428	1
b0605bc8-6ae2-11eb-b0c4-0242ac11000c	1103	1
b06fd7fd-bbe4-11ec-bac6-0242ac11000d	2460	1
b073030f-c26b-11ed-a9f8-0a5801050287	2401	3
b07332b6-74b7-11ed-a9f8-0a5801050287	3501	1
b086d17d-05ce-11ec-b149-0242ac11000d	1830	1
b0977ccc-cda1-11ed-a97c-0a5801020269	4113	1
b131818e-6b0a-11ed-a9f8-0a5801050287	1530	2
b142f033-fd39-11ec-8325-0a580107050e	2781	1
b14bdc93-c7ff-11ed-a97c-0a5801020269	4045	1
b2079b5a-293d-11ed-bcf6-0a58010403c1	2784	2
b217f119-bb1a-11ec-bac6-0242ac11000d	2443	1
b23430e3-f4a1-11ed-8670-0a5801010376	4362	1
b26d3cc7-8155-11ed-a9f8-0a5801050287	3562	1
b2958caa-9051-11ee-9a6d-0a58010403cb	1494	3
b2dacb0d-74b1-11ed-a9f8-0a5801050287	3125	2
b32e866d-b943-11eb-8c85-0242ac11000d	1534	1
b33db6aa-eb15-11ed-8670-0a5801010376	1925	2
b499ffb9-02b9-11ed-8325-0a580107050e	2809	1
b4d78469-e299-11ed-870d-0a5801030275	4282	1
b50c3138-ba92-11ed-a9f8-0a5801050287	3928	1
b5b7f6cd-b970-11eb-8c85-0242ac11000d	1544	1
b5c8fa16-ce31-11ed-a97c-0a5801020269	4124	1
b626cdc2-b692-11ed-a9f8-0a5801050287	3875	1
b6331860-ce2f-11ed-a97c-0a5801020269	4121	1
b66d5703-07fe-11ed-8325-0a580107050e	2851	1
b69796eb-5c79-11ee-9d0f-0a5801010611	6181	1
b6ec2983-601a-11ed-a9f8-0a5801050287	3281	1
b7026ca7-cd5f-11ed-a97c-0a5801020269	4084	1
b782877b-7d4e-11ee-b98a-0a580104034e	6801	2
b7a082b6-cfc5-11ed-a97c-0a5801020269	4161	1
b7a2e63c-07fd-11ed-8325-0a580107050e	2849	1
b813a76c-60bb-11ed-a9f8-0a5801050287	3265	1
b8207e6e-a08e-11ec-bac6-0242ac11000d	2302	1
b8a69b8b-b1ef-11ed-a9f8-0a5801050287	3840	1
b9287079-ef96-11eb-b149-0242ac11000d	1741	1
b9b78f0a-b9ac-11eb-8c85-0242ac11000d	1549	1
b9d69451-1aab-11ec-b149-0242ac11000d	1922	1
b9dcbb44-894a-11ee-9a6d-0a58010403cb	6981	1
ba1e0975-8154-11ed-a9f8-0a5801050287	3546	1
ba460df4-7093-11ed-a9f8-0a5801050287	3422	2
ba834ffc-7fb1-11ed-a9f8-0a5801050287	1506	2
baa24efc-35c2-11ed-9e5c-0a5801060347	1403	2
baad1c26-7fa2-11ed-a9f8-0a5801050287	1483	2
bacc511c-85c0-11ec-bac6-0242ac11000d	2205	1
bb0626ee-9d57-11eb-8c85-0242ac11000d	1381	1
bb0a2ddc-b954-11eb-8c85-0242ac11000d	1536	1
bb13e86c-02ba-11ed-8325-0a580107050e	2812	1
bb686634-b1ed-11ed-a9f8-0a5801050287	3836	1
bb8871ed-b582-11ec-bac6-0242ac11000d	2421	1
bc20fb31-ce9c-11eb-8c85-0242ac11000d	1624	1
bc55c098-b256-11eb-8c85-0242ac11000d	1504	1
bc5cad9a-74bb-11ed-a9f8-0a5801050287	3502	1
bcadd524-9df1-11eb-8c85-0242ac11000d	1386	1
bce0b7f4-5c40-11ee-9d0f-0a5801010611	5301	1
bd435025-c7fa-11ed-a97c-0a5801020269	4064	1
bd608f94-b956-11eb-8c85-0242ac11000d	1538	1
bd9e42a3-bbd0-11ec-bac6-0242ac11000d	2455	1
be01d6f6-6a9b-11ed-a9f8-0a5801050287	3376	1
be2c280b-bbcc-11ec-bac6-0242ac11000d	2447	1
be4b61de-6ccd-11ed-a9f8-0a5801050287	3387	1
be71770e-b93e-11eb-8c85-0242ac11000d	1528	1
be8e41ac-ba74-11ed-a9f8-0a5801050287	3916	1
bebd579b-9573-11ec-bac6-0242ac11000d	2281	1
bee71159-b884-11eb-8c85-0242ac11000d	1525	1
befb4aaf-413e-11ec-80d2-0242ac11000d	2047	1
bf256f2b-8158-11ed-a9f8-0a5801050287	3563	1
bf5964c0-ba75-11ed-a9f8-0a5801050287	3924	1
bf59b094-1fd3-11ed-bcf6-0a58010403c1	2961	1
bfb8675e-a262-11eb-8c85-0242ac11000d	1421	1
c00fb6d2-723d-11ed-a9f8-0a5801050287	3443	1
c023279b-8b70-11ec-bac6-0242ac11000d	2224	1
c0398f6b-b972-11eb-8c85-0242ac11000d	1545	1
c07b32f3-9258-11ed-a9f8-0a5801050287	2202	2
c07bfdf0-3efe-11ed-9e5c-0a5801060347	2772	2
c0b4412f-886f-11ee-9a6d-0a58010403cb	6961	1
c0baa703-fd33-11ec-8325-0a580107050e	2765	1
c0bcf484-1fd4-11ed-bcf6-0a58010403c1	2962	1
c0d675b1-7406-11ee-a457-0a58010402d9	4201	2
c0df893d-680e-11ee-9d0f-0a5801010611	6441	1
c1c90077-84e7-11ec-bac6-0242ac11000d	2201	1
c20a2679-5796-11ee-9d0f-0a5801010611	5241	1
c21fc658-34e9-11ed-9e5c-0a5801060347	2455	2
c29fa2a4-b258-11eb-8c85-0242ac11000d	1506	1
c2bb234a-601f-11ed-a9f8-0a5801050287	3285	1
c3d3c609-3c20-11ee-9d0f-0a5801010611	4683	1
c40633b0-6a97-11ed-a9f8-0a5801050287	3368	1
c40dbbdc-c7f6-11ed-a97c-0a5801020269	4063	1
c45f56b2-1649-11ee-8670-0a5801010376	4561	1
c46815d6-b950-11eb-8c85-0242ac11000d	1535	1
c4a47143-c329-11ed-a9f8-0a5801050287	2044	7
c4cdc683-bb15-11ec-bac6-0242ac11000d	2463	1
c4d43ae3-47f7-11ec-80d2-0242ac11000d	2064	1
c534601e-cde9-11eb-8c85-0242ac11000d	1621	1
c56b36f5-cda1-11ed-a97c-0a5801020269	4090	1
c59d3891-cda0-11ed-a97c-0a5801020269	4110	1
c5a4d94a-02b3-11ed-8325-0a580107050e	2807	1
c6170f99-066f-11ed-8325-0a580107050e	2841	1
c620e16e-67f3-11ec-80d2-0242ac11000d	2122	1
c6307a86-bc1e-11ed-a9f8-0a5801050287	1407	6
c63ca37b-36f6-11ec-80d2-0242ac11000d	2010	1
c6e0c700-6b32-11ed-a9f8-0a5801050287	1522	5
c762fcec-3efb-11ed-9e5c-0a5801060347	3102	1
c76488c4-34db-11ed-9e5c-0a5801060347	2449	2
c77c2d1a-0d9b-11ee-8670-0a5801010376	4502	1
c7942e36-4de5-11ed-89eb-0a5801060416	3181	1
c7977476-41bd-11ee-9d0f-0a5801010611	4721	1
c7cd2cf3-02b2-11ed-8325-0a580107050e	2804	1
c878c885-6519-11ed-a9f8-0a5801050287	3342	2
c8d10514-c2a4-11ed-a9f8-0a5801050287	3982	1
c910625e-6a9c-11ed-a9f8-0a5801050287	3378	1
c9301a28-b131-11ed-a9f8-0a5801050287	3817	1
c95413a6-7092-11ed-a9f8-0a5801050287	3423	1
c96c295a-b97e-11ed-a9f8-0a5801050287	3892	1
c978cdfb-8851-11ee-9a6d-0a58010403cb	6941	1
c9f408a1-9d2b-11eb-8c85-0242ac11000d	1364	1
c9faa2c0-ce9f-11eb-8c85-0242ac11000d	1625	1
ca5d3f2a-7095-11ed-a9f8-0a5801050287	3426	1
ca650916-b693-11ed-a9f8-0a5801050287	3879	1
cab00d2f-b966-11eb-8c85-0242ac11000d	1541	1
caf36acf-bbce-11ec-bac6-0242ac11000d	2451	1
cb5e8c91-3da6-11ed-9e5c-0a5801060347	3082	1
cbe3f581-5c4f-11ee-9d0f-0a5801010611	5601	1
cbe8804f-b044-11ed-a9f8-0a5801050287	3811	1
cc23dbee-690c-11ee-9d0f-0a5801010611	6461	1
cc7fc07e-6159-11eb-991a-0242ac11000c	1022	1
ccc05ea7-cd6a-11ed-a97c-0a5801020269	4108	1
ccecd897-d9d4-11eb-8c85-0242ac11000d	1668	4
cd8fb866-5c6e-11ee-9d0f-0a5801010611	6081	1
cdcc637a-053a-11ee-8670-0a5801010376	1831	4
cdefe3a7-c8f7-11eb-8c85-0242ac11000d	1601	1
ce07fd0a-34dd-11ed-9e5c-0a5801060347	2452	2
ce2390e0-40bc-11ed-9e5c-0a5801060347	3127	1
ce8b4f64-7417-11ee-a457-0a58010402d9	6721	1
cf21a86c-3f26-11ed-9e5c-0a5801060347	2482	2
cf3dcb50-b691-11ed-a9f8-0a5801050287	3869	1
cfcf7cf8-67f6-11ec-80d2-0242ac11000d	2124	1
cff35948-7199-11ed-a9f8-0a5801050287	2771	3
cffaf483-7d75-11ee-b98a-0a580104034e	6821	1
d0a97198-c2e8-11ed-a9f8-0a5801050287	4001	1
d1dd68d4-8d12-11ee-9a6d-0a58010403cb	3942	2
d20b28d9-a875-11ed-a9f8-0a5801050287	3744	1
d22bf62e-5c41-11ee-9d0f-0a5801010611	5321	1
d2382321-cd52-11ed-a97c-0a5801020269	4083	1
d2e2d7f3-7144-11ed-a9f8-0a5801050287	3433	2
d330e3b8-b24b-11eb-8c85-0242ac11000d	1487	1
d365bfc6-61a9-11eb-991a-0242ac11000c	1025	1
d374d8cf-fadd-11ed-8670-0a5801010376	1828	4
d37e5aea-2927-11ed-bcf6-0a58010403c1	2765	2
d3860ce6-b744-11ed-a9f8-0a5801050287	3885	1
d3ec87b1-af20-11eb-8c85-0242ac11000d	1464	1
d3f5dca5-9d28-11eb-8c85-0242ac11000d	1362	1
d494fb81-bf13-11ec-bac6-0242ac11000d	2501	1
d4a7fbd8-7faa-11ed-a9f8-0a5801050287	1494	2
d4a81065-ba74-11ed-a9f8-0a5801050287	3917	1
d4ae574d-0c22-11ed-8325-0a580107050e	2884	1
d4ece352-6159-11eb-991a-0242ac11000c	1023	1
d4fc5323-88ef-11ec-bac6-0242ac11000d	2221	1
d55d586c-40a1-11ed-9e5c-0a5801060347	3123	1
d5c6579c-b252-11eb-8c85-0242ac11000d	1498	1
d6058576-bd19-11eb-8c85-0242ac11000d	1042	2
d6541676-b4c3-11ec-bac6-0242ac11000d	2405	1
d66c56e7-f07b-11eb-b149-0242ac11000d	1743	1
d701e4e3-64bf-11ed-a9f8-0a5801050287	3321	1
d728667f-6b09-11ed-a9f8-0a5801050287	1528	2
d72bac14-8155-11ed-a9f8-0a5801050287	3548	1
d735d59b-d82d-11ec-aca9-0a58010006b2	2706	1
d781b9ff-a870-11ed-a9f8-0a5801050287	3742	1
d797659f-10ae-11ec-b149-0242ac11000d	1866	1
d7b86a0d-c21d-11ec-8343-0242ac11000d	2523	1
d7c2cf0c-f06a-11eb-b149-0242ac11000d	1742	1
d7d078f7-d910-11eb-8c85-0242ac11000d	1665	1
d7e11eae-b743-11ed-a9f8-0a5801050287	3883	1
d7f6b108-6ccc-11ed-a9f8-0a5801050287	3386	1
d8837b6e-b132-11ed-a9f8-0a5801050287	3823	1
d8d9f741-b668-11ec-bac6-0242ac11000d	2409	1
d90484ca-b9be-11ed-a9f8-0a5801050287	3896	1
d9518a96-b982-11ed-a9f8-0a5801050287	2486	3
d981f0e5-61f4-11ee-9d0f-0a5801010611	6341	1
d9884b4d-c33e-11ed-a9f8-0a5801050287	4002	1
d996dee0-3657-11eb-859e-0242ac11000c	1000	1
d9995c2c-a880-11ed-a9f8-0a5801050287	3746	1
d99a3646-6598-11ed-a9f8-0a5801050287	3344	1
d9c9760f-1794-11ec-b149-0242ac11000d	1903	1
d9d3e23f-f95d-11ed-8670-0a5801010376	4381	1
da37d43e-a218-11ed-a9f8-0a5801050287	3681	1
da97a5d4-883c-11ed-a9f8-0a5801050287	3621	1
db2ca7b9-ba75-11ed-a9f8-0a5801050287	3925	1
dbf87117-c6f6-11ed-a97c-0a5801020269	4041	1
dc175618-7fad-11ed-a9f8-0a5801050287	1491	2
dc2c1322-8dd1-11ec-bac6-0242ac11000d	2228	1
dc2d79e2-3126-11ee-9d0f-0a5801010611	4661	1
dce52ac8-4920-11ec-80d2-0242ac11000d	2069	1
dcf86874-b235-11eb-8c85-0242ac11000d	1483	1
ddc410cf-f0c9-11ed-8670-0a5801010376	4321	1
de3af21a-0051-11ee-8670-0a5801010376	4422	1
deeba9b0-6b08-11ed-a9f8-0a5801050287	3384	1
df184bd4-ba73-11ed-a9f8-0a5801050287	3908	1
df2cd6bf-1b1a-11ec-b149-0242ac11000d	1930	1
df5d779e-5c69-11ee-9d0f-0a5801010611	5881	1
df669a7d-d1f8-11eb-8c85-0242ac11000d	1643	1
dfc29578-74b4-11ed-a9f8-0a5801050287	3493	1
dfd96bae-cda1-11ed-a97c-0a5801020269	4114	1
e011c77b-6013-11ed-a9f8-0a5801050287	3103	2
e0477c31-ce2b-11ed-a97c-0a5801020269	4093	1
e0558b45-723c-11ed-a9f8-0a5801050287	3461	1
e068ac29-6a99-11ed-a9f8-0a5801050287	3371	1
e075a091-ba92-11ed-a9f8-0a5801050287	3929	1
e086ca8f-05cc-11ec-b149-0242ac11000d	1827	1
e0b9abb8-f969-11ed-8670-0a5801010376	4382	1
e1178348-a219-11ed-a9f8-0a5801050287	3682	1
e1d21b29-ee1c-11eb-b149-0242ac11000d	1366	2
e1ed54f5-5c6a-11ee-9d0f-0a5801010611	5921	1
e260ff4a-85c2-11ec-bac6-0242ac11000d	2206	1
e2aeab92-15a1-11ee-8670-0a5801010376	4542	1
e37ba5ed-b3fa-11ec-bac6-0242ac11000d	2401	1
e3f4b836-3efc-11ed-9e5c-0a5801060347	3105	1
e4598251-d82a-11ec-aca9-0a58010006b2	2705	1
e523b439-6690-11ee-9d0f-0a5801010611	3221	2
e52b2714-85c3-11ec-bac6-0242ac11000d	2207	1
e52ce095-b691-11ed-a9f8-0a5801050287	3870	1
e553c4a1-7d0a-11ec-80d2-0242ac11000d	2161	1
e56e1f8e-6021-11ed-a9f8-0a5801050287	3287	1
e603b9d5-05c6-11ec-b149-0242ac11000d	1822	1
e693181f-74b7-11ed-a9f8-0a5801050287	3499	1
e6b096a8-3ef7-11ed-9e5c-0a5801060347	1721	3
e6c64f8b-b692-11ed-a9f8-0a5801050287	3876	1
e70980bf-cd54-11ed-a97c-0a5801020269	4104	1
e70c6c91-b1ed-11ed-a9f8-0a5801050287	3837	1
e71a2346-680c-11ee-9d0f-0a5801010611	6381	1
e73cd99e-ce30-11ed-a97c-0a5801020269	4122	1
e7ccc5fe-7fbc-11ee-b98a-0a580104034e	6881	1
e855d8ca-293c-11ed-bcf6-0a58010403c1	2769	2
e8689c12-904f-11ee-9a6d-0a58010403cb	1481	3
e86e43ce-d9cf-11eb-8c85-0242ac11000d	1667	2
e8737951-ce0a-11ed-a97c-0a5801020269	1546	2
e8778f1d-4709-11ec-80d2-0242ac11000d	2062	1
e88116de-ba74-11ed-a9f8-0a5801050287	3918	1
e89dc707-b4e4-11ec-bac6-0242ac11000d	2408	1
e8b0ba66-d268-11eb-8c85-0242ac11000d	1645	1
e8e8cbdb-17b6-11ec-b149-0242ac11000d	1905	1
e9063e3b-1037-11ee-8670-0a5801010376	4521	1
e906ce93-487a-11ec-80d2-0242ac11000d	2067	1
e9374549-1f79-11ec-b149-0242ac11000d	1941	1
e9ae87b8-ce2e-11ed-a97c-0a5801020269	4096	1
ea4ce8c5-5c4d-11ee-9d0f-0a5801010611	5541	1
ea8b3e93-0d9b-11ee-8670-0a5801010376	4503	1
eaa56fad-1ac6-11ec-b149-0242ac11000d	1928	1
eadba320-9050-11ee-9a6d-0a58010403cb	1482	3
eb060fd0-b251-11eb-8c85-0242ac11000d	1496	1
eb2bb538-b250-11eb-8c85-0242ac11000d	1494	1
eb3b85b4-4304-11ed-9e5c-0a5801060347	2458	2
eb92380f-556c-11ec-80d2-0242ac11000d	2104	1
ebde70be-b691-11ed-a9f8-0a5801050287	3871	1
ec94de71-7143-11ed-a9f8-0a5801050287	3432	1
ed0efa2a-6b0a-11ed-a9f8-0a5801050287	3402	1
ed1223e1-c7f4-11ed-a97c-0a5801020269	4043	1
ed6b8af6-9052-11ee-9a6d-0a58010403cb	1497	3
edd13d51-b131-11ed-a9f8-0a5801050287	3818	1
ee2bfa26-d9cb-11eb-8c85-0242ac11000d	1666	1
eeb5d199-1038-11ee-8670-0a5801010376	4523	1
ef1b1ce9-7d49-11ee-b98a-0a580104034e	6761	1
ef2d701b-bbe5-11ec-bac6-0242ac11000d	2481	1
efa7af9b-5395-11ed-89eb-0a5801060416	3221	1
efbcea4d-fd32-11ec-8325-0a580107050e	2763	1
efe99d54-c930-11eb-8c85-0242ac11000d	1603	1
f02d32d2-4a26-11ed-89eb-0a5801060416	3142	1
f04be4e5-0542-11ee-8670-0a5801010376	4481	1
f057bf4d-5c52-11ee-9d0f-0a5801010611	5661	1
f0aa5532-bf10-11ed-a9f8-0a5801050287	3966	1
f0d9c18f-bbda-11ec-bac6-0242ac11000d	2457	1
f1082069-4e17-11ee-9d0f-0a5801010611	1825	2
f164a5e6-f07f-11eb-b149-0242ac11000d	1744	1
f16ce4c5-971b-11ed-a9f8-0a5801050287	3661	1
f1b5a873-413c-11ec-80d2-0242ac11000d	2045	1
f1d685d6-b942-11eb-8c85-0242ac11000d	1532	1
f205fddc-0444-11ee-8670-0a5801010376	4461	1
f214b9d2-b234-11eb-8c85-0242ac11000d	1482	1
f24f6771-a1d8-11eb-8c85-0242ac11000d	1407	1
f29393a7-cda1-11ed-a97c-0a5801020269	4115	1
f2c761fc-f97b-11ed-8670-0a5801010376	3582	2
f3392f85-cf70-11eb-8c85-0242ac11000d	1628	1
f3bcfc8f-b693-11ed-a9f8-0a5801050287	3880	1
f3bfc786-8d98-11ec-bac6-0242ac11000d	2226	1
f4117ae4-5c4c-11ee-9d0f-0a5801010611	5521	1
f42d481a-9323-11ed-a9f8-0a5801050287	2486	2
f4512dba-b690-11ed-a9f8-0a5801050287	3863	1
f49244bb-b042-11ed-a9f8-0a5801050287	3803	1
f4bc1f76-b422-11ec-bac6-0242ac11000d	2403	1
f4c04592-6add-11eb-b0c4-0242ac11000c	1022	2
f4db776c-257c-11ee-8670-0a5801010376	4624	1
f5549a6c-1b50-11ee-8670-0a5801010376	4601	1
f56b0399-7fb6-11ed-a9f8-0a5801050287	1828	3
f5b0586e-e9c4-11ed-9c88-0a5801010373	4301	1
f5d1fa3f-6012-11ed-a9f8-0a5801050287	3101	2
f65a6e52-7fab-11ed-a9f8-0a5801050287	1499	2
f67e10e4-f3f4-11ed-8670-0a5801010376	4361	1
f6ae3250-601e-11ed-a9f8-0a5801050287	3263	1
f6df65ad-a07b-11ec-bac6-0242ac11000d	2301	1
f6f2579b-d2ba-11ec-aca9-0a58010006b2	2625	1
f753a120-7d76-11ee-b98a-0a580104034e	6841	1
f7689eee-3efd-11ed-9e5c-0a5801060347	2771	2
f791a98b-b1ec-11ed-a9f8-0a5801050287	3831	1
f7bd04b7-fd30-11ec-8325-0a580107050e	2761	1
f7ea5fbf-b983-11ed-a9f8-0a5801050287	3895	1
f8182e2f-a1c7-11eb-8c85-0242ac11000d	1404	1
f82bb65a-e283-11ec-8325-0a580107050e	2741	1
f9337a79-72da-11ec-80d2-0242ac11000d	2044	2
f933b405-4135-11ec-80d2-0242ac11000d	2042	1
f9d77957-5c49-11ee-9d0f-0a5801010611	5461	1
f9e691d9-bb14-11ec-bac6-0242ac11000d	2462	1
fa42dfb2-ba75-11ed-a9f8-0a5801050287	3926	1
fa442720-fe93-11eb-b149-0242ac11000d	1806	1
fa91b158-b044-11ed-a9f8-0a5801050287	3812	1
fb1a3818-70e3-11ed-a9f8-0a5801050287	3430	1
fb53d19f-6b30-11ed-a9f8-0a5801050287	2203	5
fbb08268-3599-11ec-80d2-0242ac11000d	2003	1
fbc3367c-34d0-11ed-9e5c-0a5801060347	2842	2
fc50fb0e-971b-11ed-a9f8-0a5801050287	3662	1
fc5444a0-a859-11ed-a9f8-0a5801050287	3741	1
fc64812e-434a-11ee-9d0f-0a5801010611	2881	2
fca47727-7d4b-11ee-b98a-0a580104034e	6761	2
fcd0233c-fe80-11eb-b149-0242ac11000d	1803	1
fce5122c-1d76-11ec-b149-0242ac11000d	1934	1
fd0a2c72-7faf-11ed-a9f8-0a5801050287	1504	2
fd664bf4-677b-11eb-b0c4-0242ac11000c	1061	1
fd6cc056-d818-11ec-aca9-0a58010006b2	2203	2
fd7a01e3-5ac2-11ed-89eb-0a5801060416	3241	1
fd7ad70d-fdd5-11ec-8325-0a580107050e	2771	1
fdae5779-6ccd-11ed-a9f8-0a5801050287	3388	1
fdb5e106-cda0-11ed-a97c-0a5801020269	4086	1
fe1f3271-9db9-11eb-8c85-0242ac11000d	1383	1
fe420e23-056d-11ee-8670-0a5801010376	4462	1
ff14cf87-ba74-11ed-a9f8-0a5801050287	3919	1
ff3c61d9-1ab6-11ec-b149-0242ac11000d	1924	1
ff4fa320-07fe-11ed-8325-0a580107050e	2852	1
ff6f97ad-7093-11ed-a9f8-0a5801050287	3423	2
ff772da0-fd34-11ec-8325-0a580107050e	2766	1
ffbfb526-89df-11ee-9a6d-0a58010403cb	7001	1
fffe47bb-4759-11ee-9d0f-0a5801010611	5121	1
fffe53c8-c4ac-11ed-a97c-0a5801020269	4005	1
