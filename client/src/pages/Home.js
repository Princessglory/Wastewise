import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserRequests, fetchAvailableRequests, acceptRequest, updateRequestStatus } from '../store/slices/requestSlice';
import { getCurrentUser } from '../store/slices/authSlice';
import EnhancedRequestCard from '../components/EnhancedRequestCard';
import SearchAndFilter from '../components/SearchAndFilter';
import LanguageSelector from '../components/LanguageSelector';
import { Recycle, Plus, User, Settings } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { requests, isLoading, error } = useSelector((state) => state.requests);

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'collector') {
        dispatch(fetchAvailableRequests());
      } else {
        dispatch(fetchUserRequests());
      }
    } else if (isAuthenticated) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, isAuthenticated, user]);

  const handleAcceptRequest = (requestId) => {
    dispatch(acceptRequest(requestId));
  };

  const handleUpdateStatus = (requestId, status) => {
    dispatch(updateRequestStatus({ requestId, status }));
  };

  const handleContactCustomer = (action, phone) => {
    if (action === 'call') {
      window.open(`tel:${phone}`);
    } else if (action === 'message') {
      window.open(`sms:${phone}`);
    }
  };

  const handleViewLocation = (address) => {
    // Open in maps
    window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`);
  };

  const handleSearch = (searchTerm) => {
    // Implement search logic
    console.log('Search:', searchTerm);
  };

  const handleFilter = (filters) => {
    // Implement filter logic
    console.log('Filters:', filters);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 flex items-center justify-center">
        <div className="text-center">
          <Recycle className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-secondary-800 dark:text-secondary-200 mb-2">
            Welcome to WasteWise
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400 mb-6">
            Please log in to access your dashboard
          </p>
          <button className="btn-primary">
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      {/* Header */}
      <header className="bg-white dark:bg-secondary-800 shadow-sm border-b border-secondary-200 dark:border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Recycle className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-xl font-bold text-secondary-800 dark:text-secondary-200">
                WasteWise
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-secondary-500" />
                <span className="text-sm text-secondary-700 dark:text-secondary-300">
                  {user?.name}
                </span>
              </div>
              <button className="p-2 text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary-800 dark:text-secondary-200 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400">
            {user?.role === 'collector'
              ? 'Here are the available pickup requests in your area.'
              : 'Manage your e-waste pickup requests.'
            }
          </p>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter onSearch={handleSearch} onFilter={handleFilter} />

        {/* Create Request Button (for users) */}
        {user?.role === 'user' && (
          <div className="mb-6">
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Create New Request</span>
            </button>
          </div>
        )}

        {/* Requests List */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-secondary-600 dark:text-secondary-400">Loading requests...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-error-600 dark:text-error-400">{error}</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12">
              <Recycle className="w-16 h-16 text-secondary-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-secondary-800 dark:text-secondary-200 mb-2">
                No requests found
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                {user?.role === 'collector'
                  ? 'There are no available pickup requests at the moment.'
                  : 'You haven\'t created any pickup requests yet.'
                }
              </p>
            </div>
          ) : (
            requests.map((request) => (
              <EnhancedRequestCard
                key={request._id}
                request={request}
                onAccept={handleAcceptRequest}
                onUpdateStatus={handleUpdateStatus}
                onContactCustomer={handleContactCustomer}
                onViewLocation={handleViewLocation}
                isCollectorView={user?.role === 'collector'}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;