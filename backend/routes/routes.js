const express = require('express');
const Route = require('../models/Route');
const WasteRequest = require('../models/WasteRequest');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Calculate distance between two points (Haversine formula)
function calculateDistance(coord1, coord2) {
  const R = 6371; // Earth's radius in km
  const dLat = (coord2[1] - coord1[1]) * Math.PI / 180;
  const dLon = (coord2[0] - coord1[0]) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1[1] * Math.PI / 180) * Math.cos(coord2[1] * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Simple nearest neighbor route optimization
function optimizeRoute(requests, startLocation = [0, 0]) {
  if (requests.length === 0) return { path: [], totalDistance: 0, totalTime: 0 };

  const unvisited = [...requests];
  const path = [];
  let currentLocation = startLocation;
  let totalDistance = 0;
  let totalTime = 0;

  while (unvisited.length > 0) {
    let nearestIndex = 0;
    let nearestDistance = calculateDistance(currentLocation, unvisited[0].pickupLocation.coordinates);

    for (let i = 1; i < unvisited.length; i++) {
      const distance = calculateDistance(currentLocation, unvisited[i].pickupLocation.coordinates);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    const nearestRequest = unvisited.splice(nearestIndex, 1)[0];
    path.push({
      request: nearestRequest._id,
      order: path.length + 1,
      estimatedTime: Math.ceil(nearestDistance * 2), // Assume 30 km/h average speed
    });

    currentLocation = nearestRequest.pickupLocation.coordinates;
    totalDistance += nearestDistance;
    totalTime += Math.ceil(nearestDistance * 2) + 10; // 10 min per pickup
  }

  return { path, totalDistance, totalTime };
}

// Create optimized route for collector
router.post('/optimize', auth, authorize('admin'), async (req, res) => {
  try {
    const { collectorId, requestIds } = req.body;

    const requests = await WasteRequest.find({
      _id: { $in: requestIds },
      status: 'pending'
    }).populate('user', 'name address');

    if (requests.length !== requestIds.length) {
      return res.status(400).json({ message: 'Some requests not found or not pending' });
    }

    const { path, totalDistance, totalTime } = optimizeRoute(requests);

    const route = new Route({
      collector: collectorId,
      requests: requestIds,
      optimizedPath: path,
      totalDistance,
      totalTime,
    });

    await route.save();
    await route.populate('collector', 'name email');
    await route.populate('requests');
    await route.populate('optimizedPath.request');

    res.status(201).json(route);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get routes for collector
router.get('/collector/:collectorId', auth, authorize('collector', 'admin'), async (req, res) => {
  try {
    const routes = await Route.find({ collector: req.params.collectorId })
      .populate('requests')
      .populate('optimizedPath.request')
      .sort({ createdAt: -1 });
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update route status
router.put('/:id/status', auth, authorize('collector', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const route = await Route.findById(req.params.id);

    if (!route) {
      return res.status(404).json({ message: 'Route not found' });
    }

    route.status = status;
    if (status === 'in_progress' && !route.startTime) {
      route.startTime = new Date();
    } else if (status === 'completed' && !route.endTime) {
      route.endTime = new Date();
    }

    await route.save();
    res.json(route);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;