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

EXPOSE 3004
CMD ["pnpm", "--filter", "@sitedish/restaurant-two", "dev"]

# Builder stage
FROM base AS builder
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter @sitedish/restaurant-two build

# Production stage
FROM base AS production
ENV NODE_ENV=production

COPY --from=builder /app/pnpm-lock.yaml /app/package.json /app/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /app/apps/restaurant-two/.next ./apps/restaurant-two/.next
COPY --from=builder /app/apps/restaurant-two/package.json ./apps/restaurant-two/
COPY --from=builder /app/apps/restaurant-two/public ./apps/restaurant-two/public
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/shared ./shared

EXPOSE 3004
CMD ["pnpm", "--filter", "@sitedish/restaurant-two", "start"]
