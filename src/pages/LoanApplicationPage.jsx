import React from 'react';
import Header from '../components/common/Header';
import LoanApplication from '../components/loan/LoanApplication';
import Footer from '../components/common/Footer';

const LoanApplicationPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-8">
        <LoanApplication />
      </main>
      <Footer />
    </div>
  );
};

export default LoanApplicationPage;