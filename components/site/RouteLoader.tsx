'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { gsap } from '@/lib/gsap';
import { siteConfig } from '@/data/site';

const LOADER_COLORS = ['#2457FF', '#F1E500', '#FF2851', '#18F15B', '#F4F4F0'];
const SESSION_KEY = 'dsignur-first-visit-done';

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'Home';
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return 'Home';
  const last = parts[parts.length - 1];
  return last
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function RouteLoader() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) return;

    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const logo = logoRef.current;
    const label = labelRef.current;
    const tagline = taglineRef.current;

    if (!overlay || !panel || !logo || !label || !tagline) return;

    setActive(true);

    const tl = gsap.timeline({
      onComplete: () => setActive(false),
    });

    tl.set(overlay, { display: 'flex' })
      .set(panel, { yPercent: 100 })
      .set([logo, label, tagline], { opacity: 0, y: 10 })
      .to(panel, { yPercent: 0, duration: 0.3, ease: 'power3.out' })
      .to(logo, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out' }, '-=0.1')
      .to(label, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out' }, '-=0.15')
      .to(tagline, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out' }, '-=0.15')
      .to({}, { duration: 0.3 })
      .to(tagline, { opacity: 0, duration: 0.2 }, '+=0.1')
      .to(label, { opacity: 0, duration: 0.2 }, '<')
      .to(logo, { opacity: 0, duration: 0.2 }, '<')
      .to(panel, { yPercent: -100, duration: 0.3, ease: 'power3.in' }, '-=0.1')
      .set(overlay, { display: 'none' });

    const timeoutId = window.setTimeout(() => setActive(false), 2000);

    return () => {
      tl.kill();
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ display: 'none' }}
      aria-hidden="true"
    >
      <div
        ref={panelRef}
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink"
      >
        <div ref={logoRef} className="flex items-center">
          <Image
            src="/my-logo-white.png"
            alt={siteConfig.name}
            width={120}
            height={32}
            className="h-auto w-auto max-w-[120px]"
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div ref={labelRef} className="label-mono text-background/60">
          {getRouteLabel(pathname)}
        </div>
        <p ref={taglineRef} className="handwritten-tag text-accent">
          {siteConfig.tagline}
        </p>
      </div>
    </div>
  );
}
