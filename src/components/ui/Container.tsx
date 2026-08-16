import React from 'react';
import * as styles from './Container.css';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: 'default' | 'narrow' | 'wide' | 'full';
}

const sizeMap = {
  default: styles.sizeDefault,
  narrow:  styles.sizeNarrow,
  wide:    styles.sizeWide,
  full:    styles.sizeFull,
};

export function Container({ children, className, size = 'default', ...props }: ContainerProps) {
  return (
    <div className={cn(sizeMap[size], className)} {...props}>
      {children}
    </div>
  );
}
