# О проекте

Портал «СветКадр» представляет собой информационную систему для подачи заявок на бронирование фотостудий.

# База данных

Запусти MariaDB в Docker. Подключись через HeidiSQL и выполни по порядку sql/setup.sql, затем sql/optional-reviews.sql. Скрипты используют базу exam_lightframe.

# Настройка окружения

Скопируй server/.env.example в server/.env. Заполни параметры подключения к MariaDB и JWT_SECRET. Для DB_PORT укажи порт Docker на хосте, по которому подключается HeidiSQL.

# Запуск и вход

Сервер — из корня Exam_LightFrame, после импорта SQL и настройки .env:

```
cd server
npm ci
npm run create-admin
npm run dev
```

Клиент — в новом терминале, тоже из корня Exam_LightFrame:

```
cd client
npm ci
npm run dev
```

Открой адрес, который выведет Vite. Для кода укажи экзаменационные реквизиты — Studio2027 / Demo2027!

[ER-диаграмма](docs/er-diagram.md)

[Скриншоты](client/public/screenshots)