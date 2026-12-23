'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { studio } from '@/data/studio';

export function AgencyIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);

  const setWordRef = (el: HTMLSpanElement | null, i: number) => {
    if (el) wordRefs.current[i] = el;
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const words = wordRefs.current.filter(Boolean);

    if (prefersReduced) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(words, { opacity: 0, yPercent: 40 });

    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top 70%',
      onEnter: () => {
        gsap.to(words, {
          opacity: 1,
          yPercent: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.04,
        });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  const introWords = studio.introLarge.split(' ');

  return (
    <section
      ref={rootRef}
      id="introduction"
      className="bg-background py-10 sm:py-16 lg:py-24 bg-pattern"
    >
      <div className="container-sitee px-6">
        <p className="label-mono-sm mb-3 sm:mb-6 md:mb-8 text-[#000]">
          — The studio
        </p>
        <p className="text-heading-sm sm:text-heading-md md:text-heading-md text-balance md:text-display-sm font-medium tracking-tight !leading-[30px] sm:!leading-[45px] md:!leading-[60px] xl:!leading-[85px]  reddit-sans-font">
          {introWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span
                ref={(el) => setWordRef(el, i)}
                className="inline-block"
              >
                {word}&nbsp;
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
