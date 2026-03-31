'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Problem() {
  const problems = [
    {
      number: '1',
      title: 'Manual Operations',
      description: 'Fleet operations rely on manual processes, leading to inefficiencies and human errors.',
    },
    {
      number: '2',
      title: 'Data Silos',
      description: 'Disconnected systems prevent unified decision-making across your maritime operations.',
    },
    {
      number: '3',
      title: 'Rising Costs',
      description: 'Fuel costs, maintenance, and crew management drain profits without optimization.',
    },
    {
      number: '4',
      title: 'Compliance Burden',
      description: 'Keeping up with maritime regulations requires dedicated resources and constant monitoring.',
    },
  ];

  return (
    <section className="relative py-20 sm:py-32 bg-nexus-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Challenges in
            <span className="gradient-text"> Modern Maritime</span>
          </h2>
          <p className="text-nexus-aqua text-lg max-w-2xl mx-auto">
            The maritime industry faces critical operational and financial challenges
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-8 rounded-xl border-l-4 border-nexus-teal"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl font-bold gradient-text min-w-fit">
                  {problem.number}.
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-white">
                    {problem.title}
                  </h3>
                  <p className="text-nexus-aqua">{problem.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center glass p-8 rounded-xl"
        >
          <h3 className="text-2xl font-semibold mb-4 text-white">
            All of these challenges have one solution:
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <p className="text-nexus-aqua">Domain-specific AI advisors powered by</p>
            <span className="text-2xl font-bold gradient-text">Nexus Ocean AI</span>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-nexus-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
