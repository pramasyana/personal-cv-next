'use client';

import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import React from 'react';

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
    title?: string;
    subtitle?: string;
}

export default function Section({
    children,
    id,
    className = '',
    title,
    subtitle,
}: SectionProps) {
    return (
        <motion.section
            id={id}
            className={cn(
                'min-h-screen flex flex-col items-center justify-center py-12 md:py-20 px-4 w-full',
                className
            )}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
        >
            {(title || subtitle) && (
                <div className="text-center mb-16 max-w-4xl">
                    {title && (
                        <motion.h2
                            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-foreground via-black to-foreground bg-clip-text text-transparent mb-6"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            {title}
                        </motion.h2>
                    )}
                    {subtitle && (
                        <motion.p
                            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {subtitle}
                        </motion.p>
                    )}
                </div>
            )}
            <div className="w-full max-w-6xl">
                {children}
            </div>
        </motion.section>
    );
}
