FROM oven/bun:1-alpine AS build
WORKDIR /app

ARG DATABASE_URL
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_CDN_URL

ENV DATABASE_URL=$DATABASE_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_CDN_URL=$NEXT_PUBLIC_CDN_URL

RUN apk add --no-cache g++ libpq-dev make python3
COPY bun.lock package.json turbo.jsonc ./
COPY frontend/package.json ./frontend/package.json
COPY packages/sql ./packages/sql

RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

EXPOSE 3000
CMD ["bun", "-F", "frontend", "start"]
