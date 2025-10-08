# Используем официальный Node.js образ
FROM node:20-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем все файлы проекта
COPY . .

# Собираем Next.js приложение
RUN npm run build

# Открываем порт 3000
EXPOSE 3000

# Команда для запуска
CMD ["npm", "start"]
