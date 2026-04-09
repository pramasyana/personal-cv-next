'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Button from './Button';
import { Mail, Download, Code2, Link2, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
    const [showArrow, setShowArrow] = useState(true);

    useEffect(() => {
        const handleScroll = () => setShowArrow(window.scrollY < 80);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div id="home" className="min-h-screen flex items-center justify-center px-6 py-20 w-full relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-black dark:to-gray-900" />

            {/* Decorative blobs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT — Photo */}
                <motion.div
                    className="flex justify-center md:justify-start"
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="relative">
                        {/* Glow ring */}
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 opacity-60 blur-md" />
                        <motion.div
                            className="relative w-64 md:w-72 lg:w-80 rounded-3xl overflow-hidden border-4 border-white/50 dark:border-white/10 shadow-2xl"
                            style={{ aspectRatio: '714 / 1110' }}
                            whileHover={{ scale: 1.02, rotate: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                            <Image
                                src="/ryanpramasyana.jpeg"
                                alt="Ryan Pramasyana — Senior Software Engineer"
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        </motion.div>

                        {/* Floating badge */}
                        <motion.div
                            className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl px-4 py-2 shadow-xl flex items-center gap-2"
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.9 }}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Open to work</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* RIGHT — Info */}
                <motion.div
                    className="flex flex-col gap-5 text-left"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.span
                        className="text-blue-600 dark:text-blue-400 font-semibold tracking-widest text-sm uppercase"
                        variants={itemVariants}
                    >
                        👋 Hello, I&apos;m
                    </motion.span>

                    <motion.h1
                        className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-700 dark:from-white dark:via-blue-300 dark:to-indigo-300 bg-clip-text text-transparent leading-tight"
                        variants={itemVariants}
                    >
                        Ryan<br />Pramasyana
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-semibold text-muted-foreground"
                        variants={itemVariants}
                    >
                        Senior Software Engineer
                        <span className="block text-base md:text-lg font-normal text-gray-500 dark:text-gray-400 mt-1">
                            Backend · System Design · Distributed Systems
                        </span>
                    </motion.p>

                    <motion.p
                        className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl"
                        variants={itemVariants}
                    >
                        8+ years building high-traffic, production-grade systems using{' '}
                        <span className="font-semibold text-gray-800 dark:text-gray-200">Golang</span>,{' '}
                        <span className="font-semibold text-gray-800 dark:text-gray-200">microservices</span>, and{' '}
                        <span className="font-semibold text-gray-800 dark:text-gray-200">event-driven architectures</span>.
                        Currently at GUE as Technical Owner for core services — from AI integrations
                        (ChatCommerce, Automark) to gamification platforms and microsite builders.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400"
                        variants={itemVariants}
                    >
                        <span className="flex items-center gap-1.5">
                            <span>📍</span> Bogor, Indonesia
                        </span>
                        <a
                            href="mailto:ryanpramasyana@gmail.com"
                            className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            ryanpramasyana@gmail.com
                        </a>
                    </motion.div>

                    <motion.div className="flex flex-wrap gap-3 pt-2" variants={itemVariants}>
                        <Button
                            variant="primary"
                            icon={Mail}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get In Touch
                        </Button>
                        <Button
                            variant="secondary"
                            icon={Download}
                            onClick={() => {
                                const link = document.createElement('a');
                                link.href = '/CV. RYAN PRAMASYANA.pdf';
                                link.download = 'CV_RYAN_PRAMASYANA.pdf';
                                link.click();
                            }}
                        >
                            Download CV
                        </Button>
                    </motion.div>

                    <motion.div className="flex flex-wrap gap-3 pt-1" variants={itemVariants}>
                        <motion.a
                            href="https://github.com/pramasyana"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-xl"
                            whileHover={{ y: -4, scale: 1.08 }}
                            whileTap={{ scale: 0.96 }}
                            title="GitHub"
                        >
                            <Code2 className="w-7 h-7 text-white group-hover:text-blue-400 transition-colors" />
                        </motion.a>
                        <motion.a
                            href="https://www.linkedin.com/in/ryan-pramasyana-843b7116b/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-xl"
                            whileHover={{ y: -4, scale: 1.08 }}
                            whileTap={{ scale: 0.96 }}
                            title="LinkedIn"
                        >
                            <Link2 className="w-7 h-7 text-white group-hover:text-blue-400 transition-colors" />
                        </motion.a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll-down arrow — fixed bottom center, disappears after scroll */}
            <AnimatePresence>
                {showArrow && (
                    <motion.button
                        onClick={scrollToAbout}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5 text-gray-400 dark:text-gray-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors group"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.4, delay: 1.5 }}
                        aria-label="Scroll to content"
                    >
                        <span className="text-xs font-medium tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                            Scroll
                        </span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                            className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center backdrop-blur-sm"
                        >
                            <ChevronDown className="w-5 h-5" />
                        </motion.div>
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
