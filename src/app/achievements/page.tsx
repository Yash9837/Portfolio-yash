'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, Trophy, Users, Target, Calendar, Star, ArrowRight } from 'lucide-react';
import { achievements } from '@/data/achievements';

const getAchievementIcon = (type: string) => {
  switch (type) {
    case 'award':
      return <Trophy className="h-5 w-5" />;
    case 'competition':
      return <Award className="h-5 w-5" />;
    case 'leadership':
      return <Users className="h-5 w-5" />;
    default:
      return <Star className="h-5 w-5" />;
  }
};

const getTypeStyles = (type: string) => {
  switch (type) {
    case 'award':
      return 'from-yellow-500 to-amber-500';
    case 'competition':
      return 'from-blue-500 to-indigo-500';
    case 'leadership':
      return 'from-purple-500 to-violet-500';
    default:
      return 'from-primary-500 to-primary-600';
  }
};

const getPositionBadge = (position?: string) => {
  if (!position) return null;

  const colors: Record<string, string> = {
    '1st': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    'Best': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    '3rd': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    '4th': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  };

  const colorClass = Object.entries(colors).find(([key]) => position.includes(key))?.[1]
    || 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
      {position}
    </span>
  );
};

export default function Achievements() {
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
              <Trophy className="h-3 w-3" />
              Recognition
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="gradient-text">Achievements</span> & Awards
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Milestones and recognitions that mark my journey in technology and leadership
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 card-hover group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${getTypeStyles(achievement.type)} text-white`}>
                    {getAchievementIcon(achievement.type)}
                  </div>
                  {getPositionBadge(achievement.position)}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
                  {achievement.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{achievement.date}</span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {achievement.description}
                </p>

                {/* Type Badge */}
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getTypeStyles(achievement.type)} text-white`}>
                  {getAchievementIcon(achievement.type)}
                  {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="badge badge-primary mb-4">Impact</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Key Highlights
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: <Star className="h-6 w-6 text-primary-500" />, title: 'Best Overall App', desc: 'ThriveUp at SRMIST App Fair 2025', stat: '1st Place' },
              { icon: <Target className="h-6 w-6 text-primary-500" />, title: 'TechXcelerate', desc: 'Among 3,000 teams at BITS Hyderabad', stat: '3rd Place' },
              { icon: <Users className="h-6 w-6 text-primary-500" />, title: 'SQAC President', desc: 'Leading 40+ members, hosted hackathons', stat: '150+ Participants' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-5 text-center card-hover"
              >
                <div className="p-3 w-fit mx-auto bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl mb-3">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{item.desc}</p>
                <span className="text-primary-500 font-semibold text-sm">{item.stat}</span>
              </motion.div>
            ))}
          </div>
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
                Let&apos;s Create Something Amazing
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Work with an award-winning developer to build your next project
              </p>
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary inline-flex"
                >
                  Start a Project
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
