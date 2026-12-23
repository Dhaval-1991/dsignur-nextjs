'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';

const ACCENT_PALETTE = ['#2457FF', '#60A5FA', '#F1E500', '#FF2851', '#18F15B'];

type DoodleConfig = {
  id: string;
  className: string;
  svg: (color: string) => string;
  motion: 'float' | 'rotate' | 'scale' | 'drift' | 'orbit';
  depth: number;
  delay: number;
  mobileHidden?: boolean;
};

const DOODLES: DoodleConfig[] = [
  {
    id: 'star-tl',
    className: 'top-[14%] left-[8%] md:left-[12%]',
    svg: (c) => `<path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`,
    motion: 'rotate',
    depth: 0.4,
    delay: 0,
  },
  {
    id: 'arrow-tr',
    className: 'top-[18%] right-[10%] md:right-[14%]',
    svg: (c) => `<path d="M2 22 C 8 18, 14 6, 22 2 M22 2 L 16 4 M22 2 L 20 8" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    motion: 'float',
    depth: 0.6,
    delay: 1.5,
  },
  {
    id: 'underline-bl',
    className: 'bottom-[22%] left-[12%] md:left-[16%]',
    svg: (c) => `<path d="M2 10 Q 15 2, 30 8 T 58 6" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
    motion: 'drift',
    depth: 0.3,
    delay: 0.8,
  },
  {
    id: 'spiral-br',
    className: 'bottom-[18%] right-[12%] md:right-[16%]',
    svg: (c) => `<path d="M16 16 m -2 0 a 2 2 0 1 0 4 0 a 4 4 0 1 0 -8 0 a 6 6 0 1 0 12 0 a 8 8 0 1 0 -16 0" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
    motion: 'scale',
    depth: 0.5,
    delay: 2.2,
  },
  {
    id: 'circle-mr',
    className: 'top-[45%] right-[6%] md:right-[8%]',
    svg: (c) => `<circle cx="16" cy="16" r="14" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    motion: 'rotate',
    depth: 0.7,
    delay: 1.0,
    mobileHidden: true,
  },
  {
    id: 'cross-ml',
    className: 'top-[50%] left-[6%] md:left-[8%]',
    svg: (c) => `<path d="M16 4 L16 28 M4 16 L28 16" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
    motion: 'float',
    depth: 0.35,
    delay: 2.8,
    mobileHidden: true,
  },
  {
    id: 'spark-bc',
    className: 'bottom-[10%] left-[45%]',
    svg: (c) => `<path d="M16 4 L16 28 M4 16 L28 16 M8 8 L24 24 M24 8 L8 24" stroke="${c}" stroke-width="1" stroke-linecap="round" opacity="0.7"/>`,
    motion: 'scale',
    depth: 0.25,
    delay: 3.5,
    mobileHidden: true,
  },
  {
    id: 'wavy-tr2',
    className: 'top-[30%] right-[20%] md:right-[24%]',
    svg: (c) => `<path d="M2 16 Q 8 8, 14 16 T 26 16" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
    motion: 'drift',
    depth: 0.45,
    delay: 1.8,
    mobileHidden: true,
  },
];

export function HeroDoodles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const doodleRefs = useRef<HTMLDivElement[]>([]);

  const setRef = (el: HTMLDivElement | null, i: number) => {
    if (el) doodleRefs.current[i] = el;
  };

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    const doodles = doodleRefs.current.filter(Boolean);
    const cleanups: (() => void)[] = [];

    if (prefersReduced) {
      doodles.forEach((d) => {
        d.style.opacity = '0.6';
        d.style.color = ACCENT_PALETTE[0];
      });
      return;
    }

    // Color cycling per doodle
    doodles.forEach((doodle, i) => {
      const config = DOODLES[i];
      const svg = doodle.querySelector('svg');
      if (!svg) return;

      const colorIndex = i % ACCENT_PALETTE.length;
      const tl = gsap.timeline({ repeat: -1, delay: config.delay });
      const cycleDuration = 6 + (i % 3) * 2;

      const colors = [
        ACCENT_PALETTE[colorIndex],
        ACCENT_PALETTE[(colorIndex + 1) % ACCENT_PALETTE.length],
        ACCENT_PALETTE[(colorIndex + 2) % ACCENT_PALETTE.length],
        ACCENT_PALETTE[(colorIndex + 3) % ACCENT_PALETTE.length],
        ACCENT_PALETTE[colorIndex],
      ];

      colors.forEach((color, ci) => {
        tl.to(doodle, {
          color,
          duration: cycleDuration / colors.length,
          ease: 'none',
          onStart: () => {
            svg.innerHTML = config.svg(color);
          },
        });
      });

      // Idle motion
      const idleConfig: Record<string, gsap.TweenVars> = {
        float: { y: '+=' + (8 + config.depth * 4), duration: 3 + config.delay, repeat: -1, yoyo: true, ease: 'sine.inOut' },
        rotate: { rotation: '+=' + (config.depth > 0.5 ? 360 : -360), duration: 20 + config.delay * 2, repeat: -1, ease: 'none' },
        scale: { scale: 1.06, duration: 2.5 + config.delay, repeat: -1, yoyo: true, ease: 'sine.inOut' },
        drift: { x: '+=' + (6 + config.depth * 6), duration: 4 + config.delay, repeat: -1, yoyo: true, ease: 'sine.inOut' },
        orbit: { rotation: 360, duration: 15, repeat: -1, ease: 'none' },
      };

      const idleTween = gsap.to(doodle, idleConfig[config.motion]);

      cleanups.push(() => {
        tl.kill();
        idleTween.kill();
      });
    });

    // Cursor reaction
    if (canHover) {
      const xTo = doodles.map((d) =>
        gsap.quickTo(d, 'x', { duration: 1, ease: 'power2.out' }),
      );
      const yTo = doodles.map((d) =>
        gsap.quickTo(d, 'y', { duration: 1, ease: 'power2.out' }),
      );

      const onMove = (e: MouseEvent) => {
        const cx = (e.clientX / window.innerWidth - 0.5) * 2;
        const cy = (e.clientY / window.innerHeight - 0.5) * 2;
        doodles.forEach((_, i) => {
          const config = DOODLES[i];
          xTo[i](cx * config.depth * 6);
          yTo[i](cy * config.depth * 6);
        });
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      cleanups.push(() => window.removeEventListener('mousemove', onMove));
    }

    // Scroll reaction — drift outward + fade
    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;
        doodles.forEach((doodle, i) => {
          const config = DOODLES[i];
          const dir = i % 2 === 0 ? 1 : -1;
          gsap.set(doodle, {
            opacity: 0.7 * (1 - p * 0.8),
            x: dir * p * (10 + config.depth * 10),
            y: -p * (8 + config.depth * 8),
          });
        });
      },
    });

    cleanups.push(() => st.kill());

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[1]"
      aria-hidden
    >
      {DOODLES.map((doodle, i) => (
        <div
          key={doodle.id}
          ref={(el) => setRef(el, i)}
          className={`absolute ${doodle.className} ${
            doodle.mobileHidden ? 'hidden md:block' : ''
          }`}
          style={{ opacity: 0, willChange: 'transform, opacity, color' }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            dangerouslySetInnerHTML={{
              __html: doodle.svg(ACCENT_PALETTE[i % ACCENT_PALETTE.length]),
            }}
          />
        </div>
      ))}
    </div>
  );
}
