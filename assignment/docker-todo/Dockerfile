# 1. Base image
FROM node:20-alpine

# 2. Working directory
WORKDIR /app

# 3. Copy dependency files first (better layer caching)
COPY package*.json ./

# 4. Install dependencies inside the image
RUN npm install --omit=dev

# 5. Copy application source code
COPY . .

# 6. Application port and data directory
ENV PORT=3000
ENV DATA_DIR=/app/data

# 7. Expose the container port
EXPOSE 3000

# 8. Start the application (listens on 0.0.0.0)
CMD ["node", "server.js"]
