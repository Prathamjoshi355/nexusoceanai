'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureCard({ icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0, 168, 168, 0.2)' }}
      className="glass p-8 rounded-xl hover:transition-all hover:duration-300"
    >
      <div className="w-14 h-14 rounded-lg bg-nexus-gradient flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
      <p className="text-nexus-aqua leading-relaxed">{description}</p>
    </motion.div>
  );
}
