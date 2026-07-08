import React from 'react';
import LandingNavbar from '../components/LandingNavbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Footer from '../components/Footer';

/**
 * Main marketing Landing page for ConnectHub
 */
const Landing = () => {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-955 text-neutral-550 dark:text-neutral-400 font-sans transition-colors duration-200 overflow-x-hidden flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <LandingNavbar />

        {/* Hero Section */}
        <main>
          <Hero />
          
          {/* Features Grid Section */}
          <Features />
        </main>
      </div>

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default Landing;
