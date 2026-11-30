# Build context is the repo root (npm workspaces share one lockfile).
FROM node:22-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/

FROM base AS build
RUN npm ci -w @wallet/api
COPY packages/shared packages/shared
COPY apps/api apps/api
# prisma generate reads the config, which requires DATABASE_URL to be set.
# It does not connect, so a placeholder is enough at build time.
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npm run build -w @wallet/api

FROM base AS prod-deps
RUN npm ci -w @wallet/api --omit=dev && mkdir -p apps/api/node_modules

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=prod-deps /app/node_modules node_modules
COPY --from=prod-deps /app/apps/api/node_modules apps/api/node_modules
COPY --from=build /app/apps/api/dist apps/api/dist
COPY apps/api/package.json apps/api/prisma.config.ts apps/api/
COPY apps/api/prisma apps/api/prisma
WORKDIR /app/apps/api
USER node
EXPOSE 4100
ENV NPM_CONFIG_UPDATE_NOTIFIER=false
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/prisma/seed.js --if-empty && node dist/src/server.js"]
