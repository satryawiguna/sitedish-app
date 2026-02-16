# Deployment Guide for Sitedish Monorepo

This document provides comprehensive instructions for deploying the Sitedish monorepo using Docker containers via Bitbucket Pipelines.

## 📋 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Pipeline Structure](#pipeline-structure)
- [Deployment Process](#deployment-process)
- [Rollback Procedure](#rollback-procedure)
- [Troubleshooting](#troubleshooting)

## 🔍 Overview

The deployment pipeline uses:

- **pnpm** for dependency management in monorepo
- **Turbo** for build caching and optimization
- **Docker** for containerization
- **Docker Compose** for orchestration
- **Bitbucket Pipelines** for CI/CD automation

### Architecture

```
┌─────────────────┐
│ Bitbucket       │
│ Pipelines       │
└────────┬────────┘
         │
         ├─→ Install Dependencies (pnpm)
         ├─→ Lint & Type Check (parallel)
         ├─→ Run Tests (parallel)
         ├─→ Security Scan
         ├─→ Build Docker Images
         └─→ Deploy to Server
```

## 📦 Prerequisites

### 1. Docker Registry Setup

You need a Docker registry to store your images. Options:

#### Option A: Docker Hub (Recommended for small teams)

1. Create account at https://hub.docker.com
2. Create repository for each app:
   - `sitedish-admin`
   - `sitedish-restaurant-one`
   - `sitedish-restaurant-two`

#### Option B: AWS ECR (Recommended for production)

```bash
# Create ECR repositories
aws ecr create-repository --repository-name sitedish-admin
aws ecr create-repository --repository-name sitedish-restaurant-one
aws ecr create-repository --repository-name sitedish-restaurant-two
```

### 2. Server Setup

Your cloud server (EC2/VPS) needs:

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install Git
sudo apt-get update && sudo apt-get install -y git

# Create application directory
sudo mkdir -p /var/www/sitedish
sudo chown $USER:$USER /var/www/sitedish
```

### 3. SSH Key Setup

Generate SSH key for deployment:

```bash
# On your local machine
ssh-keygen -t ed25519 -C "bitbucket-deployment" -f ~/.ssh/bitbucket_deploy

# Copy public key to server
ssh-copy-id -i ~/.ssh/bitbucket_deploy.pub user@your-server.com

# Get private key content (add this to Bitbucket)
cat ~/.ssh/bitbucket_deploy
```

## 🔐 Environment Variables

### Required Bitbucket Repository Variables

Set these in: **Repository Settings → Pipelines → Repository variables**

#### Docker Registry Variables

**For Docker Hub:**

```
DOCKER_USERNAME=your-dockerhub-username
DOCKER_PASSWORD=your-dockerhub-password (Secured ✓)
DOCKER_REGISTRY=docker.io
```

**For AWS ECR:**

```
DOCKER_USERNAME=AWS
DOCKER_PASSWORD=<ECR_PASSWORD> (Secured ✓)
DOCKER_REGISTRY=123456789.dkr.ecr.us-east-1.amazonaws.com
```

#### Deployment Variables

**For Development Environment:**

```
# Development Environment Variables
SSH_PRIVATE_KEY=<paste-private-key-content> (Secured ✓)
HOST=dev.sitedish.com
USER=ubuntu
APP_PATH=/var/www/sitedish
ENVIRONMENT=development
```

**For Production Environment:**

```
# Production Environment Variables
SSH_PRIVATE_KEY=<paste-private-key-content> (Secured ✓)
HOST=sitedish.com
USER=ubuntu
APP_PATH=/var/www/sitedish
ENVIRONMENT=production
```

### Application Environment Files

Ensure these files exist on your server:

**Development:**

```bash
# /var/www/sitedish/apps/admin/.env.development.local
# /var/www/sitedish/apps/restaurant-one/.env.development.local
# /var/www/sitedish/apps/restaurant-two/.env.development.local
```

**Production:**

```bash
# /var/www/sitedish/apps/admin/.env.production.local
# /var/www/sitedish/apps/restaurant-one/.env.production.local
# /var/www/sitedish/apps/restaurant-two/.env.production.local
```

## 🏗️ Pipeline Structure

### Automatic Pipelines

#### 1. Development Branch

```yaml
development branch → Auto-deploy to development server
```

Steps:

1. Install dependencies
2. Lint & type check (parallel)
3. Run tests (parallel)
4. Security scan
5. Build Docker images
6. Deploy to development

#### 2. Main Branch

```yaml
main branch → Build images only (manual deploy to production)
```

Steps:

1. Install dependencies
2. Lint & type check
3. Security scan
4. Build Docker images
5. Wait for manual production deployment trigger

### Manual Pipelines

Access via: **Pipelines → Run pipeline → Custom**

#### 1. `deploy-to-development`

Manually deploy any branch to development environment.

#### 2. `deploy-to-production`

Manually deploy to production (recommended for main branch only).

#### 3. `build-images-only`

Build Docker images without deploying.

#### 4. `quick-test`

Run tests and linting without building Docker images.

## 🚀 Deployment Process

### Automated Development Deployment

1. **Create feature branch:**

   ```bash
   git checkout -b feature/new-feature
   # Make changes
   git commit -m "Add new feature"
   git push origin feature/new-feature
   ```

2. **Merge to development:**

   ```bash
   git checkout development
   git merge feature/new-feature
   git push origin development
   ```

3. **Pipeline auto-deploys to dev server**
   - Monitor in Bitbucket Pipelines

### Manual Production Deployment

1. **Ensure main branch is ready:**

   ```bash
   git checkout main
   git merge development
   git push origin main
   ```

2. **Pipeline builds images automatically**

3. **Trigger manual production deployment:**
   - Go to Bitbucket → Pipelines
   - Click "Run pipeline"
   - Select "Custom: deploy-to-production"
   - Click "Run"

4. **Monitor deployment:**
   - Watch pipeline logs
   - Verify health checks pass
   - Check application is responding

### Zero-Downtime Deployment (Production)

The production pipeline implements rolling updates:

1. **Admin app** updated first (20s wait)
2. **Restaurant-one** updated next (20s wait)
3. **Restaurant-two** updated last (20s wait)
4. Health checks verify each service before proceeding

## ↩️ Rollback Procedure

### Quick Rollback (Recommended)

1. **SSH into server:**

   ```bash
   ssh user@your-server.com
   cd /var/www/sitedish
   ```

2. **List available images:**

   ```bash
   docker images | grep sitedish
   ```

3. **Find previous working image tag** (e.g., `abc1234`)

4. **Update docker-compose.prod.yml:**

   ```yaml
   services:
     admin:
       image: ${REGISTRY}/${DOCKER_USERNAME}/sitedish-admin:abc1234
   ```

5. **Restart services:**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d --force-recreate
   ```

### Re-deploy Previous Commit

1. Find the previous working commit hash
2. In Bitbucket, go to that commit
3. Run custom pipeline "deploy-to-production" from that commit

## 🔧 Troubleshooting

### Pipeline Fails at "Build Docker Images"

**Issue:** Docker build fails or times out

**Solution:**

```bash
# Check Dockerfile syntax
docker build -f apps/admin/Dockerfile .

# Increase pipeline timeout in bitbucket-pipelines.yml
options:
  max-time: 60  # Increase from 30 to 60 minutes
```

### Deployment Fails - Services Unhealthy

**Issue:** Health checks fail after deployment

**Solution:**

```bash
# SSH to server
ssh user@server

# Check container logs
docker-compose -f docker-compose.prod.yml logs admin
docker-compose -f docker-compose.prod.yml logs restaurant-one

# Check container status
docker-compose -f docker-compose.prod.yml ps

# Restart specific service
docker-compose -f docker-compose.prod.yml restart admin
```

### Cannot Connect to Docker Registry

**Issue:** "unauthorized: authentication required"

**Solution:**

1. Verify `DOCKER_USERNAME` and `DOCKER_PASSWORD` in Bitbucket
2. For AWS ECR, regenerate password:
   ```bash
   aws ecr get-login-password --region us-east-1
   ```
3. Update `DOCKER_PASSWORD` in Bitbucket variables

### pnpm Install Fails

**Issue:** "Lockfile is up to date, resolution step is skipped"

**Solution:**

```bash
# Locally regenerate lockfile
pnpm install --no-frozen-lockfile
git add pnpm-lock.yaml
git commit -m "Update pnpm lockfile"
git push
```

### SSH Connection Refused

**Issue:** Cannot SSH to server

**Solution:**

1. Verify `SSH_PRIVATE_KEY` format:
   ```
   -----BEGIN OPENSSH PRIVATE KEY-----
   [key content]
   -----END OPENSSH PRIVATE KEY-----
   ```
2. Verify public key on server:
   ```bash
   cat ~/.ssh/authorized_keys
   ```
3. Test SSH manually:
   ```bash
   ssh -i ~/.ssh/bitbucket_deploy user@server
   ```

## 📊 Monitoring

### Check Deployment Status

```bash
# On server
docker-compose -f docker-compose.prod.yml ps

# Check resource usage
docker stats

# View logs (last 100 lines)
docker-compose -f docker-compose.prod.yml logs --tail=100

# Follow logs in real-time
docker-compose -f docker-compose.prod.yml logs -f
```

### Health Check Endpoints

Verify applications are running:

```bash
# Admin
curl http://your-server:3001/

# Restaurant One
curl http://your-server:3003/

# Restaurant Two
curl http://your-server:3005/
```

## 🔒 Security Best Practices

1. **Never commit secrets** to repository
2. **Use Bitbucket "Secured" variables** for sensitive data
3. **Rotate SSH keys** periodically
4. **Review security scan** results before deployment
5. **Keep Docker images updated** regularly
6. **Use environment-specific variables** on server
7. **Implement network policies** in Docker Compose
8. **Enable Docker Content Trust** for image verification

## 📝 Maintenance Tasks

### Weekly

- Review pipeline build times
- Check disk space on servers: `df -h`
- Clean old Docker images: `docker system prune -a`

### Monthly

- Update dependencies: `pnpm update`
- Review security audit: `pnpm audit`
- Backup environment files
- Rotate credentials

### Quarterly

- Update Node.js version
- Update pnpm version
- Review and optimize Dockerfiles
- Load testing

## 🆘 Support

For issues or questions:

1. Check pipeline logs in Bitbucket
2. Review this documentation
3. Check container logs on server
4. Contact DevOps team

---

**Last Updated:** February 2026
**Maintained by:** Sitedish DevOps Team
