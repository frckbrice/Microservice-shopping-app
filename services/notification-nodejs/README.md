# Notification Service

Node.js microservice for handling notifications in the e-commerce platform.

## Features

- Kafka consumer for order and payment confirmations
- Email notifications using Nodemailer
- MongoDB for notification storage
- RESTful API for notification retrieval
- Comprehensive logging with Winston
- Health check endpoint

## Prerequisites

- Node.js 18+
- MongoDB
- Kafka
- SMTP server (or MailDev for development)

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and configure the following:

- MongoDB connection settings
- Kafka broker configuration
- Email server settings

## Running the Service

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

## API Endpoints

- `GET /health` - Health check
- `GET /api/v1/notifications` - Get all notifications
- `GET /api/v1/notifications/:id` - Get notification by ID

## Testing

```bash
npm test
```

## Docker

Build and run:
```bash
docker build -t notification-service .
docker run -p 8040:8040 notification-service
```

