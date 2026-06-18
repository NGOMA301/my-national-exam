# Build stage
FROM node:20-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
ARG VITE_API_URL=/api
ARG VITE_ENABLE_LOCAL_STORAGE=true
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_ENABLE_LOCAL_STORAGE=$VITE_ENABLE_LOCAL_STORAGE
RUN npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
COPY --from=client-build /app/client/dist ./client/dist
ENV NODE_ENV=production
ENV PORT=4000
EXPOSE 4000
CMD ["node", "server.js"]
