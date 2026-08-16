import React from 'react';
import Link from 'next/link';
import * as s from './Breadcrumbs.css';

interface BreadcrumbsProps {
  items: {
    label: string;
    href?: string;
  }[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className={s.nav} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={item.label}>
            {item.href && !isLast ? (
              <Link href={item.href} className={s.link}>
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? s.current : s.link} aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            )}
            {!isLast && <span className={s.separator}>/</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
