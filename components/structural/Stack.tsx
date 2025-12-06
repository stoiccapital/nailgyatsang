import { type ReactNode } from 'react';

interface StackProps {
  children: ReactNode;
  direction?: 'vertical' | 'horizontal';
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Stack({ 
  children, 
  direction = 'vertical', 
  gap = 'md',
  className = '' 
}: StackProps) {
  const directionClass = direction === 'vertical' ? 'flex-col' : 'flex-row';
  const gapClass = {
    sm: 'gap-8',
    md: 'gap-12',
    lg: 'gap-16',
    xl: 'gap-32',
  }[gap];

  return (
    <div className={`flex ${directionClass} ${gapClass} ${className}`}>
      {children}
    </div>
  );
}

