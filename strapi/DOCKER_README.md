# Docker Setup for Strapi

This project includes Docker support for both development and production environments. The setup provides options for different databases (SQLite, MySQL, PostgreSQL) and includes multi-stage builds for production optimization.

## Prerequisites

- Docker installed on your machine
- Docker Compose installed on your machine
- A supported version of Node.js (18.x or higher)

## Quick Start

### 1. Environment Setup

First, copy the example environment file and configure it:

```bash
cp env.example .env
```

Edit the `.env` file with your configuration. **Important**: Generate secure random strings for the security keys:

```bash
# Generate secure keys (run these commands and copy the output)
openssl rand -base64 32  # For JWT_SECRET
openssl rand -base64 32  # For ADMIN_JWT_SECRET
openssl rand -base64 32  # For each APP_KEY (you need 4)
```

### 2. Choose Your Database

#### Option A: SQLite (Simplest - No external database)
```bash
docker-compose --profile sqlite up -d
```

#### Option B: MySQL
```bash
docker-compose --profile mysql up -d
```

#### Option C: PostgreSQL
```bash
docker-compose --profile postgres up -d
```

### 3. Access Your Application

- **Strapi Admin Panel**: http://localhost:1337/admin
- **API**: http://localhost:1337/api

## Docker Commands

### Development

```bash
# Build and start with SQLite
docker-compose --profile sqlite up -d

# Build and start with MySQL
docker-compose --profile mysql up -d

# Build and start with PostgreSQL
docker-compose --profile postgres up -d

# View logs
docker-compose logs -f strapi

# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: This will delete your data)
docker-compose down -v
```

### Production

```bash
# Build production image
docker build \
  --build-arg NODE_ENV=production \
  -t mystrapiapp:latest \
  -f Dockerfile.prod .

# Run production container
docker run -d \
  --name strapi-prod \
  -p 1337:1337 \
  --env-file .env \
  mystrapiapp:latest
```

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `JWT_SECRET` | Secret for JWT signing | `openssl rand -base64 32` |
| `ADMIN_JWT_SECRET` | Secret for admin JWT | `openssl rand -base64 32` |
| `APP_KEYS` | Comma-separated session keys | `key1,key2,key3,key4` |

### Database Variables

#### SQLite
```bash
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

#### MySQL
```bash
DATABASE_CLIENT=mysql
DATABASE_HOST=strapiDB
DATABASE_PORT=3306
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
```

#### PostgreSQL
```bash
DATABASE_CLIENT=postgres
DATABASE_HOST=strapiDB
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
```

## File Structure

```
strapi/
├── Dockerfile              # Development Docker image
├── Dockerfile.prod         # Production Docker image
├── docker-compose.yml      # Multi-database compose setup
├── env.example             # Environment variables template
├── .env                    # Your environment variables (create this)
└── ...
```

## Database Ports

- **MySQL**: 3306
- **PostgreSQL**: 5432
- **Strapi**: 1337

## Volumes

The Docker setup includes several volume mounts for development:

- `./config` → `/opt/app/config` - Configuration files
- `./src` → `/opt/app/src` - Source code
- `./public/uploads` → `/opt/app/public/uploads` - Uploaded files
- `./database` → `/opt/app/database` - Database files

## Troubleshooting

### Common Issues

1. **Permission Denied**: Make sure the `./public/uploads` directory exists and has proper permissions
2. **Database Connection Failed**: Check that the database service is running and environment variables are correct
3. **Port Already in Use**: Ensure port 1337 is not being used by another service

### Reset Everything

```bash
# Stop all containers and remove volumes
docker-compose down -v

# Remove all images
docker rmi strapi:latest

# Start fresh
docker-compose --profile sqlite up -d
```

### View Logs

```bash
# View Strapi logs
docker-compose logs -f strapi

# View database logs
docker-compose logs -f strapiDB-mysql    # For MySQL
docker-compose logs -f strapiDB-postgres # For PostgreSQL
```

## Production Considerations

1. **Security**: Use strong, unique secrets for all JWT and session keys
2. **Database**: Use a managed database service in production
3. **Volumes**: Consider using named volumes instead of bind mounts
4. **Networks**: Use custom networks for better security
5. **SSL**: Enable SSL for database connections in production

## Community Tools

This setup is based on the official Strapi Docker documentation. You can also use community tools:

- **@strapi-community/dockerize**: Generate Docker files automatically
- **@strapi-community/deployify**: Deploy to various cloud providers

## Support

For issues related to:
- **Docker setup**: Check Docker and Docker Compose documentation
- **Strapi**: Visit the [Strapi documentation](https://docs.strapi.io/)
- **Database**: Refer to MySQL/PostgreSQL documentation
