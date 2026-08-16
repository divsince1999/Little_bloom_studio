import React from 'react';
import Link from 'next/link';
import { MessageCircle, Instagram, Phone, Video, Camera } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import * as u from '@/styles/utils.css';
import * as s from './Footer.css';

export function Footer() {
  return (
    <footer className={s.footer}>
      {/* Background Graphics */}
      <div className={s.graphicsContainer}>
        <Video className={s.graphicLeft} />
        <Camera className={s.graphicRight} />
      </div>

      <div className={s.inner}>
        <div className={s.grid}>
          {/* Brand column */}
          <div className={s.brandCol}>
            <Logo />
            <p className={s.blurb}>
              Fine-art newborn, pregnancy maternity, kids milestone, and family portraiture crafted with gentle care and timeless aesthetic.
            </p>
            <div className={s.availability}>
              <span className={s.availDot} />
              <span className={s.availText}>Now Booking Newborn &amp; Maternity Sessions</span>
            </div>
          </div>

          {/* Nav column */}
          <div className={s.navCol}>
            <h4 className={s.colHeading}>Explore Studio</h4>
            <ul className={s.navList}>
              {[
                { label: 'Services & Packages', href: '/services' },
                { label: 'About Ketan', href: '/about' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={s.navLinkWrap}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className={s.contactCol}>
            <h4 className={s.colHeading}>Direct Contact</h4>
            <div className={s.contactRow}>
              <div className={s.phoneRow}>
                <Phone style={{ width: '1rem', height: '1rem', color: '#e2c08d' }} />
                <a href="tel:+919664550467" className={s.phoneLink}>+91 96645 50467</a>
              </div>
              <div>
                <a href="https://wa.me/919664550467" target="_blank" rel="noopener noreferrer" className={u.btnWa}>
                  <MessageCircle style={{ width: '1.25rem', height: '1.25rem', fill: 'currentColor' }} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
            <div className={s.igRow}>
              <h5 className={s.colHeadingSm}>Follow Instagram</h5>
              <a href="https://www.instagram.com/little_bloom_studio_/" target="_blank" rel="noopener noreferrer" className={s.igLink}>
                <Instagram className={s.igIcon} style={{ width: '1rem', height: '1rem' }} />
                <span>@little_bloom_studio_</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={s.bottomBar}>
          <p>© {new Date().getFullYear()} Little Bloom Studio. All Rights Reserved.</p>
          <div className={s.credits}>
            <span>Website by <a href="https://www.instagram.com/div_since1999/" target="_blank" rel="noopener noreferrer" className={s.creditLink}>Divyang Pipaliya</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
