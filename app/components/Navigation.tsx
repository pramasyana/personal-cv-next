'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import Button from './Button';

const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [visible, setVisible] = useState(false);

    // Show nav only after user has scrolled past hero
    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > window.innerHeight * 0.5);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // run once on mount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setDarkMode(document.documentElement.classList.contains('dark'));
        }
    }, []);

    const toggleDarkMode = () => {
        if (typeof window !== 'undefined') {
            if (darkMode) {
                document.documentElement.classList.remove('dark');
                localStorage.theme = 'light';
            } else {
                document.documentElement.classList.add('dark');
                localStorage.theme = 'dark';
            }
            setDarkMode(!darkMode);
        }
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.nav
                    className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-white/20"
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                    <div className="max-w-6xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            {/* Logo */}
                            <motion.a
                                href="#home"
                                className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                                whileHover={{ scale: 1.05 }}
                            >
                                RP
                            </motion.a>

                            {/* Desktop nav */}
                            <div className="hidden md:flex items-center gap-8">
                                {links.map((link) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        className="text-base font-medium text-foreground hover:text-blue-600 transition-colors relative group"
                                        whileHover={{ y: -2 }}
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
                                    </motion.a>
                                ))}
                                <Button variant="outline" className="ml-4" onClick={toggleDarkMode}>
                                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                                </Button>
                            </div>

                            {/* Mobile menu button */}
                            <motion.button
                                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => setIsOpen(!isOpen)}
                                whileTap={{ scale: 0.95 }}
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </motion.button>
                        </div>

                        {/* Mobile menu */}
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="md:hidden overflow-hidden border-t border-gray-200 dark:border-gray-800 mt-2"
                                >
                                    <div className="py-4 space-y-1">
                                        {links.map((link, index) => (
                                            <motion.a
                                                key={link.name}
                                                href={link.href}
                                                className="block py-3 px-4 text-base font-medium text-foreground hover:text-blue-600 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.25, delay: index * 0.07 }}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {link.name}
                                            </motion.a>
                                        ))}
                                        <Button variant="outline" className="w-full justify-center mt-2" onClick={toggleDarkMode}>
                                            {darkMode ? 'Light Mode' : 'Dark Mode'}
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}
