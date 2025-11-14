const Request = require('../models/Request');
const User = require('../models/User');
const ServiceArea = require('../models/ServiceArea');
const { validationResult } = require('express-validator');

// @desc    Create new pickup request
// @route   POST /api/requests
// @access  Private (Users only)
const createRequest = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      wasteType,
      quantity,
      description,
      pickupAddress,
      preferredDate,
      preferredTime,
      contactPhone,
      specialInstructions,
      images
    } = req.body;

    // Get user
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Determine service area (simplified - in production, use geocoding)
    const serviceArea = 'Lagos'; // Default for now

    // Calculate estimated price
    const area = await ServiceArea.findOne({ code: 'LAG', isActive: true });
    const estimatedPrice = area ? area.calculatePrice(quantity) : quantity * 0.5; // Default $0.50 per kg

    // Create request
    const request = await Request.create({
      user: req.user.id,
      wasteType,
      quantity,
      description,
      pickupAddress,
      preferredDate,
      preferredTime,
      contactPhone,
      specialInstructions: specialInstructions || '',
      images: images || [],
      serviceArea,
      estimatedPrice,
      location: {
        type: 'Point',
        coordinates: [0, 0], // Would be determined by geocoding service
        address: pickupAddress
      }
    });

    // Populate user data
    await request.populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Pickup request created successfully',
      data: { request }
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during request creation'
    });
  }
};

// @desc    Get user's requests
// @route   GET /api/requests/user
// @access  Private
const getUserRequests = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const requests = await Request.find({ user: req.user.id })
      .populate('collector', 'name phone rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Request.countDocuments({ user: req.user.id });

    res.json({
      success: true,
      data: {
        requests,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get user requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get available requests for collectors
// @route   GET /api/requests/available
// @access  Private (Collectors only)
const getAvailableRequests = async (req, res) => {
  try {
    // Check if user is a verified collector
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'collector' || !user.isVerified) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Only verified collectors can view available requests.'
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get requests in collector's service areas
    const serviceAreas = user.serviceAreas || [];
    const requests = await Request.find({
      status: 'pending',
      serviceArea: { $in: serviceAreas }
    })
      .populate('user', 'name phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Request.countDocuments({
      status: 'pending',
      serviceArea: { $in: serviceAreas }
    });

    res.json({
      success: true,
      data: {
        requests,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get available requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Accept a request
// @route   PUT /api/requests/:id/accept
// @access  Private (Collectors only)
const acceptRequest = async (req, res) => {
  try {
    const requestId = req.params.id;

    // Check if user is a verified collector
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'collector' || !user.isVerified) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Only verified collectors can accept requests.'
      });
    }

    // Find and update request
    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Request is no longer available'
      });
    }

    // Check if collector is in the service area
    if (!user.serviceAreas.includes(request.serviceArea)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to accept requests in this area'
      });
    }

    request.collector = req.user.id;
    request.status = 'accepted';
    await request.save();

    // Populate data
    await request.populate('user', 'name email phone');
    await request.populate('collector', 'name phone rating');

    res.json({
      success: true,
      message: 'Request accepted successfully',
      data: { request }
    });
  } catch (error) {
    console.error('Accept request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update request status
// @route   PUT /api/requests/:id/status
// @access  Private
const updateRequestStatus = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const requestId = req.params.id;
    const { status, location } = req.body;

    const request = await Request.findById(requestId);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    // Check permissions
    const user = await User.findById(req.user.id);
    const isOwner = request.user.toString() === req.user.id;
    const isAssignedCollector = request.collector && request.collector.toString() === req.user.id;
    const isAdmin = user.role === 'admin';

    if (!isOwner && !isAssignedCollector && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Validate status transitions
    const allowedStatuses = ['accepted', 'in_progress', 'completed', 'cancelled'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    // Update status and location if provided
    request.status = status;
    if (location && location.coordinates) {
      request.location.coordinates = location.coordinates;
    }

    await request.save();

    // Update collector stats if completed
    if (status === 'completed' && request.collector) {
      await User.findByIdAndUpdate(request.collector, {
        $inc: { totalPickups: 1, totalEarnings: request.actualPrice || request.estimatedPrice }
      });
    }

    // Populate data
    await request.populate('user', 'name email phone');
    await request.populate('collector', 'name phone rating');

    res.json({
      success: true,
      message: 'Request status updated successfully',
      data: { request }
    });
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single request
// @route   GET /api/requests/:id
// @access  Private
const getRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('collector', 'name phone rating');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }

    // Check permissions
    const user = await User.findById(req.user.id);
    const isOwner = request.user._id.toString() === req.user.id;
    const isAssignedCollector = request.collector && request.collector._id.toString() === req.user.id;
    const isAdmin = user.role === 'admin';

    if (!isOwner && !isAssignedCollector && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: { request }
    });
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all requests (Admin only)
// @route   GET /api/requests
// @access  Private (Admin only)
const getAllRequests = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.serviceArea) filter.serviceArea = req.query.serviceArea;

    const requests = await Request.find(filter)
      .populate('user', 'name email phone')
      .populate('collector', 'name phone rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Request.countDocuments(filter);

    res.json({
      success: true,
      data: {
        requests,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  createRequest,
  getUserRequests,
  getAvailableRequests,
  acceptRequest,
  updateRequestStatus,
  getRequest,
  getAllRequests
};