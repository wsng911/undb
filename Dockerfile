FROM node:22-alpine AS builder

WORKDIR /app

RUN apk add --no-cache git && \
    git config --global user.email "dev@example.com" && \
    git config --global user.name "dev"

RUN npm install -g bun

COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

COPY . .

RUN git init && git add -A && git commit -m "init" || true

RUN bun run build

FROM oven/bun:latest

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

RUN mkdir -p /app/data

ENV NODE_ENV=production
ENV UNDB_DATA_DIR=/app/data

EXPOSE 3721

CMD ["bun", "dist/index.js"]
