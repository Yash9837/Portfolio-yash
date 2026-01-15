'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '@/data/personal';

const footerLinks = {
    navigation: [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Experience', href: '/experience' },
        { name: 'Projects', href: '/projects' },
    ],
    more: [
        { name: 'Achievements', href: '/achievements' },
        { name: 'Certifications', href: '/certifications' },
        { name: 'Contact', href: '/contact' },
    ],
};

const workedWith = [
    { name: 'Infosys', type: 'Internship' },
    { name: 'SRMIST', type: 'iOS Center' },
    { name: 'Niramaya HealthTech', type: 'Development' },
    { name: 'Medyaan', type: 'Project' },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative border-t border-gray-200/50 dark:border-gray-800/50">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50/50 to-transparent dark:from-gray-900/50 pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Worked With Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
                        TRUSTED BY & WORKED WITH
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                        {workedWith.map((company, index) => (
                            <motion.div
                                key={company.name}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 group-hover:text-primary-500 transition-colors">
                                    {company.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-500">
                                    {company.type}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent mb-12" />

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link href="/" className="inline-block mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-glow">
                                    <span className="text-white font-bold text-lg">
                                        {personalInfo.name.split(' ').map(name => name[0]).join('')}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                        {personalInfo.name}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {personalInfo.title}
                                    </p>
                                </div>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
                            Building products that matter. Available for internships, freelance projects, and exciting opportunities.
                        </p>
                        <div className="flex gap-3">
                            <motion.a
                                whileHover={{ scale: 1.1, y: -2 }}
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors group"
                            >
                                <Github className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.1, y: -2 }}
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors group"
                            >
                                <Linkedin className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.1, y: -2 }}
                                href={`mailto:${personalInfo.email}`}
                                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors group"
                            >
                                <Mail className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" />
                            </motion.a>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">
                            Navigation
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.navigation.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* More Links */}
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">
                            More
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.more.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 space-y-2">
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>{personalInfo.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <Phone className="h-3.5 w-3.5" />
                                <span>{personalInfo.phone}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-200/50 dark:border-gray-800/50">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            © {currentYear} {personalInfo.name}. All rights reserved.
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            Built with <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" /> using Next.js & Tailwind
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
