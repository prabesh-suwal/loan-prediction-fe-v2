import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BanknotesIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import Button from './Button';
import { isAdminAuthenticated } from '../../utils/api';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Hide header on admin pages
  if (location.pathname.startsWith('/admin') && isAdminAuthenticated()) {
    return null;
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <BanknotesIcon className="h-8 w-8 text-blue-700" />
            <span className="text-xl font-bold text-gray-900">LoanPro</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
              Home
            </Link>
            <Link to="/loans" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
              Loans
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-700 font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/admin/login')}
              className="hidden sm:flex items-center space-x-1"
            >
              <UserCircleIcon className="h-4 w-4" />
              <span>Admin Login</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/apply-loan')}
            >
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;