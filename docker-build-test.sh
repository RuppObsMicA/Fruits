#!/bin/bash

# Скрипт для локальной проверки Docker образа перед деплоем

echo "🔨 Сборка Docker образа..."
docker build -t fruits-in-choco-frontend:test .

if [ $? -ne 0 ]; then
    echo "❌ Ошибка при сборке образа"
    exit 1
fi

echo "✅ Образ успешно собран"
echo ""
echo "🚀 Запуск контейнера на порту 8080..."
docker run -d -p 8080:80 --name fruits-test fruits-in-choco-frontend:test

if [ $? -ne 0 ]; then
    echo "❌ Ошибка при запуске контейнера"
    exit 1
fi

echo "✅ Контейнер запущен"
echo ""
echo "🌐 Приложение доступно по адресу: http://localhost:8080"
echo ""
echo "Для просмотра логов: docker logs fruits-test"
echo "Для остановки: docker stop fruits-test"
echo "Для удаления: docker rm fruits-test"
