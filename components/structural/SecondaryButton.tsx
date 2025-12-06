import Link from 'next/link';
import { type ReactNode } from 'react';

interface SecondaryButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'inverted';
}

export default function SecondaryButton({ href, children, className = '', variant = 'default' }: SecondaryButtonProps) {
  const baseClasses = 'inline-block px-6 py-3 rounded-md font-semibold text-base border-2 transition-colors';
  
  const variantClasses = variant === 'inverted'
    ? 'bg-transparent text-white border-white hover:bg-white hover:text-primary'
    : 'bg-bg text-primary border-primary hover:bg-surface';

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </Link>
  );
}

