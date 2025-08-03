import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { formSteps } from '../../data/formSteps';
import StepIndicator from './StepIndicator';
import FormStep from './FormStep';
import ResultDisplay from './ResultDisplay';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import { submitLoanApplication, testAPIConnection } from '../../utils/api';

const LoanApplication = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState('unknown'); // 'unknown', 'connected', 'disconnected'

  const { register, handleSubmit, formState: { errors }, trigger, getValues, setValue } = useForm({
    mode: 'onChange'
  });

  const totalSteps = formSteps.length;
  const currentStepData = formSteps[currentStep - 1];

  // Test API connection on component mount
  React.useEffect(() => {
    const checkAPIConnection = async () => {
      const isConnected = await testAPIConnection();
      setApiStatus(isConnected ? 'connected' : 'disconnected');
    };
    
    checkAPIConnection();
  }, []);

  const handleNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      const stepData = getValues();
      setFormData(prev => ({ ...prev, ...stepData }));
      
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const finalData = { ...formData, ...data };
      console.log('Final form data:', finalData);
      
      const response = await submitLoanApplication(finalData);
      console.log('Loan application response:', response);
      
      setResult(response);
    } catch (err) {
      console.error('Loan application error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return <ResultDisplay result={result} onReset={() => {
      setResult(null);
      setCurrentStep(1);
      setFormData({});
      setError(null);
    }} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Loan Application
        </h1>
        <p className="text-lg text-gray-600">
          Complete your application in {totalSteps} simple steps
        </p>
        
        {/* API Status Indicator */}
        {apiStatus !== 'unknown' && (
          <div className={`inline-flex items-center mt-2 px-3 py-1 rounded-full text-sm ${
            apiStatus === 'connected' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${
              apiStatus === 'connected' ? 'bg-green-400' : 'bg-red-400'
            }`}></div>
            {apiStatus === 'connected' ? 'System Online' : 'System Offline'}
          </div>
        )}
      </div>

      {/* Step Indicator */}
      <StepIndicator 
        currentStep={currentStep}
        totalSteps={totalSteps}
        steps={formSteps}
      />

      {/* Form */}
      <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
        <form onSubmit={handleSubmit(currentStep === totalSteps ? onSubmit : handleNext)}>
          <FormStep
            stepData={currentStepData}
            register={register}
            errors={errors}
            setValue={setValue}
            formData={formData}
          />

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Application Error</h3>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                  {apiStatus === 'disconnected' && (
                    <p className="mt-2 text-sm text-red-600">
                      The backend service appears to be offline. Please ensure your Python backend is running on {process.env.REACT_APP_API_URL || 'http://localhost:8000'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              Previous
            </Button>

            <div className="text-sm text-gray-500">
              Step {currentStep} of {totalSteps}
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || apiStatus === 'disconnected'}
              className="flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Processing...</span>
                </>
              ) : currentStep === totalSteps ? (
                'Submit Application'
              ) : (
                'Next Step'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoanApplication;