'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

type ScriptAccentProps = {
  text: string;
  className?: string;
};

export function ScriptAccent({ text, className = '' }: ScriptAccentProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let st: ScrollTrigger | undefined;
    let ctx: gsap.Context | undefined;

    ctx = gsap.context(() => {
      st = ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          );
        },
      });
    });

    return () => {
      st?.kill();
      ctx?.revert();
    };
  }, []);

  return (
    <span
      ref={ref}
      className={`handwritten-tag text-primary ${className}`}
    >
      {text}
    </span>
  );
}
