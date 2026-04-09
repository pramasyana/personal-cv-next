'use client';

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Cpu, Layers } from 'lucide-react';

const skills = [
    {
        category: 'Languages',
        icon: Code,
        items: [
            { name: 'Golang', level: 95, color: 'from-cyan-400 to-teal-500' },
            { name: 'PHP', level: 90, color: 'from-indigo-500 to-purple-600' },
            { name: 'Node.js', level: 85, color: 'from-green-500 to-emerald-600' },
            { name: 'Python', level: 75, color: 'from-yellow-400 to-amber-500' },
            { name: 'TypeScript', level: 80, color: 'from-blue-500 to-blue-600' },
        ],
    },
    {
        category: 'Backend & Messaging',
        icon: Layers,
        items: [
            { name: 'Microservices', level: 95, color: 'from-blue-500 to-indigo-600' },
            { name: 'Kafka', level: 85, color: 'from-orange-500 to-red-500' },
            { name: 'RabbitMQ', level: 80, color: 'from-orange-400 to-orange-600' },
            { name: 'gRPC', level: 80, color: 'from-slate-500 to-gray-600' },
            { name: 'REST API', level: 95, color: 'from-green-400 to-emerald-500' },
            { name: 'Krakend API GW', level: 75, color: 'from-purple-500 to-indigo-600' },
        ],
    },
    {
        category: 'Database & Storage',
        icon: Database,
        items: [
            { name: 'PostgreSQL', level: 90, color: 'from-blue-600 to-blue-700' },
            { name: 'MongoDB', level: 85, color: 'from-green-500 to-green-700' },
            { name: 'Redis', level: 85, color: 'from-red-500 to-red-600' },
            { name: 'Pinecone', level: 75, color: 'from-violet-500 to-purple-600' },
            { name: 'Qdrant', level: 70, color: 'from-pink-500 to-rose-500' },
        ],
    },
    {
        category: 'Cloud & DevOps',
        icon: Cloud,
        items: [
            { name: 'Docker', level: 90, color: 'from-blue-400 to-cyan-500' },
            { name: 'GCP', level: 80, color: 'from-blue-500 to-green-500' },
            { name: 'Kubernetes', level: 75, color: 'from-blue-600 to-indigo-500' },
            { name: 'Git / CI-CD', level: 90, color: 'from-gray-600 to-gray-700' },
        ],
    },
    {
        category: 'AI & Others',
        icon: Cpu,
        items: [
            { name: 'GPT / OpenAI', level: 80, color: 'from-emerald-500 to-teal-600' },
            { name: 'Angular', level: 75, color: 'from-red-500 to-rose-600' },
            { name: 'Vue.js', level: 70, color: 'from-green-400 to-emerald-500' },
            { name: 'Laravel / Lumen', level: 85, color: 'from-red-600 to-rose-500' },
            { name: 'Codeigniter 3', level: 90, color: 'from-orange-500 to-amber-600' },
        ],
    },
];

export default function Skills() {
    return (
        <div id="skills" className="py-20 px-8 max-w-7xl mx-auto">
            <motion.div
                className="text-center mb-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent mb-6">
                    Tech Stack
                </h3>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Languages, frameworks, and tools I use to build production-grade systems
                </p>
            </motion.div>

            {/* Skills grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {skills.map((category, catIndex) => {
                    const Icon = category.icon;
                    return (
                        <motion.div
                            key={category.category}
                            className="space-y-5 p-6 rounded-2xl bg-white/60 dark:bg-black/40 border border-gray-100 dark:border-white/10 backdrop-blur-sm shadow-lg"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: catIndex * 0.08 }}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <h4 className="text-lg font-bold text-foreground">
                                    {category.category}
                                </h4>
                            </div>

                            {category.items.map((skill, skillIndex) => (
                                <motion.div
                                    key={skill.name}
                                    className="group"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: skillIndex * 0.06 }}
                                >
                                    <div className="flex justify-between items-center mb-1.5">
                                        <span className="font-medium text-sm text-foreground">{skill.name}</span>
                                        <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2 dark:bg-gray-800">
                                        <motion.div
                                            className={`h-full rounded-full bg-gradient-to-r ${skill.color} shadow-sm`}
                                            animate={{ width: `${skill.level}%` }}
                                            initial={{ width: 0 }}
                                            transition={{ duration: 1.2, delay: 0.3 + skillIndex * 0.05 }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
