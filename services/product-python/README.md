# Product Service

Python microservice for managing products in the e-commerce platform.

## Features

- RESTful API built with FastAPI
- PostgreSQL database with SQLAlchemy ORM
- Product inventory management
- Category management
- Purchase processing with inventory updates
- Comprehensive error handling
- OpenAPI/Swagger documentation
- Structured logging with Loguru

## Prerequisites

- Python 3.11+
- PostgreSQL
- pip

## Installation

```bash
pip install -r requirements.txt
```

## Configuration

Create a `.env` file with the following variables:

```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=product
DATABASE_USER=alibou
DATABASE_PASSWORD=alibou
PORT=8050
LOG_LEVEL=INFO
DEBUG=False
```

## Running the Service

Development:
```bash
uvicorn src.main:app --reload
```

Production:
```bash
uvicorn src.main:app --host 0.0.0.0 --port 8050
```

## API Documentation

Once the service is running, access:
- Swagger UI: http://localhost:8050/docs
- ReDoc: http://localhost:8050/redoc

## API Endpoints

- `GET /health` - Health check
- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/{id}` - Get product by ID
- `POST /api/v1/products` - Create product
- `PUT /api/v1/products/{id}` - Update product
- `DELETE /api/v1/products/{id}` - Delete product
- `POST /api/v1/products/purchase` - Purchase products
- `GET /api/v1/categories` - Get all categories
- `GET /api/v1/categories/{id}` - Get category by ID
- `POST /api/v1/categories` - Create category

## Testing

```bash
pytest
```

## Docker

Build and run:
```bash
docker build -t product-service .
docker run -p 8050:8050 product-service
```

