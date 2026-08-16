'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import * as u from '@/styles/utils.css';
import * as s from './Navbar.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing & Packages' },
  { href: '/about', label: 'About Ketan' },
];

import Image from 'next/image';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty('--header-height', `${headerRef.current?.offsetHeight}px`);
    };
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    return () => window.removeEventListener('resize', updateHeaderHeight);
  }, [scrolled]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) handleClose();
  }, [pathname]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }, 300); // match animation duration
  };

  const toggleMenu = () => {
    if (mobileMenuOpen) {
      handleClose();
    } else {
      setMobileMenuOpen(true);
    }
  };

  return (
    <header ref={headerRef} className={cn(s.header, scrolled && s.headerScrolled, (mobileMenuOpen || isClosing) && s.headerOpen)}>
      <div className={s.inner}>
        <Logo />

        {/* Desktop Nav */}
        <nav className={s.nav}>
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(s.navLink, isActive && s.navLinkActive)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions (Now visible on mobile too) */}
        <div className={s.actions}>
          <a
            href="https://www.instagram.com/little_bloom_studio_/"
            target="_blank" rel="noopener noreferrer"
            aria-label="Instagram Profile"
            className={s.iconLink}
          >
            <Image src="/instagram.svg" alt="Instagram" width={30} height={30} priority />
          </a>
          <a
            href="https://wa.me/919664550467"
            target="_blank" rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={s.iconLink}
          >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={30} height={30} priority />
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          className={s.hamburger}
        >
          {mobileMenuOpen ? <X style={{ width: '2rem', height: '2rem' }} /> : <Menu style={{ width: '2rem', height: '2rem' }} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {(mobileMenuOpen || isClosing) && (
        <div className={cn(s.drawer, isClosing && s.drawerClosing)}>
          <nav className={s.drawerNav}>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleClose}
                  className={cn(s.drawerLink, isActive && s.drawerLinkActive)}
                >
                  <span>{link.label}</span>
                  {isActive && <span className={s.activeDot} />}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
