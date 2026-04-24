# 智慧水务前端 Dockerfile
FROM node:18

WORKDIR /app

# 先复制 package.json 并安装依赖
COPY package.json ./
RUN npm install

# 复制源代码
COPY . .

# 暴露端口
EXPOSE 3000

# 使用 vite preview 用于生产，或 npm run dev 用于开发
# 开发模式需要修改 vite.config.ts 的代理配置
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]