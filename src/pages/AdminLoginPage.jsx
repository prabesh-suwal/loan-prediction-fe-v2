import React from 'react';
import { Link } from 'react-router-dom';
import { BanknotesIcon } from '@heroicons/react/24/outline';
import Login from '../components/admin/Login';

const AdminLoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center items-center space-x-2 mb-6">
          <BanknotesIcon className="h-10 w-10 text-blue-700" />
          <span className="text-2xl font-bold text-gray-900">LoanPro</span>
        </Link>
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Admin Login
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Access the administrative dashboard
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          <Login />
        </div>
        
        <div className="mt-6 text-center">
          <Link to="/" className="text-blue-600 hover:text-blue-500 text-sm">
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;