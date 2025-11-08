import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getUserRequests } from '../store/slices/requestSlice';
import { loadUser } from '../store/slices/authSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { requests, isLoading } = useSelector(state => state.request);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    dispatch(loadUser());
    dispatch(getUserRequests());
  }, [dispatch, isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return <div>Loading...</div>;
  }

  const stats = [
    {
      title: 'Total Requests',
      value: requests.length,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Completed',
      value: requests.filter(r => r.status === 'completed').length,
      color: 'text-success',
      bgColor: 'bg-success-50',
    },
    {
      title: 'In Progress',
      value: requests.filter(r => r.status === 'in_progress').length,
      color: 'text-warning',
      bgColor: 'bg-warning-50',
    },
    {
      title: 'Pending',
      value: requests.filter(r => r.status === 'pending').length,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-50',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-secondary-600 bg-secondary-100';
      case 'accepted': return 'text-warning bg-warning-100';
      case 'in_progress': return 'text-primary-600 bg-primary-100';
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
          Welcome back, {user.name}!
        </h1>
        <p className="text-secondary-600 mt-2">
          Here's an overview of your waste management activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className={`card ${stat.bgColor}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600 text-sm font-medium">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                <svg className={`w-6 h-6 ${stat.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-secondary-800 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate('/request-pickup')}
            className="btn-primary"
          >
            Request New Pickup
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-secondary"
          >
            View All Requests
          </button>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-800">Recent Requests</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            View all
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="text-secondary-600 mt-4">Loading requests...</p>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m8-5v2m0 0v2m0-2h2m-2 0h-2" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-secondary-800">No requests yet</h3>
            <p className="mt-1 text-sm text-secondary-600">Get started by requesting your first pickup.</p>
            <div className="mt-6">
              <button
                onClick={() => navigate('/request-pickup')}
                className="btn-primary"
              >
                Request Pickup
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.slice(0, 5).map((request) => (
              <div key={request._id} className="flex items-center justify-between p-4 border border-secondary-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-secondary-800">
                        {request.wasteType} - {request.quantity}kg
                      </p>
                      <p className="text-sm text-secondary-600">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                      {request.status.replace('_', ' ').toUpperCase()}
                    </span>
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

export default Dashboard;