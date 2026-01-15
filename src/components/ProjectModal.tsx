'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ExternalLink, Github, Smartphone, Monitor, Calendar, Code } from 'lucide-react';
import { Project } from '@/types';

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    if (!project) return null;

    const getLinkIcon = (linkType: string) => {
        switch (linkType) {
            case 'appStore':
                return <Smartphone className="h-5 w-5" />;
            case 'live':
                return <Monitor className="h-5 w-5" />;
            case 'github':
                return <Github className="h-5 w-5" />;
            default:
                return <ExternalLink className="h-5 w-5" />;
        }
    };

    const getLinkLabel = (linkType: string) => {
        switch (linkType) {
            case 'appStore':
                return 'App Store';
            case 'live':
                return 'Live Demo';
            case 'github':
                return 'View Code';
            default:
                return 'View';
        }
    };

    const getLinkColor = (linkType: string) => {
        switch (linkType) {
            case 'appStore':
                return 'bg-blue-500 hover:bg-blue-600';
            case 'live':
                return 'bg-green-500 hover:bg-green-600';
            case 'github':
                return 'bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600';
            default:
                return 'bg-primary-500 hover:bg-primary-600';
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-4 md:inset-10 lg:inset-20 z-50 overflow-hidden"
                    >
                        <div className="h-full w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                            {/* Header with Image */}
                            <div className="relative h-48 md:h-64 lg:h-80 flex-shrink-0">
                                {project.image ? (
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500" />
                                )}

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30 transition-all"
                                >
                                    <X className="h-5 w-5" />
                                </button>

                                {/* Featured Badge */}
                                {project.featured && (
                                    <div className="absolute top-4 left-4">
                                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-500 text-white text-xs font-semibold rounded-full">
                                            ⭐ Featured Project
                                        </span>
                                    </div>
                                )}

                                {/* Title on Image */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
                                        {project.title}
                                    </h2>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-6 md:p-8">
                                <div className="max-w-4xl mx-auto space-y-8">
                                    {/* Description */}
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                            <span className="p-1.5 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                                                📋
                                            </span>
                                            About This Project
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Technologies */}
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                            <span className="p-1.5 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                                                <Code className="h-4 w-4 text-primary-500" />
                                            </span>
                                            Technologies Used
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-lg font-medium border border-gray-200 dark:border-gray-700"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Links */}
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                            <span className="p-1.5 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                                                🔗
                                            </span>
                                            Project Links
                                        </h3>
                                        <div className="flex flex-wrap gap-3">
                                            {Object.entries(project.links).map(([linkType, url]) => (
                                                url && (
                                                    <motion.a
                                                        key={linkType}
                                                        href={url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{ scale: 1.03, y: -2 }}
                                                        whileTap={{ scale: 0.98 }}
                                                        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-white font-medium transition-all shadow-lg ${getLinkColor(linkType)}`}
                                                    >
                                                        {getLinkIcon(linkType)}
                                                        {getLinkLabel(linkType)}
                                                    </motion.a>
                                                )
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex-shrink-0 border-t border-gray-200 dark:border-gray-800 p-4 md:p-6 bg-gray-50 dark:bg-gray-800/50">
                                <div className="max-w-4xl mx-auto flex justify-between items-center">
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Click outside or press ESC to close
                                    </p>
                                    <button
                                        onClick={onClose}
                                        className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
