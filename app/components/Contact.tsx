'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import Section from './Section';

export default function Contact() {
    const contactMethods = [
        {
            icon: Mail,
            title: 'Email',
            value: 'ryanpramasyana@gmail.com',
            href: 'mailto:ryanpramasyana@gmail.com',
            color: 'from-blue-500 to-indigo-600',
            label: 'Send an email',
        },
        {
            icon: Phone,
            title: 'Phone / WhatsApp',
            value: '+62 858 8183 3805',
            href: 'https://wa.me/6285881833805',
            color: 'from-green-500 to-emerald-600',
            label: 'Chat on WhatsApp',
        },
        {
            icon: MapPin,
            title: 'Location',
            value: 'Bogor, Indonesia',
            href: 'https://www.google.com/maps/search/Bogor,+Indonesia',
            color: 'from-purple-500 to-pink-600',
            label: 'View on Maps',
        },
    ];

    return (
        <Section
            id="contact"
            title="Let's work together"
            subtitle="I'm currently open to new opportunities, freelance projects, or just a friendly chat about technology and system design."
            className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black"
        >
            <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6">
                    {contactMethods.map((method, index) => {
                        const Icon = method.icon;
                        return (
                            <motion.a
                                key={method.title}
                                href={method.href}
                                target={method.href.startsWith('http') ? '_blank' : undefined}
                                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="group relative p-8 rounded-3xl bg-white/50 dark:bg-black/50 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center gap-4 hover:-translate-y-2 overflow-hidden"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                {/* Background glow effect */}
                                <div className={`absolute -inset-24 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-5 blur-3xl transition-opacity duration-500`} />

                                <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                                
                                <div className="space-y-2 relative z-10">
                                    <h5 className="font-bold text-lg text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {method.title}
                                    </h5>
                                    <p className="text-sm font-medium text-muted-foreground break-all">
                                        {method.value}
                                    </p>
                                </div>

                                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    {method.label}
                                    <ExternalLink className="w-3 h-3" />
                                </div>
                            </motion.a>
                        );
                    })}
                </div>

                {/* Additional Call to Action */}
                <motion.div 
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p className="text-gray-500 dark:text-gray-500 text-sm italic">
                        &quot;The best way to predict the future is to create it.&quot;
                    </p>
                </motion.div>
            </div>
        </Section>
    );
}
