'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Smartphone, Monitor, Code, Calendar, Sparkles } from 'lucide-react';
import { projects } from '@/data/projects';

export default function ProjectDetail() {
    const params = useParams();
    const router = useRouter();
    const projectId = params.id as string;

    const project = projects.find(p => p.id === projectId);

    if (!project) {
        return (
            <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Project Not Found</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">The project you're looking for doesn't exist.</p>
                    <Link href="/projects" className="btn-primary">
                        View All Projects
                    </Link>
                </div>
            </div>
        );
    }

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
                return 'Download on App Store';
            case 'live':
                return 'View Live Demo';
            case 'github':
                return 'View Source Code';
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
        <div className="min-h-screen bg-gradient-hero">
            {/* Hero Section with Project Image */}
            <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500" />
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => router.back()}
                    className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm font-medium">Back</span>
                </motion.button>

                {/* Featured Badge */}
                {project.featured && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-6 right-6"
                    >
                        <span className="flex items-center gap-1.5 px-4 py-2 bg-primary-500 text-white text-sm font-semibold rounded-full">
                            <Sparkles className="h-4 w-4" />
                            Featured Project
                        </span>
                    </motion.div>
                )}

                {/* Title on Image */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                            {project.title}
                        </h1>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 5).map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-sm rounded-full border border-white/20"
                                >
                                    {tech}
                                </span>
                            ))}
                            {project.technologies.length > 5 && (
                                <span className="px-3 py-1 bg-primary-500/50 backdrop-blur-md text-white text-sm rounded-full">
                                    +{project.technologies.length - 5} more
                                </span>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Project Links - Primary CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap gap-4 mb-12"
                    >
                        {Object.entries(project.links).map(([linkType, url]) => (
                            url && (
                                <motion.a
                                    key={linkType}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`flex items-center gap-3 px-6 py-3.5 rounded-xl text-white font-medium transition-all shadow-lg ${getLinkColor(linkType)}`}
                                >
                                    {getLinkIcon(linkType)}
                                    {getLinkLabel(linkType)}
                                </motion.a>
                            )
                        ))}
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
                    >
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <span className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                                📋
                            </span>
                            About This Project
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                            {project.description}
                        </p>
                    </motion.div>

                    {/* Technologies */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card rounded-2xl p-6 md:p-8 mb-8"
                    >
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <span className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                                <Code className="h-5 w-5 text-primary-500" />
                            </span>
                            Technologies & Tools
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech, index) => (
                                <motion.span
                                    key={tech}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 + index * 0.05 }}
                                    className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium border border-gray-200 dark:border-gray-700"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* All Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card rounded-2xl p-6 md:p-8"
                    >
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <span className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                                🔗
                            </span>
                            Project Links
                        </h2>
                        <div className="space-y-3">
                            {Object.entries(project.links).map(([linkType, url]) => (
                                url && (
                                    <a
                                        key={linkType}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                                    >
                                        <div className={`p-3 rounded-xl text-white ${getLinkColor(linkType)}`}>
                                            {getLinkIcon(linkType)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900 dark:text-white">
                                                {getLinkLabel(linkType)}
                                            </div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-md">
                                                {url}
                                            </div>
                                        </div>
                                        <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                                    </a>
                                )
                            ))}
                        </div>
                    </motion.div>

                    {/* Navigation to Other Projects */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-12 text-center"
                    >
                        <Link href="/projects">
                            <motion.div
                                whileHover={{ scale: 1.03, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-secondary inline-flex"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                View All Projects
                            </motion.div>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
