#!/bin/bash

# Sitedish Deployment Helper Script
# This script helps configure the deployment environment

set -e

echo "🚀 Sitedish Deployment Configuration Helper"
echo "==========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "ℹ $1"
}

# Check if running on server or local
if [ -f "/.dockerenv" ]; then
    LOCATION="container"
else
    LOCATION="local"
fi

echo "Running location: $LOCATION"
echo ""

# Function to check prerequisites
check_prerequisites() {
    echo "Checking prerequisites..."
    echo ""
    
    # Check Docker
    if command -v docker &> /dev/null; then
        DOCKER_VERSION=$(docker --version | cut -d ' ' -f3 | cut -d ',' -f1)
        print_success "Docker installed: $DOCKER_VERSION"
    else
        print_error "Docker not installed"
        echo "Install with: curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh"
        exit 1
    fi
    
    # Check Docker Compose
    if command -v docker-compose &> /dev/null; then
        COMPOSE_VERSION=$(docker-compose --version | cut -d ' ' -f4 | cut -d ',' -f1)
        print_success "Docker Compose installed: $COMPOSE_VERSION"
    else
        print_error "Docker Compose not installed"
        echo "Install with: sudo curl -L \"https://github.com/docker/compose/releases/latest/download/docker-compose-\$(uname -s)-\$(uname -m)\" -o /usr/local/bin/docker-compose && sudo chmod +x /usr/local/bin/docker-compose"
        exit 1
    fi
    
    # Check Git
    if command -v git &> /dev/null; then
        GIT_VERSION=$(git --version | cut -d ' ' -f3)
        print_success "Git installed: $GIT_VERSION"
    else
        print_error "Git not installed"
        exit 1
    fi
    
    # Check pnpm (for local development)
    if [ "$LOCATION" = "local" ]; then
        if command -v pnpm &> /dev/null; then
            PNPM_VERSION=$(pnpm --version)
            print_success "pnpm installed: $PNPM_VERSION"
        else
            print_warning "pnpm not installed (required for local development)"
            echo "Install with: npm install -g pnpm@9.0.0"
        fi
    fi
    
    echo ""
}

# Function to setup environment files
setup_env_files() {
    echo "Setting up environment files..."
    echo ""
    
    APPS=("admin" "restaurant-one" "restaurant-two")
    ENVIRONMENTS=("development" "production")
    
    for app in "${APPS[@]}"; do
        APP_PATH="apps/$app"
        
        # Check if .env.example exists
        if [ -f "$APP_PATH/.env.example" ]; then
            for env in "${ENVIRONMENTS[@]}"; do
                ENV_FILE="$APP_PATH/.env.$env.local"
                
                if [ ! -f "$ENV_FILE" ]; then
                    print_warning "Creating $ENV_FILE from example"
                    cp "$APP_PATH/.env.example" "$ENV_FILE"
                    echo "👉 Please update $ENV_FILE with your actual values"
                else
                    print_success "$ENV_FILE already exists"
                fi
            done
        else
            print_warning "No .env.example found for $app"
        fi
    done
    
    echo ""
}

# Function to generate SSH key for deployment
generate_ssh_key() {
    echo "Would you like to generate an SSH key for deployment? (y/n)"
    read -r response
    
    if [[ "$response" =~ ^[Yy]$ ]]; then
        SSH_KEY_PATH="$HOME/.ssh/sitedish_deploy"
        
        if [ -f "$SSH_KEY_PATH" ]; then
            print_warning "SSH key already exists at $SSH_KEY_PATH"
        else
            ssh-keygen -t ed25519 -C "sitedish-deployment" -f "$SSH_KEY_PATH" -N ""
            print_success "SSH key generated at $SSH_KEY_PATH"
            echo ""
            echo "📋 Public key (add this to your server's ~/.ssh/authorized_keys):"
            echo ""
            cat "${SSH_KEY_PATH}.pub"
            echo ""
            echo "📋 Private key (add this to Bitbucket as SSH_PRIVATE_KEY variable):"
            echo ""
            cat "$SSH_KEY_PATH"
            echo ""
        fi
    fi
}

