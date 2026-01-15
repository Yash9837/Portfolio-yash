'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, ExternalLink, Calendar, Building2, CheckCircle, GraduationCap, ArrowRight } from 'lucide-react';
import { certifications } from '@/data/certifications';

export default function Certifications() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">
              <GraduationCap className="h-3 w-3" />
              Credentials
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="gradient-text">Certifications</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Professional certifications validating my expertise in cutting-edge technologies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 card-hover group"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl group-hover:from-primary-500/20 group-hover:to-accent-500/20 transition-colors">
                    <Award className="h-5 w-5 text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 leading-tight">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-primary-500 dark:text-primary-400 font-medium text-sm">
                      <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Completed: {cert.date}</span>
                  </div>
                </div>

                {/* Link */}
                {cert.link && (
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium text-xs transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Certificate
                  </motion.a>
                )}

                {/* Status */}
                <div className="mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Status</span>
                    <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <CheckCircle className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">Verified</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Goals */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Why Certifications Matter
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Professional certifications validate my expertise and demonstrate commitment
                  to continuous learning. From AWS to Oracle Cloud, these credentials ensure
                  I stay current with industry best practices.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Upcoming Certifications
                </h3>
                <div className="space-y-2">
                  {['iOS Development (Apple)', 'Google Cloud Developer', 'Advanced ML Specialization'].map((goal, idx) => (
                    <motion.div
                      key={goal}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                      <span>{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary-500/15 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Work with Certified Expertise
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Let&apos;s discuss how my skills can contribute to your project
              </p>
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary inline-flex"
                >
                  Get In Touch
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
