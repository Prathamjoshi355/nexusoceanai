'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission - integrate with your backend
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'info@nexusoceanni.com',
      href: 'mailto:info@nexusoceanni.com',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: '📍',
      label: 'Office',
      value: 'San Francisco, CA',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-nexus-navy">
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
            Get in Touch
          </h2>
          <p className="text-nexus-aqua text-lg max-w-2xl mx-auto">
            Ready to revolutionize your maritime operations? Connect with our team today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-3 rounded-lg glass bg-white/5 border border-white/10 text-white placeholder-nexus-gray focus:outline-none focus:ring-2 focus:ring-nexus-teal"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-3 rounded-lg glass bg-white/5 border border-white/10 text-white placeholder-nexus-gray focus:outline-none focus:ring-2 focus:ring-nexus-teal"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  suppressHydrationWarning
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg glass bg-white/5 border border-white/10 text-white placeholder-nexus-gray focus:outline-none focus:ring-2 focus:ring-nexus-teal"
                  placeholder="Shipping Co."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  suppressHydrationWarning
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg glass bg-white/5 border border-white/10 text-white placeholder-nexus-gray focus:outline-none focus:ring-2 focus:ring-nexus-teal resize-none"
                  placeholder="Tell us about your maritime challenges..."
                />
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                className="w-full px-8 py-4 bg-nexus-gradient text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-nexus-teal/50 transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="glass p-6 rounded-xl hover:border-nexus-teal/50 border border-transparent transition-colors duration-300 block group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{info.icon}</div>
                    <div>
                      <p className="text-sm text-nexus-aqua mb-1">{info.label}</p>
                      <p className="text-white font-semibold group-hover:text-nexus-teal transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Additional Info */}
            <div className="glass p-8 rounded-xl border-l-4 border-nexus-teal">
              <h3 className="text-xl font-semibold mb-4 text-white">
                Quick Response
              </h3>
              <p className="text-nexus-aqua mb-4">
                Our maritime AI experts respond within 24 hours to all inquiries.
              </p>
              <ul className="space-y-2 text-sm text-nexus-aqua">
                <li>✓ Free 30-minute consultation</li>
                <li>✓ Custom ROI analysis</li>
                <li>✓ No commitment required</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-nexus-blue/5 rounded-full blur-3xl pointer-events-none transform -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-nexus-teal/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
