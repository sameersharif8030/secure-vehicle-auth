import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: 'lift' | 'none';
}

export default function GlassCard({ children, className, hover = 'lift' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass rounded-2xl p-5 h-full border border-sky-500/20 transition-all duration-500',
        hover === 'lift' && 'hover:-translate-y-2 hover:shadow-xl hover:shadow-sky-500/5',
        className,
      )}
    >
      {children}
    </div>
  );
}
