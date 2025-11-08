import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { toggleSidebar } from '../store/slices/uiSlice';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  return (
    <nav className="bg-white shadow-lg border-b border-secondary-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <span className="text-xl font-bold text-secondary-800">WasteWise</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-secondary-600 hover:text-primary-600 transition-colors"
                >
                  Dashboard
                </Link>

                {user?.role === 'collector' && (
                  <Link
                    to="/collector-dashboard"
                    className="text-secondary-600 hover:text-primary-600 transition-colors"
                  >
                    Collector Panel
                  </Link>
                )}

                {user?.role === 'admin' && (
                  <Link
                    to="/admin-dashboard"
                    className="text-secondary-600 hover:text-primary-600 transition-colors"
                  >
                    Admin Panel
                  </Link>
                )}

                <Link
                  to="/request-pickup"
                  className="btn-primary"
                >
                  Request Pickup
                </Link>

                <div className="flex items-center space-x-2">
                  <span className="text-secondary-600">Welcome, {user?.name}</span>
                  <button
                    onClick={handleLogout}
                    className="text-secondary-500 hover:text-error transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-secondary-600 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={handleToggleSidebar}
            className="md:hidden p-2 rounded-lg hover:bg-secondary-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden ${useSelector(state => state.ui.sidebarOpen) ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 bg-secondary-50 border-t border-secondary-200">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="block px-3 py-2 text-secondary-600 hover:text-primary-600 transition-colors"
                onClick={handleToggleSidebar}
              >
                Dashboard
              </Link>

              {user?.role === 'collector' && (
                <Link
                  to="/collector-dashboard"
                  className="block px-3 py-2 text-secondary-600 hover:text-primary-600 transition-colors"
                  onClick={handleToggleSidebar}
                >
                  Collector Panel
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link
                  to="/admin-dashboard"
                  className="block px-3 py-2 text-secondary-600 hover:text-primary-600 transition-colors"
                  onClick={handleToggleSidebar}
                >
                  Admin Panel
                </Link>
              )}

              <Link
                to="/request-pickup"
                className="block px-3 py-2 btn-primary text-center"
                onClick={handleToggleSidebar}
              >
                Request Pickup
              </Link>

              <div className="px-3 py-2 text-secondary-600">
                Welcome, {user?.name}
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  handleToggleSidebar();
                }}
                className="block w-full text-left px-3 py-2 text-secondary-500 hover:text-error transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block px-3 py-2 text-secondary-600 hover:text-primary-600 transition-colors"
                onClick={handleToggleSidebar}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block px-3 py-2 btn-primary text-center"
                onClick={handleToggleSidebar}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;