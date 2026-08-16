import React from 'react';
import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import * as u from '@/styles/utils.css';
import * as s from './page.css';
import { PricingTabs } from './PricingTabs';

export const metadata: Metadata = {
  title: 'Pricing & Packages',
  description: 'Investment details for Newborn and Maternity fine-art photography sessions at Little Bloom Studio.',
};

export default function PricingPage() {
  return (
    <div className={s.pageWrap}>
      <Section padding="md" style={{ paddingTop: 'calc(var(--header-height, 5rem) + 2rem)' }}>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing & Packages' }]} />
          <div className={s.header}>
            <span className={u.label}>Investment</span>
            <h1 className={u.h1Serif}>Pricing &amp; Packages</h1>
            <p className={u.bodyMuted}>
              Transparent pricing for our fine-art newborn and maternity sessions. Capture your most precious milestones with gentle care and timeless aesthetic.
            </p>
          </div>
          <PricingTabs />
        </Container>
      </Section>
    </div>
  );
}
