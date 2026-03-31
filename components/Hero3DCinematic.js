'use client'

import React from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const COLORS = {
  navy: '#0A192F',
  teal: '#00A8A8',
  blue: '#1E6FD9',
  aqua: '#A8DADC',
}

// Dynamically import pure Three.js ocean scene (client-side only)
const OceanScene = dynamic(() => import('./OceanScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gradient-to-b from-[#0A192F] to-[#1E6FD9] flex items-center justify-center">
      <div className="text-white text-center">
        <div className="w-12 h-12 border-4 border-[#00A8A8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p>Loading cinematic scene...</p>
      </div>
    </div>
  ),
})

export default function Hero3DCinematic() {
  return (
    <section className="relative w-full h-screen bg-gradient-to-b from-[#0A192F] to-[#1E6FD9] overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <OceanScene />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A192F] opacity-30 pointer-events-none" />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Revolutionize Maritime with{' '}
              <span className="bg-gradient-to-r from-[#00A8A8] to-[#1E6FD9] bg-clip-text text-transparent">
                AI-Augmented Workforce
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mb-8"
          >
            <p className="text-lg sm:text-xl text-[#A8DADC] max-w-2xl mx-auto">
              Optimize your business with domain-specific AI advisors
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mb-12"
          >
            <div className="inline-block bg-white/10 backdrop-blur-md border border-[#00A8A8]/30 rounded-lg px-6 py-3">
              <p className="text-[#00A8A8] font-semibold">
                ✨ Unlock up to 80% Business Efficiency
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pointer-events-auto"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-[#00A8A8] to-[#1E6FD9] text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-[#00A8A8]/50 transition-all duration-300 transform hover:scale-105 active:scale-95">
              Get Demo
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center">
          <p className="text-[#A8DADC] text-sm mb-2">Scroll to explore</p>
          <svg className="w-6 h-6 text-[#00A8A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}