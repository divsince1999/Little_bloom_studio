'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import * as styles from './Logo.css';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  href?: string;
}

export function Logo({ className, showSubtitle = false, href = '/' }: LogoProps) {

  const content = (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.imageWrap}>
        <Image
          src="/logo.png"
          alt="Little Bloom Studio Logo"
          width={280}
          height={140}
          priority
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
          className={styles.image}
        />
      </div>
      {showSubtitle && <span className={styles.subtitle}>By Ketan Kachariya</span>}
    </div>
  );

  if (href) {
    return <Link href={href} className={styles.link}>{content}</Link>;
  }

  return content;
}
