#!/bin/bash

# Strapi Docker Helper Script
# Usage: ./docker-helper.sh [command]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if Docker is running
check_docker() {
    if ! docker info > /dev/null 2>&1; then
        print_error "Docker is not running. Please start Docker and try again."
        exit 1
    fi
}

# Function to check if .env file exists
check_env() {
    if [ ! -f .env ]; then
        print_warning ".env file not found. Creating from template..."
        if [ -f env.example ]; then
            cp env.example .env
            print_status ".env file created from template. Please edit it with your configuration."
            print_warning "Remember to generate secure secrets for JWT_SECRET, ADMIN_JWT_SECRET, and APP_KEYS"
        else
            print_error "env.example file not found. Please create a .env file manually."
            exit 1
        fi
    fi
}

# Function to generate secure secrets
generate_secrets() {
    print_status "Generating secure secrets..."
    echo "JWT_SECRET=$(openssl rand -base64 32)"
    echo "ADMIN_JWT_SECRET=$(openssl rand -base64 32)"
    echo "APP_KEYS=$(openssl rand -base64 32),$(openssl rand -base64 32),$(openssl rand -base64 32),$(openssl rand -base64 32)"
    echo ""
    print_warning "Copy these values to your .env file"
}

# Function to start services
start_services() {
    local profile=$1
    check_docker
    check_env
    
    case $profile in
        "sqlite")
            print_status "Starting Strapi with SQLite..."
            docker-compose --profile sqlite up -d
            ;;
        "mysql")
            print_status "Starting Strapi with MySQL..."
            docker-compose --profile mysql up -d
            ;;
        "postgres")
            print_status "Starting Strapi with PostgreSQL..."
            docker-compose --profile postgres up -d
            ;;
        *)
            print_error "Invalid profile. Use: sqlite, mysql, or postgres"
            exit 1
            ;;
    esac
    
    print_status "Services started! Strapi will be available at http://localhost:1337"
}

# Function to stop services
stop_services() {
    check_docker
    print_status "Stopping all services..."
    docker-compose down
    print_status "Services stopped"
}

# Function to view logs
view_logs() {
    local service=$1
    check_docker
    
    if [ -z "$service" ]; then
        print_status "Showing logs for all services..."
        docker-compose logs -f
    else
        print_status "Showing logs for $service..."
        docker-compose logs -f "$service"
    fi
}

# Function to reset everything
reset_all() {
    check_docker
    print_warning "This will stop all containers and remove all data. Are you sure? (y/N)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Stopping all services and removing data..."
        docker-compose down -v
        docker rmi strapi:latest 2>/dev/null || true
        print_status "Reset complete"
    else
        print_status "Reset cancelled"
    fi
}

# Function to build production image
build_production() {
    check_docker
    print_status "Building production Docker image..."
    docker build \
        --build-arg NODE_ENV=production \
        -t mystrapiapp:latest \
        -f Dockerfile.prod .
    print_status "Production image built successfully"
}

# Function to show status
show_status() {
    check_docker
    print_status "Container status:"
    docker-compose ps
    echo ""
    print_status "Image status:"
    docker images | grep strapi
}

# Function to show help
show_help() {
    echo "Strapi Docker Helper Script"
    echo ""
    echo "Usage: $0 [command] [options]"
    echo ""
    echo "Commands:"
    echo "  start [profile]    Start services with specified profile (sqlite|mysql|postgres)"
    echo "  stop               Stop all services"
    echo "  logs [service]     View logs (all services or specific service)"
    echo "  reset              Reset everything (stops containers and removes data)"
    echo "  build-prod         Build production Docker image"
    echo "  status             Show container and image status"
    echo "  secrets            Generate secure secrets for .env file"
    echo "  help               Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 start sqlite    # Start with SQLite database"
    echo "  $0 start mysql     # Start with MySQL database"
    echo "  $0 logs strapi     # View Strapi logs"
    echo "  $0 reset           # Reset everything"
}

# Main script logic
case "${1:-help}" in
    "start")
        start_services "$2"
        ;;
    "stop")
        stop_services
        ;;
    "logs")
        view_logs "$2"
        ;;
    "reset")
        reset_all
        ;;
    "build-prod")
        build_production
        ;;
    "status")
        show_status
        ;;
    "secrets")
        generate_secrets
        ;;
    "help"|*)
        show_help
        ;;
esac
