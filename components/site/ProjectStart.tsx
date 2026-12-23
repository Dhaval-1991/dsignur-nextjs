'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { ArrowRight } from 'lucide-react';

export function ProjectStart() {
  const rootRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      gsap.set([headlineRef.current, ctaRef.current], { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([headlineRef.current], { opacity: 0, y: 40 });

      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top 70%',
        onEnter: () => {
          gsap.to(headlineRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          });

          if (ctaRef.current) {
            gsap.fromTo(
              ctaRef.current,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.4 },
            );
          }
        },
      });

      return () => st.kill();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="project-start-section bg-background py-14 md:py-18 lg:py-24 bg-pattern"
    >
      <div className="container-siteee px-6 lg:px-12">
        <div className="project-start-inner">
          <div className="project-start-words">
            <span ref={headlineRef} className="project-start-headline reddit-sans-font title-accent-bg">
              Project Start
            </span>
          </div>

          <div className="project-start-cta">
            <p className="text-body-lg text-muted mb-2">Start Your Next Project</p>
            <p className="handwritten-tag text-primary mb-6">let&apos;s build something unforgettable</p>
            <Link
              ref={ctaRef}
              href="/contact"
              className="project-start-btn group"
            >
              <span>Start Project</span>
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
