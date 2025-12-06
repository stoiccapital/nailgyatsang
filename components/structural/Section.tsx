import { type ReactNode } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  spacing?: 'standard' | 'emphasis';
}

/**
 * Section component with token-based vertical spacing system.
 * 
 * Spacing variants:
 * - "standard": py-48 md:py-64 (48px mobile, 64px desktop) - for most sections
 * - "emphasis": py-64 (64px both) - for Hero and FinalCTA sections
 * 
 * All spacing uses design tokens only (spacing-48, spacing-64).
 */
export default function Section({ id, children, className = '', spacing = 'standard' }: SectionProps) {
  const spacingClass = spacing === 'emphasis'
    ? 'py-64' // spacing-64 (64px) for both mobile and desktop
    : 'py-48 md:py-64'; // spacing-48 (48px) mobile, spacing-64 (64px) desktop

  return (
    <section id={id} className={`${spacingClass} ${className}`}>
      {children}
    </section>
  );
}

