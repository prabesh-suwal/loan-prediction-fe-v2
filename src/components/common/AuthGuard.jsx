import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, getCurrentAdmin, tokenManager } from '../../utils/api';
import LoadingSpinner from './LoadingSpinner';

const AuthGuard = ({ children, requiredRole = null }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAdminAuthenticated();
      const user = getCurrentAdmin();

      if (!authenticated) {
        navigate('/admin/login');
        return;
      }

      // Check role if required
      if (requiredRole && user?.role !== requiredRole) {
        navigate('/admin/login');
        return;
      }

      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();

    // Set up token expiry check
    const interval = setInterval(() => {
      if (!tokenManager.isTokenValid()) {
        tokenManager.removeToken();
        navigate('/admin/login');
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [navigate, requiredRole]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
};

export default AuthGuard;