import React, { useState } from 'react';
import { Search, Filter, X, MapPin } from 'lucide-react';

const SearchAndFilter = ({ onSearch, onFilter, filters }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [localFilters, setLocalFilters] = useState(filters || {
    status: 'all',
    wasteType: 'all',
    dateRange: 'all',
    location: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilter(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      status: 'all',
      wasteType: 'all',
      dateRange: 'all',
      location: ''
    };
    setLocalFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  const wasteTypes = [
    'Electronics (TV, Computer, Phone)',
    'Appliances (Fridge, Washing Machine)',
    'Batteries',
    'Light Bulbs',
    'Cables and Wires',
    'Other Electronic Waste'
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ];

  return (
    <div className="mb-6">
      {/* Search Bar */}
      <div className="flex gap-4 mb-4">
        <form onSubmit={handleSearch} className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search requests by description, location, or waste type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100"
            />
          </div>
        </form>

        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`px-4 py-3 rounded-lg border transition-colors flex items-center gap-2 ${
            isFilterOpen
              ? 'bg-primary-600 text-white border-primary-600'
              : 'bg-white dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300 border-secondary-300 dark:border-secondary-600 hover:bg-secondary-50 dark:hover:bg-secondary-700'
          }`}
        >
          <Filter className="w-5 h-5" />
          Filters
          {(localFilters.status !== 'all' || localFilters.wasteType !== 'all' || localFilters.dateRange !== 'all' || localFilters.location) && (
            <span className="bg-error-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              !
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      {isFilterOpen && (
        <div className="card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-secondary-800 dark:text-secondary-100">
              Filter Options
            </h3>
            <button
              onClick={clearFilters}
              className="text-secondary-500 hover:text-error transition-colors flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Status
              </label>
              <select
                value={localFilters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="input-field"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Waste Type Filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Waste Type
              </label>
              <select
                value={localFilters.wasteType}
                onChange={(e) => handleFilterChange('wasteType', e.target.value)}
                className="input-field"
              >
                <option value="all">All Types</option>
                {wasteTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Date Range
              </label>
              <select
                value={localFilters.dateRange}
                onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                className="input-field"
              >
                {dateRangeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Enter location..."
                  value={localFilters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>

          {/* Active Filters Summary */}
          <div className="mt-4 flex flex-wrap gap-2">
            {localFilters.status !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm">
                Status: {statusOptions.find(opt => opt.value === localFilters.status)?.label}
                <button
                  onClick={() => handleFilterChange('status', 'all')}
                  className="ml-1 hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {localFilters.wasteType !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-success-100 dark:bg-success-900 text-success-800 dark:text-success-200 rounded-full text-sm">
                Type: {localFilters.wasteType}
                <button
                  onClick={() => handleFilterChange('wasteType', 'all')}
                  className="ml-1 hover:bg-success-200 dark:hover:bg-success-800 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {localFilters.location && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-warning-100 dark:bg-warning-900 text-warning-800 dark:text-warning-200 rounded-full text-sm">
                <MapPin className="w-3 h-3" />
                {localFilters.location}
                <button
                  onClick={() => handleFilterChange('location', '')}
                  className="ml-1 hover:bg-warning-200 dark:hover:bg-warning-800 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;