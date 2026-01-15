'use client';

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, Code, Lightbulb, Users, Target, Sparkles, Github, ExternalLink } from 'lucide-react';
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
    icon: <Code className="h-6 w-6 text-primary-500" />,
    title: 'Full-Stack Development',
    description: 'Building end-to-end solutions with modern technologies and best practices.'
  },
  {
    icon: <Lightbulb className="h-6 w-6 text-primary-500" />,
    title: 'Product Innovation',
    description: 'Creating user-centric products with focus on market needs and feasibility.'
  },
  {
    icon: <Users className="h-6 w-6 text-primary-500" />,
    title: 'Team Leadership',
    description: 'Leading cross-functional teams and mentoring developers in Agile methodologies.'
  },
  {
    icon: <Target className="h-6 w-6 text-primary-500" />,
    title: 'Problem Solving',
    description: 'Analyzing complex challenges and delivering scalable, efficient solutions.'
  }
];

export default function About() {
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
              <Sparkles className="h-3 w-3" />
              Get to Know Me
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {personalInfo.summary}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl">
                <GraduationCap className="h-7 w-7 text-primary-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h2>
            </div>

            <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {personalInfo.education.degree}
                  </h3>
                  <p className="text-lg text-primary-600 dark:text-primary-400 font-medium mb-4">
                    {personalInfo.education.institution}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                      <MapPin className="h-4 w-4" />
                      <span>{personalInfo.education.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                      <Calendar className="h-4 w-4" />
                      <span>{personalInfo.education.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-block">
                    <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                      {personalInfo.education.cgpa}
                    </div>
                    <div className="text-gray-700 dark:text-gray-300 font-medium">CGPA</div>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Award className="h-4 w-4 text-primary-500" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">Excellent Academic Performance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">What I Bring</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Core Strengths
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              What drives me and makes me unique as a developer
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 card-hover group"
              >
                <div className="p-3 w-fit bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl mb-4 group-hover:from-primary-500/20 group-hover:to-accent-500/20 transition-colors">
                  {highlight.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">Tech Stack</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Technical Skills
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Technologies and tools I work with
            </p>
          </motion.div>

          <div className="space-y-5">
            {skills.map((skillCategory, index) => (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  {skillCategory.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="tech-tag cursor-default"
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

      {/* Developer Profiles */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">Coding Profiles</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Developer Profiles
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Track my contributions and competitive programming journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* GitHub */}
            <motion.a
              href="https://github.com/Yash9837"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card rounded-2xl p-6 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-gray-900 dark:bg-white">
                  <Github className="h-6 w-6 text-white dark:text-gray-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">GitHub</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">@Yash9837</p>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">48+</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Repos</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">500+</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Commits</div>
                </div>
              </div>
            </motion.a>

            {/* LeetCode */}
            <motion.a
              href="https://leetcode.com/u/Guptayas9837/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card rounded-2xl p-6 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#FFA116]">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">LeetCode</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">@Guptayas9837</p>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold text-[#FFA116]">DSA</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Practice</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">Active</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Status</div>
                </div>
              </div>
            </motion.a>

            {/* Codolio */}
            <motion.a
              href="https://codolio.com/profile/yash9837"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card rounded-2xl p-6 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Codolio</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">@yash9837</p>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold gradient-text">Dev</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Portfolio</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">View</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Profile</div>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">My Story</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              My Journey
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              From curiosity to creation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  How I Started
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  <p>
                    My journey into technology began with curiosity about how things work.
                    Starting with basic programming concepts, I quickly fell in love with
                    the problem-solving aspect of development.
                  </p>
                  <p>
                    During my time at SRMIST, I was selected from <span className="text-primary-500 font-medium">700+ candidates</span> for the
                    iOS Development Center program, which opened doors to Apple&apos;s ecosystem
                    and modern mobile development practices.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  What Drives Me
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  <p>
                    I&apos;m passionate about creating products that solve real-world problems.
                    Whether it&apos;s building inclusive education platforms or analytics dashboards,
                    I believe technology should be accessible to everyone.
                  </p>
                  <p>
                    Leading the <span className="text-primary-500 font-medium">SQAC Club (40+ members)</span> has taught me the value
                    of collaborative development and knowledge sharing.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
