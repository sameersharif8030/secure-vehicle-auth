import type { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface IconBoxProps {
  icon: LucideIcon;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: { box: 'w-9 h-9', icon: 'w-4 h-4' },
  md: { box: 'w-11 h-11', icon: 'w-5 h-5' },
  lg: { box: 'w-12 h-12', icon: 'w-6 h-6' },
} as const;

export default function IconBox({ icon: Icon, color, size = 'lg', className }: IconBoxProps) {
  const { box, icon: iconSize } = sizeMap[size];

  return (
    <div
      className={cn(
        `${box} rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg`,
        className,
      )}
    >
      <Icon className={`${iconSize} text-white`} />
    </div>
  );
}
