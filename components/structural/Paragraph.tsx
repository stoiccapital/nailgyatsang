import { type ReactNode } from 'react';

interface ParagraphProps {
  children: ReactNode;
  className?: string;
}

export default function Paragraph({ children, className = '' }: ParagraphProps) {
  return (
    <p className={`text-base text-text font-body ${className}`}>
      {children}
    </p>
  );
}