# Function to display Bitbucket variables needed
show_bitbucket_vars() {
    echo "Required Bitbucket Repository Variables:"
    echo "========================================"
    echo ""
    echo "Docker Registry (choose one):"
    echo "  - DOCKER_USERNAME=<your-username>"
    echo "  - DOCKER_PASSWORD=<your-password> (Secured)"
    echo "  - DOCKER_REGISTRY=docker.io (or your registry URL)"
    echo ""
    echo "Deployment - Development:"
    echo "  - SSH_PRIVATE_KEY=<paste-content> (Secured)"
    echo "  - HOST=<dev-server-hostname>"
    echo "  - USER=<ssh-username>"
    echo "  - APP_PATH=/var/www/sitedish"
    echo "  - ENVIRONMENT=development"
    echo ""
    echo "Deployment - Production:"
    echo "  - SSH_PRIVATE_KEY=<paste-content> (Secured)"
    echo "  - HOST=<prod-server-hostname>"
    echo "  - USER=<ssh-username>"
    echo "  - APP_PATH=/var/www/sitedish"
    echo "  - ENVIRONMENT=production"
    echo ""
    echo "Set these at: Repository Settings → Pipelines → Repository variables"
    echo ""
}

# Function to test Docker builds locally
test_docker_build() {
    echo "Would you like to test Docker builds locally? (y/n)"
    read -r response
    
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "Building admin app..."
        docker build --target development -f apps/admin/Dockerfile -t sitedish-admin:test . || print_error "Admin build failed"
        
        echo "Building restaurant-one app..."
        docker build --target development -f apps/restaurant-one/Dockerfile -t sitedish-restaurant-one:test . || print_error "Restaurant-one build failed"
        
        echo "Building restaurant-two app..."
        docker build --target development -f apps/restaurant-two/Dockerfile -t sitedish-restaurant-two:test . || print_error "Restaurant-two build failed"
        
        print_success "All Docker images built successfully"
    fi
}

# Function to setup server
setup_server() {
    echo "Would you like to setup a remote server for deployment? (y/n)"
    read -r response
    
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "Enter server hostname (e.g., sitedish.com):"
        read -r SERVER_HOST
        
        echo "Enter SSH username (e.g., ubuntu):"
        read -r SSH_USER
        
        echo "Enter application path (default: /var/www/sitedish):"
        read -r APP_PATH
        APP_PATH=${APP_PATH:-/var/www/sitedish}
        
        echo ""
        echo "Setting up server at $SSH_USER@$SERVER_HOST..."
        
        # Create app directory
        ssh "$SSH_USER@$SERVER_HOST" "mkdir -p $APP_PATH && \
            cd $APP_PATH && \
            git init" || print_error "Failed to create application directory"
        
        print_success "Server setup complete"
        echo ""
        echo "Next steps:"
        echo "1. Push your code to the repository"
        echo "2. On server: git remote add origin <your-repo-url>"
        echo "3. On server: git pull origin main"
        echo "4. Copy environment files to server"
        echo "5. Run deployment from Bitbucket Pipelines"
    fi
}

# Function to show deployment commands
show_deployment_commands() {
    echo "Useful Deployment Commands:"
    echo "=========================="
    echo ""
    echo "Local Development:"
    echo "  pnpm install              # Install dependencies"
    echo "  pnpm run dev              # Start development servers"
    echo "  pnpm run build            # Build all apps"
    echo "  pnpm run docker:dev       # Start Docker development environment"
    echo "  pnpm run docker:prod      # Start Docker production environment"
    echo ""
    echo "On Server:"
    echo "  docker-compose ps                              # Check running containers"
    echo "  docker-compose logs -f                         # Follow logs"
    echo "  docker-compose restart admin                   # Restart specific service"
    echo "  docker-compose -f docker-compose.prod.yml up -d # Start production"
    echo "  docker system prune -a                         # Clean up old images"
    echo ""
    echo "Monitoring:"
    echo "  docker stats                                   # Resource usage"
    echo "  docker-compose -f docker-compose.prod.yml logs --tail=100 admin"
    echo ""
}

# Main menu
main_menu() {
    echo "What would you like to do?"
    echo ""
    echo "1) Check prerequisites"
    echo "2) Setup environment files"
    echo "3) Generate SSH deployment key"
    echo "4) Show Bitbucket variables needed"
    echo "5) Test Docker builds locally"
    echo "6) Setup remote server"
    echo "7) Show deployment commands"
    echo "8) Run all setup steps"
    echo "9) Exit"
    echo ""
    echo -n "Select option (1-9): "
    read -r option
    
    case $option in
        1) check_prerequisites ;;
        2) setup_env_files ;;
        3) generate_ssh_key ;;
        4) show_bitbucket_vars ;;
        5) test_docker_build ;;
        6) setup_server ;;
        7) show_deployment_commands ;;
        8)
            check_prerequisites
            setup_env_files
            generate_ssh_key
            show_bitbucket_vars
            show_deployment_commands
            ;;
        9)
            echo "Goodbye!"
            exit 0
            ;;
        *)
            print_error "Invalid option"
            main_menu
            ;;
    esac
    
    echo ""
    echo "Press Enter to return to main menu..."
    read -r
    main_menu
}

# Run main menu
main_menu
