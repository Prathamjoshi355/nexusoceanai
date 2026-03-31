'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Assessment',
      description: 'We analyze your current maritime operations, fleet composition, and business goals.',
      color: 'from-nexus-teal to-nexus-blue',
    },
    {
      number: '02',
      title: 'Integration',
      description: 'Seamlessly connect our AI advisors to your existing systems without disruption.',
      color: 'from-nexus-blue to-nexus-teal',
    },
    {
      number: '03',
      title: 'Training',
      description: 'Comprehensive onboarding for your team to maximize AI advisor utilization.',
      color: 'from-nexus-aqua to-nexus-blue',
    },
    {
      number: '04',
      title: 'Optimization',
      description: 'Continuous improvement through ML feedback loops and domain expert insights.',
      color: 'from-nexus-blue to-nexus-aqua',
    },
  ];

  return (
    <section id="process" className="relative py-20 sm:py-32 bg-nexus-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Implementation Process</span>
          </h2>
          <p className="text-nexus-aqua text-lg max-w-2xl mx-auto">
            From assessment to optimization in 4 strategic phases
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-nexus-teal via-nexus-blue to-nexus-aqua opacity-30 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="glass p-8 rounded-xl h-full flex flex-col relative z-10">
                  {/* Step Number Badge */}
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <span className="text-2xl font-bold text-white">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 text-white">
                    {step.title}
                  </h3>
                  <p className="text-nexus-aqua flex-grow">{step.description}</p>

                  {/* Arrow Indicator */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/3 transform -translate-y-1/2 z-20">
                      <svg
                        className="w-8 h-8 text-nexus-blue"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-nexus-aqua mb-4">Ready to transform your maritime operations?</p>
          <button suppressHydrationWarning className="px-8 py-4 bg-nexus-gradient text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-nexus-teal/50 transition-all duration-300 transform hover:scale-105">
            Start Your Journey Today
          </button>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-nexus-teal/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
