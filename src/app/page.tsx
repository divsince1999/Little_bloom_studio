import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { CtaBanner } from '@/components/home/CtaBanner';
import { PHOTOGRAPHER_PROFILE } from '@/data/projects';
import { SERVICES } from '@/data/services';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { ServicesBackdrop } from '@/components/home/ServicesBackdrop';
import * as u from '@/styles/utils.css';
import * as s from './page.css';

export default function HomePage() {

  return (
    <div className={s.pageWrap}>
      {/* 1. HERO */}
      <section className={s.heroSection}>
        <div className={s.heroBg}>
          <img
            src="/images/hero-banner.webp"
            alt="Newborn baby fine art portrait key visual"
            className={s.heroBgImage}
          />
          <div className={s.heroBgOverlay} />
        </div>

        <Container className={s.heroContainer}>
          <div className={s.heroContent}>
            <div className={s.taglineBadge}>
              <span className={s.taglineDot} />
              <span className={s.taglineText}>Little Bloom Studio • By Ketan Kachariya</span>
            </div>

            <h1 className={s.heroH1}>
              Capturing Life&apos;s First <br />
              <span className={s.heroAccent}>&amp; Purest Blooms</span>
            </h1>

            <p className={s.heroP}>
              Fine-art newborn photography, outdoor maternity sessions, kids milestones, and family portraiture crafted with gentle care and timeless grace.
            </p>

            <div className={s.heroActions}>
              <a href="https://wa.me/919664550467" target="_blank" rel="noopener noreferrer" className={u.btnWa}>
                <MessageCircle style={{ width: '1.25rem', height: '1.25rem', fill: 'currentColor' }} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>


      {/* 3. SERVICES OVERVIEW */}
      <Section padding="lg" className={s.servicesSection}>
        <ServicesBackdrop />
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <div className={s.servicesCentre}>
            <span className={s.sectionLabel}>Our Offerings</span>
            <h2 className={s.sectionH2}>Specialized Sessions</h2>
            <p style={{ fontSize: '0.875rem', color: '#a1a1aa' }}>Thoughtfully curated photography packages for every milestone of your journey.</p>
          </div>

          <div className={s.stackContainer}>
            {SERVICES.map((service, idx) => (
              <div 
                key={service.id} 
                className={s.stackCard} 
                style={{ '--index': idx } as React.CSSProperties}
              >
                <div className={idx % 2 === 0 ? s.stackCardInnerEven : s.stackCardInnerOdd}>
                  <div className={s.stackImageWrap}>
                    <img src={service.featuredImage} alt={service.title} className={s.stackImage} />
                  </div>
                  
                  <div className={s.stackContent}>
                    <span className={s.stackNum}>0{idx + 1}</span>
                    <h3 className={s.stackTitle}>{service.title}</h3>
                    <p className={s.stackSubtitle}>{service.subtitle}</p>
                    <p className={s.stackDesc}>{service.description}</p>
                    
                    <Link href="/services" className={s.stackLink}>
                      <span>Explore Package</span>
                      <ArrowUpRight className={s.stackLinkArrow} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. CTA BANNER */}
      <CtaBanner />
    </div>
  );
}
