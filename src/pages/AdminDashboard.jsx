import React from 'react';
import AuthGuard from '../components/common/AuthGuard';
import AdminLayout from '../components/admin/AdminLayout';
import Dashboard from '../components/admin/Dashboard';

const AdminDashboard = () => {
  return (
    <AuthGuard>
      <AdminLayout>
        <Dashboard />
      </AdminLayout>
    </AuthGuard>
  );
};

export default AdminDashboard;