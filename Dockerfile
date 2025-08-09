# Build stage
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Production stage (gọn nhẹ)
FROM node:20-alpine
WORKDIR /app
COPY --from=build /app ./
EXPOSE 3005
CMD ["node", "index.js"]