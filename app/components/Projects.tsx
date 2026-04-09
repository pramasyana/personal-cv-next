'use client';

import { motion } from 'framer-motion';
import Button from './Button';
import { ExternalLink, Code2 } from 'lucide-react';

type Project = {
    title: string;
    description: string;
    tech: string[];
    category: string;
    live: string | null;
    github: string | null;
};

const projects: Project[] = [
    // GUE — Internal / AI
    {
        title: 'GueBuilder — Microsite Builder',
        description: 'No-code microsite builder platform enabling non-technical teams to create and publish landing pages without engineering dependency. Resulted in significant cost savings and faster time-to-market.',
        tech: ['Golang', 'Microservices', 'PostgreSQL', 'Redis', 'Docker', 'GCP'],
        category: 'Internal Platform',
        live: null,
        github: null,
    },
    {
        title: 'GueTalent — Recruitment Gamification',
        description: 'Built from scratch — a gamification-based recruitment platform with scoring systems, leaderboards, challenge flows, and automated candidate evaluation workflows.',
        tech: ['Golang', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'GCP'],
        category: 'Internal Platform',
        live: null,
        github: null,
    },
    {
        title: 'LMS — Learning Management System',
        description: 'Internal Learning Management System for employee training, onboarding, and knowledge management. Supports course creation, progress tracking, and reporting.',
        tech: ['Golang', 'PostgreSQL', 'Redis', 'Docker', 'GCP'],
        category: 'Internal Platform',
        live: null,
        github: null,
    },
    {
        title: 'ChatCommerce — AI WhatsApp Commerce',
        description: 'WhatsApp-based AI commerce system integrating GPT, Pinecone, and Qdrant. Enables automated product recommendations, order queries, and customer support entirely via chat.',
        tech: ['Golang', 'GPT / OpenAI', 'Pinecone', 'Qdrant', 'WhatsApp API', 'RabbitMQ'],
        category: 'AI Integration',
        live: null,
        github: null,
    },
    {
        title: 'Automark — AI Auto-Marketing',
        description: 'AI-powered automated marketing system that sends contextual, personalised WhatsApp messages to customers at scale using LLMs and event-driven triggers.',
        tech: ['Golang', 'GPT / OpenAI', 'RabbitMQ', 'WhatsApp API', 'PostgreSQL'],
        category: 'AI Integration',
        live: null,
        github: null,
    },
    // Bhinneka
    {
        title: 'Digital Product Service — Bhinneka',
        description: 'Core microservice handling digital product catalog, inventory, and product data management for Bhinneka.com — one of Indonesia\'s largest e-commerce platforms.',
        tech: ['Golang', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
        category: 'E-Commerce',
        live: 'https://www.bhinneka.com',
        github: null,
    },
    {
        title: 'User & Activity Service — Bhinneka',
        description: 'User management and activity tracking microservices for Bhinneka.com. Increased unit test coverage from 0% to 67.5% and significantly reduced code smells through systematic refactoring.',
        tech: ['Golang', 'PHP (Lumen)', 'PostgreSQL', 'Redis', 'Docker'],
        category: 'E-Commerce',
        live: 'https://www.bhinneka.com',
        github: null,
    },
    // Super Pembayaran
    {
        title: 'Super Pembayaran — Payment Platform',
        description: 'Full-stack payment platform with third-party payment gateway integrations and an Android mobile application. Worked remotely as full-stack developer.',
        tech: ['PHP', 'Node.js', 'MySQL', 'Android (Java)', 'REST API'],
        category: 'FinTech',
        live: null,
        github: null,
    },
    // Rental Spesialis
    {
        title: 'Rentist Application',
        description: 'Comprehensive rental management system for tracking assets, managing bookings, and handling customer data for PT. Rental Spesialis Indonesia.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap', 'JavaScript'],
        category: 'Business App',
        live: null,
        github: null,
    },
    {
        title: 'BringkadRent — Vehicle Rental Platform',
        description: 'Online vehicle rental platform covering booking flows, fleet availability management, and payment processing built for PT. Rental Spesialis Indonesia.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap', 'JavaScript'],
        category: 'Business App',
        live: null,
        github: null,
    },
    // Go Online Solusi
    {
        title: 'Avia Tour — Travel Booking',
        description: 'Tourism and travel booking web application for PT. Go Online Solusi. Implemented responsive UI components and integrated with backend travel APIs.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP'],
        category: 'Travel & Tourism',
        live: null,
        github: null,
    },
    // CV. IDS / Government
    {
        title: 'DPMD Kabupaten Bogor',
        description: 'Official government portal for the Village and Community Empowerment Department (DPMD) of Bogor Regency. Handles public information, policy documents, and community programs.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap'],
        category: 'Government',
        live: 'https://dpmd.bogorkab.go.id/',
        github: null,
    },
    {
        title: 'Pilkades Kabupaten Bogor',
        description: 'Digital platform for managing Village Head Elections (Pilkades) in Bogor Regency. Supports candidate registration, voting management, and result reporting.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap'],
        category: 'Government',
        live: null,
        github: null,
    },
    {
        title: 'Samisade — Satu Milyar Satu Desa',
        description: 'Government digital platform for the "One Billion One Village" (Satu Milyar Satu Desa) program. Manages fund distribution tracking and village development monitoring for hundreds of villages in Bogor Regency.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap'],
        category: 'Government',
        live: 'https://samisade.bogorkab.go.id/',
        github: null,
    },
    {
        title: 'Bogor Career Center',
        description: 'Official job portal for Bogor Regency — connecting job seekers with employers in the region. Features vacancy listings, applicant management, and reporting dashboards.',
        tech: ['PHP', 'Codeigniter', 'MySQL', 'Bootstrap'],
        category: 'Government',
        live: 'http://www.bogorcareercenter.bogorkab.go.id/',
        github: null,
    },
];

