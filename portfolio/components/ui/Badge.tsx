import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'gold' | 'teal' | 'purple' | 'default';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantStyles = {
    gold: 'bg-accent-gold/10 text-accent-gold border border-accent-gold/20',
    teal: 'bg-accent-teal/10 text-accent-teal border border-accent-teal/20',
    purple: 'bg-accent-purple/10 text-accent-purpleLight border border-accent-purple/20',
    default: 'bg-white/5 text-white/60 border border-white/10',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
