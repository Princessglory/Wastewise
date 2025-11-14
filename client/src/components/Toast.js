import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 5000 }) => {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info,
  };

  const colors = {
    success: 'text-success-600 bg-success-100 border-success-200',
    error: 'text-error-600 bg-error-100 border-error-200',
    warning: 'text-warning-600 bg-warning-100 border-warning-200',
    info: 'text-info-600 bg-info-100 border-info-200',
  };

  const Icon = icons[type];

  React.useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [onClose, duration]);

  return (
    <div className={`flex items-center p-4 mb-4 text-sm border rounded-lg ${colors[type]}`} role="alert">
      <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
      <div className="flex-1">{message}</div>
      <button
        onClick={onClose}
        className="ml-3 text-current hover:opacity-75 focus:outline-none"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export const showSuccessToast = (message) => {
  // This is a simple implementation. In a real app, you'd use a toast library or context
  console.log('Success:', message);
};

export const showErrorToast = (message) => {
  console.log('Error:', message);
};

export const showWarningToast = (message) => {
  console.log('Warning:', message);
};

export const showInfoToast = (message) => {
  console.log('Info:', message);
};

export default Toast;