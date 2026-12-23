'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

type MicroAnimationProps = {
  type?: 'dot' | 'arrow' | 'asterisk' | 'bracket' | 'line';
  className?: string;
};

export function MicroAnimation({
  type = 'dot',
  className = '',
}: MicroAnimationProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let tl: gsap.core.Tween | undefined;

    switch (type) {
      case 'dot':
        tl = gsap.to(el, {
          opacity: 0.3,
          scale: 0.8,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        break;
      case 'arrow':
        tl = gsap.to(el, {
          x: 4,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        break;
      case 'asterisk':
        tl = gsap.to(el, {
          rotation: 180,
          duration: 4,
          repeat: -1,
          ease: 'none',
        });
        break;
      case 'bracket':
        tl = gsap.to(el, {
          x: 3,
          opacity: 0.5,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        break;
      case 'line':
        tl = gsap.to(el, {
          scaleX: 1.5,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        break;
    }

    return () => {
      tl?.kill();
    };
  }, [type]);

  const content = () => {
    switch (type) {
      case 'dot':
        return <span className="inline-block h-2 w-2 rounded-full bg-accent" />;
      case 'arrow':
        return (
          <span className="inline-block text-accent">→</span>
        );
      case 'asterisk':
        return (
          <span className="inline-block text-accent" style={{ fontSize: '14px' }}>✳</span>
        );
      case 'bracket':
        return (
          <span className="inline-block text-accent" style={{ fontSize: '14px' }}>›</span>
        );
      case 'line':
        return (
          <span
            className="inline-block h-px w-6 bg-accent origin-left"
          />
        );
    }
  };

  return (
    <span ref={ref} className={`inline-flex items-center ${className}`}>
      {content()}
    </span>
  );
}
