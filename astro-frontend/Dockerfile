# Frontend Astro - Build and Preview
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

EXPOSE 3000

# Run preview server on port 3000
CMD ["npm", "run", "preview"]
