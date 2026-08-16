import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import * as u from '@/styles/utils.css';
import * as styles from './CtaBanner.css';

export function CtaBanner() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.parallaxBg} />
      <div className={styles.overlay} />
      <div className={styles.container}>
          <div className={styles.textGroup}>
            <span className={styles.subtitle}>
              Reserve Your Date
            </span>
            <h2 className={styles.title}>
              Ready to capture your baby's first moments?
            </h2>
            <p className={styles.description}>
              Connect directly with Ketan Kachariya via WhatsApp or call to discuss themes, dates, and customized package options.
            </p>
          </div>

          <div className={styles.buttonGroup}>
            <a
              href="https://wa.me/919664550467"
              target="_blank"
              rel="noopener noreferrer"
              className={u.btnWa}
            >
              <MessageCircle style={{ width: '1.25rem', height: '1.25rem', fill: 'currentColor' }} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
      </div>
    </section>
  );
}
