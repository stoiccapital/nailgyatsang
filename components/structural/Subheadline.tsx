import { type ReactNode } from 'react';

interface SubheadlineProps {
  children: ReactNode;
  className?: string;
}

export default function Subheadline({ children, className = '' }: SubheadlineProps) {
  return (
    <p className={`text-lg md:text-xl text-text font-body ${className}`}>
      {children}
    </p>
  );
}

