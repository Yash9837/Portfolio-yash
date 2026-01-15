'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Monitor, Search, Sparkles, Folder, Code } from 'lucide-react';
import { projects } from '@/data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const allTechnologies = Array.from(
    new Set(projects.flatMap(project => project.technologies))
  ).sort();

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.technologies.includes(filter);
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getLinkIcon = (linkType: string) => {
    switch (linkType) {
      case 'appStore':
        return <Smartphone className="h-4 w-4" />;
      case 'live':
        return <Monitor className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      default:
        return <ExternalLink className="h-4 w-4" />;
    }
  };

  const getLinkLabel = (linkType: string) => {
    switch (linkType) {
      case 'appStore':
        return 'App Store';
      case 'live':
        return 'Live Demo';
      case 'github':
        return 'GitHub';
      default:
        return 'View';
    }
  };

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
              <Folder className="h-3 w-3" />
              Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              A collection of projects showcasing my skills in full-stack development, iOS apps, and innovative solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-5"
          >
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Technology Filter */}
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'all'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                >
                  All
                </button>
                {['Swift', 'React', 'Node.js', 'Firebase'].map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setFilter(tech)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === tech
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${filter}-${searchTerm}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {filteredProjects.map((project, index) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 h-full"
                  >
                    {/* Project Image with Overlay */}
                    <div className="h-56 relative overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="h-full bg-gradient-to-br from-primary-500 to-accent-500" />
                      )}

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-500" />

                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                            <Sparkles className="h-3 w-3" />
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Links in Corner */}
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        {Object.entries(project.links).map(([linkType, url]) => (
                          url && (
                            <motion.a
                              key={linkType}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              whileHover={{ scale: 1.1 }}
                              className="p-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30 transition-all"
                            >
                              {getLinkIcon(linkType)}
                            </motion.a>
                          )
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h3>

                      <p className="text-white/80 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-1 text-xs font-medium rounded-lg backdrop-blur-md border border-white/10 ${filter === tech
                              ? 'bg-primary-500/60 text-white'
                              : 'bg-white/15 text-white'
                              }`}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-primary-500/40 text-white">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                      <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[200%] transition-all duration-1000 ease-out" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-600 dark:text-gray-300 mb-2">
                No projects found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Try adjusting your search or filter criteria
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Projects', value: projects.length, icon: '📁' },
              { label: 'Featured', value: projects.filter(p => p.featured).length, icon: '⭐' },
              { label: 'Technologies', value: allTechnologies.length, icon: '⚡' },
              { label: 'App Store Apps', value: projects.filter(p => p.links.appStore).length, icon: '📱' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-5 text-center card-hover"
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-xs font-medium">
                  {stat.label}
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
            className="text-center mb-10"
          >
            <span className="badge badge-primary mb-4">Coding Profiles</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Developer Profiles
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-sm">
              Check out my coding activity and contributions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* GitHub */}
            <motion.a
              href="https://github.com/Yash9837"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-2xl p-5 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-gray-900 dark:bg-white">
                  <Github className="h-5 w-5 text-white dark:text-gray-900" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">GitHub</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">@Yash9837</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">48+</div>
                  <div className="text-xs text-gray-500">Repos</div>
                </div>
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">500+</div>
                  <div className="text-xs text-gray-500">Commits</div>
                </div>
              </div>
            </motion.a>

            {/* LeetCode */}
            <motion.a
              href="https://leetcode.com/u/Guptayas9837/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-2xl p-5 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[#FFA116]">
                  <Code className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">LeetCode</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">@Guptayas9837</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold text-[#FFA116]">DSA</div>
                  <div className="text-xs text-gray-500">Practice</div>
                </div>
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">Active</div>
                  <div className="text-xs text-gray-500">Status</div>
                </div>
              </div>
            </motion.a>

            {/* Codolio */}
            <motion.a
              href="https://codolio.com/profile/yash9837"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-2xl p-5 card-hover group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Codolio</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">@yash9837</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold gradient-text">Dev</div>
                  <div className="text-xs text-gray-500">Portfolio</div>
                </div>
                <div className="flex-1 text-center p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">View</div>
                  <div className="text-xs text-gray-500">Profile</div>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
}
