const { Kafka } = require('kafkajs');
const Notification = require('../models/Notification');
const emailService = require('./emailService');
const logger = require('../config/logger').getLogger();

let consumer = null;

async function initializeKafkaConsumer() {
  const kafka = new Kafka({
    clientId: 'notification-service',
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    retry: {
      retries: 8,
      initialRetryTime: 100,
      multiplier: 2,
      maxRetryTime: 30000
    }
  });

  consumer = kafka.consumer({ 
    groupId: process.env.KAFKA_GROUP_ID || 'notificationGroup',
    sessionTimeout: 30000,
    heartbeatInterval: 3000
  });

  await consumer.connect();
  logger.info('Kafka consumer connected');

  // Subscribe to topics
  await consumer.subscribe({ 
    topics: ['payment-topic', 'order-topic'],
    fromBeginning: false
  });

  // Process messages
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        const messageValue = JSON.parse(message.value.toString());
        logger.info(`Received message from topic ${topic}:`, messageValue);

        if (topic === 'payment-topic') {
          await handlePaymentConfirmation(messageValue);
        } else if (topic === 'order-topic') {
          await handleOrderConfirmation(messageValue);
        }
      } catch (error) {
        logger.error(`Error processing message from topic ${topic}:`, error);
      }
    }
  });
}

async function handlePaymentConfirmation(paymentConfirmation) {
  try {
    // Save notification to database
    const notification = new Notification({
      type: 'PAYMENT_CONFIRMATION',
      notificationDate: new Date(),
      paymentConfirmation
    });
    await notification.save();

    // Send email
    const customerName = `${paymentConfirmation.customerFirstname} ${paymentConfirmation.customerLastname}`;
    await emailService.sendPaymentSuccessEmail(
      paymentConfirmation.customerEmail,
      customerName,
      paymentConfirmation.amount,
      paymentConfirmation.orderReference
    );

    logger.info(`Payment confirmation processed for order ${paymentConfirmation.orderReference}`);
  } catch (error) {
    logger.error('Error handling payment confirmation:', error);
    throw error;
  }
}

async function handleOrderConfirmation(orderConfirmation) {
  try {
    // Save notification to database
    const notification = new Notification({
      type: 'ORDER_CONFIRMATION',
      notificationDate: new Date(),
      orderConfirmation
    });
    await notification.save();

    // Send email
    const customerName = `${orderConfirmation.customer.firstname} ${orderConfirmation.customer.lastname}`;
    await emailService.sendOrderConfirmationEmail(
      orderConfirmation.customer.email,
      customerName,
      orderConfirmation.totalAmount,
      orderConfirmation.orderReference,
      orderConfirmation.products
    );

    logger.info(`Order confirmation processed for order ${orderConfirmation.orderReference}`);
  } catch (error) {
    logger.error('Error handling order confirmation:', error);
    throw error;
  }
}

async function disconnectKafkaConsumer() {
  if (consumer) {
    await consumer.disconnect();
    logger.info('Kafka consumer disconnected');
  }
}

module.exports = { initializeKafkaConsumer, disconnectKafkaConsumer };

