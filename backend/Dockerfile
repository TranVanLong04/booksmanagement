# Sử dụng image node 20 tối giản
FROM node:20-alpine

# Thư mục làm việc trong container
WORKDIR /app

# Copy lock file trước để cài đặt dependency
COPY package*.json ./

# Cài đặt toàn bộ thư viện cần thiết
RUN npm install

# Copy source code (lưu ý sẽ có bind mount ở uploads trong compose)
COPY . .

# Expose cổng 5000 cho backend API
EXPOSE 5000

# Khởi động app
CMD ["npm", "start"]
