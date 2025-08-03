import React, { useState, useEffect } from 'react';
import { 
  XMarkIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserIcon,
  BriefcaseIcon,
  HomeIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import LoadingSpinner from '../common/LoadingSpinner';
import Button from '../common/Button';
import { getLoanById } from '../../utils/api';

const LoanDetailModal = ({ loan, onClose }) => {
  const [detailedLoan, setDetailedLoan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadLoanDetails();
  }, [loan.id]);

  const loadLoanDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const details = await getLoanById(loan.id);
      setDetailedLoan(details);
    } catch (err) {
      console.error('Failed to load loan details:', err);
      setError('Failed to load loan details.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusIcon = (approved) => {
    if (approved === true) return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
    if (approved === false) return <XCircleIcon className="h-6 w-6 text-red-500" />;
    return <ClockIcon className="h-6 w-6 text-yellow-500" />;
  };

  const getStatusText = (approved) => {
    if (approved === true) return 'Approved';
    if (approved === false) return 'Rejected';
    return 'Pending';
  };

  const getStatusColor = (approved) => {
    if (approved === true) return 'text-green-600 bg-green-50';
    if (approved === false) return 'text-red-600 bg-red-50';
    return 'text-yellow-600 bg-yellow-50';
  };

  const getRiskBadge = (riskScore) => {
    if (!riskScore) return { color: 'bg-gray-100 text-gray-800', text: 'N/A' };
    if (riskScore <= 30) return { color: 'bg-green-100 text-green-800', text: 'Low Risk' };
    if (riskScore <= 60) return { color: 'bg-yellow-100 text-yellow-800', text: 'Medium Risk' };
    return { color: 'bg-red-100 text-red-800', text: 'High Risk' };
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: DocumentTextIcon },
    { id: 'personal', label: 'Personal Info', icon: UserIcon },
    { id: 'financial', label: 'Financial', icon: CurrencyDollarIcon },
    { id: 'employment', label: 'Employment', icon: BriefcaseIcon },
    { id: 'analysis', label: 'AI Analysis', icon: ShieldCheckIcon }
  ];

  if (loading) {
    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
          <div className="flex justify-center items-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Error</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
            <Button variant="primary" onClick={onClose} className="mt-4">
              Close
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-5 border w-11/12 max-w-6xl shadow-lg rounded-md bg-white mb-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {getStatusIcon(detailedLoan?.prediction_result?.approved)}
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {detailedLoan?.name}
                </h3>
                <p className="text-gray-600">Application ID: {detailedLoan?.id}</p>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-full ${getStatusColor(detailedLoan?.prediction_result?.approved)}`}>
              <span className="font-semibold">
                {getStatusText(detailedLoan?.prediction_result?.approved)}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="max-h-96 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Loan Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Loan Summary</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Requested Amount:</span>
                    <span className="font-semibold">{formatCurrency(detailedLoan?.loan_amount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Purpose:</span>
                    <span className="font-semibold">{detailedLoan?.loan_purpose}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Term:</span>
                    <span className="font-semibold">{detailedLoan?.loan_amount_term} months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Applied Date:</span>
                    <span className="font-semibold">
                      {new Date(detailedLoan?.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              {detailedLoan?.prediction_result && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Risk Score:</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-2xl">
                          {Math.round(detailedLoan.prediction_result.risk_score)}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskBadge(detailedLoan.prediction_result.risk_score).color}`}>
                          {getRiskBadge(detailedLoan.prediction_result.risk_score).text}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Confidence:</span>
                      <span className="font-semibold">
                        {Math.round(detailedLoan.prediction_result.confidence_score * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Interest Rate:</span>
                      <span className="font-semibold">
                        {detailedLoan.prediction_result.recommended_interest_rate}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Model Used:</span>
                      <span className="font-semibold uppercase">{detailedLoan?.model_used}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Basic Information</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Gender</label>
                      <p className="font-medium">{detailedLoan?.gender}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Age</label>
                      <p className="font-medium">{detailedLoan?.age} years</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Marital Status</label>
                      <p className="font-medium">{detailedLoan?.married === 'Yes' ? 'Married' : 'Single'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Education</label>
                      <p className="font-medium">{detailedLoan?.education}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Dependents</label>
                      <p className="font-medium">{detailedLoan?.dependents}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Children</label>
                      <p className="font-medium">{detailedLoan?.children}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Contact & Location</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Email</label>
                    <p className="font-medium">{detailedLoan?.email}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Property Area</label>
                      <p className="font-medium">{detailedLoan?.property_area}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">City Tier</label>
                      <p className="font-medium">{detailedLoan?.city_tier}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Pincode</label>
                      <p className="font-medium">{detailedLoan?.pincode}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Regional Default Rate</label>
                      <p className="font-medium">{detailedLoan?.region_default_rate}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financial' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Income & Expenses</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Applicant Income</label>
                    <p className="font-medium">{formatCurrency(detailedLoan?.applicant_income)}/month</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Co-applicant Income</label>
                    <p className="font-medium">{formatCurrency(detailedLoan?.coapplicant_income)}/month</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Monthly Expenses</label>
                    <p className="font-medium">{formatCurrency(detailedLoan?.monthly_expenses)}/month</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Other EMIs</label>
                    <p className="font-medium">{formatCurrency(detailedLoan?.other_emis)}/month</p>
                  </div>
                  <div className="border-t pt-2">
                    <label className="text-sm text-gray-600">Total Household Income</label>
                    <p className="font-bold text-lg">
                      {formatCurrency((detailedLoan?.applicant_income || 0) + (detailedLoan?.coapplicant_income || 0))}/month
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Banking & Assets</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Bank Account Type</label>
                    <p className="font-medium">{detailedLoan?.bank_account_type}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Bank Balance</label>
                    <p className="font-medium">{formatCurrency(detailedLoan?.bank_balance)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Savings Score</label>
                    <p className="font-medium">{detailedLoan?.savings_score}%</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Has Vehicle</label>
                      <p className="font-medium">{detailedLoan?.has_vehicle ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Life Insurance</label>
                      <p className="font-medium">{detailedLoan?.has_life_insurance ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Collateral</label>
                    <p className="font-medium">
                      {detailedLoan?.collateral_type} 
                      {detailedLoan?.collateral_value > 0 && 
                        ` (${formatCurrency(detailedLoan.collateral_value)})`
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'employment' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Employment Details</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Employment Type</label>
                    <p className="font-medium">{detailedLoan?.employment_type}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Self Employed</label>
                    <p className="font-medium">{detailedLoan?.self_employed}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Years in Current Job</label>
                    <p className="font-medium">{detailedLoan?.years_in_current_job} years</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Employer Category</label>
                    <p className="font-medium">{detailedLoan?.employer_category}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Industry</label>
                    <p className="font-medium">{detailedLoan?.industry}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Spouse Employed</label>
                    <p className="font-medium">{detailedLoan?.spouse_employed ? 'Yes' : 'No'}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Credit Profile</h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Credit Score</label>
                    <p className="font-medium">{detailedLoan?.credit_score}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Credit History</label>
                    <p className="font-medium">{detailedLoan?.credit_history === 1 ? 'Good' : 'Poor'}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Number of Credit Cards</label>
                    <p className="font-medium">{detailedLoan?.no_of_credit_cards}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Loan Default History</label>
                    <p className="font-medium">{detailedLoan?.loan_default_history}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Avg Payment Delay</label>
                    <p className="font-medium">{detailedLoan?.avg_payment_delay_days} days</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analysis' && detailedLoan?.prediction_result && (
            <div className="space-y-6">
              {/* Decision Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">AI Decision Summary</h4>
                <div className="prose max-w-none">
                  <div dangerouslySetInnerHTML={{ 
                    __html: detailedLoan.prediction_result.explanation?.decision_summary?.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                  }} />
                </div>
              </div>

              {/* Detailed Explanation */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Detailed Explanation</h4>
                <p className="text-gray-700 leading-relaxed">
                  {detailedLoan.prediction_result.explanation?.detailed_explanation}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Positive Factors */}
                {detailedLoan.prediction_result.prediction_details?.positive_factors?.length > 0 && (
                  <div className="bg-green-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-green-800 mb-4">Positive Factors</h4>
                    <ul className="space-y-2">
                      {detailedLoan.prediction_result.prediction_details.positive_factors.map((factor, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircleIcon className="h-4 w-4 text-green-500" />
                          <span className="text-green-700">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Risk Factors */}
                {detailedLoan.prediction_result.prediction_details?.risk_factors?.length > 0 && (
                  <div className="bg-red-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-red-800 mb-4">Risk Factors</h4>
                    <ul className="space-y-2">
                      {detailedLoan.prediction_result.prediction_details.risk_factors.map((factor, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
                          <span className="text-red-700">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Recommendations */}
              {detailedLoan.prediction_result.explanation?.recommendations?.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-blue-800 mb-4">Recommendations</h4>
                  <ul className="space-y-2">
                    {detailedLoan.prediction_result.explanation.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="flex-shrink-0 w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-blue-700">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Conditions */}
              {detailedLoan.prediction_result.conditions?.length > 0 && (
                <div className="bg-yellow-50 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-yellow-800 mb-4">Loan Conditions</h4>
                  <ul className="space-y-2">
                    {detailedLoan.prediction_result.conditions.map((condition, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="flex-shrink-0 w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2"></div>
                        <span className="text-yellow-700">{condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end space-x-3 border-t pt-4">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary">
            Export Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoanDetailModal;