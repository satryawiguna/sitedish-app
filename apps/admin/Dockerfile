# Build stage
FROM node:22-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat

# Install pnpm
RUN npm install -g pnpm

# Development stage
FROM base AS development
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 3000
CMD ["pnpm", "--filter", "@sitedish/admin", "dev"]

# Builder stage
FROM base AS builder
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter @sitedish/admin build

# Production stage
FROM base AS production
ENV NODE_ENV=production

COPY --from=builder /app/pnpm-lock.yaml /app/package.json /app/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /app/apps/admin/.next ./apps/admin/.next
COPY --from=builder /app/apps/admin/package.json ./apps/admin/
COPY --from=builder /app/apps/admin/public ./apps/admin/public

WORKDIR /app/apps/admin

EXPOSE 3000
CMD ["pnpm", "start"]
