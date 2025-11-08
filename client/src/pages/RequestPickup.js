import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createPickupRequest } from '../store/slices/requestSlice';

const RequestPickup = () => {
  const [formData, setFormData] = useState({
    wasteType: '',
    quantity: '',
    description: '',
    pickupAddress: '',
    preferredDate: '',
    preferredTime: '',
    contactPhone: '',
    specialInstructions: '',
  });

  const [images, setImages] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector(state => state.request);
  const { user } = useSelector(state => state.auth);

  const wasteTypes = [
    'Electronics (TV, Computer, Phone)',
    'Appliances (Fridge, Washing Machine)',
    'Batteries',
    'Light Bulbs',
    'Cables and Wires',
    'Other Electronic Waste',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = new FormData();
    Object.keys(formData).forEach(key => {
      requestData.append(key, formData[key]);
    });

    images.forEach((image, index) => {
      requestData.append('images', image);
    });

    dispatch(createPickupRequest(requestData)).then((result) => {
      if (!result.error) {
        navigate('/dashboard');
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-800">Request a Pickup</h1>
          <p className="text-secondary-600 mt-2">
            Fill out the form below to schedule a waste pickup. Our certified collectors will handle your e-waste responsibly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Waste Type */}
          <div>
            <label htmlFor="wasteType" className="block text-sm font-medium text-secondary-700 mb-2">
              Waste Type *
            </label>
            <select
              id="wasteType"
              name="wasteType"
              required
              className="input-field"
              value={formData.wasteType}
              onChange={handleChange}
            >
              <option value="">Select waste type</option>
              {wasteTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-secondary-700 mb-2">
              Estimated Quantity (kg) *
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              required
              min="0.1"
              step="0.1"
              className="input-field"
              placeholder="e.g., 2.5"
              value={formData.quantity}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-secondary-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              className="input-field"
              placeholder="Describe the items you want to dispose of..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Pickup Address */}
          <div>
            <label htmlFor="pickupAddress" className="block text-sm font-medium text-secondary-700 mb-2">
              Pickup Address *
            </label>
            <textarea
              id="pickupAddress"
              name="pickupAddress"
              required
              rows={3}
              className="input-field"
              placeholder="Enter the complete pickup address"
              value={formData.pickupAddress}
              onChange={handleChange}
            />
          </div>

          {/* Preferred Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="preferredDate" className="block text-sm font-medium text-secondary-700 mb-2">
                Preferred Date *
              </label>
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                required
                min={new Date().toISOString().split('T')[0]}
                className="input-field"
                value={formData.preferredDate}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="preferredTime" className="block text-sm font-medium text-secondary-700 mb-2">
                Preferred Time *
              </label>
              <select
                id="preferredTime"
                name="preferredTime"
                required
                className="input-field"
                value={formData.preferredTime}
                onChange={handleChange}
              >
                <option value="">Select time</option>
                <option value="morning">Morning (9 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                <option value="evening">Evening (5 PM - 8 PM)</option>
              </select>
            </div>
          </div>

          {/* Contact Phone */}
          <div>
            <label htmlFor="contactPhone" className="block text-sm font-medium text-secondary-700 mb-2">
              Contact Phone *
            </label>
            <input
              type="tel"
              id="contactPhone"
              name="contactPhone"
              required
              className="input-field"
              placeholder="Enter contact phone number"
              value={formData.contactPhone}
              onChange={handleChange}
            />
          </div>

          {/* Images */}
          <div>
            <label htmlFor="images" className="block text-sm font-medium text-secondary-700 mb-2">
              Photos of Waste Items
            </label>
            <input
              type="file"
              id="images"
              name="images"
              multiple
              accept="image/*"
              className="input-field"
              onChange={handleImageChange}
            />
            <p className="text-sm text-secondary-600 mt-1">
              Upload photos of the items (optional but recommended)
            </p>
            {images.length > 0 && (
              <p className="text-sm text-primary-600 mt-1">
                {images.length} image(s) selected
              </p>
            )}
          </div>

          {/* Special Instructions */}
          <div>
            <label htmlFor="specialInstructions" className="block text-sm font-medium text-secondary-700 mb-2">
              Special Instructions
            </label>
            <textarea
              id="specialInstructions"
              name="specialInstructions"
              rows={3}
              className="input-field"
              placeholder="Any special handling instructions or notes..."
              value={formData.specialInstructions}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Submitting Request...' : 'Submit Pickup Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestPickup;