const nodemailer = require('nodemailer');
const handlebars = require('handlebars');
const fs = require('fs').promises;
const path = require('path');
const logger = require('../config/logger').getLogger();

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST || 'localhost',
      port: parseInt(process.env.MAIL_PORT || '1025'),
      secure: false,
      auth: process.env.MAIL_USERNAME ? {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD
      } : undefined,
      tls: {
        rejectUnauthorized: false
      }
    });
  }

  async loadTemplate(templateName) {
    try {
      const templatePath = path.join(__dirname, '../templates', `${templateName}.html`);
      const templateContent = await fs.readFile(templatePath, 'utf-8');
      return handlebars.compile(templateContent);
    } catch (error) {
      logger.error(`Error loading template ${templateName}:`, error);
      throw error;
    }
  }

  async sendPaymentSuccessEmail(destinationEmail, customerName, amount, orderReference) {
    try {
      const template = await this.loadTemplate('payment-confirmation');
      const html = template({
        customerName,
        amount,
        orderReference
      });

      const mailOptions = {
        from: process.env.MAIL_FROM || 'contact@aliboucoding.com',
        to: destinationEmail,
        subject: 'Payment Confirmation',
        html
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Payment confirmation email sent to ${destinationEmail}`);
    } catch (error) {
      logger.error(`Error sending payment confirmation email to ${destinationEmail}:`, error);
      throw error;
    }
  }

  async sendOrderConfirmationEmail(destinationEmail, customerName, totalAmount, orderReference, products) {
    try {
      const template = await this.loadTemplate('order-confirmation');
      const html = template({
        customerName,
        totalAmount,
        orderReference,
        products
      });

      const mailOptions = {
        from: process.env.MAIL_FROM || 'contact@aliboucoding.com',
        to: destinationEmail,
        subject: 'Order Confirmation',
        html
      };

      await this.transporter.sendMail(mailOptions);
      logger.info(`Order confirmation email sent to ${destinationEmail}`);
    } catch (error) {
      logger.error(`Error sending order confirmation email to ${destinationEmail}:`, error);
      throw error;
    }
  }
}

module.exports = new EmailService();

