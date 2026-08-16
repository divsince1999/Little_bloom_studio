import React from 'react';
import * as styles from './Section.css';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const paddingMap = {
  none: styles.paddingNone,
  sm:   styles.paddingSm,
  md:   styles.paddingMd,
  lg:   styles.paddingLg,
  xl:   styles.paddingXl,
};

export function Section({ children, className, padding = 'lg', ...props }: SectionProps) {
  return (
    <section className={cn(paddingMap[padding], className)} {...props}>
      {children}
    </section>
  );
}
