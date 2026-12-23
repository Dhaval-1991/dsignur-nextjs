'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { siteConfig } from '@/data/site';

const LOADER_COLORS = ['#F4F4F0', '#F1E500', '#FF2851', '#18F15B', '#FFFFFF'];
const LOADER_DURATION =3;

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      setDone(true);
      document.body.classList.remove('is-loading');
      window.dispatchEvent(new CustomEvent('app-ready'));
      return;
    }

    const counter = counterRef.current;
    const logo = logoRef.current;
    const bar = barRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const timeEl = timeRef.current;
    const tagline = taglineRef.current;

    if (!counter || !logo || !bar || !overlay || !content || !tagline) return;

    // Show Ahmedabad time
    if (timeEl) {
      const updateTime = () => {
        timeEl.textContent = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: siteConfig.timezone,
        }).format(new Date());
      };
      updateTime();
    }

    // ── Colour animation on tagline ──
    const colorTl = gsap.timeline({ repeat: -1 });
    LOADER_COLORS.forEach((color) => {
      colorTl.to(tagline, {
        color,
        duration: 0.7,
        ease: 'none',
      });
    });

    document.body.classList.add('is-loading');

    const counterObj = { val: 0 };

    const loadTl = gsap.timeline();

    loadTl
      .fromTo(
        logo,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      )
      .to(
        counterObj,
        {
          val: 100,
          duration: LOADER_DURATION,
          ease: 'power2.inOut',
          onUpdate: () => {
            counter.textContent = String(Math.round(counterObj.val)).padStart(3, '0');
          },
        },
        0,
      )
      .to(
        bar,
        { scaleX: 1, duration: LOADER_DURATION, ease: 'power2.inOut' },
        0,
      );

    // ── Clean blue-to-page fade exit ──
    const loaderExit = gsap.timeline({
      delay: LOADER_DURATION + 0.25,
      onComplete: () => {
        gsap.set(overlay, { display: 'none', pointerEvents: 'none' });
        document.body.classList.remove('is-loading');
        setDone(true);
        window.dispatchEvent(new CustomEvent('app-ready'));
      },
    });

    loaderExit
      .to(content, {
        autoAlpha: 0,
        y: -8,
        duration: 0.45,
        ease: 'power2.out',
      })
      .to(
        overlay,
        { autoAlpha: 0, duration: 0.65, ease: 'power2.inOut' },
        '-=0.10',
      );

    // Timeout fallback in case timeline stalls
    const timeoutId = window.setTimeout(() => {
      setDone(true);
      document.body.classList.remove('is-loading');
      window.dispatchEvent(new CustomEvent('app-ready'));
    }, (LOADER_DURATION + 2) * 1000);

    return () => {
      loadTl.kill();
      loaderExit.kill();
      colorTl.kill();
      window.clearTimeout(timeoutId);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="site-loader"
      aria-hidden="true"
    >
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <div ref={logoRef} className="flex flex-col items-center gap-4">
          <object
            data="/animated-dsignur-logo.svg"
            type="image/svg+xml"
            aria-label={siteConfig.name}
            tabIndex={-1}
            className="h-auto w-[min(72vw,360px)]"
          />
          <span
            ref={taglineRef}
            className="handwritten-tag"
            style={{ color: LOADER_COLORS[0] }}
          >
            {siteConfig.tagline}
          </span>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex items-end justify-between px-5 md:px-12">
        <div className="flex items-center gap-3">
          <span className="label-mono text-background/60">Ahmedabad</span>
          <span ref={timeRef} className="label-mono text-background/60">--:--</span>
        </div>
        <span
          ref={counterRef}
          className="font-sans text-heading-md font-medium tabular-nums text-background md:text-heading-lg"
        >
          000
        </span>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-background/80">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-background" />
      </div>
    </div>
  );
}
