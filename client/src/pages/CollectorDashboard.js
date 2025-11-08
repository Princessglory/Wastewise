import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAvailableRequests, acceptRequest, updateRequestStatus } from '../store/slices/requestSlice';
import { loadUser } from '../store/slices/authSlice';

const CollectorDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { requests, isLoading } = useSelector(state => state.request);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user?.role !== 'collector') {
      navigate('/dashboard');
      return;
    }

    dispatch(loadUser());
    dispatch(getAvailableRequests());
  }, [dispatch, isAuthenticated, navigate, user]);

  const handleAcceptRequest = (requestId) => {
    dispatch(acceptRequest(requestId));
  };

  const handleUpdateStatus = (requestId, status) => {
    dispatch(updateRequestStatus({ requestId, status }));
  };

  if (!isAuthenticated || !user || user.role !== 'collector') {
    return <div>Loading...</div>;
  }

  const availableRequests = requests.filter(r => r.status === 'pending');
  const myRequests = requests.filter(r => r.collector === user._id);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-secondary-600 bg-secondary-100';
      case 'accepted': return 'text-primary-600 bg-primary-100';
      case 'in_progress': return 'text-warning bg-warning-100';
      case 'completed': return 'text-success bg-success-100';
      case 'cancelled': return 'text-error bg-error-100';
      default: return 'text-secondary-600 bg-secondary-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-800">
          Collector Dashboard
        </h1>
        <p className="text-secondary-600 mt-2">
          Manage your pickup requests and track your collections.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-primary-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm font-medium">Available Requests</p>
              <p className="text-2xl font-bold text-primary-600">{availableRequests.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>

        <div className="card bg-warning-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm font-medium">Active Pickups</p>
              <p className="text-2xl font-bold text-warning">{myRequests.filter(r => r.status === 'in_progress').length}</p>
            </div>
            <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="card bg-success-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-600 text-sm font-medium">Completed</p>
              <p className="text-2xl font-bold text-success">{myRequests.filter(r => r.status === 'completed').length}</p>
            </div>
            <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Available Requests */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-secondary-800 mb-6">Available Requests</h2>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="text-secondary-600 mt-4">Loading requests...</p>
          </div>
        ) : availableRequests.length === 0 ? (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m8-5v2m0 0v2m0-2h2m-2 0h-2" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-secondary-800">No available requests</h3>
            <p className="mt-1 text-sm text-secondary-600">Check back later for new pickup requests.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {availableRequests.map((request) => (
              <div key={request._id} className="border border-secondary-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-secondary-800">
                      {request.wasteType} - {request.quantity}kg
                    </h3>
                    <p className="text-secondary-600 mt-1">{request.description}</p>
                    <p className="text-sm text-secondary-500 mt-2">
                      📍 {request.pickupAddress}
                    </p>
                    <p className="text-sm text-secondary-500">
                      📅 {new Date(request.preferredDate).toLocaleDateString()} - {request.preferredTime}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAcceptRequest(request._id)}
                    className="btn-primary ml-4"
                  >
                    Accept Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My Active Requests */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-800 mb-6">My Active Requests</h2>

        {myRequests.filter(r => r.status !== 'completed').length === 0 ? (
          <div className="text-center py-8">
            <p className="text-secondary-600">No active requests at the moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {myRequests.filter(r => r.status !== 'completed').map((request) => (
              <div key={request._id} className="border border-secondary-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-secondary-800">
                        {request.wasteType} - {request.quantity}kg
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                        {request.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="text-secondary-600">{request.description}</p>
                    <p className="text-sm text-secondary-500 mt-2">
                      📍 {request.pickupAddress}
                    </p>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    {request.status === 'accepted' && (
                      <button
                        onClick={() => handleUpdateStatus(request._id, 'in_progress')}
                        className="btn-secondary"
                      >
                        Start Pickup
                      </button>
                    )}
                    {request.status === 'in_progress' && (
                      <button
                        onClick={() => handleUpdateStatus(request._id, 'completed')}
                        className="btn-primary"
                      >
                        Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectorDashboard;