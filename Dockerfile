FROM node:20-alpine

# Create app dir
WORKDIR /app

# Install deps first (better Docker layer cache)
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

# Copy source
COPY . .

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
