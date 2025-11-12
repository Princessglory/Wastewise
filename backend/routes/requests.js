const express = require('express');
const WasteRequest = require('../models/WasteRequest');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Create waste request
router.post('/', auth, authorize('residential', 'commercial'), async (req, res) => {
  try {
    const { wasteType, quantity, description, pickupAddress, pickupLocation, preferredPickupTime } = req.body;

    const wasteRequest = new WasteRequest({
      user: req.user._id,
      wasteType,
      quantity,
      description,
      pickupAddress,
      pickupLocation: {
        type: 'Point',
        coordinates: pickupLocation || [0, 0],
      },
      preferredPickupTime,
    });

    await wasteRequest.save();
    await wasteRequest.populate('user', 'name email');

    res.status(201).json(wasteRequest);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's requests
router.get('/my', auth, async (req, res) => {
  try {
    const requests = await WasteRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all requests (for collectors and admins)
router.get('/', auth, authorize('collector', 'admin'), async (req, res) => {
  try {
    const requests = await WasteRequest.find({ status: 'pending' })
      .populate('user', 'name email phone address')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update request status (for collectors)
router.put('/:id/status', auth, authorize('collector', 'admin'), async (req, res) => {
  try {
    const { status, assignedCollector } = req.body;
    const request = await WasteRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    request.status = status;
    if (assignedCollector) {
      request.assignedCollector = assignedCollector;
    }

    if (status === 'completed') {
      request.completedAt = new Date();
    }

    await request.save();
    await request.populate('user', 'name email');
    await request.populate('assignedCollector', 'name email');

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get request by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const request = await WasteRequest.findById(req.params.id)
      .populate('user', 'name email phone address')
      .populate('assignedCollector', 'name email phone');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is authorized to view this request
    if (req.user.role !== 'admin' && req.user.role !== 'collector' && request.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;