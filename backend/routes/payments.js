const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Pickup = require('../models/Pickup');
const Notification = require('../models/Notification');

// Create payment intent (mock)
router.post('/create-intent', auth, async (req, res) => {
    try {
        const { pickupId, recipientType } = req.body; // 'producer' or 'transporter'
        const pickup = await Pickup.findById(pickupId);

        if (!pickup) {
            return res.status(404).json({ message: 'Pickup not found' });
        }

        let amount = pickup.price;
        if (recipientType === 'transporter') {
            // Use a mock transport price if none exists (simulation)
            amount = 1500; // Mock fixed price for transport
        }

        // Simulating order generation
        const orderId = 'ORD_' + Math.random().toString(36).substr(2, 9).toUpperCase();

        res.json({
            orderId,
            amount,
            currency: 'INR',
            pickupId: pickup._id,
            recipientType
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Confirm payment
router.post('/confirm', auth, async (req, res) => {
    try {
        const { pickupId, paymentId, orderId, recipientType } = req.body;

        const pickup = await Pickup.findById(pickupId);
        if (!pickup) {
            return res.status(404).json({ message: 'Pickup not found' });
        }

        if (recipientType === 'transporter') {
            pickup.isTransporterPaid = true;
            pickup.transporterPaymentStatus = 'completed';
            pickup.transporterPaymentAmount = 1500; // Mock fixed price
            pickup.transporterPaymentDate = new Date();

            // Notify Transporter
            if (pickup.transporterId) {
                await Notification.create({
                    userId: pickup.transporterId,
                    message: `Transport payment of ₹1500 received for pickup (${pickup.wasteType})!`,
                    type: 'payment_received',
                    relatedId: pickup._id
                });
            }
        } else {
            // Update pickup status
            pickup.isPaid = true;
            pickup.paymentStatus = 'completed';
            pickup.paymentAmount = pickup.price;
            pickup.paymentDate = new Date();

            // Notify Producer
            await Notification.create({
                userId: pickup.userId,
                message: `Payment of ₹${pickup.price} received for your waste pickup (${pickup.wasteType})!`,
                type: 'payment_received',
                relatedId: pickup._id
            });
        }

        await pickup.save();
        res.json({ success: true, message: 'Payment confirmed successfully', pickup });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
