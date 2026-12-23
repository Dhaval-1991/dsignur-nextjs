'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

// Parallax limits (px) — small enough that the 6% overflow buffer always covers the gap
const BG_MAX   = 5;
const ART_MAX  = 10;
const TYPO_MAX = 4;

export function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const bgRef       = useRef<HTMLDivElement>(null);
  const artRef      = useRef<HTMLDivElement>(null);
  const typoRef     = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const grainRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Entrance timeline (starts after preloader: ~2.8s) ──
    const tl = gsap.timeline({
      delay: 2.8,
      defaults: { ease: 'power3.out' },
    });

    tl.fromTo(bgRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1,    duration: 1.8 },
        0,
      )
      .fromTo(artRef.current,
        { opacity: 0, y: '2%', scale: 1.04 },
        { opacity: 1, y: '0%', scale: 1,    duration: 1.5 },
        0.25,
      )
      .fromTo(typoRef.current,
        { opacity: 0, y: '1.5%', filter: 'blur(10px)' },
        { opacity: 1, y: '0%',   filter: 'blur(0px)', duration: 1.3 },
        0.55,
      )
      .fromTo(ctaRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0,  duration: 0.9 },
        1.05,
      );

    if (prefersReduced) return;

    // ── Breathing animation on background layer ──
    gsap.to(bgRef.current, {
      scale: 1.025,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 4.5,
    });

    // ── Grain flicker ──
    gsap.to(grainRef.current, {
      backgroundPosition: '200% 200%',
      duration: 0.12,
      repeat: -1,
      repeatRefresh: true,
      ease: 'none',
    });

    // ── Mouse parallax (desktop-only) ──
    const canHover = window.matchMedia('(hover: hover)').matches;
    let cleanupMouse: (() => void) | undefined;

    if (canHover) {
      const bgX   = gsap.quickTo(bgRef.current,   'x', { duration: 2.2,  ease: 'power2.out' });
      const bgY   = gsap.quickTo(bgRef.current,   'y', { duration: 2.2,  ease: 'power2.out' });
      const artX  = gsap.quickTo(artRef.current,  'x', { duration: 1.4,  ease: 'power3.out' });
      const artY  = gsap.quickTo(artRef.current,  'y', { duration: 1.4,  ease: 'power3.out' });
      const typX  = gsap.quickTo(typoRef.current, 'x', { duration: 1.8,  ease: 'power2.out' });
      const typY  = gsap.quickTo(typoRef.current, 'y', { duration: 1.8,  ease: 'power2.out' });

      const onMove = (e: MouseEvent) => {
        // Normalized -1 → +1
        const nx = (e.clientX / window.innerWidth  - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        bgX(nx * BG_MAX);
        bgY(ny * BG_MAX);
        artX(nx * ART_MAX);
        artY(ny * ART_MAX);
        typX(nx * TYPO_MAX);
        typY(ny * TYPO_MAX);
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      cleanupMouse = () => window.removeEventListener('mousemove', onMove);
    }

    // ── Scroll parallax ──
    // Each layer moves at a different rate — combined with the 6% overflow,
    // the maximum scroll displacement stays inside the buffer.
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.4,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(bgRef.current,   { y: p * 30  });
        gsap.set(artRef.current,  { y: p * 60  });
        gsap.set(typoRef.current, { y: p * 45  });
      },
    });

    return () => {
      tl.kill();
      st.kill();
      cleanupMouse?.();
    };
  }, []);

  // Both buttons navigate directly to their dedicated pages — no scrolling.

  return (
    <section data-header-theme="light"
      ref={sectionRef}
      className="hero-section"
      aria-label="Hero — Designing Stories That Leave a Mark"
    >
      {/* ─── Background layer ─── */}
      <div ref={bgRef} className="hero-layer hero-bg" aria-hidden="true">
        <Image
          src="/hero-layers/Background_Layer.png"
          alt=""
          fill
          priority
          quality={92}
          sizes="110vw"
          className="hero-img"
        />
        <div ref={grainRef} className="hero-grain" />
        <div className="hero-vignette" />
      </div>

      {/* ─── Artwork layer ─── */}
      <div ref={artRef} className="hero-layer hero-art" aria-hidden="true">
        <Image
          src="/hero-layers/Artwork_Layer.png"
          alt=""
          fill
          priority
          quality={92}
          sizes="110vw"
          className="hero-img"
        />
      </div>

      {/* ─── Typography layer ─── */}
      <div ref={typoRef} className="hero-layer hero-typo">
        <div className="hero-typo-inner">
          <Image
            src="/hero-layers/Typography_Layer.png"
            alt="Designing Stories That Leave a Mark — Branding · Visual Identity · Digital · Packaging · Illustration"
            fill
            priority
            quality={95}
            sizes="110vw"
            className="hero-img"
          />
        </div>
      </div>

      {/* ─── CTA buttons ─── */}
      {/* <div ref={ctaRef} className="hero-cta" style={{ opacity: 0 }}>
        <Link
          href="/work"
          className="hero-btn hero-btn--primary"
          aria-label="Explore our work"
        >
          <span>Explore Work</span>
          <span className="hero-btn__arrow" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.2} />
          </span>
        </Link>

        <Link
          href="/contact"
          className="hero-btn hero-btn--outline"
          aria-label="Start a project"
        >
          <span>Start Project</span>
          <span className="hero-btn__arrow" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.2} />
          </span>
        </Link>
      </div> */}

      {/* ─── Ambient glow ─── */}
      <div className="hero-glow" aria-hidden="true" />
    </section>
  );
}
