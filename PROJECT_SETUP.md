# Project Setup and Verification Guide

This document provides step-by-step instructions to set up and verify the microservices platform.

## Prerequisites Verification

Before starting, ensure you have:

- Docker Desktop installed and running
- Docker Compose v2.0 or higher
- At least 8GB of available RAM
- Ports 8080, 8010, 8020, 8030, 8040, 8050, 8761, 8888, 5432, 27017, 9092, 9411, 5050, 8081, 1080 available

## Service Architecture

### Service Directory Structure

The project uses the following service directories:

- `services/config-server/` - Java Spring Boot service
- `services/discovery/` - Java Spring Boot service (Eureka)
- `services/gateway/` - Java Spring Boot service
- `services/customer/` - Java Spring Boot service
- `services/product-python/` - Python FastAPI service (NOT `product/`)
- `services/order/` - Java Spring Boot service
- `services/payment/` - Java Spring Boot service
- `services/notification-nodejs/` - Node.js Express service (NOT `notification/`)

**Important**: The product service is in `product-python/` and notification service is in `notification-nodejs/`. The docker-compose.yml correctly references these directories.

## Initial Setup

### 1. Clone and Navigate

```bash
git clone git@github.com:frckbrice/Microservice-shopping-app.git
cd microservices-full-code
```

### 2. Verify Docker Compose Configuration

```bash
# Validate docker-compose.yml syntax
docker-compose config

# Check if all service contexts exist
ls -la services/
```

### 3. Start Infrastructure Services

```bash
# Start databases and messaging infrastructure
docker-compose up -d postgresql mongodb zookeeper kafka zipkin mail-dev

# Wait for services to be ready (about 30 seconds)
sleep 30

# Verify infrastructure
docker-compose ps
```

### 4. Start Application Services

```bash
# Start all services
docker-compose up -d

# Or use the startup script
./scripts/start-services.sh
```

## Service Verification

### Health Checks

Verify each service is healthy:

```bash
# Config Server
curl http://localhost:8888/actuator/health

# Discovery Service (Eureka)
curl http://localhost:8761/actuator/health
# Or visit: http://localhost:8761

# API Gateway
curl http://localhost:8080/actuator/health

# Customer Service
curl http://localhost:8010/actuator/health

# Product Service (Python)
curl http://localhost:8050/health

# Order Service
curl http://localhost:8030/actuator/health

# Payment Service
curl http://localhost:8020/actuator/health

# Notification Service (Node.js)
curl http://localhost:8040/health
```

### Service Discovery

1. Visit http://localhost:8761
2. Verify all Java services are registered:
   - CUSTOMER-SERVICE
   - ORDER-SERVICE
   - PAYMENT-SERVICE
   - GATEWAY-SERVICE
   - CONFIG-SERVER

Note: Product and Notification services (Python/Node.js) do not register with Eureka but are accessible via direct URLs.

### API Testing

#### Test Product Service (Python)

```bash
# Get all products
curl http://localhost:8080/api/v1/products

# Create a category first
curl -X POST http://localhost:8080/api/v1/categories \
  -H "Content-Type: application/json" \
  -d '{"name": "Electronics", "description": "Electronic products"}'

# Create a product
curl -X POST http://localhost:8080/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "availableQuantity": 10,
    "categoryId": 1
  }'
```

#### Test Customer Service

```bash
# Create a customer
curl -X POST http://localhost:8080/api/v1/customers \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com"
  }'
```

## Troubleshooting

### Services Not Starting

1. Check logs:
   ```bash
   docker-compose logs [service-name]
   ```

2. Verify dependencies:
   ```bash
   docker-compose ps
   ```
   Ensure all dependent services are running.

3. Check port conflicts:
   ```bash
   lsof -i :8080  # Check if port is in use
   ```

### Database Connection Issues

1. Verify PostgreSQL is running:
   ```bash
   docker-compose exec postgresql pg_isready -U alibou
   ```

2. Check database creation:
   ```bash
   docker-compose exec postgresql psql -U alibou -d postgres -c "\l"
   ```

3. Create databases manually if needed:
   ```bash
   docker-compose exec postgresql psql -U alibou -d postgres -c "CREATE DATABASE \"order\";"
   docker-compose exec postgresql psql -U alibou -d postgres -c "CREATE DATABASE \"payment\";"
   docker-compose exec postgresql psql -U alibou -d postgres -c "CREATE DATABASE \"product\";"
   ```

### Kafka Connection Issues

1. Verify Kafka is running:
   ```bash
   docker-compose exec kafka kafka-broker-api-versions --bootstrap-server localhost:9092
   ```

2. Check topics:
   ```bash
   docker-compose exec kafka kafka-topics --list --bootstrap-server localhost:9092
   ```

### Service Communication Issues

1. Verify network connectivity:
   ```bash
   docker-compose exec order-service ping product-service
   ```

2. Check service URLs in configuration:
   - Order service uses: `http://product-service:8050/api/v1/products`
   - Gateway routes to services correctly

## Clean Restart

If you need to start fresh:

```bash
# Stop all services
docker-compose down

# Remove volumes (WARNING: deletes all data)
docker-compose down -v

# Rebuild and start
docker-compose build --no-cache
docker-compose up -d
```

## CodeRabbit Integration

CodeRabbit is configured for automated code reviews. The configuration is in `.coderabbit.yaml`.

- Reviews are triggered on pull requests
- Reviews Java, JavaScript, Python, YAML, and Docker files
- Provides security, performance, and code quality feedback

## Next Steps

Once all services are running:

1. Explore API documentation at http://localhost:8050/docs (Product Service)
2. Monitor services in Eureka at http://localhost:8761
3. View distributed traces in Zipkin at http://localhost:9411
4. Check email notifications in MailDev at http://localhost:1080

