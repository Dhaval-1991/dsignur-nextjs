'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

export function CustomCursor() {
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const labelEl = labelRef.current;
    if (!labelEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !canHover) return;

    gsap.set(labelEl, { xPercent: -50, yPercent: -50, opacity: 0 });

    const labelX = gsap.quickTo(labelEl, 'x', { duration: 0.2, ease: 'power3.out' });
    const labelY = gsap.quickTo(labelEl, 'y', { duration: 0.2, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (label) {
        gsap.to(labelEl, { opacity: 1, duration: 0.2 });
        labelX(e.clientX + 16);
        labelY(e.clientY + 16);
      }
    };

    const onLeave = () => {
      gsap.to(labelEl, { opacity: 0, duration: 0.3 });
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const viewEl = target.closest('[data-cursor="view"]');
      const dragEl = target.closest('[data-cursor="drag"]');
      const externalEl = target.closest('[data-cursor="external"]');

      if (viewEl) {
        setLabel('VIEW');
      } else if (dragEl) {
        setLabel('DRAG');
      } else if (externalEl) {
        setLabel(null);
      } else {
        setLabel(null);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', checkHover);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', checkHover);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [label]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={labelRef}
        className="fixed left-0 top-0 rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em]"
        style={{
          borderColor: 'var(--color-accent)',
          color: 'var(--color-fg)',
          backgroundColor: 'var(--color-bg)',
        }}
      >
        {label}
      </div>
    </div>
  );
}
