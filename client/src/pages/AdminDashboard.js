import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllRequests, updateRequestStatus } from '../store/slices/requestSlice';
import { getCurrentUser } from '../store/slices/authSlice';
import EnhancedRequestCard from '../components/EnhancedRequestCard';
import SearchAndFilter from '../components/SearchAndFilter';
import LanguageSelector from '../components/LanguageSelector';
import { BarChart3, Users, Recycle, TrendingUp, Settings } from 'lucide-react';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { requests, isLoading, error } = useSelector((state) => state.requests);

  useEffect(() => {
    dispatch(getCurrentUser());
    dispatch(fetchAllRequests());
  }, [dispatch]);

  const handleUpdateStatus = (requestId, status) => {
    dispatch(updateRequestStatus({ requestId, status }));
  };

  const handleViewLocation = (address) => {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`);
  };

  const handleSearch = (searchTerm) => {
    console.log('Search:', searchTerm);
  };

  const handleFilter = (filters) => {
    console.log('Filters:', filters);
  };

  // Mock stats - in real app, fetch from API
  const stats = {
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    completedRequests: requests.filter(r => r.status === 'completed').length,
    totalUsers: 150, // Mock
    activeCollectors: 25, // Mock
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      {/* Header */}
      <header className="bg-white dark:bg-secondary-800 shadow-sm border-b border-secondary-200 dark:border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <BarChart3 className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-xl font-bold text-secondary-800 dark:text-secondary-200">
                Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-secondary-500" />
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <Recycle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                  Total Requests
                </p>
                <p className="text-2xl font-bold text-secondary-800 dark:text-secondary-200">
                  {stats.totalRequests}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-warning-100 dark:bg-warning-900 rounded-lg">
                <TrendingUp className="w-6 h-6 text-warning-600 dark:text-warning-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                  Pending
                </p>
                <p className="text-2xl font-bold text-secondary-800 dark:text-secondary-200">
                  {stats.pendingRequests}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-success-100 dark:bg-success-900 rounded-lg">
                <Recycle className="w-6 h-6 text-success-600 dark:text-success-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                  Completed
                </p>
                <p className="text-2xl font-bold text-secondary-800 dark:text-secondary-200">
                  {stats.completedRequests}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-info-100 dark:bg-info-900 rounded-lg">
                <Users className="w-6 h-6 text-info-600 dark:text-info-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                  Active Collectors
                </p>
                <p className="text-2xl font-bold text-secondary-800 dark:text-secondary-200">
                  {stats.activeCollectors}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter onSearch={handleSearch} onFilter={handleFilter} />

        {/* Requests Management */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-secondary-800 dark:text-secondary-200 mb-4">
            All Requests
          </h2>
        </div>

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
                There are no pickup requests in the system yet.
              </p>
            </div>
          ) : (
            requests.map((request) => (
              <EnhancedRequestCard
                key={request._id}
                request={request}
                onUpdateStatus={handleUpdateStatus}
                onViewLocation={handleViewLocation}
                isCollectorView={false}
                showActions={true}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;