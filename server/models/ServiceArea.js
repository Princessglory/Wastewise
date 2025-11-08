const mongoose = require('mongoose');

const serviceAreaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service area name is required'],
    unique: true,
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  code: {
    type: String,
    required: [true, 'Service area code is required'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [10, 'Code cannot be more than 10 characters']
  },
  description: {
    type: String,
    maxlength: [200, 'Description cannot be more than 200 characters']
  },
  boundaries: {
    type: {
      type: String,
      enum: ['Polygon'],
      required: true
    },
    coordinates: [[[Number]]] // Array of coordinate arrays for polygon
  },
  center: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  radius: {
    type: Number, // in kilometers
    required: true,
    min: 0.1
  },
  isActive: {
    type: Boolean,
    default: true
  },
  operatingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  },
  pricing: {
    baseFee: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    perKgRate: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    minimumCharge: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    maximumCharge: {
      type: Number,
      min: 0,
      default: null
    }
  },
  stats: {
    totalRequests: {
      type: Number,
      default: 0
    },
    activeCollectors: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    totalWasteCollected: {
      type: Number, // in kg
      default: 0
    }
  },
  contactInfo: {
    phone: String,
    email: String,
    emergencyContact: String
  },
  restrictions: {
    maxWeightPerRequest: {
      type: Number,
      min: 0.1,
      default: 100 // 100kg default
    },
    allowedWasteTypes: [{
      type: String,
      enum: [
        'Electronics (TV, Computer, Phone)',
        'Appliances (Fridge, Washing Machine)',
        'Batteries',
        'Light Bulbs',
        'Cables and Wires',
        'Other Electronic Waste'
      ]
    }],
    prohibitedItems: [String],
    specialRequirements: [String]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
serviceAreaSchema.index({ boundaries: '2dsphere' });
serviceAreaSchema.index({ center: '2dsphere' });
serviceAreaSchema.index({ code: 1 });
serviceAreaSchema.index({ isActive: 1 });

// Virtual for formatted pricing
serviceAreaSchema.virtual('formattedPricing').get(function() {
  return {
    baseFee: `$${this.pricing.baseFee.toFixed(2)}`,
    perKgRate: `$${this.pricing.perKgRate.toFixed(2)}/kg`,
    minimumCharge: `$${this.pricing.minimumCharge.toFixed(2)}`,
    maximumCharge: this.pricing.maximumCharge ? `$${this.pricing.maximumCharge.toFixed(2)}` : 'No limit'
  };
});

// Method to check if a point is within the service area
serviceAreaSchema.methods.containsPoint = function(longitude, latitude) {
  // This would require a geospatial library like turf.js for accurate polygon containment
  // For now, we'll use a simple bounding box check
  const [lng, lat] = this.center.coordinates;
  const distance = this.calculateDistance(lng, lat, longitude, latitude);
  return distance <= this.radius;
};

// Method to calculate distance between two points (Haversine formula)
serviceAreaSchema.methods.calculateDistance = function(lon1, lat1, lon2, lat2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Method to calculate price for a request
serviceAreaSchema.methods.calculatePrice = function(weight) {
  let price = this.pricing.baseFee + (weight * this.pricing.perKgRate);

  // Apply minimum charge
  price = Math.max(price, this.pricing.minimumCharge);

  // Apply maximum charge if set
  if (this.pricing.maximumCharge) {
    price = Math.min(price, this.pricing.maximumCharge);
  }

  return Math.round(price * 100) / 100; // Round to 2 decimal places
};

// Static method to find service area for coordinates
serviceAreaSchema.statics.findByCoordinates = function(longitude, latitude) {
  return this.find({
    isActive: true,
    $or: [
      // Check if point is within radius of center (simple approximation)
      {
        $expr: {
          $lte: [
            {
              $function: {
                body: `
                  function(lon1, lat1, lon2, lat2, radius) {
                    const R = 6371;
                    const dLat = (lat2 - lat1) * Math.PI / 180;
                    const dLon = (lon2 - lon1) * Math.PI / 180;
                    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                      Math.sin(dLon/2) * Math.sin(dLon/2);
                    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                    return R * c <= radius;
                  }
                `,
                args: ['$center.coordinates.0', '$center.coordinates.1', ${longitude}, ${latitude}, '$radius'],
                lang: 'js'
              }
            },
            true
          ]
        }
      }
    ]
  });
};

// Static method to get active service areas
serviceAreaSchema.statics.getActiveAreas = function() {
  return this.find({ isActive: true }).select('name code center radius pricing stats');
};

module.exports = mongoose.model('ServiceArea', serviceAreaSchema);