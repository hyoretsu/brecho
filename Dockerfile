FROM oven/bun:1-alpine AS base
WORKDIR /app
RUN apk add --no-cache g++ libpq-dev make python3
COPY bun.lock package.json prisma.config.ts ./
COPY prisma ./prisma/

FROM base AS build
WORKDIR /app
RUN bun install --frozen-lockfile
COPY . .

ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_CDN_URL
ARG NEXT_PUBLIC_S3_URL

ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_CDN_URL=$NEXT_PUBLIC_CDN_URL
ENV NEXT_PUBLIC_S3_URL=$NEXT_PUBLIC_S3_URL

RUN bun run build

FROM base AS prod-deps
RUN bun install --frozen-lockfile --production

FROM oven/bun:1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# vinext start is required at runtime to serve the dist output
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/bunfig.toml /app/package.json ./

EXPOSE 3000
CMD ["bun", "start"]
