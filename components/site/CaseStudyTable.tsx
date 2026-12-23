'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState, useCallback } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';

export function CaseStudyTable() {
  const rootRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<HTMLAnchorElement[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const list = projects;

  const onRowEnter = useCallback((index: number) => {
    setHoveredIndex(index);
    const preview = previewRef.current;
    const previewImg = previewImgRef.current;
    const root = rootRef.current;
    const row = rowRefs.current[index];
    if (!preview || !previewImg || !root || !row) return;

    const rootRect = root.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    gsap.set(preview, {
      top: rowRect.top - rootRect.top + rowRect.height / 2,
      left: rowRect.left - rootRect.left + rowRect.width / 2,
      xPercent: -50,
      yPercent: -50,
    });
    previewImg.src = list[index].cover.src;
    gsap.killTweensOf(preview);
    gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
  }, [list]);

  const onRowLeave = useCallback(() => {
    setHoveredIndex(null);
    const preview = previewRef.current;
    if (!preview) return;
    gsap.killTweensOf(preview);
    gsap.to(preview, { autoAlpha: 0, scale: 0.92, duration: 0.3, ease: 'power3.out' });
  }, []);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const rows = rowRefs.current.filter(Boolean);
    const ctx = gsap.context(() => {
      gsap.from(rows, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: root, start: 'top 75%' },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="case-study-table-section relative bg-background py-14 md:py-22 lg:py-30 bg-pattern"
    >
      <div className="container-siteee">
        <div className="mb-8 md:mb-12 lg:mb-16 px-6">
          <p className="label-mono-sm text-black mb-4">02 — Case studies</p>
          <h2 className="reddit-sans-font text-display-sm font-medium tracking-tight title-accent-bg">
            Selected Work
          </h2>
        </div>

        <div className="case-study-table">
          {list.map((project, i) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              ref={(el) => { if (el) rowRefs.current[i] = el; }}
              className={`case-study-row ${hoveredIndex === i ? 'is-hovered' : ''}`}
              onMouseEnter={() => onRowEnter(i)}
              onMouseLeave={onRowLeave}
            >
              <span className="cs-col cs-number label-mono">{project.index}</span>
              <span className="cs-col cs-name font-sans font-medium tracking-tight">{project.title}</span>
              <span className="cs-col cs-client label-mono-sm hidden md:inline">{project.client}</span>
              <span className="cs-col cs-services label-mono-sm hidden lg:inline">
                {project.services.join(' · ')}
              </span>
              <span className="cs-col cs-arrow">
                <ArrowRight size={18} className="cs-arrow-icon" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Floating preview image */}
      <div
        ref={previewRef}
        className="case-study-preview"
        style={{ opacity: 0 }}
      >
        <img
          ref={previewImgRef}
          src=""
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
