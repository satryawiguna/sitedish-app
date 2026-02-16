# 🚀 Deployment Setup Checklist

Use this checklist to set up CI/CD deployment for the Sitedish monorepo.

## Prerequisites Setup

### ☐ 1. Docker Registry

Choose one and complete setup:

**Option A: Docker Hub** (Easiest)

- [ ] Create account at https://hub.docker.com
- [ ] Create repositories:
  - [ ] `sitedish-admin`
  - [ ] `sitedish-restaurant-one`
  - [ ] `sitedish-restaurant-two`
- [ ] Generate access token: Account Settings → Security → New Access Token
- [ ] Save username and token

**Option B: AWS ECR** (Production)

```bash
aws ecr create-repository --repository-name sitedish-admin
aws ecr create-repository --repository-name sitedish-restaurant-one
aws ecr create-repository --repository-name sitedish-restaurant-two
aws ecr get-login-password --region us-east-1  # Save this password
```

### ☐ 2. Server Setup

**Development Server:**

- [ ] Server provisioned (EC2/VPS/DigitalOcean)
- [ ] SSH access confirmed
- [ ] Install Docker:
  ```bash
  curl -fsSL https://get.docker.com | sh
  sudo usermod -aG docker $USER
  ```
- [ ] Install Docker Compose:
  ```bash
  sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
  sudo chmod +x /usr/local/bin/docker-compose
  ```
- [ ] Install Git: `sudo apt-get update && sudo apt-get install -y git`
- [ ] Create app directory: `sudo mkdir -p /var/www/sitedish && sudo chown $USER:$USER /var/www/sitedish`

**Production Server:**

