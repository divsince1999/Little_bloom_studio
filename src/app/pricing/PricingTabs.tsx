"use client";

import React, { useState } from 'react';
import { PRICING_DATA, PricingCategory } from '@/data/pricing';
import { CheckCircle2 } from 'lucide-react';
import * as u from '@/styles/utils.css';
import * as s from './page.css';

type MainCategory = 'newborn' | 'maternity';

function PricingSection({ category, id }: { category: PricingCategory, id: string }) {
  const isYearly = category.packages.length === 1;

  return (
    <div id={id} className={s.categoryWrap}>
      <h2 className={s.sectionTitle}>{category.title} <span style={{ color: 'var(--color-primary-muted)' }}>— {category.subtitle}</span></h2>

      <div className={isYearly ? s.gridTwo : s.grid}>
        {category.packages.map((pkg, i) => (
          <div
            key={pkg.id}
            className={s.card}
            style={{
              '--border-anim': i % 2 === 0 ? s.rotate : s.rotateReverse,
              '--border-delay': `-${(i * 4.7 + category.title.length) % 15}s`,
              '--border-duration': `${16 + (i * 2.3) % 6}s`
            } as React.CSSProperties}
          >
            <div className={s.cardInner}>
              <div
                className={s.flashOverlay}
                style={{
                  animationDelay: `${(i * 3.7 + category.title.length) % 7}s`,
                  animationDuration: `${6 + (i * 2.3) % 4}s`
                }}
              />
              <div className={s.cardHeader}>
                <h3 className={s.packageName}>{pkg.name}</h3>
                <div className={s.packagePrice}>₹{pkg.price.toLocaleString('en-IN')}</div>
              </div>

              <ul className={s.packageFeatures}>
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className={s.featureItem}>
                    <CheckCircle2 style={{ width: '1rem', height: '1rem', color: '#e2c08d', flexShrink: 0, marginTop: '2px' }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="https://wa.me/919664550467" target="_blank" rel="noopener noreferrer" className={u.btnWa} style={{ width: '100%', justifyContent: 'center' }}>
                <span>Book Session</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className={s.extrasBox} style={{ maxWidth: '40rem', margin: '2rem auto 0' }}>
        <h4 className={s.extrasTitle}>Extra Shoot Charges</h4>
        <div className={s.extrasList}>
          {category.extras.map((extra, idx) => (
            <div key={idx} className={s.extraItem}>
              <span>{extra.name}</span>
              <span className={s.extraPrice}>₹{extra.price}/-</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PricingTabs() {
  const [mainCategory, setMainCategory] = useState<MainCategory>('newborn');

  return (
    <div>
      <div className={s.tabsContainer}>
        <div className={s.tabGroup}>
          <button
            className={s.tabButton}
            data-active={mainCategory === 'newborn'}
            onClick={() => setMainCategory('newborn')}
          >
            Newborn
          </button>
          <button
            className={s.tabButton}
            data-active={mainCategory === 'maternity'}
            onClick={() => setMainCategory('maternity')}
          >
            Maternity
          </button>
        </div>
      </div>

      {mainCategory === 'newborn' && (
        <>
          <PricingSection category={PRICING_DATA.newborn.indoor} id="newborn-indoor" />
          <PricingSection category={PRICING_DATA.newborn.yearly} id="newborn-yearly" />
        </>
      )}

      {mainCategory === 'maternity' && (
        <>
          <PricingSection category={PRICING_DATA.maternity.indoor} id="maternity-indoor" />
          <PricingSection category={PRICING_DATA.maternity.outdoor} id="maternity-outdoor" />
        </>
      )}
    </div>
  );
}
