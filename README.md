# Microservices E-Commerce Platform

A production-ready, enterprise-grade microservices architecture implementation for an e-commerce platform. This project demonstrates modern software engineering practices, distributed systems design, and multi-language service development.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Services](#services)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Monitoring and Observability](#monitoring-and-observability)
- [Contributing](#contributing)
- [License](#license)

## Overview

This project implements a complete e-commerce platform using a microservices architecture pattern. The system handles customer management, product catalog, order processing, payment transactions, and notification delivery. It showcases best practices in distributed systems, including service discovery, API gateway, event-driven communication, and distributed tracing.

### Key Features

- **Multi-language Services**: Java (Spring Boot), Node.js (Express), and Python (FastAPI)
- **Service Discovery**: Netflix Eureka for dynamic service registration and discovery
- **API Gateway**: Centralized routing and load balancing
- **Event-Driven Architecture**: Apache Kafka for asynchronous messaging
- **Distributed Tracing**: Zipkin for request tracing across services
- **Configuration Management**: Centralized configuration server
- **Database Diversity**: PostgreSQL for relational data, MongoDB for document storage
- **Containerization**: Docker and Docker Compose for easy deployment
- **CI/CD**: GitHub Actions for automated testing and building
- **Comprehensive Testing**: Unit, integration, and end-to-end tests
- **Production-Ready**: Health checks, logging, monitoring, and error handling

## Architecture

The system follows a microservices architecture with the following components:

```
┌─────────────────┐
│   API Gateway   │
│   (Port 8080)   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐
│Customer│ │Product│ │  Order   │ │ Payment  │ │ Notification │
│Service │ │Service │ │ Service  │ │ Service  │ │   Service    │
│(8010)  │ │(8050)  │ │  (8030)  │ │  (8020)  │ │   (8040)     │
└───┬───┘ └──┬────┘ └────┬─────┘ └────┬─────┘ └──────┬───────┘
    │        │           │             │              │
    │        │           │             │              │
┌───▼───┐ ┌──▼────┐ ┌───▼────┐ ┌──────▼─────┐ ┌──────▼──────┐
│MongoDB│ │Postgres│ │Postgres│ │  Postgres  │ │   MongoDB   │
│       │ │        │ │        │ │            │ │            │
└───────┘ └────────┘ └────────┘ └────────────┘ └────────────┘
         │
    ┌────┴────┐
    │  Kafka  │
    │ (9092)  │
    └─────────┘
```

### Service Communication

- **Synchronous**: REST APIs with OpenFeign for service-to-service communication
- **Asynchronous**: Apache Kafka for event-driven communication (order confirmations, payment notifications)
- **Service Discovery**: Eureka enables services to discover each other dynamically

## Technology Stack

### Backend Services

- **Java Services**: Spring Boot 3.2.5, Spring Cloud 2023.0.1, Java 17
- **Node.js Service**: Express.js, KafkaJS, Mongoose, Nodemailer
- **Python Service**: FastAPI, SQLAlchemy, Pydantic

### Infrastructure

- **Service Discovery**: Netflix Eureka
- **API Gateway**: Spring Cloud Gateway
- **Message Broker**: Apache Kafka with Zookeeper
- **Databases**: PostgreSQL 15, MongoDB 7
- **Distributed Tracing**: Zipkin
- **Configuration**: Spring Cloud Config Server

### DevOps & Tools

- **Containerization**: Docker, Docker Compose
- **CI/CD**: GitHub Actions
- **Code Review**: CodeRabbit code review
- **Build Tools**: Maven (Java), npm (Node.js), pip (Python)
- **Monitoring**: Spring Boot Actuator, Health Checks

## Services

### 1. Config Server (Port 8888)
- **Language**: Java
- **Purpose**: Centralized configuration management for all microservices
- **Technology**: Spring Cloud Config Server

### 2. Discovery Service (Port 8761)
- **Language**: Java
- **Purpose**: Service registry and discovery using Netflix Eureka
- **Technology**: Spring Cloud Netflix Eureka Server
- **Access**: http://localhost:8761

### 3. API Gateway (Port 8080)
- **Language**: Java
- **Purpose**: Single entry point for all client requests, routing, and load balancing
- **Technology**: Spring Cloud Gateway
- **Routes**:
  - `/api/v1/customers/**` → Customer Service
  - `/api/v1/products/**` → Product Service
  - `/api/v1/orders/**` → Order Service
  - `/api/v1/payments/**` → Payment Service
  - `/api/v1/notifications/**` → Notification Service

### 4. Customer Service (Port 8010)
- **Language**: Java
- **Purpose**: Customer management and profile operations
- **Database**: MongoDB
- **Endpoints**:
  - `POST /api/v1/customers` - Create customer
  - `GET /api/v1/customers` - Get all customers
  - `GET /api/v1/customers/{id}` - Get customer by ID
  - `PUT /api/v1/customers` - Update customer
  - `DELETE /api/v1/customers/{id}` - Delete customer

### 5. Product Service (Port 8050)
- **Language**: Python
- **Purpose**: Product catalog management and inventory operations
- **Database**: PostgreSQL
- **Framework**: FastAPI
- **Endpoints**:
  - `GET /api/v1/products` - Get all products
  - `GET /api/v1/products/{id}` - Get product by ID
  - `POST /api/v1/products` - Create product
  - `PUT /api/v1/products/{id}` - Update product
  - `DELETE /api/v1/products/{id}` - Delete product
  - `POST /api/v1/products/purchase` - Purchase products (updates inventory)
  - `GET /api/v1/categories` - Get all categories
  - `POST /api/v1/categories` - Create category
- **Documentation**: http://localhost:8050/docs (Swagger UI)

### 6. Order Service (Port 8030)
- **Language**: Java
- **Purpose**: Order processing and management
- **Database**: PostgreSQL
- **Endpoints**:
  - `POST /api/v1/orders` - Create order
  - `GET /api/v1/orders` - Get all orders
  - `GET /api/v1/orders/{id}` - Get order by ID
  - `GET /api/v1/order-lines` - Get all order lines
- **Integration**: Communicates with Customer, Product, and Payment services

### 7. Payment Service (Port 8020)
- **Language**: Java
- **Purpose**: Payment processing and transaction management
- **Database**: PostgreSQL
- **Endpoints**:
  - `POST /api/v1/payments` - Process payment
  - `GET /api/v1/payments` - Get all payments
  - `GET /api/v1/payments/{id}` - Get payment by ID
- **Events**: Publishes payment confirmation events to Kafka

### 8. Notification Service (Port 8040)
- **Language**: Node.js
- **Purpose**: Email notifications and notification history
- **Database**: MongoDB
- **Framework**: Express.js
- **Endpoints**:
  - `GET /api/v1/notifications` - Get all notifications
  - `GET /api/v1/notifications/{id}` - Get notification by ID
- **Features**: 
  - Consumes Kafka events (order and payment confirmations)
  - Sends email notifications using HTML templates
  - Stores notification history

## Prerequisites

Before running this project, ensure you have the following installed:

- **Java Development Kit (JDK)**: Version 17 or higher
- **Maven**: Version 3.6 or higher
- **Node.js**: Version 18 or higher
- **Python**: Version 3.11 or higher
- **Docker**: Version 20.10 or higher
- **Docker Compose**: Version 2.0 or higher
- **Git**: For version control

## Getting Started

### Quick Start with Docker Compose

The easiest way to run the entire platform is using Docker Compose:

```bash
# Clone the repository
git clone git@github.com:frckbrice/Microservice-shopping-app.git
cd microservices-full-code

# Option 1: Start all services at once
docker-compose up -d

# Option 2: Use the startup script (recommended for first run)
./scripts/start-services.sh

# Check service status
docker-compose ps

# View logs
docker-compose logs -f [service-name]
```

The platform will be available at:
- API Gateway: http://localhost:8080
- Eureka Dashboard: http://localhost:8761
- Product Service API Docs: http://localhost:8050/docs
- Zipkin Tracing: http://localhost:9411
- PgAdmin: http://localhost:5050
- Mongo Express: http://localhost:8081
- MailDev: http://localhost:1080

### Manual Setup

If you prefer to run services individually:

#### 1. Start Infrastructure Services

```bash
# Start databases and messaging
docker-compose up -d postgresql mongodb zookeeper kafka zipkin mail-dev
```

#### 2. Start Core Services (in order)

```bash
# 1. Config Server
cd services/config-server
mvn spring-boot:run

# 2. Discovery Service
cd services/discovery
mvn spring-boot:run

# 3. API Gateway
cd services/gateway
mvn spring-boot:run
```

#### 3. Start Business Services

```bash
# Customer Service
cd services/customer
mvn spring-boot:run

# Product Service (Python)
cd services/product-python
pip install -r requirements.txt
uvicorn src.main:app --host 0.0.0.0 --port 8050

# Order Service
cd services/order
mvn spring-boot:run

# Payment Service
cd services/payment
mvn spring-boot:run

# Notification Service (Node.js)
cd services/notification-nodejs
npm install
npm start
```

## Development

### Project Structure

```
microservices-full-code/
├── services/
│   ├── config-server/          # Configuration service (Java)
│   ├── discovery/               # Service discovery (Java)
│   ├── gateway/                 # API Gateway (Java)
│   ├── customer/                # Customer service (Java)
│   ├── product-python/          # Product service (Python)
│   ├── order/                   # Order service (Java)
│   ├── payment/                 # Payment service (Java)
│   └── notification-nodejs/     # Notification service (Node.js)
├── scripts/                     # Database initialization scripts
├── docker-compose.yml           # Docker Compose configuration
├── .github/workflows/           # CI/CD pipelines
└── README.md                    # This file
```

### Environment Variables

Each service can be configured using environment variables. Key configurations:

- **Database Connections**: Set via `DATABASE_HOST`, `DATABASE_PORT`, etc.
- **Kafka**: Configure `KAFKA_BROKER` for message broker location
- **Service Discovery**: Set `EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE`
- **Configuration Server**: Set `SPRING_CONFIG_IMPORT`

See individual service README files for detailed configuration options.

### Building Services

#### Java Services
```bash
cd services/<service-name>
mvn clean package
```

#### Node.js Service
```bash
cd services/notification-nodejs
npm install
npm run build
```

#### Python Service
```bash
cd services/product-python
pip install -r requirements.txt
```

## Testing

### Running Tests

#### Java Services
```bash
cd services/<service-name>
mvn test
```

#### Node.js Service
```bash
cd services/notification-nodejs
npm test
```

#### Python Service
```bash
cd services/product-python
pytest
```

### Test Coverage

The project includes:
- **Unit Tests**: Individual component testing
- **Integration Tests**: Service integration testing
- **End-to-End Tests**: Complete workflow testing

### CI/CD

GitHub Actions workflows are configured for:
- Automated testing on pull requests
- Building Docker images
- Validating docker-compose configuration

## Deployment

### Docker Deployment

Build and deploy using Docker:

```bash
# Build all services
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f <service-name>
```

### Production Considerations

For production deployment:

1. **Environment Variables**: Use secrets management (AWS Secrets Manager, HashiCorp Vault)
2. **Database**: Use managed database services (RDS, MongoDB Atlas)
3. **Kafka**: Use managed Kafka service (Confluent Cloud, AWS MSK)
4. **Monitoring**: Integrate with monitoring solutions (Prometheus, Grafana)
5. **Logging**: Centralized logging (ELK Stack, CloudWatch)
6. **Security**: Implement authentication, authorization, and TLS
7. **Scaling**: Use container orchestration (Kubernetes, ECS)

## API Documentation

### Product Service (FastAPI)

Interactive API documentation available at:
- Swagger UI: http://localhost:8050/docs
- ReDoc: http://localhost:8050/redoc

### Other Services

Java services expose OpenAPI/Swagger documentation via SpringDoc OpenAPI:
- Access via `/swagger-ui.html` or `/v3/api-docs`

### Example API Calls

#### Create Customer
```bash
curl -X POST http://localhost:8080/api/v1/customers \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com"
  }'
```

#### Create Product
```bash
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

#### Create Order
```bash
curl -X POST http://localhost:8080/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{
    "reference": "ORD-001",
    "customerId": "customer-id",
    "amount": 999.99,
    "paymentMethod": "CREDIT_CARD",
    "products": [
      {
        "productId": 1,
        "quantity": 1
      }
    ]
  }'
```

## Monitoring and Observability

### Health Checks

All services expose health check endpoints:
- Java services: `/actuator/health`
- Node.js service: `/health`
- Python service: `/health`

### Distributed Tracing

Zipkin is configured for distributed tracing:
- Access: http://localhost:9411
- Traces requests across all microservices

### Logging

- **Java Services**: Logback with structured logging
- **Node.js Service**: Winston logger with file and console output
- **Python Service**: Loguru with rotation and retention

### Metrics

Spring Boot Actuator provides metrics for Java services:
- Access via `/actuator/metrics`
- Prometheus format available at `/actuator/prometheus`

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- Follow language-specific style guides
- Write comprehensive tests
- Update documentation
- Ensure all tests pass

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please open an issue in the GitHub repository.

---

**Note**: This is a demonstration project showcasing microservices architecture patterns and best practices. For production use, additional considerations such as security, scalability, and compliance should be addressed.

