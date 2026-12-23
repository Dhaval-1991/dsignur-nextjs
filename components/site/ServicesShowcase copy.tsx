'use client';

import { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { showcaseServices } from '@/data/servicesShowcase';

const SVCS = showcaseServices;
const COUNT = SVCS.length;

// Timeline segment proportions (relative units on the master timeline)
const INTRO_DURATION = 0.55;
const IMAGE_ENTER = 0.28;
const IMAGE_HOLD = 0.16;
const IMAGE_EXIT = 0.30;
const IMAGE_GAP = 0.06;
const SERVICE_SEGMENT = IMAGE_ENTER + IMAGE_HOLD + IMAGE_EXIT + IMAGE_GAP;
const FINAL_EXIT_DURATION = 0.25;

export function ServicesShowcase() {
  const sectionRef   = useRef<HTMLElement>(null);
  const stickyRef    = useRef<HTMLDivElement>(null);
  const arrowRef     = useRef<HTMLSpanElement>(null);
  const listRef      = useRef<HTMLUListElement>(null);
  const rowRefs      = useRef<HTMLLIElement[]>([]);
  const imageRefs    = useRef<HTMLDivElement[]>([]);
  const descRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef       = useRef<HTMLAnchorElement>(null);
  const handRef      = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const counterRef   = useRef<HTMLSpanElement>(null);
  const counterWrapRef = useRef<HTMLDivElement>(null);
  const labelWrapRef = useRef<HTMLSpanElement>(null);
  const markersRef   = useRef<HTMLSpanElement[]>([]);
  const contentAnimRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const hoverActiveRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const moveArrow = useCallback((index: number) => {
    const arrow = arrowRef.current;
    const row   = rowRefs.current[index];
    const list  = listRef.current;
    if (!arrow || !row || !list) return;
    const rowRect  = row.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    const targetY  = rowRect.top - listRect.top + rowRect.height / 2;
    gsap.to(arrow, { y: targetY, duration: 0.5, ease: 'power3.inOut', overwrite: 'auto' });
  }, []);

  const updateMarkers = useCallback((index: number) => {
    markersRef.current.forEach((m, i) => {
      if (!m) return;
      m.style.opacity         = i <= index ? '1' : '0.22';
      m.style.backgroundColor = i === index ? 'var(--color-accent)' : 'var(--services-muted)';
      m.style.transform       = i === index ? 'scaleY(1.6)' : 'scaleY(1)';
    });
  }, []);

  const highlightRow = useCallback((index: number) => {
    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      if (i === index) {
        row.setAttribute('aria-current', 'true');
        row.style.transform = 'translateX(8px)';
        row.style.opacity   = '1';
      } else {
        row.removeAttribute('aria-current');
        row.style.transform = 'translateX(0)';
        row.style.opacity   = '0.5';
      }
    });
  }, []);

  // Swap description/CTA/handwritten — animate the inner content wrapper only
  const swapContent = useCallback((index: number) => {
    const svc  = SVCS[index];
    const desc = descRef.current;
    const cta  = ctaRef.current;
    const hand = handRef.current;
    const ul   = underlineRef.current;

    if (desc) {
      gsap.to(desc, {
        y: -12, opacity: 0, duration: 0.22, ease: 'power3.in',
        onComplete: () => {
          desc.textContent = svc.description;
          gsap.fromTo(desc, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' });
        },
      });
    }
    if (cta) {
      gsap.to(cta, {
        y: -12, opacity: 0, duration: 0.22, ease: 'power3.in', delay: 0.06,
        onComplete: () => {
          (cta as HTMLAnchorElement).href = svc.cta.href;
          const lbl = cta.querySelector('.svc-cta-label') as HTMLElement | null;
          if (lbl) lbl.textContent = svc.cta.label;
          gsap.fromTo(cta, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' });
        },
      });
    }
    if (hand) {
      gsap.to(hand, {
        y: -10, opacity: 0, duration: 0.2, ease: 'power3.in',
        onComplete: () => {
          hand.textContent = svc.shortLabel;
          gsap.fromTo(hand, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
          if (ul) gsap.fromTo(ul, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power3.out', delay: 0.1 });
        },
      });
    }
  }, []);

  const setActive = useCallback((index: number) => {
    if (index === activeIdxRef.current) return;
    activeIdxRef.current = index;
    setActiveIdx(index);
    moveArrow(index);
    updateMarkers(index);
    highlightRow(index);
    swapContent(index);
  }, [moveArrow, updateMarkers, highlightRow, swapContent]);

  const skipServices = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const next = section.nextElementSibling as HTMLElement | null;
    if (next) {
      const top = next.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const sticky  = stickyRef.current;
    if (!section || !sticky) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const images = imageRefs.current.filter(Boolean);

      // ── Initial state: ALL images hidden below ──
      gsap.set(images, {
        autoAlpha: 0,
        yPercent: 115,
        scale: 0.96,
        pointerEvents: 'none',
      });
      // Controlled stacking order: earlier services on top so outgoing sits above incoming
      images.forEach((img, i) => {
        if (img) gsap.set(img, { zIndex: COUNT - i });
      });
      gsap.set(arrowRef.current, { autoAlpha: 1 });

      if (prefersReduced) {
        if (counterRef.current) counterRef.current.textContent = '85+';
        gsap.set(images[0], { autoAlpha: 1, yPercent: 0, scale: 1 });
        moveArrow(0);
        updateMarkers(0);
        highlightRow(0);
        return;
      }

      // ── Counter entrance + count-up (runs once) ──
      const counterEl = counterRef.current;
      const counterWrap = counterWrapRef.current;
      const labelWrap = labelWrapRef.current;

      if (counterWrap) {
        gsap.fromTo(counterWrap, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });
      }
      if (labelWrap) {
        gsap.fromTo(labelWrap, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power3.out', delay: 0.25 });
      }
      if (counterEl) {
        const counter = { value: 0 };
        gsap.to(counter, {
          value: 85,
          duration: 2.1,
          ease: 'power2.out',
          snap: { value: 1 },
          scrollTrigger: { trigger: section, start: 'top 75%', once: true },
          onUpdate: () => {
            counterEl.textContent = `${Math.round(counter.value)}+`;
          },
        });
      }

      // ── Service list entrance ──
      gsap.from(rowRefs.current.filter(Boolean), {
        opacity: 0, x: -16, duration: 0.45, ease: 'power3.out', stagger: 0.045,
        scrollTrigger: { trigger: section, start: 'top 80%', once: true },
      });
      gsap.from(arrowRef.current, {
        opacity: 0, duration: 0.3,
        scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        onComplete: () => { moveArrow(0); updateMarkers(0); highlightRow(0); },
      });

      // ── Single scrubbed master timeline controlling ALL images ──
      const totalDuration =
        INTRO_DURATION +
        COUNT * SERVICE_SEGMENT +
        FINAL_EXIT_DURATION;

      const servicesTimeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalDuration * window.innerHeight}`,
          pin: sticky,
          pinSpacing: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (hoverActiveRef.current) return;
            updateActiveFromTimeline(self.progress);
          },
        },
      });
      timelineRef.current = servicesTimeline;

      function updateActiveFromTimeline(progress: number) {
        const t = progress * totalDuration;
        if (t < INTRO_DURATION) {
          if (activeIdxRef.current !== 0) setActive(0);
          return;
        }
        const local = t - INTRO_DURATION;
        const index = Math.min(COUNT - 1, Math.floor(local / SERVICE_SEGMENT));
        if (index !== activeIdxRef.current) setActive(index);
      }

      // Build per-image enter/hold/exit sequence
      images.forEach((image, index) => {
        const segmentStart = INTRO_DURATION + index * SERVICE_SEGMENT;
        servicesTimeline
          .fromTo(
            image,
            { yPercent: 115, autoAlpha: 0, scale: 0.96 },
            { yPercent: 0, autoAlpha: 1, scale: 1, duration: IMAGE_ENTER, immediateRender: false },
            segmentStart,
          )
          .to(
            image,
            { yPercent: -12, autoAlpha: 1, duration: IMAGE_HOLD },
            segmentStart + IMAGE_ENTER,
          )
          .to(
            image,
            { yPercent: -120, autoAlpha: 0, scale: 0.97, duration: IMAGE_EXIT },
            segmentStart + IMAGE_ENTER + IMAGE_HOLD,
          );
      });

      // Final exit for the last image (ensures it fades out fully)
      servicesTimeline.to(
        images[COUNT - 1],
        {
          yPercent: -125,
          autoAlpha: 0,
          scale: 0.97,
          duration: FINAL_EXIT_DURATION,
          ease: 'none',
        },
        INTRO_DURATION + COUNT * SERVICE_SEGMENT,
      );

      // Subtle parallax on counter
      gsap.to(counterWrapRef.current, {
        yPercent: -4, ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'top top',
          end: () => `+=${totalDuration * window.innerHeight}`, scrub: true,
        },
      });
    }, sectionRef);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        moveArrow(activeIdxRef.current);
        ScrollTrigger.refresh();
      }, 120);
    };
    window.addEventListener('resize', onResize);

    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      moveArrow(activeIdxRef.current);
    });

    return () => {
      ctx.revert();
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Hover behaviour: subtle preview, scroll state remains source of truth ──
  const onRowEnter = useCallback((index: number) => {
    hoverActiveRef.current = true;
    const tl = timelineRef.current;
    if (!tl) return;
    // Jump the scrubbed timeline to the start of this service's enter phase
    const targetTime = INTRO_DURATION + index * SERVICE_SEGMENT + IMAGE_ENTER * 0.5;
    tl.scrollTrigger?.scroll(targetTime / totalDurationConst());
  }, []);

  const onRowLeave = useCallback(() => {
    hoverActiveRef.current = false;
    // Restore timeline to actual scroll position
    const tl = timelineRef.current;
    if (!tl || !tl.scrollTrigger) return;
    tl.scrollTrigger?.scroll(tl.scrollTrigger.scroll());
  }, []);

  function totalDurationConst() {
    return INTRO_DURATION + COUNT * SERVICE_SEGMENT + FINAL_EXIT_DURATION;
  }

  const activeSvc = SVCS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Creative services"
      className="services-section relative"
    >
      <div ref={stickyRef} className="services-sticky">

        {/* ── 85+ Projects counter ── */}
        <div ref={counterWrapRef} className="services-counter-wrap pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center select-none">
          <div className="projects-counter">
            <span ref={counterRef} className="projects-counter-number">0+</span>
            <span className="script-reveal">
              <span ref={labelWrapRef} className="projects-counter-label">Projects</span>
            </span>
          </div>
        </div>

        {/* ── Desktop three-column grid ── */}
        <div className="services-grid container-site relative z-10 h-full">

          {/* LEFT — service list */}
          <div className="services-left flex flex-col justify-center h-full">
            <p className="label-mono-sm services-muted-text mb-6 select-none">WHAT WE CREATE</p>

            <div
              className="services-list-wrap relative"
              onPointerLeave={onRowLeave}
            >
              <span
                ref={arrowRef}
                className="services-arrow"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              >→</span>

              <ul ref={listRef} className="services-list" role="list">
                {SVCS.map((svc, i) => (
                  <li
                    key={svc.slug}
                    ref={(el) => { if (el) rowRefs.current[i] = el; }}
                    className="svc-row"
                    style={{ opacity: i === 0 ? 1 : 0.5, transform: i === 0 ? 'translateX(8px)' : 'translateX(0)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}
                    onPointerEnter={() => onRowEnter(i)}
                    onFocus={() => onRowEnter(i)}
                    aria-current={activeIdx === i ? 'true' : undefined}
                    tabIndex={0}
                    role="button"
                    aria-label={`Activate ${svc.title}`}
                  >
                    <span className="svc-number label-mono-sm">{svc.index}</span>
                    <span className="svc-name font-sans font-medium tracking-tight">{svc.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="services-skip mt-10">
              <button
                type="button"
                onClick={skipServices}
                className="label-mono-sm services-muted-text hover:services-text transition-colors"
              >
                SKIP SERVICES
              </button>
              <div className="services-markers mt-3 flex items-end gap-2" aria-hidden="true">
                {SVCS.map((_, i) => (
                  <span
                    key={i}
                    ref={(el) => { if (el) markersRef.current[i] = el; }}
                    className="services-marker"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* CENTRE — image stage */}
          <div className="services-center relative h-full">
            <div className="service-image-stage">
              {SVCS.map((svc, i) => {
                const img = svc.images[0];
                const variantClass =
                  svc.imageVariant === 'square'
                    ? 'svc-img--square'
                    : svc.imageVariant === 'poster'
                      ? 'svc-img--poster'
                      : 'svc-img--landscape';
                return (
                  <div
                    key={svc.slug}
                    ref={(el) => { if (el) imageRefs.current[i] = el; }}
                    className={`svc-project-image ${variantClass}`}
                    style={{
                      '--svc-rotate': `${svc.rotate}deg`,
                      '--svc-offset-x': `${svc.offsetX}vw`,
                    } as React.CSSProperties}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 88vw, 42vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — vertically centred description */}
          <aside className="services-right-column">
            <div className="services-right-content-position">
              <div ref={contentAnimRef} className="services-right-content-animated">
                <span
                  className="services-dot"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                  aria-hidden="true"
                />
                <p ref={descRef} className="services-desc services-text">
                  {SVCS[0].description}
                </p>
                <a
                  ref={ctaRef}
                  href={SVCS[0].cta.href}
                  className="services-cta group"
                >
                  <span className="svc-cta-label">{SVCS[0].cta.label}</span>
                  <span className="svc-cta-arrow" aria-hidden="true">→</span>
                </a>
                <div className="services-handwritten-wrap">
                  <span
                    ref={handRef}
                    className="services-handwritten"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {SVCS[0].shortLabel}
                  </span>
                  <span
                    ref={underlineRef}
                    className="services-handwritten-underline"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Mobile layout ── */}
        <div className="services-mobile container-site relative z-10 py-16">
          <p className="label-mono-sm services-muted-text mb-4 select-none">WHAT WE CREATE</p>
          <div className="projects-counter services-counter-wrap-mobile">
            <span className="projects-counter-number">85+</span>
            <span className="projects-counter-label">Projects</span>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <span style={{ color: 'var(--color-accent)' }} aria-hidden="true">→</span>
              <span className="font-sans text-heading-sm font-medium tracking-tight services-text">{activeSvc.title}</span>
            </div>

            <div className="services-mobile-image">
              <Image
                src={activeSvc.images[0].src}
                alt={activeSvc.images[0].alt}
                fill
                sizes="88vw"
                className="object-cover"
                priority
              />
            </div>

            <p className="text-body-sm services-text-muted mt-4 max-w-sm">
              {activeSvc.description}
            </p>
            <a href={activeSvc.cta.href} className="services-cta group mt-5">
              <span className="svc-cta-label">{activeSvc.cta.label}</span>
              <span className="svc-cta-arrow" aria-hidden="true">→</span>
            </a>

            <ul className="mt-8 space-y-3" role="list">
              {SVCS.map((svc, i) => (
                <li
                  key={svc.slug}
                  className="flex items-center gap-3 cursor-pointer"
                  style={{ opacity: i === activeIdx ? 1 : 0.45, transition: 'opacity 0.3s ease' }}
                  onClick={() => setActiveIdx(i)}
                >
                  <span className="label-mono-sm services-muted-text">{svc.index}</span>
                  <span className="font-sans text-body-md font-medium services-text">{svc.title}</span>
                  {i === activeIdx && (
                    <span style={{ color: 'var(--color-accent)' }} aria-hidden="true">←</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="services-markers mt-6 flex items-end gap-2" aria-hidden="true">
              {SVCS.map((_, i) => (
                <span
                  key={i}
                  className="services-marker"
                  style={{
                    opacity: i <= activeIdx ? '1' : '0.22',
                    backgroundColor: i === activeIdx ? 'var(--color-accent)' : 'var(--services-muted)',
                    transform: i === activeIdx ? 'scaleY(1.6)' : 'scaleY(1)',
                  } as React.CSSProperties}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={skipServices}
              className="label-mono-sm services-muted-text mt-6 transition-colors"
            >
              SKIP SERVICES
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
