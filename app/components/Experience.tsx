'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

type Experience = {
    company: string;
    position: string;
    duration: string;
    location: string;
    current: boolean;
    summary: string;
    achievements: string[];
    defaultExpanded?: boolean;
};

const experiences: Experience[] = [
    {
        company: 'PT. Global Urban Esensial (GUE)',
        position: 'Senior Software Engineer — Backend',
        duration: 'Aug 2023 – Present',
        location: 'Hybrid, Indonesia',
        current: true,
        defaultExpanded: true,
        summary: 'Led design, development, and maintenance of multiple backend systems as Technical Owner for core services across internal and customer-facing products.',
        achievements: [
            'Led the design, development, and maintenance of multiple backend systems, acting as technical owner for core services across internal and customer-facing products.',
            'Architected and developed GueBuilder (Microsite Builder) to enhance internal workflows and automate business operations, improving operational efficiency.',
            'Designed and delivered GueTalent (Recruitment Gamification Platform), streamlining recruitment and talent management processes through scalable backend services.',
            'Designed and developed a Learning Management System (LMS) to support employee learning and development, reducing reliance on third-party platforms.',
            'Built ChatCommerce, integrating WhatsApp and AI with e-commerce platforms to improve customer engagement and service automation.',
            'Developed Automark, leveraging WhatsApp and AI to optimize marketing campaigns, automate outreach, and improve campaign performance.',
            'Designed scalable microservice architectures using Golang, Redis, and message queues (Kafka, RabbitMQ), supporting asynchronous processing and service decoupling.',
            'Applied event-driven architecture to improve system scalability, reliability, and fault tolerance.',
            'Provided unit test structures and examples, ensuring maintainable, testable, and high-quality code across services.',
            'Conducted in-depth code reviews and enforced engineering best practices, improving code quality and long-term maintainability.',
            'Actively mentored junior engineers, guiding them in backend development, system design, and best coding practices.',
            'Collaborated closely with Product Managers, Managers, HR, L&D, and Business teams to translate business requirements into scalable technical solutions.',
            'Contributed to system reliability through structured logging, error handling, and performance considerations in production environments.',
            '💰 Achieved cost savings of Rp. 200.000.000 through the GueTalent project by replacing and optimizing recruitment processes.',
            '💰 Generated cost savings of Rp. 87.300.000 by implementing a VPN-based solution for internal infrastructure needs.',
            '💰 Delivered cost savings of Rp. 260.000.000 by developing and adopting an internal LMS solution.',
            'Stack: Golang · Redis · Microservice · Docker · Bitbucket · Concurrency · Jira · Agile · Git · Kafka · RabbitMQ · Python · Node.js · Next.js · AI · GPT · Pinecone · Qdrant · WhatsApp',
        ],
    },
    {
        company: 'PT. Gerai Cepat Untung (Gotoko)',
        position: 'Platform Engineer — Backend',
        duration: 'Jun 2022 – Aug 2023',
        location: 'Remote, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Managed and maintained multiple critical backend services (Auth, User, Notification, API Gateway, Personalization) ensuring system availability, scalability, and performance.',
        achievements: [
            'Managed and maintained multiple critical backend services, including Auth, User, Notification, GotokoBot, Support, API Gateway (KrakenD), Authorization, and Personalization, ensuring system availability, scalability, and performance.',
            'Designed and implemented a Mapping Error Translation framework to standardize error responses across services, improving debugging efficiency and developer experience.',
            'Designed and developed Personalization Service.',
            'Built a Notification Gateway to centralize multi-channel communication (email, push notification, telebot), enabling structured, reliable, and easily configurable notifications.',
            'Designed and developed Authorization Enhancement.',
            'Implemented Telebot (Telegram Bot) for internal use, supporting system monitoring, real-time error notifications, and operational task automation.',
            'Provided unit test structures and examples to improve code quality, accelerate testing processes, and reduce production bugs.',
            'Conducted cross-service code reviews to ensure coding standards, maintain architectural quality, and improve collaboration across engineering teams.',
            'Stack: Golang · Redis · Microservice · Krakend Apigw · gRPC · Docker · Bitbucket · Concurrency · Jira · Agile · MongoDB · GCP · Kubernetes · Push Notification · Git · Kafka · Asynq · Telegram Bot',
        ],
    },
    {
        company: 'PT. Bhinneka Mentari Dimensi (Bhinneka.com)',
        position: 'Software Developer',
        duration: 'Feb 2020 – Jun 2022',
        location: 'Remote, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Maintained multiple backend services (Digital Product, User, Activity). Raised test coverage from 0% to 67.5% and reduced code smells from 691 to 16.',
        achievements: [
            'Handled and maintained multiple backend services, including Digital Product Services, User Services, Activity Services, and more.',
            'Integrated digital product services with multiple third-party providers, ensuring seamless interoperability and high transaction reliability.',
            'Designed and developed new features to improve system functionality and user experience.',
            'Conducted code reviews to maintain coding standards, improve quality, and support team growth.',
            'Increased test coverage for digital product services from 0% to 67.5%, significantly improving reliability and reducing production risks.',
            'Reduced code smells from 691 to just 16, leading to cleaner, more maintainable codebases.',
            'Completed comprehensive documentation for digital product services, improving onboarding and knowledge transfer.',
            'Performed bug fixing, system maintenance, and feature enhancements to ensure stable and scalable services.',
            'Developed a highly reliable digital product transaction system, minimizing errors across thousands of daily transactions.',
            'Built AutoSwitch Vendor — an automated mechanism to switch providers seamlessly if one vendor experienced downtime or issues.',
            'Implemented OneTap Login with Google, improving user authentication convenience and reducing friction.',
            'Stack: Git · Golang · Lumen · Kafka · Redis · Jaeger · Sentry · GraphQL · PostgreSQL · Microservice',
        ],
    },
    {
        company: 'PT. Super Pembayaran Indonesia',
        position: 'Full Stack Developer',
        duration: 'Mar 2019 – Jan 2020',
        location: 'Remote, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Full stack developer handling third-party digital product integrations and Android application development.',
        achievements: [
            'Integrate with third party for digital product.',
            'Design android display.',
            'Develop application android.',
            'Develop API.',
            'Stack: Angular · TypeScript · NativeScript · Git · Golang · PostgreSQL',
        ],
    },
    {
        company: 'PT. Rental Spesialis Indonesia',
        position: 'Full Stack Developer',
        duration: 'Sep 2017 – Mar 2019',
        location: 'On-Site, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Handled multiple projects including Rentist Application and BringkadRent — developed API, web, and product applications.',
        achievements: [
            'Handling several projects such as Rentist Application and BringkadRent.',
            'Develop API & Web.',
            'Develop product application.',
            'Analyze and implement new features.',
            'Analyze market needs.',
            'Research new technology.',
            'Stack: Vue.js · PHP · Codeigniter 3 · MySQL · Git',
        ],
    },
    {
        company: 'PT. Go Online Solusi',
        position: 'Frontend Web Developer',
        duration: 'Jul 2017 – Sep 2017',
        location: 'On-Site, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Frontend developer handling the Avia Tour project — developed and maintained product application with third-party integrations.',
        achievements: [
            'Handling project Avia Tour.',
            'Develop Product Application.',
            'Integrate with third party.',
            'Maintain and enhance.',
            'Stack: Codeigniter 3 · MySQL · PostgreSQL · Git',
        ],
    },
    {
        company: 'SMK Wikrama Bogor',
        position: 'Information Technology Teacher',
        duration: 'Jul 2015 – Jul 2017',
        location: 'On-Site, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Taught IT and programming subjects — latest technology, coding practice, and development application.',
        achievements: [
            'Teach the latest technology.',
            'Coding practice.',
            'Teaches Development Application.',
        ],
    },
    {
        company: 'CV. IDS',
        position: 'PHP Web Developer',
        duration: 'Sep 2013 – Jul 2017',
        location: 'On-Site, Indonesia',
        current: false,
        defaultExpanded: false,
        summary: 'Handled several projects (SIMAP, SIPOR, Paperless Exam) — developed and analyzed web applications and database optimization.',
        achievements: [
            'Handling several projects such as SIMAP, SIPOR and Paperless Exam.',
            'Develop product application.',
            'Analyze market needs.',
            'Analyze and optimize database performance.',
            'Develop web application.',
            'Stack: Yii Framework · MySQL',
        ],
    },
];

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
    const [expanded, setExpanded] = useState(exp.defaultExpanded ?? false);

    return (
        <motion.div
            className="flex items-start gap-4 md:gap-8 pl-8 md:pl-20"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.07 }}
        >
            {/* Timeline dot */}
            <div className={`absolute left-0.5 md:left-6 mt-6 w-3 h-3 md:w-5 md:h-5 rounded-full border-2 md:border-4 border-white dark:border-black shadow-lg flex-shrink-0 ${exp.current ? 'bg-green-500' : 'bg-blue-500'}`} />

            {/* Card */}
            <div className="flex-1 p-6 md:p-7 rounded-3xl bg-white/70 dark:bg-black/70 backdrop-blur-xl border border-white/50 shadow-xl transition-all duration-300 group">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start justify-between gap-3 mb-4">
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            {exp.current && (
                                <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full">
                                    Current
                                </span>
                            )}
                            <h4 className="text-lg font-bold text-foreground group-hover:text-blue-600 transition-colors">
                                {exp.position}
                            </h4>
                        </div>
                        <h5 className="text-base font-semibold text-muted-foreground">
                            {exp.company}
                        </h5>
                    </div>
                    <div className="flex flex-row md:flex-col items-center md:items-end gap-3 md:gap-1 text-xs text-gray-500 flex-shrink-0">
                        <span className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md md:bg-transparent md:p-0">
                            <Calendar className="w-3 h-3 text-blue-500" />
                            {exp.duration}
                        </span>
                        <span className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md md:bg-transparent md:p-0">
                            <MapPin className="w-3 h-3 text-blue-500" />
                            {exp.location}
                        </span>
                    </div>
                </div>

                {/* Summary — always visible */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                    {exp.summary}
                </p>

                {/* Full achievements — collapsible */}
                <AnimatePresence initial={false}>
                    {expanded && (
                        <motion.div
                            key="details"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden"
                        >
                            <ul className="space-y-2.5 mb-3 mt-1">
                                {exp.achievements.map((achievement, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-2 pl-4 relative text-gray-700 dark:text-gray-300 text-sm leading-relaxed"
                                    >
                                        <div className="absolute left-0 top-[7px] w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex-shrink-0" />
                                        <span>{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Toggle button */}
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors mt-1"
                >
                    {expanded ? (
                        <><ChevronUp className="w-3.5 h-3.5" />Show less</>
                    ) : (
                        <><ChevronDown className="w-3.5 h-3.5" />Read more</>
                    )}
                </button>
            </div>
        </motion.div>
    );
}

export default function Experience() {
    return (
        <div id="experience" className="py-20 px-8 max-w-6xl mx-auto">
            <motion.div
                className="text-center mb-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent mb-6">
                    Experience
                </h3>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    8+ years across startups, scale-ups, and enterprise — from teaching to senior engineering
                </p>
            </motion.div>

            {/* Timeline */}
            <div className="relative">
                <div className="absolute left-1.5 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600" />
                <div className="space-y-6 md:space-y-8">
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={exp.company} exp={exp} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
