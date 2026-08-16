import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SERVICES } from '@/data/services';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import * as u from '@/styles/utils.css';
import * as s from './page.css';

export const metadata: Metadata = {
  title: 'Services & Production Capabilities',
  description: 'Architectural photography, editorial fashion shoots, commercial film production, and color grading services.',
};

const WORKFLOW_STEPS = [
  { step: '01', title: 'Discovery & Creative Brief', description: 'Aligning on moodboards, lighting direction, shot lists, location scouting, and deliverable specs.' },
  { step: '02', title: 'Production & On-Location Capture', description: 'Executng with medium format Hasselblad stills & ARRI 6K anamorphic cinema gear with precision lighting.' },
  { step: '03', title: 'Post-Production & Retouching', description: 'High-end skin retouching, optical perspective correction, and signature film LUT color grading.' },
  { step: '04', title: 'Master Asset Delivery', description: 'Delivery of print-ready CMYK and web-optimized assets via private gallery or secure Cloudflare storage.' }
];

export default function ServicesPage() {
  return (
    <div className={s.pageWrap}>
      <Section padding="md" style={{ paddingTop: 'calc(var(--header-height, 5rem) + 2rem)' }}>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services & Production' }]} />
          <div className={s.header}>
            <span className={u.label}>Capabilities</span>
            <h1 className={u.h1Serif}>Services &amp; Production</h1>
            <p className={u.bodyMuted}>Bespoke visual solutions for architectural practices, high-fashion brands, and cinematic directors.</p>
          </div>

          <div className={s.cardList}>
            {SERVICES.map((service, idx) => (
              <div key={service.id} className={s.card}>
                <div className={`${s.cardImageCol} ${idx % 2 === 1 ? s.order2 : ''}`}>
                  <img
                    src={service.featuredImage}
                    alt={service.title}
                    className={s.cardImage}
                  />
                </div>

                <div className={`${s.cardContent} ${idx % 2 === 1 ? s.order1 : ''}`}>
                  <span className={u.mono}>0{idx + 1} / SERVICE</span>
                  <h2 className={s.cardTitle}>{service.title}</h2>
                  <p className={u.accentText}>{service.subtitle}</p>
                  <p className={u.bodyMuted}>{service.description}</p>

                  <div className={s.listWrap}>
                    <span className={s.listLabel}>Deliverable Specifications:</span>
                    <ul className={s.listUl}>
                      {service.deliverables.map((item) => (
                        <li key={item} className={s.listLi}>
                          <CheckCircle2 style={{ width: '1rem', height: '1rem', color: '#e2c08d', flexShrink: 0, marginTop: '2px' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ paddingTop: '1rem' }}>
                    <a href="https://wa.me/919664550467" target="_blank" rel="noopener noreferrer" className={s.linkBtn}>
                      <span>Inquire on WhatsApp</span>
                      <ArrowRight className={s.linkArrow} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section padding="lg" className={u.surfaceSection}>
        <Container>
          <div className={s.header}>
            <span className={u.label}>Process</span>
            <h2 className={u.h2Serif}>Production Workflow</h2>
            <p className={u.bodyMuted}>Structured precision from initial moodboard brief through master asset delivery.</p>
          </div>
          <div className={s.workflowGrid}>
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.step} className={s.workflowCard}>
                <span className={s.stepNum}>{step.step}</span>
                <h3 className={s.stepTitle}>{step.title}</h3>
                <p className={u.bodyMuted} style={{ fontSize: '0.75rem' }}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
