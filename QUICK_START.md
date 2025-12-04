# 🚀 Быстрый старт для деплоя

## Вариант 1: Railway + GitHub (5 минут)

### 1. Подготовьте код
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Деплой на Railway
1. Зайдите на [railway.app](https://railway.app)
2. Нажмите **"New Project"** → **"Deploy from GitHub repo"**
3. Выберите репозиторий
4. Подождите 2-3 минуты
5. Нажмите **"Generate Domain"** в настройках

✅ Готово! Приложение развернуто.

---

## Вариант 2: Railway CLI (2 минуты)

```bash
# Установите CLI
npm i -g @railway/cli

# Авторизуйтесь
railway login

# Инициализируйте проект
railway init

# Деплой
railway up

# Получите домен
railway domain
```

✅ Готово!

---

## Вариант 3: Локальное тестирование Docker

```bash
# Запустите скрипт
./docker-build-test.sh

# Откройте http://localhost:8080
```

---

## Проверка перед деплоем

```bash
# Убедитесь, что проект собирается
npm run build

# Проверьте наличие файлов
ls -la Dockerfile nginx.conf .dockerignore
```

---

## Полная инструкция

См. [RAILWAY_DEPLOY.md](./RAILWAY_DEPLOY.md) для детальной информации.

## Помощь

- Railway Docs: https://docs.railway.app
- Проблемы с Docker: проверьте логи в Railway Dashboard
- React Router не работает: проверьте `nginx.conf`
