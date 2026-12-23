'use client';

import { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '@/data/studio';

function getContrastText(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#0a0a0a' : '#ffffff';
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [textColor, setTextColor] = useState('#ffffff');

  // Track the live accent colour and set contrast text + CSS var
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const accent = root.style.getPropertyValue('--color-accent') || '#2457FF';
      const contrast = getContrastText(accent.trim());
      setTextColor(contrast);
      root.style.setProperty('--testimonial-text-color', contrast);
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['style', 'data-theme-color'] });
    return () => observer.disconnect();
  }, []);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(
          root,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        );
      },
    });

    return () => st.kill();
  }, []);

  useIsomorphicLayoutEffect(() => {
    const quote = quoteRef.current;
    if (!quote) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    gsap.fromTo(
      quote,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
    );
  }, [index]);

  const active = testimonials[index];

  return (
    <section
      ref={rootRef}
      className="testimonials-section py-14 md:py-22 lg:py-30"
    >
      <div className="container-siteee px-6 lg:px-12">
        <div className="mb-10 xl:mb-16">
          <h2 className="font-sans  font-medium tracking-tight text-display-md pacifico-font title-accent-bg">
            What clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-9">
            <div ref={quoteRef}>
              <blockquote className="reddit-sans-font font-medium tracking-tight leading-[45px] md:leading-[55px] lg:leading-[1.15] text-balance text-display-sm">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <footer className="mt-8 flex items-center gap-4">
                <span className="label-mono">{active.author}</span>
                <span className="ts-divider h-px w-8" />
                <span className="label-mono ts-muted">{active.role}, {active.company}</span>
              </footer>
            </div>
          </div>

          <div className="flex items-end gap-3 md:col-span-3 md:justify-end">
            <button
              onClick={prev}
              className="ts-arrow flex h-12 w-12 items-center justify-center rounded-full border transition-colors hover:opacity-70"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={next}
              className="ts-arrow flex h-12 w-12 items-center justify-center rounded-full border transition-colors hover:opacity-70"
              aria-label="Next testimonial"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`ts-dot-active h-1 rounded-full transition-all duration-500 ${
                i === index ? 'w-12' : 'w-4 opacity-40'
              }`}
              style={{ backgroundColor: i === index ? 'currentColor' : 'currentColor' }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
