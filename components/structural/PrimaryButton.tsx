import Link from 'next/link';
import { type ReactNode } from 'react';

interface PrimaryButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'inverted';
}

export default function PrimaryButton({ href, children, className = '', variant = 'default' }: PrimaryButtonProps) {
  const baseClasses = 'inline-block px-6 py-3 rounded-md font-semibold text-base transition-colors';
  
  const variantClasses = variant === 'inverted'
    ? 'bg-bg text-primary hover:bg-surface-alt'
    : 'bg-primary text-white hover:bg-primary-hover';

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </Link>
  );
}

