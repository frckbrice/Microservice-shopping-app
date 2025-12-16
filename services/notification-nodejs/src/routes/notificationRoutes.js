const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const logger = require('../config/logger').getLogger();

// Get all notifications
router.get('/', async (req, res, next) => {
  try {
    const { type, limit = 50, offset = 0 } = req.query;
    const query = type ? { type } : {};
    
    const notifications = await Notification.find(query)
      .sort({ notificationDate: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(offset));
    
    const total = await Notification.countDocuments(query);
    
    res.json({
      data: notifications,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: parseInt(offset) + notifications.length < total
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get notification by ID
router.get('/:id', async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    res.json(notification);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

