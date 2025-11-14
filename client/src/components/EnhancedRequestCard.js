import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Phone,
  MessageSquare,
  Camera,
  Navigation
} from 'lucide-react';
import { showSuccessToast } from './Toast';

const EnhancedRequestCard = ({
  request,
  onAccept,
  onUpdateStatus,
  onContactCustomer,
  onViewLocation,
  isCollectorView = false,
  showActions = true
}) => {
  const [selectedAction, setSelectedAction] = useState(null);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-800';
      case 'accepted': return 'text-primary-600 bg-primary-100 dark:bg-primary-800';
      case 'in_progress': return 'text-warning-600 bg-warning-100 dark:bg-warning-800';
      case 'completed': return 'text-success-600 bg-success-100 dark:bg-success-800';
      case 'cancelled': return 'text-error-600 bg-error-100 dark:bg-error-800';
      default: return 'text-secondary-600 bg-secondary-100 dark:bg-secondary-800';
    }
  };

  const getPriorityColor = (wasteType) => {
    // Simple priority logic based on waste type
    const highPriority = ['Batteries', 'Light Bulbs', 'Appliances'];
    const mediumPriority = ['Electronics', 'Cables and Wires'];

    if (highPriority.includes(wasteType)) return 'border-l-error-500 bg-error-50 dark:bg-error-900/20';
    if (mediumPriority.includes(wasteType)) return 'border-l-warning-500 bg-warning-50 dark:bg-warning-900/20';
    return 'border-l-secondary-500 bg-secondary-50 dark:bg-secondary-900/20';
  };

  const calculateDistance = (address) => {
    // Mock distance calculation - in real app, use geolocation API
    return Math.floor(Math.random() * 15) + 1; // 1-15 km
  };

  const calculateETA = (distance) => {
    // Mock ETA calculation
    const baseTime = 15; // 15 minutes base
    const timePerKm = 3; // 3 minutes per km
    return Math.round(baseTime + (distance * timePerKm));
  };

  const distance = calculateDistance(request.pickupAddress);
  const eta = calculateETA(distance);

  const handleQuickAction = async (action) => {
    setSelectedAction(action);
    try {
      if (action === 'accept') {
        await onAccept(request._id);
      } else if (action === 'start') {
        await onUpdateStatus(request._id, 'in_progress');
      } else if (action === 'complete') {
        await onUpdateStatus(request._id, 'completed');
      }
      setSelectedAction(null);
    } catch (error) {
      setSelectedAction(null);
    }
  };

  return (
    <div className={`border-l-4 rounded-lg p-6 transition-all duration-200 hover:shadow-md ${getPriorityColor(request.wasteType)}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          {/* Header with priority indicator */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <h3 className="text-lg font-semibold text-secondary-800 dark:text-secondary-200">
                {request.wasteType}
              </h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                {request.status.replace('_', ' ').toUpperCase()}
              </span>
              {request.quantity > 10 && (
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-warning-100 dark:bg-warning-800 text-warning-700 dark:text-warning-300">
                  Large Load
                </span>
              )}
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary-600 dark:text-primary-400">
                {request.quantity}kg
              </p>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">
                Est. ${Math.round(request.quantity * 0.5)}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-secondary-600 dark:text-secondary-400 mb-3 line-clamp-2">
            {request.description}
          </p>

          {/* Location and Time Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div className="flex items-center text-sm text-secondary-500 dark:text-secondary-400">
              <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="line-clamp-1">{request.pickupAddress}</span>
              <span className="ml-2 text-xs bg-secondary-100 dark:bg-secondary-700 px-2 py-1 rounded">
                {distance}km away
              </span>
            </div>

            <div className="flex items-center text-sm text-secondary-500 dark:text-secondary-400">
              <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>{new Date(request.preferredDate).toLocaleDateString()}</span>
              <span className="mx-2">•</span>
              <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>{request.preferredTime}</span>
              <span className="ml-2 text-xs bg-primary-100 dark:bg-primary-800 text-primary-700 dark:text-primary-300 px-2 py-1 rounded">
                {eta}min ETA
              </span>
            </div>
          </div>

          {/* Customer Contact (for collectors) */}
          {isCollectorView && request.customerPhone && (
            <div className="flex items-center justify-between mb-4 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 dark:bg-primary-800 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-secondary-800 dark:text-secondary-200">
                    Customer Contact
                  </p>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {request.customerPhone}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => onContactCustomer('call', request.customerPhone)}
                  className="p-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                  title="Call customer"
                >
                  <Phone className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onContactCustomer('message', request.customerPhone)}
                  className="p-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                  title="Message customer"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Images preview */}
          {request.images && request.images.length > 0 && (
            <div className="flex items-center space-x-2 mb-4">
              <Camera className="w-4 h-4 text-secondary-400" />
              <span className="text-sm text-secondary-500 dark:text-secondary-400">
                {request.images.length} photo{request.images.length !== 1 ? 's' : ''} attached
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="flex justify-between items-center pt-4 border-t border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onViewLocation(request.pickupAddress)}
              className="flex items-center space-x-1 px-3 py-2 text-sm bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Navigate</span>
            </button>

            {isCollectorView && (
              <button
                onClick={() => setShowQuickActions(!showQuickActions)}
                className="px-3 py-2 text-sm bg-primary-100 dark:bg-primary-800 text-primary-700 dark:text-primary-300 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-700 transition-colors"
              >
                Quick Actions
              </button>
            )}
          </div>

          <div className="flex space-x-2">
            {request.status === 'pending' && !isCollectorView && (
              <button
                onClick={() => handleQuickAction('accept')}
                disabled={selectedAction === 'accept'}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedAction === 'accept' ? 'Accepting...' : 'Accept Request'}
              </button>
            )}

            {request.status === 'accepted' && isCollectorView && (
              <button
                onClick={() => handleQuickAction('start')}
                disabled={selectedAction === 'start'}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedAction === 'start' ? 'Starting...' : 'Start Pickup'}
              </button>
            )}

            {request.status === 'in_progress' && isCollectorView && (
              <button
                onClick={() => handleQuickAction('complete')}
                disabled={selectedAction === 'complete'}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedAction === 'complete' ? 'Completing...' : 'Complete'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quick Actions Menu */}
      {showQuickActions && isCollectorView && (
        <div className="mt-4 p-3 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button
              onClick={() => {
                showSuccessToast('Calling customer...');
                setShowQuickActions(false);
              }}
              className="flex flex-col items-center p-3 bg-white dark:bg-secondary-700 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-600 transition-colors"
            >
              <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 mb-1" />
              <span className="text-xs text-secondary-600 dark:text-secondary-400">Call</span>
            </button>

            <button
              onClick={() => {
                showSuccessToast('Opening navigation...');
                setShowQuickActions(false);
              }}
              className="flex flex-col items-center p-3 bg-white dark:bg-secondary-700 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-600 transition-colors"
            >
              <Navigation className="w-5 h-5 text-primary-600 dark:text-primary-400 mb-1" />
              <span className="text-xs text-secondary-600 dark:text-secondary-400">Navigate</span>
            </button>

            <button
              onClick={() => {
                showSuccessToast('Opening camera...');
                setShowQuickActions(false);
              }}
              className="flex flex-col items-center p-3 bg-white dark:bg-secondary-700 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-600 transition-colors"
            >
              <Camera className="w-5 h-5 text-primary-600 dark:text-primary-400 mb-1" />
              <span className="text-xs text-secondary-600 dark:text-secondary-400">Photo</span>
            </button>

            <button
              onClick={() => {
                showSuccessToast('Sending update...');
                setShowQuickActions(false);
              }}
              className="flex flex-col items-center p-3 bg-white dark:bg-secondary-700 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-600 transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-primary-600 dark:text-primary-400 mb-1" />
              <span className="text-xs text-secondary-600 dark:text-secondary-400">Update</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedRequestCard;