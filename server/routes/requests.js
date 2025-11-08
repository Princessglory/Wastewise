const express = require('express');
const { body } = require('express-validator');
const {
  createRequest,
  getUserRequests,
  getAvailableRequests,
  acceptRequest,
  updateRequestStatus,
  getRequest,
  getAllRequests
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const createRequestValidation = [
  body('wasteType')
    .isIn([
      'Electronics (TV, Computer, Phone)',
      'Appliances (Fridge, Washing Machine)',
      'Batteries',
      'Light Bulbs',
      'Cables and Wires',
      'Other Electronic Waste'
    ])
    .withMessage('Please select a valid waste type'),
  body('quantity')
    .isFloat({ min: 0.1, max: 1000 })
    .withMessage('Quantity must be between 0.1 and 1000 kg'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('pickupAddress')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Pickup address must be between 10 and 200 characters'),
  body('preferredDate')
    .isISO8601()
    .withMessage('Please provide a valid date')
    .custom((value) => {
      if (new Date(value) < new Date()) {
        throw new Error('Preferred date cannot be in the past');
      }
      return true;
    }),
  body('preferredTime')
    .isIn(['morning', 'afternoon', 'evening'])
    .withMessage('Preferred time must be morning, afternoon, or evening'),
  body('contactPhone')
    .matches(/^\+?[\d\s-()]{10,}$/)
    .withMessage('Please provide a valid contact phone number'),
  body('specialInstructions')
    .optional()
    .isLength({ max: 300 })
    .withMessage('Special instructions cannot exceed 300 characters'),
  body('images')
    .optional()
    .isArray({ max: 5 })
    .withMessage('Cannot upload more than 5 images')
];

const updateStatusValidation = [
  body('status')
    .isIn(['accepted', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Invalid status'),
  body('location')
    .optional()
    .isObject()
    .withMessage('Location must be an object'),
  body('location.coordinates')
    .optional()
    .isArray()
    .withMessage('Coordinates must be an array')
];

// All routes require authentication
router.use(protect);

// User routes
router.post('/', createRequestValidation, createRequest);
router.get('/user', getUserRequests);

// Collector routes
router.get('/available', authorize('collector'), getAvailableRequests);
router.put('/:id/accept', authorize('collector'), acceptRequest);

// Shared routes (user, collector, admin)
router.get('/:id', getRequest);
router.put('/:id/status', updateStatusValidation, updateRequestStatus);

// Admin routes
router.get('/', authorize('admin'), getAllRequests);

module.exports = router;