# Project Verification Checklist

Use this checklist to verify the project is correctly configured and ready to run.

## Service Directory Verification

- [x] `services/product-python/` exists (Python service)
- [x] `services/notification-nodejs/` exists (Node.js service)
- [x] No `services/product/` directory (old Java service removed)
- [x] No `services/notification/` directory (old Java service removed)

## Docker Compose Verification

- [x] `docker-compose.yml` references `./services/product-python` for product service
- [x] `docker-compose.yml` references `./services/notification-nodejs` for notification service
- [x] Service names in docker-compose are `product` and `notification` (for consistency)
- [x] Container names match service names
- [x] All services have health checks configured
- [x] Environment variables use correct defaults (`alibou`, not `foobarbaz`)

## Gateway Configuration

- [x] Gateway routes to `http://product-service:8050` (direct URL)
- [x] Gateway routes to `http://notification-service:8040` (direct URL)
- [x] Gateway routes to Eureka services via `lb:http://SERVICE-NAME`
- [x] Notification service route added to gateway config

## Service Communication

- [x] Order service configured to use `http://product-service:8050/api/v1/products`
- [x] Product service endpoint `/api/v1/products/purchase` exists
- [x] All services on same Docker network (`microservices-net`)

## CodeRabbit Integration

- [x] `.coderabbit.yaml` file exists
- [x] Configured to review Java, JavaScript, Python files
- [x] Configured to review YAML and Docker files
- [x] Auto-review enabled for main and develop branches

## Documentation

- [x] README.md is comprehensive and recruiter-friendly
- [x] PROJECT_SETUP.md exists with detailed setup instructions
- [x] CONTRIBUTING.md exists with contribution guidelines
- [x] CHANGES_SUMMARY.md documents all changes
- [x] Individual service README files exist

## CI/CD

- [x] GitHub Actions workflow exists (`.github/workflows/ci.yml`)
- [x] Builds Java services correctly
- [x] Builds Node.js service correctly
- [x] Builds Python service correctly
- [x] Validates docker-compose configuration

## Testing

- [x] Python service has test files (`tests/test_product_service.py`)
- [x] Node.js service has test files (`tests/health.test.js`)
- [x] Test configuration files exist (jest.config.js, pytest setup)

## Scripts

- [x] `scripts/start-services.sh` exists and is executable
- [x] `scripts/init-databases.sh` exists
- [x] Makefile exists with common operations

## Quick Verification Commands

```bash
# 1. Verify service directories exist
ls -d services/product-python services/notification-nodejs

# 2. Verify docker-compose references
grep -A 2 "product:" docker-compose.yml | grep "product-python"
grep -A 2 "notification:" docker-compose.yml | grep "notification-nodejs"

# 3. Verify gateway configuration
grep "product-service:8050" services/config-server/src/main/resources/configurations/gateway-service.yml
grep "notification-service:8040" services/config-server/src/main/resources/configurations/gateway-service.yml

# 4. Verify CodeRabbit config
test -f .coderabbit.yaml && echo "CodeRabbit config exists"

# 5. Validate docker-compose syntax
docker-compose config > /dev/null && echo "Docker Compose syntax is valid"
```

## Starting the Platform

Once verified, start the platform:

```bash
# Option 1: Quick start
docker-compose up -d

# Option 2: Using startup script (recommended)
./scripts/start-services.sh

# Verify services are running
docker-compose ps

# Check health
curl http://localhost:8080/actuator/health  # Gateway
curl http://localhost:8050/health           # Product (Python)
curl http://localhost:8040/health           # Notification (Node.js)
```

## Expected Service Status

After startup, you should see:

- Config Server: Running on port 8888
- Discovery Service: Running on port 8761 (Eureka dashboard accessible)
- Gateway: Running on port 8080
- Customer Service: Running on port 8010 (registered with Eureka)
- Product Service: Running on port 8050 (NOT registered with Eureka)
- Order Service: Running on port 8030 (registered with Eureka)
- Payment Service: Running on port 8020 (registered with Eureka)
- Notification Service: Running on port 8040 (NOT registered with Eureka)

## Troubleshooting

If services fail to start:

1. Check logs: `docker-compose logs [service-name]`
2. Verify dependencies: `docker-compose ps`
3. Check port conflicts: `lsof -i :PORT`
4. Verify network: `docker network ls | grep microservices-net`
5. Rebuild if needed: `docker-compose build --no-cache [service-name]`

## Success Criteria

The project is ready when:

- [x] All services start without errors
- [x] Health checks pass for all services
- [x] Gateway can route to all services
- [x] Product service API docs accessible at http://localhost:8050/docs
- [x] Eureka shows Java services registered
- [x] Order service can communicate with Product service
- [x] Notification service can consume Kafka messages

