'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import LoadingScreen from '@/components/LoadingScreen';
import dynamic from 'next/dynamic';
import Features from '@/sections/Features';
import Problem from '@/sections/Problem';
import About from '@/sections/About';
import WhyUs from '@/sections/WhyUs';
import Process from '@/sections/Process';
import Contact from '@/sections/Contact';

const Hero3D = dynamic(() => import('@/components/Hero3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-gradient-to-b from-[#0A192F] to-[#1E6FD9] flex items-center justify-center">
      <div className="text-white text-center">
        <div className="w-12 h-12 border-4 border-[#00A8A8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p>Loading 3D scene...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  return (
    <main className="min-h-screen bg-nexus-navy">
      {!showContent && <LoadingScreen onComplete={() => setShowContent(true)} />}
      {showContent && (
        <>
          <Navigation />
          <Hero3D />
          <Features />
          <Problem />
          <About />
          <WhyUs />
          <Process />
          <Contact />
          <Footer />
        </>
      )}
    </main>
  );
}
