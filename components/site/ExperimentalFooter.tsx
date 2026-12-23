'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { ArrowUp } from 'lucide-react';
import { footerNav, siteConfig, marqueeText } from '@/data/site';
import { QrCode } from './QrCode';

function useLocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: siteConfig.timezone,
        }).format(now),
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function ExperimentalFooter() {
  const time = useLocalTime();
  const rootRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!logoRef.current || !rootRef.current) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const context = gsap.context(() => {
      if (bigTextRef.current) {
        gsap.fromTo(
          bigTextRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: bigTextRef.current, start: 'top 85%' },
          },
        );
      }

      ScrollTrigger.create({
        trigger: logoRef.current!,
        start: 'top 90%',
        onEnter: () => {
          gsap.fromTo(
            logoRef.current!,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          );
        },
      });
    }, rootRef);

    return () => {
      context.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-header-theme="light"
      ref={rootRef}
      className="relative overflow-hidden bg-ink text-background"
    >
      {/* Section A: Compact marquee */}
      <div className="overflow-hidden border-y border-background/20 py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="pacifico-font text-[12px] md:text-[16px] tracking-wide">
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      {/* Section B: Huge typography */}
      <div ref={bigTextRef} className="container-site py-14 md:py-20">
        <h2 className="!font-medium mx-auto items-center !flex justify-center footer-big-text font-medium tracking-tight text-display-sm reddit-sans-font title-accent-bg">
          The Design Never Stops 
        </h2>
      </div>

      {/* Section C: Main footer content */}
      <div className="container-siteee px-6 pb-14 md:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8 lg:gap-12">
          {/* Col 1: Logo + description */}
          <div className="md:col-span-1">
            <div ref={logoRef}>
              <Image
                src="/my-logo-white.png"
                alt={siteConfig.name}
                width={300}
                height={90}
                className="footer-logo"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <p className="text-body-sm text-muted mt-4 max-w-xs">
              Independent creative and digital agency. {siteConfig.location}.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              <span className="label-mono-sm text-muted">{time} IST</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="label-mono-sm text-muted mb-4">Navigation</p>
            <ul className="space-y-2">
              {footerNav.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-background transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <p className="label-mono-sm text-muted mb-4">Services</p>
            <ul className="space-y-2">
              <li>
                <Link href="/services/brand-identity" className="text-body-sm text-background hover:text-accent transition-colors">Brand Identity</Link>
              </li>
              <li>
                <Link href="/services/graphic-design" className="text-body-sm text-background hover:text-accent transition-colors">Graphic Design</Link>
              </li>
              <li>
                <Link href="/services/social-media-design" className="text-body-sm text-background hover:text-accent transition-colors">Social Media Design</Link>
              </li>
              <li>
                <Link href="/services/web-design-development" className="text-body-sm text-background hover:text-accent transition-colors">Web Design & Development</Link>
              </li>
              <li>
                <Link href="/services/video-editing" className="text-body-sm text-background hover:text-accent transition-colors">Video Editing</Link>
              </li>
              <li>
                <Link href="/services/motion-graphics" className="text-body-sm text-background hover:text-accent transition-colors">Motion Graphics</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact + Social + QR */}
          <div>
            <p className="label-mono-sm text-muted mb-4">Contact</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-body-sm text-background transition-colors hover:text-accent block"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="text-body-sm text-background transition-colors hover:text-accent block mt-2"
            >
              {siteConfig.phone}
            </a>
            <p className="text-body-sm text-muted mt-2 max-w-[200px]">
              {siteConfig.address}
            </p>

            <div className="mt-5">
              <p className="label-mono-sm text-muted mb-2">Follow us on Instagram</p>
              <QrCode
                url={siteConfig.social[0].href}
                size={120}
                alt="QR code linking to DSIGNUR Instagram"
              />
              <a
                href={siteConfig.social[0].href}
                target="_blank"
                rel="noreferrer"
                className="text-body-sm text-background hover:text-accent transition-colors block mt-2"
              >
                {siteConfig.social[0].label} — @dsignur.com_
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section D: Compact bottom bar */}
      <div className="container-site flex flex-col items-start justify-between gap-3 border-t border-background/20 py-5 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="label-mono-sm text-muted">
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span className="label-mono-sm text-muted">{siteConfig.location}</span>
          {footerNav.legal.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="label-mono-sm text-muted transition-colors hover:text-background"
            >
              {item.label}
            </Link>
          ))}
          <span className="handwritten-tag text-accent">{siteConfig.tagline}</span>
        </div>
        <button
          onClick={scrollToTop}
          className="label-mono-sm group flex items-center gap-2 text-background transition-colors hover:text-accent"
        >
          Back to top
          <ArrowUp
            size={12}
            className="transition-transform group-hover:-translate-y-1"
          />
        </button>
      </div>
    </footer>
  );
}
