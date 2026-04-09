'use client';

import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import type { LucideProps } from 'lucide-react';
import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    className?: string;
    icon?: React.ComponentType<LucideProps>;
    variant?: 'primary' | 'secondary' | 'outline';
    onClick?: () => void;
    disabled?: boolean;
}

export default function Button({
    children,
    className = '',
    icon: Icon,
    variant = 'primary',
    onClick,
    disabled = false,
}: ButtonProps) {
    const baseClasses = 'inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 focus:ring-blue-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 focus:ring-gray-500 shadow-sm hover:shadow-md',
        outline: 'border-2 border-transparent bg-transparent text-white hover:border-white/80 focus:ring-white/80',
    };

    return (
        <motion.button
            className={cn(baseClasses, variants[variant as keyof typeof variants], className)}
            onClick={onClick}
            disabled={disabled}
            whileHover={!disabled ? { scale: 1.05, rotate: 1 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
            {Icon && <Icon className="w-4 h-4 mr-2" />}
            {children}
        </motion.button>
    );
}
