# Инструкция по деплою на Railway

## Предварительные требования

1. Аккаунт на [Railway.app](https://railway.app)
2. Установленный Git в вашем проекте
3. GitHub/GitLab аккаунт (опционально, но рекомендуется)

## Метод 1: Деплой через GitHub (Рекомендуется)

### Шаг 1: Подготовка репозитория

```bash
# Если еще не инициализирован git
git init

# Добавьте все файлы
git add .

# Создайте коммит
git commit -m "Initial commit for Railway deployment"

# Создайте репозиторий на GitHub и подключите его
git remote add origin https://github.com/ваш-username/ваш-репозиторий.git
git branch -M main
git push -u origin main
```

### Шаг 2: Настройка Railway

1. Зайдите на [Railway.app](https://railway.app)
2. Нажмите "Login" и авторизуйтесь через GitHub
3. Нажмите "New Project"
4. Выберите "Deploy from GitHub repo"
5. Выберите ваш репозиторий из списка
6. Railway автоматически обнаружит Dockerfile и начнет деплой

### Шаг 3: Настройка переменных окружения (если нужно)

1. В панели Railway откройте ваш проект
2. Перейдите во вкладку "Variables"
3. Добавьте необходимые переменные окружения (если есть)

### Шаг 4: Получение URL

1. После успешного деплоя перейдите во вкладку "Settings"
2. В разделе "Domains" нажмите "Generate Domain"
3. Railway создаст домен вида: `your-app.up.railway.app`

## Метод 2: Деплой через Railway CLI

### Шаг 1: Установка Railway CLI

```bash
# macOS/Linux
npm i -g @railway/cli

# Или через brew (macOS)
brew install railway
```

### Шаг 2: Авторизация

```bash
railway login
```

### Шаг 3: Инициализация проекта

```bash
# В директории проекта
railway init

# Выберите "Create a new project" или подключитесь к существующему
```

### Шаг 4: Деплой

```bash
railway up
```

### Шаг 5: Получение URL

```bash
# Добавьте домен
railway domain
```

## Метод 3: Ручной деплой через Docker Registry

### Шаг 1: Сборка Docker образа

```bash
# В директории проекта
docker build -t fruits-in-choco-frontend .
```

### Шаг 2: Тестирование локально

```bash
# Запустите контейнер
docker run -p 8080:80 fruits-in-choco-frontend

# Откройте браузер: http://localhost:8080
```

### Шаг 3: Пуш в Railway

```bash
# Авторизуйтесь в Railway CLI
railway login

# Подключите проект
railway link

# Задеплойте
railway up
```

## Автоматические обновления

После первого деплоя через GitHub:
- Каждый `git push` в `main` ветку автоматически запустит новый деплой
- Вы можете настроить деплой из других веток в настройках Railway

## Проверка статуса деплоя

```bash
# Через CLI
railway status

# Просмотр логов
railway logs
```

## Настройка кастомного домена

1. В Railway панели откройте проект
2. Перейдите в "Settings" → "Domains"
3. Нажмите "Custom Domain"
4. Введите ваш домен
5. Настройте DNS записи согласно инструкциям Railway:
   - Добавьте CNAME запись, указывающую на ваш Railway домен

## Переменные окружения для production

Если у вас есть `.env` файл, добавьте переменные в Railway:

1. Откройте проект в Railway
2. Перейдите во вкладку "Variables"
3. Добавьте все переменные из `.env`

Например:
```
REACT_APP_API_URL=https://your-backend-api.com
REACT_APP_ENV=production
```

## Мониторинг и логи

```bash
# Просмотр логов в реальном времени
railway logs --follow

# Просмотр использования ресурсов
railway status
```

## Откат к предыдущей версии

1. В Railway панели откройте "Deployments"
2. Найдите предыдущий успешный деплой
3. Нажмите "Redeploy"

## Полезные команды Railway CLI

```bash
# Открыть проект в браузере
railway open

# Подключиться к проекту
railway link

# Отключиться от проекта
railway unlink

# Удалить проект
railway delete

# Просмотр всех проектов
railway list
```

## Troubleshooting

### Ошибка: "Build failed"
- Проверьте логи в Railway dashboard
- Убедитесь, что все зависимости установлены
- Проверьте, что `package.json` содержит все необходимые пакеты

### Ошибка: "Application not responding"
- Проверьте, что nginx запущен (смотрите логи)
- Убедитесь, что порт 80 открыт в Dockerfile
- Проверьте конфигурацию nginx.conf

### Роуты не работают (404 на обновление страницы)
- Убедитесь, что nginx.conf настроен правильно
- Проверьте, что файл nginx.conf копируется в образ

### Статические файлы не загружаются
- Проверьте пути к файлам в public/
- Убедитесь, что файлы скопированы в /usr/share/nginx/html

## Стоимость

Railway предоставляет:
- $5 бесплатных кредитов каждый месяц
- После использования кредитов - оплата по факту использования
- Приостановка неактивных сервисов для экономии

## Альтернативные платформы

Если Railway не подходит, можно использовать:
- **Vercel** - оптимизирована для React (но может потребовать изменений)
- **Netlify** - простой деплой для статических сайтов
- **Render** - аналог Railway с похожим интерфейсом
- **DigitalOcean App Platform** - более дорогой, но стабильный вариант

## Дополнительная информация

- Документация Railway: https://docs.railway.app
- Поддержка: https://railway.app/help
- Статус сервисов: https://railway.app/status
