'use client';

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, Code, Lightbulb, Users, Target } from 'lucide-react';
import { personalInfo } from '@/data/personal';

const skills = [
  { category: 'Programming Languages', items: ['JavaScript', 'Python', 'C++', 'Swift'] },
  { category: 'Frontend', items: ['React', 'Vue.js', 'Tailwind CSS', 'SwiftUI'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'Django', 'Firebase'] },
  { category: 'Databases', items: ['MongoDB', 'SQLite', 'MySQL', 'PostgreSQL'] },
  { category: 'Tools & Others', items: ['Git', 'GitHub', 'Agile', 'Jira', 'Machine Learning'] },
];

const highlights = [
  {
    icon: <Code className="h-6 w-6" />,
    title: 'Full-Stack Development',
    description: 'Building end-to-end solutions with modern technologies and best practices.'
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: 'Product Innovation',
    description: 'Creating user-centric products with focus on market needs and feasibility.'
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: 'Team Leadership',
    description: 'Leading cross-functional teams and mentoring developers in Agile methodologies.'
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: 'Problem Solving',
    description: 'Analyzing complex challenges and delivering scalable, efficient solutions.'
  }
];

export default function About() {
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
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {personalInfo.summary}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-soft"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                <GraduationCap className="h-8 w-8 text-primary-500 dark:text-primary-400" />
              </div>
              <h2 className="text-3xl font-bold text-black dark:text-white">Education</h2>
            </div>

            <div className="bg-gradient-to-r from-warm-50 to-primary-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
                    {personalInfo.education.degree}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                    {personalInfo.education.institution}
                  </p>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{personalInfo.education.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>{personalInfo.education.duration}</span>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div className="text-6xl font-bold text-primary-500 dark:text-primary-400 mb-2">
                    {personalInfo.education.cgpa}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300 font-medium">CGPA</div>
                  <div className="flex items-center gap-1 mt-2">
                    <Award className="h-4 w-4 text-primary-500 dark:text-primary-400" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">Excellent Academic Performance</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Strengths */}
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
              Core Strengths
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              What drives me and makes me unique as a developer
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 group"
              >
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl w-fit mb-4 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills */}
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
              Technical Skills
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Technologies and tools I work with
            </p>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skillCategory, index) => (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft"
              >
                <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                  {skillCategory.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillCategory.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium hover:bg-primary-200 dark:hover:bg-primary-800/40 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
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
              My Journey
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From curiosity to creation - the path that led me here
            </p>
          </motion.div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
                  How I Started
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <p>
                    My journey into technology began with curiosity about how things work. 
                    Starting with basic programming concepts, I quickly fell in love with 
                    the problem-solving aspect of development.
                  </p>
                  <p>
                    During my time at SRMIST, I was selected from 700+ candidates for the 
                    iOS Development Center program, which opened doors to Apple&apos;s ecosystem 
                    and modern mobile development practices.
                  </p>
                  <p>
                    This experience shaped my approach to building user-centric applications 
                    and taught me the importance of clean, maintainable code.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
                  What Drives Me
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <p>
                    I&apos;m passionate about creating products that solve real-world problems. 
                    Whether it&apos;s building inclusive education platforms or analytics dashboards, 
                    I believe technology should be accessible to everyone.
                  </p>
                  <p>
                    Leading the SQAC Club and mentoring 40+ members has taught me the value 
                    of collaborative development and knowledge sharing.
                  </p>
                  <p>
                    My goal is to continue building impactful solutions while contributing 
                    to the developer community through open-source projects and mentorship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
