import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'surface' | 'surface-alt';
  className?: string;
}

export default function Card({ children, variant = 'default', className = '' }: CardProps) {
  const bgClass = {
    default: 'bg-bg',
    surface: 'bg-surface',
    'surface-alt': 'bg-surface-alt',
  }[variant];

  return (
    <div className={`p-8 ${bgClass} rounded-md shadow-md ${className}`}>
      {children}
    </div>
  );
}

