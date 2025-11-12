const mongoose = require('mongoose');

const wasteRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  wasteType: {
    type: String,
    required: true,
    enum: ['electronic', 'plastic', 'metal', 'paper', 'glass', 'other'],
  },
  quantity: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
  },
  pickupAddress: {
    type: String,
    required: true,
  },
  pickupLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],
      default: [0, 0],
    },
  },
  preferredPickupTime: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in_progress', 'completed', 'cancelled'],
    default: 'pending',
  },
  assignedCollector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  estimatedPrice: {
    type: Number,
  },
  actualPrice: {
    type: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: {
    type: Date,
  },
});

module.exports = mongoose.model('WasteRequest', wasteRequestSchema);