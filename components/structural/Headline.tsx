import { type ReactNode } from 'react';

interface HeadlineProps {
  level: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
}

export default function Headline({ level, children, className = '' }: HeadlineProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  const sizeClass = {
    1: 'text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-heading',
    2: 'text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-heading',
    3: 'text-xl md:text-2xl lg:text-3xl font-semibold font-heading text-heading',
  }[level];

  return (
    <Tag className={`${sizeClass} ${className}`}>
      {children}
    </Tag>
  );
}

