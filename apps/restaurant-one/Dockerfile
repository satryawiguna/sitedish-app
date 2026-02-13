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

EXPOSE 3002
CMD ["pnpm", "--filter", "@sitedish/restaurant-one", "dev"]

# Builder stage
FROM base AS builder
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter @sitedish/restaurant-one build

# Production stage
FROM base AS production
ENV NODE_ENV=production

COPY --from=builder /app/pnpm-lock.yaml /app/package.json /app/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /app/apps/restaurant-one/.next ./apps/restaurant-one/.next
COPY --from=builder /app/apps/restaurant-one/package.json ./apps/restaurant-one/
COPY --from=builder /app/apps/restaurant-one/public ./apps/restaurant-one/public
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/shared ./shared

EXPOSE 3002
CMD ["pnpm", "--filter", "@sitedish/restaurant-one", "start"]