- [ ] Same steps as development server
- [ ] Additional: Set up firewall rules
- [ ] Additional: Set up SSL certificates (Let's Encrypt)
- [ ] Additional: Configure reverse proxy (Nginx/Caddy)

### ☐ 3. SSH Keys Generation

**Development Key:**

```bash
ssh-keygen -t ed25519 -C "sitedish-deploy-dev" -f ~/.ssh/sitedish_deploy_dev
ssh-copy-id -i ~/.ssh/sitedish_deploy_dev.pub user@dev-server
```

- [ ] Private key generated: `~/.ssh/sitedish_deploy_dev`
- [ ] Public key copied to dev server
- [ ] Test connection: `ssh -i ~/.ssh/sitedish_deploy_dev user@dev-server`

**Production Key:**

```bash
ssh-keygen -t ed25519 -C "sitedish-deploy-prod" -f ~/.ssh/sitedish_deploy_prod
ssh-copy-id -i ~/.ssh/sitedish_deploy_prod.pub user@prod-server
```

- [ ] Private key generated: `~/.ssh/sitedish_deploy_prod`
- [ ] Public key copied to prod server
- [ ] Test connection: `ssh -i ~/.ssh/sitedish_deploy_prod user@prod-server`

## Bitbucket Configuration

### ☐ 4. Enable Pipelines

- [ ] Go to Repository Settings → Pipelines → Settings
- [ ] Enable Pipelines
- [ ] Confirm bitbucket-pipelines.yml is in repository

### ☐ 5. Create Deployment Environments

**Development:**

- [ ] Go to Repository Settings → Deployments
- [ ] Click "Add environment"
- [ ] Name: `development`
- [ ] Environment type: `Test`
- [ ] Save

**Production:**

- [ ] Click "Add environment"
- [ ] Name: `production`
- [ ] Environment type: `Production`
- [ ] Enable "Lock deployment" (requires approval before deploy)
- [ ] Save

### ☐ 6. Configure Repository Variables

Go to: Repository Settings → Pipelines → Repository variables

**Global Variables:**

- [ ] `DOCKER_USERNAME` = `<your-docker-username>`
- [ ] `DOCKER_PASSWORD` = `<your-docker-password>` ✓ Secured
- [ ] `DOCKER_REGISTRY` = `docker.io` (or your registry)

**Development Environment Variables:**

- [ ] Click on "development" environment → Variables
- [ ] `SSH_PRIVATE_KEY` = `<paste-dev-private-key>` ✓ Secured
- [ ] `HOST` = `<dev-server-hostname>`
- [ ] `USER` = `<ssh-username>`
- [ ] `APP_PATH` = `/var/www/sitedish`

**Production Environment Variables:**

- [ ] Click on "production" environment → Variables
- [ ] `SSH_PRIVATE_KEY` = `<paste-prod-private-key>` ✓ Secured
- [ ] `HOST` = `<prod-server-hostname>`
- [ ] `USER` = `<ssh-username>`
- [ ] `APP_PATH` = `/var/www/sitedish`

## Application Configuration

### ☐ 7. Repository Setup on Servers

**On Development Server:**

```bash
ssh user@dev-server
cd /var/www/sitedish
git clone <repository-url> .
git checkout development
```

- [ ] Repository cloned to `/var/www/sitedish`
- [ ] Development branch checked out

**On Production Server:**

```bash
ssh user@prod-server
cd /var/www/sitedish
git clone <repository-url> .
git checkout main
```

- [ ] Repository cloned to `/var/www/sitedish`
- [ ] Main branch checked out

### ☐ 8. Environment Files

**Development Server:**

```bash
cd /var/www/sitedish
cp apps/admin/.env.example apps/admin/.env.development.local
cp apps/restaurant-one/.env.example apps/restaurant-one/.env.development.local
cp apps/restaurant-two/.env.example apps/restaurant-two/.env.development.local
```

- [ ] Edit each `.env.development.local` file with actual values
- [ ] Verify all required environment variables are set

**Production Server:**

```bash
cd /var/www/sitedish
cp apps/admin/.env.example apps/admin/.env.production.local
cp apps/restaurant-one/.env.example apps/restaurant-one/.env.production.local
cp apps/restaurant-two/.env.example apps/restaurant-two/.env.production.local
```

- [ ] Edit each `.env.production.local` file with actual values
- [ ] Verify all required environment variables are set
- [ ] Double-check production credentials

## Testing & Validation

### ☐ 9. Local Testing

Run from your local machine:

```bash
./scripts/deploy-setup.sh
```

- [ ] All prerequisites check passed
- [ ] Environment files created
- [ ] Docker builds successful locally

**Test Docker builds:**

```bash
pnpm docker:dev:build
pnpm docker:dev:logs
```

- [ ] All containers start successfully
- [ ] All health checks pass
- [ ] Applications accessible on their ports

### ☐ 10. Pipeline Test Run

**Test Build Only:**

- [ ] Push to feature branch
- [ ] Go to Bitbucket → Pipelines
- [ ] Verify pipeline runs successfully
- [ ] Check all steps pass (install, lint, test, build)

### ☐ 11. First Development Deployment

**Automatic deployment:**

```bash
git checkout development
git merge your-feature-branch
git push origin development
```

- [ ] Pipeline triggers automatically
- [ ] All build steps pass
- [ ] Docker images built successfully
- [ ] Images pushed to registry
- [ ] Deployment to dev server succeeds
- [ ] Health checks pass
- [ ] Applications accessible on dev server

**Verify on development server:**

```bash
ssh user@dev-server
cd /var/www/sitedish
docker-compose ps  # All services should be "Up"
docker-compose logs  # Check for errors
curl http://localhost:3000  # Test admin
curl http://localhost:3002  # Test restaurant-one
curl http://localhost:3004  # Test restaurant-two
```

### ☐ 12. First Production Deployment

**Manual deployment (recommended for first time):**

- [ ] Merge development to main
- [ ] Go to Bitbucket → Pipelines
- [ ] Click "Run pipeline"
- [ ] Select branch: `main`
- [ ] Select pipeline: `deploy-to-production`
- [ ] Click "Run"
- [ ] Approve deployment (if lock enabled)
- [ ] Monitor pipeline progress
- [ ] Verify deployment succeeds

**Verify on production server:**

```bash
ssh user@prod-server
cd /var/www/sitedish
docker-compose -f docker-compose.prod.yml ps
docker-compose -f docker-compose.prod.yml logs
curl http://localhost:3001  # Test admin
curl http://localhost:3003  # Test restaurant-one
curl http://localhost:3005  # Test restaurant-two
```

- [ ] All services running
- [ ] No errors in logs
- [ ] Applications accessible
- [ ] Health checks passing

## Post-Deployment

### ☐ 13. Monitoring Setup

**Development:**

- [ ] Bookmark development URL
- [ ] Set up uptime monitoring (optional)
- [ ] Configure log aggregation (optional)

**Production:**

- [ ] Configure domain DNS
- [ ] Set up SSL/TLS certificates
- [ ] Configure reverse proxy
- [ ] Set up uptime monitoring
- [ ] Configure log aggregation
- [ ] Set up error tracking (Sentry/Rollbar)
- [ ] Configure performance monitoring

### ☐ 14. Documentation

- [ ] Document deployment process for team
- [ ] Share Bitbucket credentials securely
- [ ] Document rollback procedure
- [ ] Create runbook for common issues
- [ ] Share server access with team (if needed)

### ☐ 15. Security Hardening

**Servers:**

- [ ] Configure firewall (UFW/iptables)
- [ ] Disable root login
- [ ] Set up fail2ban
- [ ] Configure automatic security updates
- [ ] Set up SSH key-only authentication
- [ ] Configure backup strategy

**Application:**

- [ ] Review environment variables (no secrets committed)
- [ ] Enable HTTPS only
- [ ] Set security headers
- [ ] Configure rate limiting
- [ ] Set up Web Application Firewall (optional)

### ☐ 16. Team Onboarding

- [ ] Share deployment documentation
- [ ] Walk team through deployment process
- [ ] Grant necessary Bitbucket permissions
- [ ] Share emergency contacts
- [ ] Document on-call procedures

## Maintenance Schedule

### Weekly

- [ ] Review pipeline execution times
- [ ] Check server disk usage
- [ ] Review deployment logs
- [ ] Clean old Docker images

### Monthly

- [ ] Update dependencies: `pnpm update`
- [ ] Run security audit: `pnpm audit`
- [ ] Review and rotate credentials
- [ ] Test backup restoration

### Quarterly

- [ ] Update Node.js version
- [ ] Update Docker base images
- [ ] Review and optimize pipeline
- [ ] Conduct security review
- [ ] Update documentation

## Troubleshooting Resources

If something goes wrong:

1. **Check Pipeline Logs**
   - Bitbucket → Pipelines → [Failed build]
   - Look for error messages

2. **Check Server Logs**

   ```bash
   docker-compose logs
   docker-compose logs [service-name]
   ```

3. **Check Documentation**
   - [DEPLOYMENT.md](./docs/DEPLOYMENT.md)
   - [.env.pipeline.example](./.env.pipeline.example)

4. **Common Issues**
   - SSH authentication: Verify private key format
   - Docker registry: Check credentials and permissions
   - Build failures: Check pnpm-lock.yaml is committed
   - Health checks failing: Review application logs

## Success Criteria

✅ You've successfully completed deployment setup when:

- [ ] Pipeline runs successfully on all branches
- [ ] Development auto-deploys on push to `development` branch
- [ ] Production deploys manually from `main` branch
- [ ] All applications are accessible on both environments
- [ ] Health checks pass for all services
- [ ] Team can deploy without your assistance
- [ ] Rollback procedure is documented and tested
- [ ] Monitoring and alerts are configured

---

**Need Help?**

- Review detailed guide: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)
- Run setup script: `./scripts/deploy-setup.sh`
- Check pipeline configuration: [bitbucket-pipelines.yml](./bitbucket-pipelines.yml)

**Last Updated:** February 2026
