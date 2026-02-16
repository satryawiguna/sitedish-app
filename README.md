# Sitedish Monorepo

## 🏗️ Architecture Overview

This is a modern, scalable monorepo following clean architecture principles. It uses:

- **Next.js 15** for both restaurant-one and restaurant-two applications
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Material UI (MUI)** for component library
- **Formik + Yup** for form management
- **Turbo** for orchestrating tasks
- **pnpm** for package management

## 📁 Project Structure

\`\`\`
sitedish-app/
├── apps/
│ ├── restaurant-one/ # Customer-facing application (port 3000)
│ │ ├── src/
│ │ │ ├── app/ # Next.js App Router
│ │ │ ├── components/ # Reusable components
│ │ │ ├── features/ # Feature modules
│ │ │ ├── lib/ # Utilities & config
│ │ │ └── styles/ # Global styles
│ │ └── public/ # Static assets
│ └── restaurant-two/ # Admin dashboard (port 3001)
│ └── src/ # Same structure as restaurant-one
│
├── packages/ # Shared configurations
│ ├── eslint-config/
│ └── typescript-config/
│
├── shared/ # Domain logic & utilities
│ ├── types/ # Type definitions
│ ├── hooks/ # Custom React hooks
│ ├── constants/ # App constants
│ └── utils/ # Utility functions
│
├── test/ # Testing setup
└── docs/ # Documentation
\`\`\`

## 🚀 Quick Start

### Prerequisites

- Node.js 22+
- pnpm 9+

### Installation

\`\`\`bash

# Install dependencies

pnpm install

# Set up environment variables

cp apps/restaurant-one/.env.example apps/restaurant-one/.env.development.local
cp apps/restaurant-two/.env.example apps/restaurant-two/.env.development.local
\`\`\`

### Development

\`\`\`bash

# Start all apps

pnpm dev

# Start specific app

pnpm --filter @sitedish/restaurant-one dev
pnpm --filter @sitedish/restaurant-two dev

# Run type checking

pnpm type-check

# Run linting

pnpm lint
pnpm lint:fix

# Run tests

pnpm test

# Format code

pnpm format
\`\`\`

### Building

\`\`\`bash

# Build all apps

pnpm build

# Start production server

pnpm start
\`\`\`

## 🐳 Docker

### Development

\`\`\`bash

# Start services with hot reload

pnpm docker:dev:build

# View logs

pnpm docker:dev:logs

# Stop services

pnpm docker:dev:down
\`\`\`

### Production

\`\`\`bash

# Build and start production containers

pnpm docker:prod:build

# View logs

pnpm docker:prod:logs

# Stop services

pnpm docker:prod:down

````

## 🚢 CI/CD & Deployment

This project uses **Bitbucket Pipelines** for continuous integration and deployment with Docker containers.

### Pipeline Overview

The pipeline automatically:
- Installs dependencies using **pnpm**
- Runs **linting** and **type checking** (parallel)
- Executes **tests** (parallel)
- Performs **security scanning**
- Builds **Docker images** for all apps
- Pushes images to **Docker registry**
- Deploys to **development/production** servers

### Automatic Deployments

| Branch        | Action                                    |
| ------------- | ----------------------------------------- |
| `development` | Auto-deploy to development server         |
| `main`        | Build images (manual deploy to prod)      |
| `rc/*`        | Build and test (no deployment)            |
| Feature       | Test and lint only                        |

### Manual Pipelines

Access via: **Pipelines → Run pipeline → Custom**

- **deploy-to-development** - Deploy any branch to dev
- **deploy-to-production** - Deploy to production (requires approval)
- **build-images-only** - Build Docker images without deploying
- **quick-test** - Run tests without building images

### Setup Deployment

1. **Run setup script:**
   ```bash
   ./scripts/deploy-setup.sh
````

2. **Configure Bitbucket Variables**

   Go to: **Repository Settings → Pipelines → Repository variables**

   Required variables:

   ```
   DOCKER_USERNAME=<your-docker-username>
   DOCKER_PASSWORD=<your-docker-password> (Secured ✓)
   DOCKER_REGISTRY=docker.io
   SSH_PRIVATE_KEY=<your-ssh-private-key> (Secured ✓)
   HOST=<server-hostname>
   USER=<ssh-username>
   APP_PATH=/var/www/sitedish
   ```

3. **Prepare Server:**

   ```bash
   # Install Docker & Docker Compose
   curl -fsSL https://get.docker.com | sh

   # Create app directory
   mkdir -p /var/www/sitedish
   cd /var/www/sitedish
   git clone <your-repo-url> .

   # Setup environment files
   cp apps/admin/.env.example apps/admin/.env.production.local
   cp apps/restaurant-one/.env.example apps/restaurant-one/.env.production.local
   cp apps/restaurant-two/.env.example apps/restaurant-two/.env.production.local
   ```

### Deployment Process

#### Development

```bash
# Push to development branch (auto-deploys)
git checkout development
git merge feature/new-feature
git push origin development
```

#### Production

```bash
# 1. Merge to main
git checkout main
git merge development
git push origin main

# 2. Trigger manual deployment in Bitbucket Pipelines
#    Go to: Pipelines → Run pipeline → deploy-to-production
```

### Monitoring Deployments

```bash
# SSH to server
ssh user@your-server.com

# Check running containers
docker-compose -f docker-compose.prod.yml ps

# Follow logs
docker-compose -f docker-compose.prod.yml logs -f

# Check specific service
docker-compose -f docker-compose.prod.yml logs admin

# Resource usage
docker stats
```

### Rollback

```bash
# On server
cd /var/www/sitedish

# View available images
docker images | grep sitedish

# Rollback to previous image
docker-compose -f docker-compose.prod.yml down
# Edit docker-compose.prod.yml to use previous image tag
docker-compose -f docker-compose.prod.yml up -d
```

### Deployment Architecture

```
┌─────────────────┐
│ Bitbucket       │
│ Repository      │
└────────┬────────┘
         │
         ├─→ Pipelines (CI/CD)
         │   ├─→ Install Dependencies (pnpm)
         │   ├─→ Lint & Type Check
         │   ├─→ Run Tests
         │   ├─→ Security Scan
         │   ├─→ Build Docker Images
         │   └─→ Push to Registry
         │
         ▼
┌─────────────────┐
│ Docker Registry │
│ (Hub/ECR)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Cloud Server    │
│ (EC2/VPS)       │
│  ├─ admin:3001  │
│  ├─ rest-1:3003 │
│  └─ rest-2:3005 │
└─────────────────┘
```

### Documentation

For detailed deployment instructions, see:

- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - Complete deployment guide
- [bitbucket-pipelines.yml](./bitbucket-pipelines.yml) - Pipeline configuration

## 📦 Shared Packages

### @sitedish/shared-types

Global TypeScript type definitions

\`\`\`typescript
import type { User, Product, Order } from "@sitedish/shared-types";
\`\`\`

### @sitedish/shared-hooks

Custom React hooks

\`\`\`typescript
import { useDebounce, useLocalStorage, useAsync } from "@sitedish/shared-hooks";
\`\`\`

### @sitedish/shared-constants

Application constants

\`\`\`typescript
import { API_ENDPOINTS, ROUTES, LOCAL_STORAGE_KEYS } from "@sitedish/shared-constants";
\`\`\`

### @sitedish/shared-utils

Utility functions

\`\`\`typescript
import { formatDate, slugify, isEmail } from "@sitedish/shared-utils";
\`\`\`

## 🏛️ Architecture Principles

### Feature-Based Organization

Code is organized by feature/domain, not by type:

- Each feature has its own folder containing:
  - **api/** - API endpoints
  - **hooks/** - Feature-specific hooks
  - **components/** - Feature-specific components
  - **store/** - Local state management

### Separation of Concerns

- **Presentation Layer** - React components
- **Business Logic Layer** - Features and hooks
- **Data Layer** - API clients and utilities
- **Shared Layer** - Types, constants, utilities

### Type Safety

- Strict TypeScript configuration
- Shared type definitions
- No `any` types allowed

### Code Quality

- ESLint configuration enforced across monorepo
- Prettier for code formatting
- Type checking in CI/CD

## 🧪 Testing

\`\`\`bash

# Run all tests

pnpm test

# Watch mode

pnpm test:watch

# Coverage

pnpm test:coverage
\`\`\`

## 📚 Technology Stack

| Category           | Technology                     |
| ------------------ | ------------------------------ |
| Runtime            | Node.js 22+                    |
| Framework          | Next.js 15                     |
| Language           | TypeScript 5.7+                |
| Package Manager    | pnpm 9+                        |
| Build Orchestrator | Turborepo 2+                   |
| Styling            | Tailwind CSS 3 + Material UI 6 |
| Forms              | Formik 2 + Yup 1               |
| State Management   | Zustand                        |
| HTTP Client        | Axios                          |
| Container          | Docker + Docker Compose        |

## 🔒 Environment Variables

### Restaurant One App (\`apps/restaurant-one/.env.local\`)

\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:3000/api
\`\`\`

### Restaurant Two App (\`apps/restaurant-two/.env.local\`)

\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:3000/api
\`\`\`

## 📖 Best Practices

1. **Feature First** - Organize by feature domains
2. **Type Safety** - Use TypeScript strictly
3. **DRY** - Extract reusable logic to shared packages
4. **Clean Code** - Follow ESLint and Prettier rules
5. **Testing** - Write tests for critical features
6. **Documentation** - Keep code self-documenting

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run \`pnpm lint:fix\` and \`pnpm format\`
4. Run \`pnpm type-check\` and \`pnpm test\`
5. Create a pull request

## 📝 License

MIT
