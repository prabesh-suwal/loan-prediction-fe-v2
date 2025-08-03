import React, { useState, useEffect } from 'react';
import { 
  Cog6ToothIcon,
  ArrowPathIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import { getFeatureWeights, updateFeatureWeights } from '../../utils/api';

const FeatureWeights = () => {
  const [weights, setWeights] = useState({});
  const [originalWeights, setOriginalWeights] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    loadFeatureWeights();
  }, []);

  useEffect(() => {
    // Check if there are unsaved changes
    const changed = JSON.stringify(weights) !== JSON.stringify(originalWeights);
    setHasChanges(changed);
  }, [weights, originalWeights]);

  const loadFeatureWeights = async () => {
    try {
      setIsLoading(true);
      const data = await getFeatureWeights();
      setWeights(data || mockWeights);
      setOriginalWeights(data || mockWeights);
      setError('');
    } catch (err) {
      console.error('Failed to load feature weights:', err);
      setError('Failed to load feature weights. Using default values.');
      setWeights(mockWeights);
      setOriginalWeights(mockWeights);
    } finally {
      setIsLoading(false);
    }
  };

  const mockWeights = {
    credit_score: 25.0,
    income_stability: 20.0,
    employment_stability: 15.0,
    debt_to_income: 15.0,
    credit_history: 10.0,
    loan_to_income: 8.0,
    collateral: 5.0,
    regional_factors: 2.0
  };

  const handleWeightChange = (feature, value) => {
    const numValue = parseFloat(value) || 0;
    setWeights(prev => ({
      ...prev,
      [feature]: numValue
    }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError('');
      setSuccess('');

      // Validate weights sum to 100
      const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
      if (Math.abs(totalWeight - 100) > 0.1) {
        setError(`Total weights must equal 100%. Current total: ${totalWeight.toFixed(1)}%`);
        return;
      }

      await updateFeatureWeights(weights);
      setOriginalWeights({ ...weights });
      setSuccess('Feature weights updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Failed to update feature weights:', err);
      setError(err.message || 'Failed to update feature weights.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setWeights({ ...originalWeights });
    setError('');
    setSuccess('');
  };

  const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);

  const featureDescriptions = {
    credit_score: 'Credit bureau score (300-850) - measures creditworthiness',
    income_stability: 'Consistency and adequacy of income sources',
    employment_stability: 'Job tenure and employment type reliability',
    debt_to_income: 'Ratio of existing debts to monthly income',
    credit_history: 'Past payment behavior and credit account management',
    loan_to_income: 'Requested loan amount relative to income',
    collateral: 'Value and type of assets offered as security',
    regional_factors: 'Geographic risk factors and local economic conditions'
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Model Configuration</h2>
          <p className="text-gray-600 mt-1">Adjust feature weights for loan risk assessment</p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="secondary"
            onClick={handleReset}
            disabled={!hasChanges || isSaving}
            className="flex items-center space-x-2"
          >
            <ArrowPathIcon className="h-4 w-4" />
            <span>Reset</span>
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
            className="flex items-center space-x-2"
          >
            {isSaving ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <CheckIcon className="h-4 w-4" />
                <span>Save Changes</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-md p-4">
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {/* Weight Summary */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Weight Distribution</h3>
          <div className={`text-lg font-bold ${
            Math.abs(totalWeight - 100) < 0.1 ? 'text-green-600' : 'text-red-600'
          }`}>
            Total: {totalWeight.toFixed(1)}%
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
          <div 
            className={`h-4 rounded-full transition-all duration-300 ${
              Math.abs(totalWeight - 100) < 0.1 ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(totalWeight, 100)}%` }}
          ></div>
        </div>
        
        {Math.abs(totalWeight - 100) > 0.1 && (
          <p className="text-sm text-red-600">
            ⚠️ Weights must total 100% for the model to function correctly.
          </p>
        )}
      </div>

      {/* Feature Weights */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Cog6ToothIcon className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-900">Feature Weights</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Object.entries(weights).map(([feature, weight]) => (
            <div key={feature} className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700 capitalize">
                  {feature.replace('_', ' ')}
                </label>
                <span className="text-sm text-gray-500">{weight.toFixed(1)}%</span>
              </div>
              
              <input
                type="range"
                min="0"
                max="50"
                step="0.1"
                value={weight}
                onChange={(e) => handleWeightChange(feature, e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              
              <div className="flex justify-between items-start">
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={weight}
                  onChange={(e) => handleWeightChange(feature, e.target.value)}
                  className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 ml-3 flex-1">
                  {featureDescriptions[feature]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Impact Warning */}
      {hasChanges && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Cog6ToothIcon className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Model Configuration Changes
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  Changes to feature weights will affect all future loan predictions. 
                  Make sure to test the new configuration thoroughly before applying to production.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureWeights;