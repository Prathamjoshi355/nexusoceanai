'use client';

import { motion } from 'framer-motion';

export default function OceanHero() {
  return (
    <section className="relative w-full h-screen bg-nexus-navy overflow-hidden flex items-center justify-center">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Teal Gradient Blob */}
        <motion.div
          animate={{
            x: [0, 100, -100, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 -left-1/4 w-96 h-96 bg-nexus-teal/20 rounded-full blur-3xl pointer-events-none"
        />

        {/* Blue Gradient Blob */}
        <motion.div
          animate={{
            x: [0, -100, 100, 0],
            y: [0, -50, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute top-1/3 right-0 w-96 h-96 bg-nexus-blue/20 rounded-full blur-3xl pointer-events-none"
        />

        {/* Bottom Teal Glow */}
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-transparent via-nexus-teal/10 to-nexus-navy pointer-events-none"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 168, 168, .05) 25%, rgba(0, 168, 168, .05) 26%, transparent 27%, transparent 74%, rgba(0, 168, 168, .05) 75%, rgba(0, 168, 168, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 168, 168, .05) 25%, rgba(0, 168, 168, .05) 26%, transparent 27%, transparent 74%, rgba(0, 168, 168, .05) 75%, rgba(0, 168, 168, .05) 76%, transparent 77%, transparent)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-nexus-navy/30 to-nexus-navy pointer-events-none" />

      {/* 3D Wave Bed */}
      <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 overflow-hidden pointer-events-none">
        <div className="wave-3d wave-1" />
        <div className="wave-3d wave-2" />
        <div className="wave-3d wave-3" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
            Revolutionize Maritime with AI-Augmented Workforce
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-lg sm:text-xl text-nexus-aqua mb-8 max-w-2xl mx-auto">
            Optimize your business with domain-specific AI advisors
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button suppressHydrationWarning className="px-8 py-4 bg-nexus-gradient text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-nexus-teal/50 transition-all duration-300 transform hover:scale-105 active:scale-95">
            Get Demo
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center">
          <p className="text-nexus-aqua text-sm mb-2">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-nexus-teal"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>

      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-nexus-teal/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
