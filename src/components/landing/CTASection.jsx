import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Button from '../common/Button';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 gradient-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Get Your Loan Approved?
        </h2>
        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
          Join thousands of satisfied customers who've received instant loan approvals. 
          Start your application today and get a decision in minutes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="white"
            size="lg"
            onClick={() => navigate('/apply-loan')}
            className="flex items-center space-x-2 text-lg px-8"
          >
            <span>Start Application</span>
            <ArrowRightIcon className="h-5 w-5" />
          </Button>
          
          <div className="text-blue-200 text-sm">
            ✓ No hidden fees • ✓ Secure process • ✓ Instant decisions
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;