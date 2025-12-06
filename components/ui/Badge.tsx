import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'surface';
  className?: string;
}

export default function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  const variantClass = {
    primary: 'bg-primary text-white',
    surface: 'bg-surface text-heading',
  }[variant];

  return (
    <span className={`inline-block px-3 py-1 rounded-sm text-sm font-medium ${variantClass} ${className}`}>
      {children}
    </span>
  );
}

