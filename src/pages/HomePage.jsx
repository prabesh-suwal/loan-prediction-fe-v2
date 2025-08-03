import React from 'react';
import Header from '../components/common/Header';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import AISection from '../components/landing/AISection';
import CTASection from '../components/landing/CTASection';
import Footer from '../components/common/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <AISection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;