import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpDownIcon,
  DocumentTextIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import LoanDetailModal from './LoanDetailModal';
import { getLoans } from '../../utils/api';

const LoansList = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  
  // Filter state
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    status: '',
    approved: '',
    risk_category: '',
    credit_score_min: '',
    credit_score_max: '',
    loan_amount_min: '',
    loan_amount_max: ''
  });
  
  // Sorting state
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // UI state
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadLoans();
  }, [currentPage, pageSize, filters, sortBy, sortOrder]);

  const loadLoans = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = {
        page: currentPage,
        page_size: pageSize,
        sort_by: sortBy,
        sort_order: sortOrder,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== '')
        )
      };
      
      console.log('Loading loans with params:', params);
      const response = await getLoans(params);
      console.log('Received response:', response);
      
      setLoans(response.items || []);
      setTotalPages(response.total_pages || 0);
      setTotalItems(response.total || 0);
    } catch (err) {
      console.error('Failed to load loans:', err);
      setError('Failed to load loan applications. Please try again.');
      // Don't set empty array, keep current loans if any
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page when filtering
  };

  const clearFilters = () => {
    setFilters({
      name: '',
      email: '',
      status: '',
      approved: '',
      risk_category: '',
      credit_score_min: '',
      credit_score_max: '',
      loan_amount_min: '',
      loan_amount_max: ''
    });
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const handleViewDetails = (loan) => {
    setSelectedLoan(loan);
    setShowDetailModal(true);
  };

  // Helper function to extract applicant name from plain_text_summary
  const getApplicantName = (loan) => {
    if (loan.name) return loan.name;
    
    // Try to extract name from plain_text_summary
    const summary = loan.plain_text_summary || '';
    const match = summary.match(/evaluated (.+?)'s application/);
    return match ? match[1] : `Applicant ${loan.id}`;
  };

  // Helper function to get email (mock for now since not in API response)
  const getApplicantEmail = (loan) => {
    if (loan.email) return loan.email;
    
    // Generate a mock email based on name
    const name = getApplicantName(loan);
    return `${name.toLowerCase().replace(/\s+/g, '.')}@email.com`;
  };

  // Helper function to extract loan amount from plain_text_summary
  const getLoanAmount = (loan) => {
    if (loan.loan_amount) return loan.loan_amount;
    
    // Try to extract amount from plain_text_summary
    const summary = loan.plain_text_summary || '';
    const match = summary.match(/₹([\d,]+)/);
    if (match) {
      return parseInt(match[1].replace(/,/g, ''));
    }
    return 0;
  };

  const getStatusBadge = (loan) => {
    if (loan.status === 'pending') {
      return 'bg-yellow-100 text-yellow-800';
    } else if (loan.prediction_result?.approved) {
      return 'bg-green-100 text-green-800';
    } else if (loan.prediction_result?.approved === false) {
      return 'bg-red-100 text-red-800';
    } else {
      return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (loan) => {
    if (loan.status === 'pending') {
      return 'Pending';
    } else if (loan.prediction_result?.approved) {
      return 'Approved';
    } else if (loan.prediction_result?.approved === false) {
      return 'Rejected';
    } else {
      return 'Processing';
    }
  };

  const getRiskBadge = (riskScore) => {
    if (!riskScore) return 'bg-gray-100 text-gray-800';
    if (riskScore <= 30) return 'bg-green-100 text-green-800';
    if (riskScore <= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getRiskText = (riskScore) => {
    if (!riskScore) return 'N/A';
    if (riskScore <= 30) return 'Low';
    if (riskScore <= 60) return 'Medium';
    return 'High';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const SortIcon = ({ field }) => (
    <button
      onClick={() => handleSort(field)}
      className="ml-1 inline-flex items-center"
    >
      <ChevronUpDownIcon 
        className={`h-4 w-4 ${
          sortBy === field ? 'text-blue-600' : 'text-gray-400'
        }`} 
      />
    </button>
  );

  console.log('Current loans state:', loans);
  console.log('Loading state:', loading);
  console.log('Error state:', error);

  if (loading && loans.length === 0) {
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
          <h2 className="text-2xl font-bold text-gray-900">Loan Applications</h2>
          <p className="text-gray-600 mt-1">
            {totalItems} total applications
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2"
        >
          <FunnelIcon className="h-4 w-4" />
          <span>Filters</span>
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Debug information */}
      {/* {process.env.NODE_ENV === 'development' && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <p className="text-sm text-blue-600">
            <strong>Debug:</strong> Found {loans.length} loans, Total: {totalItems}, Loading: {loading.toString()}
          </p>
        </div>
      )} */}

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white shadow rounded-lg p-6 border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Filters</h3>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
              >
                Clear All
              </Button>
              <button
                onClick={() => setShowFilters(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Applicant Name
              </label>
              <input
                type="text"
                value={filters.name}
                onChange={(e) => handleFilterChange('name', e.target.value)}
                className="form-input"
                placeholder="Search by name..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={filters.email}
                onChange={(e) => handleFilterChange('email', e.target.value)}
                className="form-input"
                placeholder="Search by email..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="form-input"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="processed">Processed</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Approval Status
              </label>
              <select
                value={filters.approved}
                onChange={(e) => handleFilterChange('approved', e.target.value)}
                className="form-input"
              >
                <option value="">All</option>
                <option value="true">Approved</option>
                <option value="false">Rejected</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Page Size
              </label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="form-input"
              >
                <option value="10">10 per page</option>
                <option value="20">20 per page</option>
                <option value="50">50 per page</option>
                <option value="100">100 per page</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Loans Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Applicant
                    <SortIcon field="name" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Loan Amount
                    <SortIcon field="loan_amount" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Confidence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Applied Date
                    <SortIcon field="created_at" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {getApplicantName(loan)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {getApplicantEmail(loan)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(getLoanAmount(loan))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(loan)}`}>
                      {getStatusText(loan)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {loan.prediction_result?.risk_score ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskBadge(loan.prediction_result.risk_score)}`}>
                        {Math.round(loan.prediction_result.risk_score)} ({getRiskText(loan.prediction_result.risk_score)})
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {loan.prediction_result?.confidence_score 
                      ? `${Math.round(loan.prediction_result.confidence_score * 100)}%`
                      : '-'
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(loan.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleViewDetails(loan)}
                      className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                    >
                      <EyeIcon className="h-4 w-4" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loans.length === 0 && !loading && (
          <div className="text-center py-12">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No loan applications found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {Object.values(filters).some(value => value !== '') 
                ? 'Try adjusting your filters to see more results.'
                : 'No loan applications have been submitted yet.'
              }
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing{' '}
                  <span className="font-medium">
                    {(currentPage - 1) * pageSize + 1}
                  </span>
                  {' '}to{' '}
                  <span className="font-medium">
                    {Math.min(currentPage * pageSize, totalItems)}
                  </span>
                  {' '}of{' '}
                  <span className="font-medium">{totalItems}</span>
                  {' '}results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="sr-only">Previous</span>
                    <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
                  </button>
                  
                  {/* Page numbers */}
                  {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                    let pageNumber;
                    if (totalPages <= 5) {
                      pageNumber = index + 1;
                    } else if (currentPage <= 3) {
                      pageNumber = index + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNumber = totalPages - 4 + index;
                    } else {
                      pageNumber = currentPage - 2 + index;
                    }
                    
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          currentPage === pageNumber
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="sr-only">Next</span>
                    <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Loading overlay */}
      {loading && loans.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <LoadingSpinner size="md" />
            <span className="text-gray-700">Loading...</span>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedLoan && (
        <LoanDetailModal
          loan={selectedLoan}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedLoan(null);
          }}
        />
      )}
    </div>
  );
};

export default LoansList;