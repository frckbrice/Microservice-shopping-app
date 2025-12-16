.PHONY: help build up down logs clean test

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build all Docker images
	docker-compose build

up: ## Start all services
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## View logs from all services
	docker-compose logs -f

clean: ## Remove all containers, volumes, and images
	docker-compose down -v --rmi all

test: ## Run tests for all services
	@echo "Running Java service tests..."
	@cd services/customer && mvn test || true
	@cd services/order && mvn test || true
	@cd services/payment && mvn test || true
	@echo "Running Node.js service tests..."
	@cd services/notification-nodejs && npm test || true
	@echo "Running Python service tests..."
	@cd services/product-python && pytest || true

restart: down up ## Restart all services

status: ## Show status of all services
	docker-compose ps

