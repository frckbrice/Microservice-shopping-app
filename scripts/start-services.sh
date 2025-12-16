#!/bin/bash

# Script to start microservices platform
# This script ensures proper startup order and health checks

set -e

echo "Starting Microservices E-Commerce Platform..."
echo "=============================================="

# Start infrastructure services first
echo ""
echo "Step 1: Starting infrastructure services..."
docker-compose up -d postgresql mongodb zookeeper kafka zipkin mail-dev

echo "Waiting for infrastructure services to be ready..."
sleep 10

# Wait for PostgreSQL
echo "Waiting for PostgreSQL..."
until docker-compose exec -T postgresql pg_isready -U alibou > /dev/null 2>&1; do
  echo "PostgreSQL is not ready yet..."
  sleep 2
done
echo "PostgreSQL is ready!"

# Wait for MongoDB
echo "Waiting for MongoDB..."
until docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" > /dev/null 2>&1; do
  echo "MongoDB is not ready yet..."
  sleep 2
done
echo "MongoDB is ready!"

# Wait for Kafka
echo "Waiting for Kafka..."
until docker-compose exec -T kafka kafka-broker-api-versions --bootstrap-server localhost:9092 > /dev/null 2>&1; do
  echo "Kafka is not ready yet..."
  sleep 2
done
echo "Kafka is ready!"

# Start core services
echo ""
echo "Step 2: Starting core services (Config Server, Discovery, Gateway)..."
docker-compose up -d config-server discovery gateway

echo "Waiting for core services to be ready..."
sleep 15

# Start business services
echo ""
echo "Step 3: Starting business services..."
docker-compose up -d customer product order payment notification

echo ""
echo "Waiting for all services to be ready..."
sleep 20

# Check service health
echo ""
echo "Step 4: Checking service health..."
echo "=============================================="

services=(
  "config-server:8888"
  "discovery:8761"
  "gateway:8080"
  "customer:8010"
  "product:8050"
  "order:8030"
  "payment:8020"
  "notification:8040"
)

for service in "${services[@]}"; do
  name=$(echo $service | cut -d: -f1)
  port=$(echo $service | cut -d: -f2)
  
  if curl -f -s http://localhost:$port/health > /dev/null 2>&1 || \
     curl -f -s http://localhost:$port/actuator/health > /dev/null 2>&1; then
    echo "✓ $name is healthy"
  else
    echo "✗ $name health check failed (may still be starting)"
  fi
done

echo ""
echo "=============================================="
echo "Platform startup complete!"
echo ""
echo "Access points:"
echo "  - API Gateway: http://localhost:8080"
echo "  - Eureka Dashboard: http://localhost:8761"
echo "  - Product Service API Docs: http://localhost:8050/docs"
echo "  - Zipkin Tracing: http://localhost:9411"
echo "  - PgAdmin: http://localhost:5050"
echo "  - Mongo Express: http://localhost:8081"
echo "  - MailDev: http://localhost:1080"
echo ""
echo "To view logs: docker-compose logs -f [service-name]"
echo "To stop all services: docker-compose down"

