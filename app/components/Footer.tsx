'use client';

import { motion } from 'framer-motion';
import { Code2, Link2, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <motion.footer
            className="bg-gradient-to-t from-black to-gray-900 text-white py-16 px-8 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="absolute inset-0 bg-grid-white/[0.03]" />
            <div className="max-w-6xl mx-auto text-center relative z-10">
                {/* Social links */}
                <div className="flex justify-center gap-6 mb-12">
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
                    <motion.a
                        href="mailto:ryanpramasyana@gmail.com"
                        className="group p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-xl"
                        whileHover={{ y: -4, scale: 1.08 }}
                        whileTap={{ scale: 0.96 }}
                        title="Email"
                    >
                        <Mail className="w-7 h-7 text-white group-hover:text-pink-400 transition-colors" />
                    </motion.a>
                </div>

                {/* Info */}
                <div className="space-y-3">
                    <p className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                        Ryan Pramasyana
                    </p>
                    <p className="text-base text-gray-400">
                        Senior Software Engineer — Backend · Bogor, Indonesia
                    </p>
                    <p className="text-sm text-gray-400">
                        <a href="mailto:ryanpramasyana@gmail.com" className="hover:text-white transition-colors">
                            ryanpramasyana@gmail.com
                        </a>
                        {' '}·{' '}
                        <a href="tel:+6285881833805" className="hover:text-white transition-colors">
                            +62 858 8183 3805
                        </a>
                    </p>
                    <p className="text-sm text-gray-600 pt-4">
                        © {new Date().getFullYear()} Ryan Pramasyana. All rights reserved.
                    </p>
                </div>
            </div>
        </motion.footer>
    );
}
