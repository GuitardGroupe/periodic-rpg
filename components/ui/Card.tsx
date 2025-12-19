import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'cyber' | 'glass';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = 'default', children, ...props }, ref) => {

        const variants = {
            default: 'bg-slate-900 border border-slate-800',
            cyber: 'bg-black/80 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.1)] backdrop-blur-sm',
            glass: 'bg-white/5 border border-white/10 backdrop-blur-md',
        };

        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-xl p-4 text-slate-100',
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';
