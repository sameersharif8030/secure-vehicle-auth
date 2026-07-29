import { type ReactNode } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { cn } from '../../utils/cn';

interface RevealWrapperProps {
  children: ReactNode;
  className?: 'reveal' | 'reveal-left' | 'reveal-right';
  delay?: number;
}

export default function RevealWrapper({ children, className = 'reveal', delay = 0 }: RevealWrapperProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(className, isVisible && 'visible')}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
