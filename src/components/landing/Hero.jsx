import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon, ClockIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import Button from '../common/Button';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          {/* Content */}
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Smart Loans with
              <span className="text-blue-700 block">AI-Powered Decisions</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get instant loan approvals with our advanced AI system. Quick, transparent, 
              and tailored to your financial profile. Experience the future of lending today.
            </p>
            
            {/* Key Benefits */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center space-x-2">
                <ClockIcon className="h-5 w-5 text-green-600" />
                <span className="text-gray-700 font-medium">Under 5 minutes</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
                <span className="text-gray-700 font-medium">Instant decisions</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="h-5 w-5 text-green-600" />
                <span className="text-gray-700 font-medium">100% Secure</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/apply-loan')}
                className="text-lg px-8"
              >
                Apply for Loan
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="text-lg px-8"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 card-shadow-lg">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Loan Calculator</h3>
                <p className="text-gray-600">See what you could qualify for</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-gray-500">₹</span>
                    <input 
                      type="text" 
                      defaultValue="15,00,000" 
                      className="form-input pl-8"
                      readOnly
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Term</label>
                  <select className="form-input">
                    <option>30 years</option>
                    <option>25 years</option>
                    <option>20 years</option>
                  </select>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 mt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Monthly EMI</span>
                    <span className="text-2xl font-bold text-blue-700">₹12,450</span>
                  </div>
                </div>
                
                <Button variant="primary" className="w-full mt-4">
                  Get Pre-approved
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;