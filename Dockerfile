# Многоэтапная сборка для оптимизации размера образа

# Этап 1: Сборка приложения
FROM node:20-alpine AS builder

WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --legacy-peer-deps

# Копируем весь исходный код
COPY . .

# Собираем приложение для production
RUN npm run build

# Этап 2: Production образ с nginx
FROM nginx:alpine

# Копируем собранное приложение из предыдущего этапа
COPY --from=builder /app/build /usr/share/nginx/html

# Копируем конфигурацию nginx для React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем порт (Railway автоматически определит PORT)
EXPOSE 80

# Запускаем nginx
CMD ["nginx", "-g", "daemon off;"]
