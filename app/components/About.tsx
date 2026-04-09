'use client';

import { motion } from 'framer-motion';
import Button from './Button';
import { Code2, Database, Server, Users, Download } from 'lucide-react';

export default function About() {
    const stats = [
        { label: 'Years Experience', value: '8+', icon: Code2 },
        { label: 'Companies', value: '7+', icon: Users },
        { label: 'Core Services Built', value: '10+', icon: Server },
        { label: 'Tech Stack', value: '20+', icon: Database },
    ];

    return (
        <div id="about" className="grid md:grid-cols-2 gap-12 md:gap-16 items-center py-12 md:py-20 px-6 md:px-8 max-w-6xl mx-auto">
            {/* Left: Bio */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
            >
                <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                    About Me
                </h3>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    Senior Software Engineer — Backend with <strong>8+ years of experience</strong> building and
                    maintaining high-traffic, production-grade systems. Currently serving as Technical Owner
                    of core services at <strong>PT. Global Urban Esensial (GUE)</strong>.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    My expertise spans microservice architectures, event-driven systems (Kafka, RabbitMQ),
                    AI integrations (GPT, Pinecone, Qdrant), and cloud infrastructure (GCP, Kubernetes, Docker).
                    I take ownership from system design all the way to production, and I enjoy mentoring
                    engineers and driving cross-team collaboration.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    I hold a <strong>Bachelor of Engineering in Informatics Engineering</strong> from
                    STMIK Dharma Negara (GPA: 3.35), and I&apos;m always learning — seeing every challenge
                    as a chance to improve system quality, performance, and maintainability.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Button
                        variant="primary"
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Projects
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
                </div>
            </motion.div>

            {/* Right: Stats */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-8"
            >
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            className="text-center p-8 rounded-2xl bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 border border-gray-200/50 hover:shadow-xl transition-all duration-300 group"
                            whileHover={{ y: -8, scale: 1.02 }}
                            transition={{ type: 'spring' }}
                        >
                            <div className="w-16 h-16 mx-auto mb-4 p-3 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 group-hover:scale-110 transition-transform duration-300">
                                <Icon className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-3xl md:text-4xl font-black text-foreground mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
