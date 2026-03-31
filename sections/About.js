'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="relative py-20 sm:py-32 bg-nexus-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              About
              <span className="gradient-text"> Nexus Ocean AI</span>
            </h2>

            <p className="text-nexus-aqua text-lg mb-6 leading-relaxed">
              We're a team of maritime experts and AI researchers united by a single mission:
              to revolutionize the shipping industry through intelligent automation and data-driven decision-making.
            </p>

            <p className="text-nexus-aqua text-lg mb-6 leading-relaxed">
              Founded in 2020, we've grown to serve over 50 maritime operators across 6 continents,
              processing millions of data points daily to deliver actionable intelligence.
            </p>

            <p className="text-nexus-aqua text-lg mb-8 leading-relaxed">
              Our commitment to innovation, compliance, and customer success has made us the
              trusted AI partner for the world's leading shipping companies.
            </p>

            <div className="space-y-4">
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-nexus-gradient text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-nexus-teal/50 transition-all duration-300 transform hover:scale-105"
              >
                Learn More About Our Mission
              </a>
            </div>
          </motion.div>

          {/* Right Content - Stats & Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Stat Cards */}
            <div className="glass p-8 rounded-xl">
              <div className="text-4xl font-bold gradient-text mb-2">4+ Years</div>
              <p className="text-nexus-aqua">Operating in Maritime AI</p>
            </div>

            <div className="glass p-8 rounded-xl">
              <div className="text-4xl font-bold gradient-text mb-2">50+ Operators</div>
              <p className="text-nexus-aqua">Shipping Companies & Ports</p>
            </div>

            <div className="glass p-8 rounded-xl">
              <div className="text-4xl font-bold gradient-text mb-2">6 Continents</div>
              <p className="text-nexus-aqua">Global Maritime Coverage</p>
            </div>

            <div className="glass p-8 rounded-xl">
              <div className="text-4xl font-bold gradient-text mb-2">$2B</div>
              <p className="text-nexus-aqua">Value Saved for Clients</p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-20 border-t border-white/10"
        >
          <h3 className="text-3xl font-bold mb-12 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Innovation',
                description: 'Constantly pushing the boundaries of maritime AI to deliver breakthrough solutions.',
              },
              {
                title: 'Integrity',
                description: 'Operating with transparency and ethical AI practices throughout our operations.',
              },
              {
                title: 'Impact',
                description: 'Measuring success by the positive transformation we bring to our clients.',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-8 rounded-xl text-center"
              >
                <h4 className="text-xl font-semibold mb-3 gradient-text">{value.title}</h4>
                <p className="text-nexus-aqua">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-nexus-teal/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
