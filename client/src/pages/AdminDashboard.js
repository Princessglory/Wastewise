import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loadUser } from '../store/slices/authSlice';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user?.role !== 'admin') {
      navigate('/dashboard');
      return;
    }

    dispatch(loadUser());
  }, [dispatch, isAuthenticated, navigate, user]);

  if (!isAuthenticated || !user || user.role !== 'admin') {
    return <div>Loading...</div>;
  }

  const adminStats = [
    { title: 'Total Users', value: '1,234', change: '+12%', color: 'text-primary-600', bgColor: 'bg-primary-50' },
    { title: 'Active Collectors', value: '89', change: '+5%', color: 'text-success', bgColor: 'bg-success-50' },
    { title: 'Pending Requests', value: '156', change: '-8%', color: 'text-warning', bgColor: 'bg-warning-50' },
    { title: 'Completed Pickups', value: '2,847', change: '+23%', color: 'text-secondary-600', bgColor: 'bg-secondary-50' },
  ];

  const recentActivities = [
    { type: 'user_registered', message: 'New user John Doe registered', time: '2 minutes ago' },
    { type: 'request_created', message: 'Pickup request created for Electronics - 5kg', time: '15 minutes ago' },
    { type: 'collector_verified', message: 'Collector Sarah Johnson verified', time: '1 hour ago' },
    { type: 'request_completed', message: 'Pickup completed by Mike Wilson', time: '2 hours ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-800">
          Admin Dashboard
        </h1>
        <p className="text-secondary-600 mt-2">
          Monitor platform activity and manage operations.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {adminStats.map((stat, index) => (
          <div key={index} className={`card ${stat.bgColor}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600 text-sm font-medium">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className={`text-sm ${stat.color}`}>{stat.change} from last month</p>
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h2 className="text-xl font-semibold text-secondary-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="btn-primary">Verify Collector</button>
            <button className="btn-secondary">View Reports</button>
            <button className="btn-secondary">Manage Users</button>
            <button className="btn-secondary">System Settings</button>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-secondary-800 mb-4">Platform Health</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-secondary-600">Server Status</span>
              <span className="text-success font-medium">Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary-600">Database</span>
              <span className="text-success font-medium">Healthy</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary-600">API Response Time</span>
              <span className="text-warning font-medium">120ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-secondary-600">Active Sessions</span>
              <span className="text-primary-600 font-medium">234</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-800 mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 border border-secondary-200 rounded-lg">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                activity.type === 'user_registered' ? 'bg-primary-100' :
                activity.type === 'request_created' ? 'bg-warning-100' :
                activity.type === 'collector_verified' ? 'bg-success-100' :
                'bg-secondary-100'
              }`}>
                <svg className={`w-5 h-5 ${
                  activity.type === 'user_registered' ? 'text-primary-600' :
                  activity.type === 'request_created' ? 'text-warning' :
                  activity.type === 'collector_verified' ? 'text-success' :
                  'text-secondary-600'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                    activity.type === 'user_registered' ? "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" :
                    activity.type === 'request_created' ? "M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" :
                    activity.type === 'collector_verified' ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" :
                    "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  } />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-secondary-800 font-medium">{activity.message}</p>
                <p className="text-secondary-500 text-sm">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;