const categoryColors: Record<string, string> = {
    'Internal Platform': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    'AI Integration':    'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
    'E-Commerce':        'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
    'FinTech':           'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400',
    'Business App':      'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400',
    'Travel & Tourism':  'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-400',
    'Government':        'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
};

export default function Projects() {
    return (
        <div id="projects" className="py-20 px-8 max-w-7xl mx-auto">
            <motion.div
                className="text-center mb-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent mb-6">
                    Projects
                </h3>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    All {projects.length} projects I&apos;ve designed, built, and shipped — from AI integrations to government platforms
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        className="group relative overflow-hidden rounded-3xl bg-white/70 dark:bg-black/70 backdrop-blur-xl border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
                        whileHover={{ scale: 1.01 }}
                    >
                        {/* Top gradient bar */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-1">
                            {/* Category badge */}
                            <span className={`self-start px-3 py-1 rounded-full text-xs font-semibold mb-4 ${categoryColors[project.category] ?? 'bg-gray-100 text-gray-700'}`}>
                                {project.category}
                            </span>

                            <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                                {project.title}
                            </h4>

                            <p className="text-muted-foreground mb-5 leading-relaxed text-sm flex-1">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.tech.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-1 bg-gray-100 dark:bg-gray-900 text-xs rounded-full border border-gray-200 dark:border-gray-700 font-medium"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Action */}
                            <div className="flex items-center gap-3">
                                {project.github && (
                                    <Button
                                        variant="outline"
                                        icon={Code2}
                                        onClick={() => window.open(project.github!, '_blank')}
                                        className="flex-1 justify-center py-2 text-sm"
                                    >
                                        Code
                                    </Button>
                                )}
                                {project.live ? (
                                    <Button
                                        variant="primary"
                                        icon={ExternalLink}
                                        onClick={() => window.open(project.live!, '_blank')}
                                        className="flex-1 justify-center py-2 text-sm"
                                    >
                                        Visit
                                    </Button>
                                ) : (
                                    <span className="text-xs text-gray-400 italic">Internal / Proprietary</span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
