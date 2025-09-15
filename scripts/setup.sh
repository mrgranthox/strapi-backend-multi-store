#!/bin/bash

# Strapi CMS Setup Script for Multi-Store E-commerce
# This script sets up the Strapi CMS with all required configurations

set -e

echo "🚀 Setting up Strapi CMS for Multi-Store E-commerce..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Node.js $(node -v) is installed"
}

# Check if PostgreSQL is running
check_postgres() {
    if ! command -v psql &> /dev/null; then
        print_warning "PostgreSQL client not found. Please install PostgreSQL first."
        return 1
    fi
    
    # Try to connect to PostgreSQL
    if psql -h localhost -U postgres -d postgres -c '\q' 2>/dev/null; then
        print_success "PostgreSQL is running and accessible"
        return 0
    else
        print_warning "Cannot connect to PostgreSQL. Please ensure it's running."
        return 1
    fi
}

# Generate secure keys
generate_keys() {
    print_status "Generating secure keys..."
    
    # Generate random keys
    JWT_SECRET=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    ADMIN_JWT_SECRET=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    API_TOKEN_SALT=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    TRANSFER_TOKEN_SALT=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    ENCRYPTION_KEY=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    WEBHOOK_SECRET=$(openssl rand -base64 32 2>/dev/null || head -c 32 /dev/urandom | base64)
    
    # Generate app keys
    APP_KEY1=$(openssl rand -base64 16 2>/dev/null || head -c 16 /dev/urandom | base64)
    APP_KEY2=$(openssl rand -base64 16 2>/dev/null || head -c 16 /dev/urandom | base64)
    APP_KEY3=$(openssl rand -base64 16 2>/dev/null || head -c 16 /dev/urandom | base64)
    APP_KEY4=$(openssl rand -base64 16 2>/dev/null || head -c 16 /dev/urandom | base64)
    APP_KEYS="$APP_KEY1,$APP_KEY2,$APP_KEY3,$APP_KEY4"
    
    print_success "Generated secure keys"
}

# Create .env file
create_env() {
    print_status "Creating .env file..."
    
    if [ -f .env ]; then
        print_warning ".env file already exists. Creating backup..."
        cp .env .env.backup.$(date +%Y%m%d_%H%M%S)
    fi
    
    cat > .env << EOF
# Database Configuration
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_SSL=false
DATABASE_SCHEMA=public

# Strapi Configuration
HOST=0.0.0.0
PORT=1337
NODE_ENV=development

# Security Keys (Generated)
JWT_SECRET=$JWT_SECRET
ADMIN_JWT_SECRET=$ADMIN_JWT_SECRET
API_TOKEN_SALT=$API_TOKEN_SALT
TRANSFER_TOKEN_SALT=$TRANSFER_TOKEN_SALT
ENCRYPTION_KEY=$ENCRYPTION_KEY

# App Keys (Generated)
APP_KEYS=$APP_KEYS

# Webhook Configuration
BACKEND_WEBHOOK_URL=http://localhost:3000
STRAPI_WEBHOOK_SECRET=$WEBHOOK_SECRET

# Seed Data
SEED_DATA=true

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:3001

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=120
EOF
    
    print_success "Created .env file with secure keys"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    if [ -f package-lock.json ]; then
        npm ci
    else
        npm install
    fi
    
    print_success "Dependencies installed"
}

# Create database
create_database() {
    print_status "Creating database..."
    
    if check_postgres; then
        # Create database if it doesn't exist
        psql -h localhost -U postgres -c "CREATE DATABASE strapi;" 2>/dev/null || true
        print_success "Database 'strapi' is ready"
    else
        print_warning "Skipping database creation. Please create 'strapi' database manually."
    fi
}

# Build the application
build_app() {
    print_status "Building application..."
    npm run build
    print_success "Application built successfully"
}

# Main setup function
main() {
    echo "=========================================="
    echo "  Strapi CMS Multi-Store Setup"
    echo "=========================================="
    echo ""
    
    # Pre-flight checks
    check_node
    
    # Generate keys
    generate_keys
    
    # Create environment file
    create_env
    
    # Install dependencies
    install_dependencies
    
    # Create database
    create_database
    
    # Build application
    build_app
    
    echo ""
    echo "=========================================="
    print_success "Setup completed successfully!"
    echo "=========================================="
    echo ""
    echo "Next steps:"
    echo "1. Start the development server: npm run develop"
    echo "2. Access admin panel: http://localhost:1337/admin"
    echo "3. Create your first admin user"
    echo "4. Configure webhook URLs in your backend"
    echo ""
    echo "For Docker deployment:"
    echo "1. Run: docker-compose up -d"
    echo "2. Access: http://localhost:1337"
    echo ""
    echo "Documentation: README.md"
    echo "Environment: .env"
    echo ""
}

# Run main function
main "$@"
