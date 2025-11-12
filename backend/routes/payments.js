const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const WasteRequest = require('../models/WasteRequest');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Create payment intent
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { requestId } = req.body;

    const request = await WasteRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Calculate amount (example: $10 base + $2 per kg)
    const amount = 1000 + (request.quantity * 200); // Amount in cents

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      metadata: {
        requestId: requestId,
        userId: req.user._id.toString(),
      },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Confirm payment and update request
router.post('/confirm-payment', auth, async (req, res) => {
  try {
    const { requestId, paymentIntentId } = req.body;

    const request = await WasteRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status === 'succeeded') {
      request.actualPrice = paymentIntent.amount / 100; // Convert cents to dollars
      request.status = 'assigned'; // Ready for collector assignment
      await request.save();

      res.json({ message: 'Payment confirmed', request });
    } else {
      res.status(400).json({ message: 'Payment not completed' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get payment history for user
router.get('/history', auth, async (req, res) => {
  try {
    const requests = await WasteRequest.find({
      user: req.user._id,
      actualPrice: { $exists: true },
    }).sort({ completedAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Webhook for Stripe events (optional, for production)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    // Update request status
    const requestId = paymentIntent.metadata.requestId;
    await WasteRequest.findByIdAndUpdate(requestId, {
      actualPrice: paymentIntent.amount / 100,
      status: 'assigned',
    });
  }

  res.json({ received: true });
});

module.exports = router;