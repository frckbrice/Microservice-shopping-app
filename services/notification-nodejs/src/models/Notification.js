const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['ORDER_CONFIRMATION', 'PAYMENT_CONFIRMATION'],
        required: true
    },
    notificationDate: {
        type: Date,
        default: Date.now
    },
    orderConfirmation: {
        type: mongoose.Schema.Types.Mixed,
        required: false
    },
    paymentConfirmation: {
        type: mongoose.Schema.Types.Mixed,
        required: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Notification', NotificationSchema);

