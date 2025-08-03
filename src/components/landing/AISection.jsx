import React from 'react';
import { 
  ChartBarIcon, 
  CpuChipIcon, 
  UserGroupIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

const AISection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium mb-6">
              <CpuChipIcon className="h-4 w-4 mr-2" />
              AI-Powered Intelligence
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Smart Lending with
              <span className="text-blue-700 block">Artificial Intelligence</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our advanced AI system analyzes over 30 data points to provide instant, 
              accurate loan decisions. Experience fair, transparent, and personalized 
              lending powered by cutting-edge technology.
            </p>

            {/* AI Benefits */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <ChartBarIcon className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Risk Assessment</h4>
                  <p className="text-gray-600">Comprehensive analysis of financial health and creditworthiness</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Predictive Analytics</h4>
                  <p className="text-gray-600">Future income potential and repayment capacity prediction</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <UserGroupIcon className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Personalized Offers</h4>
                  <p className="text-gray-600">Customized loan terms based on individual financial profile</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">AI Analysis Dashboard</h3>
              
              {/* Mock AI Metrics */}
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="font-medium text-gray-700">Credit Score Analysis</span>
                  <span className="text-green-600 font-bold">Excellent</span>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="font-medium text-gray-700">Income Stability</span>
                  <span className="text-blue-600 font-bold">95%</span>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                  <span className="font-medium text-gray-700">Risk Factor</span>
                  <span className="text-yellow-600 font-bold">Low</span>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                  <span className="font-medium text-gray-700">Approval Probability</span>
                  <span className="text-purple-600 font-bold">89%</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg text-white text-center">
                <div className="text-2xl font-bold mb-1">AI Recommendation</div>
                <div className="text-blue-100">Pre-approved for ₹15,00,000</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;