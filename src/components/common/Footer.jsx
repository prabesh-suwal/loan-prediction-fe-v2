import React from 'react';
import { Link } from 'react-router-dom';
import { BanknotesIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <BanknotesIcon className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">LoanPro</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering financial dreams with AI-powered loan decisions. 
              Fast, secure, and transparent lending for everyone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/apply-loan" className="text-gray-400 hover:text-white transition-colors">Apply for Loan</Link></li>
              <li><Link to="/calculator" className="text-gray-400 hover:text-white transition-colors">Loan Calculator</Link></li>
              <li><Link to="/eligibility" className="text-gray-400 hover:text-white transition-colors">Check Eligibility</Link></li>
              <li><Link to="/track" className="text-gray-400 hover:text-white transition-colors">Track Application</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>📧 support@loanpro.com</p>
              <p>📞 1800-123-4567</p>
              <p>📍 123 Financial District, Mumbai, India</p>
              <p>🕒 Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 LoanPro. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/security" className="text-gray-400 hover:text-white text-sm transition-colors">
                Security
              </Link>
              <Link to="/compliance" className="text-gray-400 hover:text-white text-sm transition-colors">
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;