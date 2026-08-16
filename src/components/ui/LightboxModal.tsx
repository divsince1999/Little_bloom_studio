'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { MediaItem } from '@/types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import * as s from './LightboxModal.css';

interface LightboxModalProps {
  mediaItems: MediaItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({ mediaItems, currentIndex, isOpen, onClose, onNavigate }: LightboxModalProps) {
  const [touchStart, setTouchStart] = React.useState<{ x: number, y: number } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + mediaItems.length) % mediaItems.length);
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % mediaItems.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, mediaItems.length, onClose, onNavigate]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen || !mediaItems[currentIndex]) return null;
  const currentItem = mediaItems[currentIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchStart.x - touchEndX;
    const deltaY = Math.abs(touchStart.y - touchEndY);
    
    // Swipe down to dismiss
    if (touchEndY - touchStart.y > 100 && deltaY > Math.abs(deltaX)) {
      onClose();
      return;
    }
    
    // Horizontal swipe for navigation
    if (deltaY < 50) {
      if (deltaX > 50) {
        onNavigate((currentIndex + 1) % mediaItems.length); // swipe left (next)
      } else if (deltaX < -50) {
        onNavigate((currentIndex - 1 + mediaItems.length) % mediaItems.length); // swipe right (prev)
      }
    }
    setTouchStart(null);
  };

  return (
    <div 
      className={s.overlay} 
      onTouchStart={handleTouchStart} 
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: 'none' }} // Prevent browser zoom/scroll while swiping
    >
      <div className={s.topBar}>
        <span className={s.counter}>{currentIndex + 1} / {mediaItems.length}</span>
        <button onClick={onClose} aria-label="Close Lightbox" className={s.closeBtn}>
          <X style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>
      </div>

      <div className={s.imageArea}>
        {mediaItems.length > 1 && (
          <button onClick={() => onNavigate((currentIndex - 1 + mediaItems.length) % mediaItems.length)} aria-label="Previous Image" className={s.navBtnLeft}>
            <ChevronLeft style={{ width: '1.5rem', height: '1.5rem' }} />
          </button>
        )}
        <div className={s.imageFrame}>
          <Image src={currentItem.url} alt={currentItem.alt || 'Fullscreen photo view'} fill className="object-contain" sizes="100vw" priority />
        </div>
        {mediaItems.length > 1 && (
          <button onClick={() => onNavigate((currentIndex + 1) % mediaItems.length)} aria-label="Next Image" className={s.navBtnRight}>
            <ChevronRight style={{ width: '1.5rem', height: '1.5rem' }} />
          </button>
        )}
      </div>

      <div className={s.caption}>
        <p className={s.captionText}>{currentItem.caption || currentItem.alt}</p>
      </div>
    </div>
  );
}
