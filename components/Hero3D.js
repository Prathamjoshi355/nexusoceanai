// components/Hero3D.js
// Premium Hero Section for Nexus Ocean AI
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// ==================== BRAND COLORS ====================
const COLORS = {
  navy: "#0A192F",
  teal: "#00A8A8",
  blue: "#1E6FD9",
  aqua: "#A8DADC",
  white: "#F5F7FA",
  darkAqua: "#006B6B",
};

// ==================== HERO COMPONENT ====================
function Hero3DInner() {
  const [ctaHover, setCtaHover] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Track mouse position for interactive effects
  useEffect(() => {
    const onMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen w-full text-white overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F] via-[#0A192F] to-[#0A192F]/40" />
      
      {/* Animated glowing orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#00A8A8]/25 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-[#1E6FD9]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00F5FF]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
      </div>
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,168,168,0.2),transparent_40%),radial-gradient(circle_at_70%_30%,rgba(30,111,217,0.15),transparent_35%)]" />
      
      {/* Gradient overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A192F] via-[#0A192F]/75 to-transparent z-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A192F]/30 to-[#0A192F]/80 z-10" />

      {/* Overlay UI Content */}
      <div className="relative z-30 flex h-screen items-center px-6 md:px-16">
        <div className="max-w-4xl space-y-6 md:space-y-10">
          {/* Brand label */}
          <motion.p 
            className="text-xs md:text-sm uppercase tracking-widest text-[#A8DADC] font-bold"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            ✨ Nexus Ocean AI ✨
          </motion.p>

          {/* Main headline */}
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter text-white drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            Revolutionize Maritime with AI
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            className="text-lg md:text-2xl text-[#E8EDF5] max-w-3xl leading-relaxed font-light"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            Domain-specific AI advisors delivering real-time intelligence. Autonomous decision-making at scale.
          </motion.p>

          {/* CTA Section */}
          <motion.div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-6"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {/* CTA Button with dual glow */}
            <motion.button
              onHoverStart={() => setCtaHover(true)}
              onHoverEnd={() => setCtaHover(false)}
              className="relative overflow-hidden rounded-full px-10 py-4 text-lg md:text-xl font-black text-white transition-all duration-300 group"
              style={{
                background: ctaHover
                  ? "linear-gradient(135deg, #00A8A8 0%, #00F5FF 50%, #1E6FD9 100%)"
                  : "linear-gradient(135deg, #00A8A8 0%, #1E6FD9 100%)",
                boxShadow: ctaHover
                  ? "0 0 30px rgba(0,168,168,0.8), 0 20px 50px rgba(30,111,217,0.6), inset 0 0 20px rgba(255,255,255,0.3)"
                  : "0 15px 35px rgba(0,168,168,0.4), 0 20px 50px rgba(30,111,217,0.3)",
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>🚀 GET DEMO NOW</span>
              </span>
              
              {/* Animated glow background */}
              <motion.span
                className="absolute inset-0 opacity-40 pointer-events-none"
                animate={{ opacity: ctaHover ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: ctaHover
                    ? "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), transparent 60%)"
                    : "radial-gradient(circle at 30% 30%, rgba(168,218,220,0.3), transparent 60%)",
                }}
              />
              
              {/* Shimmer effect */}
              <motion.span
                className="absolute -inset-1 rounded-full opacity-75"
                animate={ctaHover ? { borderColor: [COLORS.teal, COLORS.aqua, COLORS.teal] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  border: `2px solid ${COLORS.teal}`,
                }}
              />
            </motion.button>

            {/* Efficiency highlight */}
            <motion.div 
              className="text-base md:text-lg text-[#A8DADC] font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              <span className="text-[#00F5FF] text-2xl">⚡ 80%</span> <br className="hidden sm:inline" />
              <span>Efficiency Boost</span>
            </motion.div>
          </motion.div>

          {/* Trust indicator with animation */}
          <motion.div 
            className="pt-10 border-t border-[#A8DADC]/30 flex items-center gap-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            <span className="text-2xl">🌊</span>
            <p className="text-xs md:text-sm text-[#A8DADC] uppercase tracking-widest font-medium">
              Trusted by maritime leaders & AI innovators worldwide
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient accent */}
      <div 
        className="pointer-events-none absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-64 bg-gradient-to-t from-[#00A8A8]/15 via-[#1E6FD9]/10 to-transparent"
        style={{ zIndex: 5 }}
      />

      {/* Interactive mouse glow effect on desktop */}
      {!isMobile && (
        <motion.div
          className="pointer-events-none fixed w-96 h-96 bg-[#00A8A8]/20 rounded-full blur-3xl"
          animate={{
            x: mousePos.x - 192,
            y: mousePos.y - 192,
          }}
          transition={{ type: "spring", damping: 30, mass: 0.8 }}
          style={{ zIndex: 8 }}
        />
      )}
    </div>
  );
}

export default Hero3DInner;
