import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { ArrowLeft } from 'lucide-react';
import * as u from '@/styles/utils.css';
import * as s from './not-found.css';

export default function NotFound() {
  return (
    <div className={s.wrap}>
      <Section padding="lg">
        <Container size="narrow">
          <div className={s.content}>
            <span className={u.mono}>404 • Page Not Found</span>
            <h1 className={s.title}>Moment Out of Frame</h1>
            <p className={u.bodyMuted} style={{ maxWidth: '28rem' }}>
              The page or session gallery you are looking for has been moved or does not exist.
            </p>
            <div style={{ paddingTop: '1rem' }}>
              <Link href="/" className={u.btnPrimary}>
                <ArrowLeft style={{ width: '1rem', height: '1rem' }} />
                <span>Return to Studio Home</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
