import React from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';

const StepIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;

          return (
            <div key={step.id} className="flex items-center">
              {/* Step Circle */}
              <div className="relative">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200
                    ${isCompleted ? 'step-indicator-completed' : ''}
                    ${isCurrent ? 'step-indicator-active' : ''}
                    ${isUpcoming ? 'step-indicator-inactive' : ''}
                  `}
                >
                  {isCompleted ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{stepNumber}</span>
                  )}
                </div>
                
                {/* Step Label */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-24 text-center">
                  <div className={`text-xs font-medium ${isCurrent ? 'text-blue-700' : 'text-gray-500'}`}>
                    {step.title}
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {index < totalSteps - 1 && (
                <div className={`
                  flex-1 h-0.5 mx-4 transition-all duration-200
                  ${stepNumber < currentStep ? 'bg-green-600' : 'bg-gray-300'}
                `} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;