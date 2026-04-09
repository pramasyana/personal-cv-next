'use client';

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Cpu, Layers } from 'lucide-react';

const skills = [
    {
        category: 'Core Backend',
        icon: Code,
        items: ['Golang', 'Node.js', 'PHP', 'Python', 'TypeScript'],
    },
    {
        category: 'Architecture & Messaging',
        icon: Layers,
        items: ['Microservices', 'Kafka', 'RabbitMQ', 'gRPC', 'REST API', 'Event-Driven', 'System Design'],
    },
    {
        category: 'Storage & AI Databases',
        icon: Database,
        items: ['PostgreSQL', 'MongoDB', 'Redis', 'Pinecone', 'Qdrant', 'MySQL'],
    },
    {
        category: 'Cloud & Infrastructure',
        icon: Cloud,
        items: ['Docker', 'GCP', 'Kubernetes', 'Git / CI-CD', 'Linux', 'VPN / Network'],
    },
    {
        category: 'Web & AI Solutions',
        icon: Cpu,
        items: ['GPT / OpenAI', 'AI Agents', 'LLM Integration', 'Angular', 'Vue.js', 'Laravel', 'Codeigniter 3'],
    },
];

export default function Skills() {
    return (
        <div id="skills" className="py-12 md:py-20 px-6 md:px-8 max-w-7xl mx-auto">
            <motion.div
                className="text-center mb-12 md:mb-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent mb-6">
                    Tech Stack
                </h3>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    A comprehensive set of tools and technologies I use to build scalable, high-performance systems.
                </p>
            </motion.div>

            {/* Skills grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {skills.map((category, catIndex) => {
                    const Icon = category.icon;
                    return (
                        <motion.div
                            key={category.category}
                            className="p-6 md:p-8 rounded-3xl bg-white/60 dark:bg-black/40 border border-gray-100 dark:border-white/10 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-500 group"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h4 className="text-xl font-extrabold text-foreground leading-tight">
                                    {category.category}
                                </h4>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.items.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skill}
                                        className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 text-sm font-semibold text-gray-700 dark:text-gray-300 rounded-xl border border-gray-200/50 dark:border-white/5 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 cursor-default"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3, delay: 0.2 + (skillIndex * 0.05) }}
                                        whileHover={{ y: -3, scale: 1.05 }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

