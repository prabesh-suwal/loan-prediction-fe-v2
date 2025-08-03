import React from 'react';
import { 
  CheckCircleIcon, 
  XCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import Button from '../common/Button';

const ResultDisplay = ({ result, onReset }) => {
  const isApproved = result.loan_decision === 'Yes';
  const riskColor = {
    'Low': 'text-green-600 bg-green-50',
    'Medium': 'text-yellow-600 bg-yellow-50',
    'High': 'text-red-600 bg-red-50'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className={`px-8 py-6 ${isApproved ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="flex items-center space-x-4">
            {isApproved ? (
              <CheckCircleIcon className="h-12 w-12 text-green-600" />
            ) : (
              <XCircleIcon className="h-12 w-12 text-red-600" />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {isApproved ? 'Congratulations!' : 'Application Review Required'}
              </h1>
              <p className={`text-lg ${isApproved ? 'text-green-700' : 'text-red-700'}`}>
                {isApproved 
                  ? 'Your loan has been pre-approved!' 
                  : 'Your application needs further review.'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Email Notification Status */}
        {result.emailSent !== undefined && (
          <div className={`px-8 py-3 border-b ${result.emailSent ? 'bg-blue-50 border-blue-200' : 'bg-yellow-50 border-yellow-200'}`}>
            <div className="flex items-center space-x-2">
              <EnvelopeIcon className={`h-5 w-5 ${result.emailSent ? 'text-blue-600' : 'text-yellow-600'}`} />
              <span className={`text-sm ${result.emailSent ? 'text-blue-700' : 'text-yellow-700'}`}>
                {result.emailSent 
                  ? 'Loan decision sent to your email address' 
                  : 'Email notification failed - please contact support'
                }
              </span>
            </div>
          </div>
        )}

        {/* Details */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Main Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Application ID:</span>
                    <span className="font-medium text-gray-900">{result.application_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Decision:</span>
                    <span className={`font-medium ${isApproved ? 'text-green-600' : 'text-red-600'}`}>
                      {result.loan_decision === 'Yes' ? 'Approved' : 'Under Review'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risk Category:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${riskColor[result.risk_category]}`}>
                      {result.risk_category} Risk
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confidence Score:</span>
                    <span className="font-medium text-gray-900">
                      {Math.round(result.confidence_score * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {isApproved && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Terms</h3>
                  <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Suggested Amount:</span>
                      <span className="font-bold text-blue-700">
                        ₹{result.suggested_loan_amount?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Debt-to-Income Ratio:</span>
                      <span className="font-medium text-gray-900">
                        {Math.round(result.debt_to_income_ratio * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Risk Analysis */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Overall Risk Score:</span>
                    <span className="font-bold text-2xl text-gray-900">{result.risk_score}/100</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        result.risk_score <= 30 ? 'bg-green-500' :
                        result.risk_score <= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${result.risk_score}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Credit Risk:</span>
                    <span className="text-sm font-medium">{result.credit_risk_score}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Income Risk:</span>
                    <span className="text-sm font-medium">{result.income_risk_score}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Employment Risk:</span>
                    <span className="text-sm font-medium">{result.employment_risk_score}/100</span>
                  </div>
                </div>
              </div>

              {/* Factors */}
              {result.key_positive_factors?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-green-700 mb-3">Positive Factors</h3>
                  <ul className="space-y-1">
                    {result.key_positive_factors.map((factor, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckCircleIcon className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-700">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.key_risk_factors?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-yellow-700 mb-3">Risk Factors</h3>
                  <ul className="space-y-1">
                    {result.key_risk_factors.map((factor, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <ExclamationTriangleIcon className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm text-gray-700">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Justification */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Assessment</h3>
            <p className="text-gray-700 leading-relaxed">{result.justification}</p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            {isApproved ? (
              <>
                <Button variant="primary" size="lg">
                  Proceed with Application
                </Button>
                <Button variant="secondary" size="lg">
                  Download Pre-approval
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary" size="lg">
                  Contact Support
                </Button>
                <Button variant="primary" size="lg">
                  Improve Application
                </Button>
              </>
            )}
            <Button 
              variant="outline" 
              size="lg"
              onClick={onReset}
              className="flex items-center space-x-2"
            >
              <ArrowPathIcon className="h-4 w-4" />
              <span>New Application</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;