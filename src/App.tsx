import React from 'react';
import { Toaster } from 'react-hot-toast';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import PoolsSection from './components/PoolsSection';
import MyTickets from './components/MyTickets';
import HowItWorks from './components/HowItWorks';
import Winners from './components/Winners';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-white relative">
      <AnimatedBackground />
      <Header />
      <main className="relative z-10">
        <Hero />
        <PoolsSection />
        <MyTickets />
        <Winners />
        <HowItWorks />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;
