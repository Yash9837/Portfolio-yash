'use client';

import { motion } from 'framer-motion';
import { Award, Trophy, Users, Target, Calendar, Star, TrendingUp } from 'lucide-react';
import { achievements } from '@/data/achievements';

const getAchievementIcon = (type: string) => {
  switch (type) {
    case 'award':
      return <Trophy className="h-6 w-6" />;
    case 'competition':
      return <Award className="h-6 w-6" />;
    case 'leadership':
      return <Users className="h-6 w-6" />;
    case 'certification':
      return <Star className="h-6 w-6" />;
    default:
      return <Award className="h-6 w-6" />;
  }
};

const getAchievementColor = (type: string) => {
  switch (type) {
    case 'award':
      return 'from-yellow-400 to-yellow-600';
    case 'competition':
      return 'from-blue-400 to-blue-600';
    case 'leadership':
      return 'from-purple-400 to-purple-600';
    case 'certification':
      return 'from-green-400 to-green-600';
    default:
      return 'from-primary-400 to-primary-600';
  }
};

const getPositionColor = (position?: string) => {
  if (!position) return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300';
  
  if (position.includes('1st') || position.includes('Best')) {
    return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200';
  }
  if (position.includes('2nd')) {
    return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300';
  }
  if (position.includes('3rd')) {
    return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200';
  }
  if (position.includes('4th')) {
    return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200';
  }
  
  return 'bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200';
};

export default function Achievements() {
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
              <span className="gradient-text">Achievements</span> & Recognition
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Milestones and recognitions that mark my journey in technology and leadership
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-200 via-primary-500 to-primary-200 dark:from-primary-800 dark:via-primary-500 dark:to-primary-800 rounded-full"></div>

            <div className="space-y-16">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div className={`w-6 h-6 bg-gradient-to-r ${getAchievementColor(achievement.type)} rounded-full border-4 border-white dark:border-gray-900 shadow-lg flex items-center justify-center`}>
                      {getAchievementIcon(achievement.type)}
                    </div>
                  </div>

                  {/* Achievement Card */}
                  <div className={`ml-16 md:ml-0 w-full md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 dark:border-gray-700"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 bg-gradient-to-r ${getAchievementColor(achievement.type)} rounded-lg text-white`}>
                            {getAchievementIcon(achievement.type)}
                          </div>
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white">
                              {achievement.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                              <Calendar className="h-4 w-4" />
                              <span>{achievement.date}</span>
                            </div>
                          </div>
                        </div>
                        
                        {achievement.position && (
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPositionColor(achievement.position)}`}>
                            {achievement.position}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {achievement.description}
                      </p>

                      {/* Type Badge */}
                      <div className="mt-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${getAchievementColor(achievement.type)} text-white`}>
                          {getAchievementIcon(achievement.type)}
                          {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievement Stats */}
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
              Achievement Statistics
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A quantitative look at my accomplishments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Trophy className="h-8 w-8" />,
                title: 'Awards Won',
                value: achievements.filter(a => a.type === 'award').length,
                description: 'Recognition for excellence'
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: 'Competitions',
                value: achievements.filter(a => a.type === 'competition').length,
                description: 'Competitive achievements'
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: 'Leadership Roles',
                value: achievements.filter(a => a.type === 'leadership').length,
                description: 'Team leadership experience'
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: 'Success Rate',
                value: '90%',
                description: 'Projects delivered successfully'
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300"
              >
                <div className="p-4 bg-primary-100 dark:bg-primary-900/30 rounded-xl w-fit mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-primary-500 dark:text-primary-400 mb-2">
                  {stat.value}
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-1">
                  {stat.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Highlights */}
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
              Key Highlights
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Standout moments that define my journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Star className="h-8 w-8" />,
                title: 'Best Overall App',
                description: 'ThriveUp won the prestigious Best Overall App award at SRMIST App Fair 2025, competing against numerous innovative projects.',
                highlight: 'SRMIST App Fair 2025'
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: 'Competitive Excellence',
                description: 'Secured 3rd position among 3,000 teams at TechXcelerate 2025, showcasing strong product strategy and market analysis skills.',
                highlight: 'TechXcelerate 2025'
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: 'Leadership Impact',
                description: 'Led 40+ members as SQAC Club President, organizing workshops and hackathons that engaged 150+ participants in Agile methodologies.',
                highlight: '40+ Members Led'
              }
            ].map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 group"
              >
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl w-fit mb-4 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {highlight.description}
                </p>
                <div className="text-primary-500 dark:text-primary-400 font-semibold text-sm">
                  {highlight.highlight}
                </div>
              </motion.div>
            ))}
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
                Ready to Create Something Amazing?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Let&apos;s work together to build the next breakthrough project.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-500 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
              >
                Start a Project
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
