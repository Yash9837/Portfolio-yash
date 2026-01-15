'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Download, Mail, Github, Linkedin, MapPin, Sparkles, ExternalLink, Apple, Building2, Code } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';

const roles = [
  'Full-Stack Developer',
  'iOS Developer',
  'UI/UX Designer',
  'Product Manager',
  'Tech Innovator'
];

const heroImages = [
  '/images/Mypictures/e76ef161-9787-41ad-aa25-508b351de45f.JPG',
  '/images/Mypictures/IMG_5319.JPG',
  '/images/Mypictures/IMG_0817.jpg',
];

const techStack = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Swift', color: '#F05138' },
  { name: 'Node.js', color: '#339933' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Firebase', color: '#FFCA28' },
  { name: 'MongoDB', color: '#47A248' },
];

const credibilityItems = [
  { icon: Building2, label: 'Infosys', sublabel: 'iOS Intern' },
  { icon: Apple, label: 'App Store', sublabel: 'Published App' },
  { icon: Sparkles, label: '15+', sublabel: 'Technologies' },
];

export default function Home() {
  const [currentRole, setCurrentRole] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const roleInterval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => {
      clearInterval(roleInterval);
      clearInterval(imageInterval);
    };
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resumeyashguptaios.pdf';
    link.download = 'Yash_Gupta_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToAbout = () => {
    document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-hero">
        {/* Animated Gradient Orbs */}
        <div className="gradient-orb gradient-orb-1" />
        <div className="gradient-orb gradient-orb-2" />
        <div className="gradient-orb gradient-orb-3" />

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -30 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 text-center lg:text-left order-2 lg:order-1"
            >
              {/* Available Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex justify-center lg:justify-start"
              >
                <span className="badge badge-success">
                  🚀 Open for Freelance, Projects & Internships
                </span>
              </motion.div>

              {/* Greeting & Name */}
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-lg text-gray-600 dark:text-gray-400 font-medium mb-3"
                >
                  Hello, I&apos;m
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
                >
                  <span className="gradient-text">{personalInfo.name}</span>
                </motion.h1>
              </div>

              {/* Animated Role */}
              <div className="h-12 md:h-14">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole}
                    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                    transition={{ duration: 0.4 }}
                    className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300"
                  >
                    {roles[currentRole]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Building <span className="text-primary-500 font-medium">products that matter</span>.
                Freelance developer & engineering student ready to work on your next project or internship.
              </motion.p>

              {/* Credibility Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3"
              >
                {credibilityItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <item.icon className="h-4 w-4 text-primary-500" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900 dark:text-white text-xs">{item.label}</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400">{item.sublabel}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadResume}
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </motion.button>

                <Link href="/contact">
                  <motion.div
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary"
                  >
                    <Mail className="h-4 w-4" />
                    Let&apos;s Connect
                  </motion.div>
                </Link>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="flex justify-center lg:justify-start gap-3 pt-2"
              >
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-500/50 transition-all group"
                >
                  <Github className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-500/50 transition-all group"
                >
                  <Linkedin className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" />
                </motion.a>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 ml-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{personalInfo.location}</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Professional Photo Display */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center order-1 lg:order-2"
            >
              <div className="relative">
                {/* Main Photo Frame */}
                <div className="relative">
                  {/* Outer Glow Ring */}
                  <div className="absolute -inset-1.5 bg-gradient-to-br from-primary-500 via-accent-500 to-primary-600 rounded-3xl opacity-30 blur-md" />

                  {/* Photo Container */}
                  <motion.div
                    className="relative w-72 h-[400px] sm:w-80 sm:h-[450px] lg:w-[360px] lg:h-[480px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-1 shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Inner Photo */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentImage}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={heroImages[currentImage]}
                            alt="Yash Gupta"
                            fill
                            className="object-cover"
                            priority
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Subtle Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
                    </div>
                  </motion.div>
                </div>

                {/* Image Indicators */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setCurrentImage(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${currentImage === idx
                        ? 'bg-primary-500 w-6'
                        : 'bg-gray-300 dark:bg-gray-600 w-1.5 hover:bg-gray-400'
                        }`}
                      whileHover={{ scale: 1.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            onClick={scrollToAbout}
            className="p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all group"
          >
            <ArrowDown className="h-4 w-4 text-gray-500 group-hover:text-primary-500 transition-colors" />
          </motion.button>
        </motion.div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-6 md:gap-10"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Tech I Work With:</span>
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                className="tech-tag cursor-default"
              >
                {tech.name}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section id="about-section" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="badge badge-primary mb-4">Overview</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              A Snapshot of My Journey
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Building impactful applications with modern technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: 'Projects Built', value: '10+', icon: '🚀', desc: 'Full-stack & iOS' },
              { label: 'Technologies', value: '15+', icon: '⚡', desc: 'Modern stack' },
              { label: 'Experience', value: '2+', icon: '💼', desc: 'Years building' },
              { label: 'CGPA', value: personalInfo.education.cgpa, icon: '🎓', desc: 'Academic score' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-6 text-center card-hover"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-900 dark:text-white font-medium text-sm">
                  {stat.label}
                </div>
                <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 dark:via-primary-900/10 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="badge badge-primary mb-4">Portfolio</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Impactful work that showcases my skills and passion
            </p>
          </motion.div>

          {/* Bento-style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.filter(project => project.featured).map((project, index) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative rounded-3xl overflow-hidden cursor-pointer h-full"
                >
                  {/* Card Background with Image */}
                  <div className={`relative ${index === 0 ? 'h-[400px] md:h-[500px]' : 'h-[280px]'} overflow-hidden`}>
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500" />
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 group-hover:from-black/90 group-hover:via-black/50 transition-all duration-500" />

                    {/* Decorative Blur */}
                    <div className="absolute inset-0 backdrop-blur-[1px] group-hover:backdrop-blur-0 transition-all duration-500" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    {/* Featured Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="absolute top-4 left-4"
                    >
                      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    </motion.div>

                    {/* Links */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {project.links.github && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(project.links.github, '_blank');
                          }}
                          className="p-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <Github className="h-4 w-4" />
                        </button>
                      )}
                      {(project.links.live || project.links.appStore) && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(project.links.live || project.links.appStore, '_blank');
                          }}
                          className="p-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {/* Project Info */}
                    <div className="space-y-3">
                      <h3 className={`font-bold text-white ${index === 0 ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                        {project.title}
                      </h3>

                      <p className={`text-white/80 ${index === 0 ? 'text-base line-clamp-3' : 'text-sm line-clamp-2'}`}>
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.technologies.slice(0, index === 0 ? 5 : 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-white/15 backdrop-blur-md text-white text-xs rounded-lg font-medium border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > (index === 0 ? 5 : 3) && (
                          <span className="px-2.5 py-1 bg-primary-500/40 backdrop-blur-md text-white text-xs rounded-lg font-medium">
                            +{project.technologies.length - (index === 0 ? 5 : 3)} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Shine Effect on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:left-[200%] transition-all duration-1000 ease-out" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/projects">
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary inline-flex"
              >
                View All Projects
                <ExternalLink className="h-4 w-4" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Developer Profiles */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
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

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Let&apos;s Build Something Amazing
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">
                Looking for an intern or freelance developer? I&apos;m available for exciting projects and opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <motion.div
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary"
                  >
                    <Mail className="h-5 w-5" />
                    Get In Touch
                  </motion.div>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadResume}
                  className="btn-secondary"
                >
                  <Download className="h-5 w-5" />
                  Download Resume
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
