import React, { useState, useEffect } from 'react';
import { 
  CurrencyDollarIcon,
  UserGroupIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  DocumentTextIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import Button from '../common/Button';
import LoansList from './LoansList';
import UsersList from './UsersList';
import FeatureWeights from './FeatureWeights';
import { getCurrentAdmin, getLoans } from '../../utils/api';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalApplications: 0,
    approvedLoans: 0,
    pendingReview: 0,
    rejectedLoans: 0,
    totalDisbursed: 0,
    averageTicketSize: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const user = getCurrentAdmin();
    setCurrentUser(user);
    loadDashboardData();

    // Listen for navigation events from sidebar
    const handleNavChange = (event) => {
      setActiveTab(event.detail.tab);
    };

    window.addEventListener('admin-nav-change', handleNavChange);
    return () => window.removeEventListener('admin-nav-change', handleNavChange);
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load dashboard statistics
      const loansData = await getLoans();
      
      // Calculate stats from loans data
      const totalApplications = loansData.length || 0;
      const approvedLoans = loansData.filter(loan => loan.status === 'approved').length || 0;
      const pendingReview = loansData.filter(loan => loan.status === 'pending').length || 0;
      const rejectedLoans = loansData.filter(loan => loan.status === 'rejected').length || 0;
      
      setStats({
        totalApplications,
        approvedLoans,
        pendingReview,
        rejectedLoans,
        totalDisbursed: 45600000, // Mock data
        averageTicketSize: 850000 // Mock data
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      // Use mock data
      setStats({
        totalApplications: 1247,
        approvedLoans: 892,
        pendingReview: 234,
        rejectedLoans: 121,
        totalDisbursed: 45600000,
        averageTicketSize: 850000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.totalApplications.toLocaleString(),
      icon: DocumentTextIcon,
      color: 'blue',
      change: '+12%'
    },
    {
      title: 'Approved Loans',
      value: stats.approvedLoans.toLocaleString(),
      icon: CheckCircleIcon,
      color: 'green',
      change: '+8%'
    },
    {
      title: 'Pending Review',
      value: stats.pendingReview.toLocaleString(),
      icon: ClockIcon,
      color: 'yellow',
      change: '-5%'
    },
    {
      title: 'Total Disbursed',
      value: `₹${(stats.totalDisbursed / 10000000).toFixed(1)}Cr`,
      icon: CurrencyDollarIcon,
      color: 'purple',
      change: '+15%'
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">
                Welcome back, {currentUser?.username}!
              </h2>
              <p className="text-blue-100">
                Here's what's happening with your loan applications today.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statCards.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 p-3 rounded-md bg-${stat.color}-100`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                      <div className="flex items-baseline">
                        <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                        <span className={`ml-2 text-sm ${
                          stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Applications</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {[
                  { id: 'LOAN_20250803_A1B2C3D4', name: 'Rajesh Kumar', amount: '₹15,00,000', status: 'approved', time: '2 hours ago' },
                  { id: 'LOAN_20250803_E5F6G7H8', name: 'Priya Sharma', amount: '₹8,50,000', status: 'pending', time: '4 hours ago' },
                  { id: 'LOAN_20250803_I9J0K1L2', name: 'Amit Patel', amount: '₹12,00,000', status: 'approved', time: '6 hours ago' },
                  { id: 'LOAN_20250803_M3N4O5P6', name: 'Sneha Reddy', amount: '₹20,00,000', status: 'rejected', time: '8 hours ago' },
                ].map((application) => (
                  <div key={application.id} className="px-6 py-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <UserGroupIcon className="h-5 w-5 text-gray-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-900">{application.name}</p>
                          <p className="text-sm text-gray-500">{application.id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{application.amount}</p>
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            application.status === 'approved' ? 'bg-green-100 text-green-800' :
                            application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {application.status}
                          </span>
                          <span className="text-xs text-gray-500">{application.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="primary"
                  onClick={() => setActiveTab('loans')}
                  className="justify-center"
                >
                  View All Loans
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setActiveTab('users')}
                  className="justify-center"
                >
                  Manage Users
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab('feature-weights')}
                  className="justify-center"
                >
                  Configure AI Model
                </Button>
              </div>
            </div>
          </div>
        );

      case 'loans':
        return <LoansList />;

      case 'users':
        return <UsersList />;

      case 'feature-weights':
        return <FeatureWeights />;

      case 'reports':
        return (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-center py-12">
              <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Reports & Analytics</h3>
              <p className="mt-1 text-sm text-gray-500">
                Advanced reporting features are coming soon...
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {renderContent()}
    </div>
  );
};

export default Dashboard;