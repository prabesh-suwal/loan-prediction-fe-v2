import React from 'react';
import { 
  BoltIcon, 
  ShieldCheckIcon, 
  CpuChipIcon, 
  CurrencyDollarIcon,
  DocumentCheckIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: BoltIcon,
    title: 'Lightning Fast',
    description: 'Get loan decisions in under 5 minutes with our streamlined process.'
  },
  {
    icon: CpuChipIcon,
    title: 'AI-Powered',
    description: 'Advanced machine learning algorithms ensure accurate risk assessment.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Bank-Grade Security',
    description: 'Your data is protected with enterprise-level security measures.'
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Competitive Rates',
    description: 'Get the best interest rates based on your financial profile.'
  },
  {
    icon: DocumentCheckIcon,
    title: 'Minimal Documentation',
    description: 'Reduced paperwork with digital verification and smart forms.'
  },
  {
    icon: ClockIcon,
    title: '24/7 Processing',
    description: 'Apply anytime, anywhere. Our system works round the clock.'
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Loan Platform?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the next generation of lending with our innovative features 
            designed to make borrowing simple, fast, and transparent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-blue-200"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-6">
                <feature.icon className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;