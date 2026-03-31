'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function WhyUs() {
  const reasons = [
    {
      icon: '⚡',
      title: 'AI-First Architecture',
      description: 'Built from the ground up for maritime intelligence, not a retrofitted solution.',
    },
    {
      icon: '🎯',
      title: 'Proven Results',
      description: '30% average cost reduction, 40% efficiency gains within 6 months.',
    },
    {
      icon: '🔒',
      title: 'Maritime Compliance',
      description: 'Fully compliant with IMO, SOLAS, and all major maritime regulations.',
    },
    {
      icon: '👥',
      title: 'Expert Team',
      description: '10+ years average experience in maritime operations and AI technology.',
    },
    {
      icon: '🌐',
      title: 'Global Coverage',
      description: 'Real-time data from ports and routes across all major maritime regions.',
    },
    {
      icon: '💼',
      title: 'Enterprise Ready',
      description: 'Trusted by leading shipping companies and port authorities worldwide.',
    },
  ];

  return (
    <section id="why-us" className="relative py-20 sm:py-32 bg-nexus-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">
            Why Choose Nexus Ocean AI
          </h2>
          <p className="text-nexus-aqua text-lg max-w-2xl mx-auto">
            Industry-leading maritime intelligence platform trusted by global shipping leaders
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass p-8 rounded-xl hover:border-nexus-teal/50 border border-transparent transition-colors duration-300"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                {reason.title}
              </h3>
              <p className="text-nexus-aqua">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass p-12 rounded-xl border-t border-nexus-teal/50"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">500+</div>
              <p className="text-nexus-aqua">Vessels Monitored</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">50M+</div>
              <p className="text-nexus-aqua">Data Points Daily</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <p className="text-nexus-aqua">Uptime</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <p className="text-nexus-aqua">Expert Support</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-nexus-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-nexus-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
