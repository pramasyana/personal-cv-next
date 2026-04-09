'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import Button from './Button';
import Section from './Section';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Message sent successfully! 🚀');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <Section
            id="contact"
            title="Let's work together"
            subtitle="Have a project in mind or want to discuss opportunities? Feel free to reach out — I'm always open to interesting conversations."
            className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black"
        >
            <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Left: Contact info */}
                <div className="space-y-5">
                    <motion.div
                        className="group p-6 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/30 hover:shadow-xl transition-all duration-300 flex items-start gap-4 hover:-translate-y-1"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h5 className="font-semibold text-foreground mb-1">Email</h5>
                            <a
                                href="mailto:ryanpramasyana@gmail.com"
                                className="text-base font-medium hover:text-blue-600 transition-colors"
                            >
                                ryanpramasyana@gmail.com
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="group p-6 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/30 hover:shadow-xl transition-all duration-300 flex items-start gap-4 hover:-translate-y-1"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h5 className="font-semibold text-foreground mb-1">Phone / WhatsApp</h5>
                            <a
                                href="tel:+6285881833805"
                                className="text-base font-medium hover:text-green-600 transition-colors"
                            >
                                +62 858 8183 3805
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="group p-6 rounded-2xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/30 hover:shadow-xl transition-all duration-300 flex items-start gap-4 hover:-translate-y-1"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h5 className="font-semibold text-foreground mb-1">Location</h5>
                            <p className="text-base font-medium">Bogor, Indonesia</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right: Contact form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 p-8 rounded-3xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/30 shadow-2xl"
                >
                    <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">
                            Name
                        </label>
                        <input
                            id="contact-name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your name"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>

                    <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">
                            Email
                        </label>
                        <input
                            id="contact-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="your@email.com"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>

                    <div>
                        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
                            Message
                        </label>
                        <textarea
                            id="contact-message"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Tell me about your project or opportunity..."
                            rows={5}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                        />
                    </div>

                    {status && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-green-600 dark:text-green-400 font-medium text-center"
                        >
                            {status}
                        </motion.p>
                    )}

                    <Button icon={Send} className="w-full">
                        Send Message
                    </Button>
                </form>
            </div>
        </Section>
    );
}
