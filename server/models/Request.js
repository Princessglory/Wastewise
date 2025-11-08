const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  collector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  wasteType: {
    type: String,
    required: [true, 'Waste type is required'],
    enum: [
      'Electronics (TV, Computer, Phone)',
      'Appliances (Fridge, Washing Machine)',
      'Batteries',
      'Light Bulbs',
      'Cables and Wires',
      'Other Electronic Waste'
    ]
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0.1, 'Quantity must be at least 0.1 kg'],
    max: [1000, 'Quantity cannot exceed 1000 kg']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  pickupAddress: {
    type: String,
    required: [true, 'Pickup address is required'],
    maxlength: [200, 'Address cannot be more than 200 characters']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Location coordinates are required']
    },
    address: String // Human-readable address
  },
  preferredDate: {
    type: Date,
    required: [true, 'Preferred date is required'],
    validate: {
      validator: function(date) {
        return date >= new Date();
      },
      message: 'Preferred date cannot be in the past'
    }
  },
  preferredTime: {
    type: String,
    required: [true, 'Preferred time is required'],
    enum: ['morning', 'afternoon', 'evening']
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  images: [{
    type: String, // URLs to uploaded images
    validate: {
      validator: function(images) {
        return images.length <= 5; // Maximum 5 images
      },
      message: 'Cannot upload more than 5 images'
    }
  }],
  contactPhone: {
    type: String,
    required: [true, 'Contact phone is required']
  },
  specialInstructions: {
    type: String,
    maxlength: [300, 'Special instructions cannot be more than 300 characters'],
    default: ''
  },
  estimatedPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  actualPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'wallet'],
    default: 'cash'
  },
  routeInfo: {
    distance: Number, // in kilometers
    duration: Number, // in minutes
    optimizedRoute: [{
      latitude: Number,
      longitude: Number,
      sequence: Number
    }]
  },
  ratings: {
    userRating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    },
    collectorRating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    },
    userReview: {
      type: String,
      maxlength: [300, 'Review cannot be more than 300 characters'],
      default: ''
    },
    collectorReview: {
      type: String,
      maxlength: [300, 'Review cannot be more than 300 characters'],
      default: ''
    }
  },
  timestamps: {
    acceptedAt: Date,
    startedAt: Date,
    completedAt: Date,
    cancelledAt: Date
  },
  cancellationReason: {
    type: String,
    maxlength: [200, 'Cancellation reason cannot be more than 200 characters']
  },
  serviceArea: {
    type: String,
    required: true,
    index: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  aiAnalysis: {
    wasteCategory: String,
    hazardousMaterials: Boolean,
    estimatedWeight: Number,
    processingTime: Number // in minutes
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
requestSchema.index({ location: '2dsphere' });
requestSchema.index({ status: 1, createdAt: -1 });
requestSchema.index({ user: 1, createdAt: -1 });
requestSchema.index({ collector: 1, status: 1 });
requestSchema.index({ serviceArea: 1, status: 1 });
requestSchema.index({ preferredDate: 1, preferredTime: 1 });

// Virtual for duration
requestSchema.virtual('duration').get(function() {
  if (this.timestamps.completedAt && this.timestamps.startedAt) {
    return Math.round((this.timestamps.completedAt - this.timestamps.startedAt) / (1000 * 60)); // in minutes
  }
  return null;
});

// Pre-save middleware
requestSchema.pre('save', function(next) {
  // Set timestamps based on status changes
  if (this.isModified('status')) {
    const now = new Date();
    switch (this.status) {
      case 'accepted':
        if (!this.timestamps.acceptedAt) {
          this.timestamps.acceptedAt = now;
        }
        break;
      case 'in_progress':
        if (!this.timestamps.startedAt) {
          this.timestamps.startedAt = now;
        }
        break;
      case 'completed':
        if (!this.timestamps.completedAt) {
          this.timestamps.completedAt = now;
        }
        break;
      case 'cancelled':
        if (!this.timestamps.cancelledAt) {
          this.timestamps.cancelledAt = now;
        }
        break;
    }
  }
  next();
});

// Static methods
requestSchema.statics.findPendingRequests = function() {
  return this.find({ status: 'pending' }).sort({ createdAt: -1 });
};

requestSchema.statics.findAvailableRequests = function(collectorId, serviceArea) {
  return this.find({
    status: 'pending',
    serviceArea: serviceArea,
    collector: { $ne: collectorId } // Exclude requests already assigned to this collector
  }).sort({ createdAt: -1 });
};

requestSchema.statics.findUserRequests = function(userId) {
  return this.find({ user: userId }).sort({ createdAt: -1 });
};

requestSchema.statics.findCollectorRequests = function(collectorId) {
  return this.find({ collector: collectorId }).sort({ createdAt: -1 });
};

requestSchema.statics.getStats = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalValue: { $sum: '$actualPrice' }
      }
    }
  ]);

  return stats.reduce((acc, stat) => {
    acc[stat._id] = {
      count: stat.count,
      totalValue: stat.totalValue
    };
    return acc;
  }, {});
};

module.exports = mongoose.model('Request', requestSchema);