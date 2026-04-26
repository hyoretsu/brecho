FROM oven/bun:1-alpine AS base
WORKDIR /app
RUN apk add --no-cache g++ libpq-dev make python3
COPY bun.lock package.json turbo.jsonc ./
COPY frontend/package.json ./frontend/package.json
COPY packages/sql ./packages/sql

ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN bun install --frozen-lockfile

COPY . .

FROM base AS build
ARG DATABASE_URL
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_CDN_URL

ENV DATABASE_URL=$DATABASE_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_CDN_URL=$NEXT_PUBLIC_CDN_URL

RUN bun run build

FROM oven/bun:1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=build /app ./

EXPOSE 3000
CMD ["bun", "-F", "frontend", "start"]
