const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  collector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  requests: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WasteRequest',
  }],
  optimizedPath: [{
    request: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'WasteRequest',
    },
    order: Number,
    estimatedTime: Number, // in minutes
  }],
  totalDistance: {
    type: Number, // in km
  },
  totalTime: {
    type: Number, // in minutes
  },
  status: {
    type: String,
    enum: ['planned', 'in_progress', 'completed'],
    default: 'planned',
  },
  startTime: {
    type: Date,
  },
  endTime: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Route', routeSchema);