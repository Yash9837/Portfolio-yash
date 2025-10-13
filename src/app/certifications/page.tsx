'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, Building2, CheckCircle, Star } from 'lucide-react';
import { certifications } from '@/data/certifications';

export default function Certifications() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-warm-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-6">
              <span className="gradient-text">Certifications</span> & Credentials
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Professional certifications that validate my expertise in cutting-edge technologies and methodologies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
              >
                {/* Certificate Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                    <Award className="h-6 w-6 text-primary-500 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-black dark:text-white mb-2 leading-tight">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-2 text-primary-500 dark:text-primary-400 font-semibold">
                      <Building2 className="h-4 w-4" />
                      <span className="text-sm">{cert.issuer}</span>
                    </div>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Completed: {cert.date}</span>
                  </div>
                  
                  {cert.credentialId && (
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm">ID: {cert.credentialId}</span>
                    </div>
                  )}
                </div>

                {/* Certificate Link */}
                {cert.link && (
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium text-sm transition-all duration-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Certificate
                  </motion.a>
                )}

                {/* Certificate Badge */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Status</span>
                    <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm font-medium">Verified</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Certification Categories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Areas of expertise validated through professional certifications
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Star className="h-8 w-8" />,
                title: 'Cloud Computing',
                description: 'AWS and Oracle Cloud Infrastructure certifications demonstrating expertise in cloud technologies and machine learning foundations.',
                count: '2 Certifications',
                color: 'from-blue-400 to-blue-600'
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: 'Web Development',
                description: 'Comprehensive web development bootcamp covering modern frameworks, tools, and best practices for building scalable applications.',
                count: '1 Certification',
                color: 'from-green-400 to-green-600'
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                title: 'Machine Learning',
                description: 'AWS Machine Learning Foundations certification validating knowledge in ML concepts, algorithms, and cloud-based ML services.',
                count: '1 Certification',
                color: 'from-purple-400 to-purple-600'
              }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 group"
              >
                <div className={`p-3 bg-gradient-to-r ${category.color} rounded-xl w-fit mb-4 text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                  {category.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {category.description}
                </p>
                <div className="text-primary-500 dark:text-primary-400 font-semibold text-sm">
                  {category.count}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
              Continuous Learning
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My commitment to staying updated with the latest technologies and best practices
            </p>
          </motion.div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
                  Why Certifications Matter
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <p>
                    Professional certifications validate my expertise and demonstrate commitment 
                    to continuous learning. They provide structured learning paths and ensure 
                    I stay current with industry best practices.
                  </p>
                  <p>
                    From AWS Machine Learning Foundations to Oracle Cloud Infrastructure, 
                    these certifications equip me with the knowledge needed to build 
                    scalable, secure, and efficient solutions.
                  </p>
                  <p>
                    The comprehensive web development bootcamp provided hands-on experience 
                    with modern frameworks and tools, forming the foundation for my 
                    full-stack development capabilities.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
                  Future Learning Goals
                </h3>
                <div className="space-y-4">
                  {[
                    'iOS App Development Certification (Apple)',
                    'Google Cloud Professional Developer',
                    'React Native Mobile Development',
                    'Advanced Machine Learning Specialization'
                  ].map((goal, index) => (
                    <motion.div
                      key={goal}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 text-gray-600 dark:text-gray-300"
                    >
                      <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></div>
                      <span>{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Work with Certified Expertise?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Let&apos;s discuss how my certified skills can contribute to your next project.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-500 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
              >
                Start a Conversation
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
