import React from 'react';
import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PHOTOGRAPHER_PROFILE } from '@/data/projects';
import { Sparkles, MessageCircle, Instagram } from 'lucide-react';
import * as u from '@/styles/utils.css';
import * as s from './page.css';

export const metadata: Metadata = {
  title: 'About Ketan Kachariya — Little Bloom Studio',
  description: 'Learn about Ketan Kachariya, founder and lead newborn/maternity photographer at Little Bloom Studio.',
};

export default function AboutPage() {
  return (
    <div className={s.pageWrap}>
      <Section padding="md" style={{ paddingTop: 'calc(var(--header-height, 5rem) + 2rem)' }}>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Ketan' }]} />
          <div className={u.gridHero}>
            <div className={s.bioImageWrap}>
              <img
                src="/images/ketan_kachariya.webp"
                alt="Ketan Kachariya Photographer Portrait"
                className={s.bioImage}
              />
            </div>

            <div className={s.bioTextWrap}>
              <div className={s.bioHeader}>
                <span className={u.label}>Meet The Photographer</span>
                <h1 className={s.bioName}>{PHOTOGRAPHER_PROFILE.name}</h1>
                <p className={s.bioTitle}>{PHOTOGRAPHER_PROFILE.studioName} • {PHOTOGRAPHER_PROFILE.title}</p>
              </div>

              <p className={u.quoteBlock}>"{PHOTOGRAPHER_PROFILE.statement}"</p>

              <div className={u.flexCol} style={{ gap: '1rem' }}>
                {PHOTOGRAPHER_PROFILE.bio.map((paragraph, idx) => (
                  <p key={idx} className={u.bodyMuted}>{paragraph}</p>
                ))}
              </div>

              <div className={s.bioActions}>
                <a href="https://wa.me/919664550467" target="_blank" rel="noopener noreferrer" className={u.btnWa}>
                  <MessageCircle style={{ width: '1rem', height: '1rem', fill: 'currentColor' }} />
                  <span>WhatsApp (+91 96645 50467)</span>
                </a>
                <a href="https://www.instagram.com/little_bloom_studio_/" target="_blank" rel="noopener noreferrer" className={s.igBtn}>
                  <Instagram style={{ width: '1rem', height: '1rem' }} />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section padding="lg" className={u.surfaceSection}>
        <Container>
          <div className={s.specWrap}>
            <div className={s.specHeader}>
              <span className={u.label}>Our Commitment</span>
              <h2 className={s.specH2}>Studio Philosophy &amp; Specialties</h2>
            </div>
            <div className={s.specGrid}>
              {PHOTOGRAPHER_PROFILE.specialties.map((item, idx) => (
                <div key={idx} className={s.specCard}>
                  <Sparkles className={s.specIcon} style={{ width: '1.25rem', height: '1.25rem' }} />
                  <span className={s.specText}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
