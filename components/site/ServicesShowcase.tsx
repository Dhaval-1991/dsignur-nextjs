'use client';

import { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { showcaseServices } from '@/data/servicesShowcase';

const SVCS = showcaseServices;
const COUNT = SVCS.length;
const SERVICE_COLORS = [
  '#E2EFE8',
  '#F1E4D8',
  '#E4E8F2',
  '#F2E8D3',
  '#E8E0EF',
  '#DCEBEA',
  '#F0DFDF',
  '#E8E8D8',
];

export function ServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const projectCountRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  const updateActiveFromScroll = useCallback((progress: number) => {
    const nextIndex = Math.min(SVCS.length - 1, Math.max(0, Math.round(progress * (SVCS.length - 1))));
    if (nextIndex !== activeIdxRef.current) {
      activeIdxRef.current = nextIndex;
      setActiveIdx(nextIndex);
    }
  }, []);

  const seekToService = useCallback((index: number) => {
    activeIdxRef.current = index;
    setActiveIdx(index);
    const trigger = scrollTriggerRef.current;
    if (!trigger) return;

    const progress = index / (COUNT - 1 || 1);
    trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
  }, []);
 
  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const projectCount = projectCountRef.current;
    if (!section || !stage || !viewport || !track || !projectCount) return;

    const ctx = gsap.context(() => {
      const count = { value: 0 };
      projectCount.textContent = '0+';
      gsap.to(count, {
        value: 85,
        duration: 1.4,
        ease: 'power2.out',
        snap: { value: 1 },
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          projectCount.textContent = `${count.value}+`;
        },
      });
      const SCROLL_SPEED = 0.6; // lower = faster, higher = slower. 1 = current speed
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${Math.max(1, COUNT - 1) * window.innerHeight * 0.6}`,
          pin: stage,
          pinSpacing: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateActiveFromScroll(self.progress),
        },
      });
      scrollTriggerRef.current = timeline.scrollTrigger ?? null;
      timeline.to(track, {
        x: () => -(track.scrollWidth - viewport.clientWidth),
        duration: COUNT - 1,
      });
    }, section);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [updateActiveFromScroll]);

  const activeSvc = SVCS[activeIdx];

  return (
    <section
      ref={sectionRef} 
      id="services"
      aria-label="Creative services showcase"
      className="services-showcase"
    >
      <div className="services-showcase__inner">
        <div className="services-showcase__header">
          <div>
            <p className="label-mono-sm services-muted-text">WHAT WE CREATE</p>
            <h2 className="services-showcase__title title-accent-bg">Services</h2>
          </div>
          <div className="services-project-count" aria-label="85 plus projects completed">
            <strong>85+</strong>
            <span>Projects</span>
          </div>
          <a href="/services" className="services-showcase__view-all">
            View all services
          </a>
        </div> 

        <div className="services-showcase__content !w-full">
          {/* <div className="services-showcase__nav">
            {SVCS.map((svc, index) => (
              <button
                key={svc.slug}
                type="button"
                className={`services-showcase__nav-item ${activeIdx === index ? 'is-active' : ''}`}
                onClick={() => seekToService(index)}
              >
                <span className="services-showcase__nav-index">{svc.index}</span>
                <span className="services-showcase__nav-label">{svc.title}</span>
              </button>
            ))}
          </div>  */}
          

          <div ref={stageRef} className="services-showcase__stage">
            <div
              className="services-image-stage"
              style={{ '--services-count': COUNT } as React.CSSProperties}
            >
              <div className="services-reference-menu ">
                <span className="services-reference-menu__label reddit-sans-font text-display-sm font-medium title-accent-bg">Service</span> 
                {/* <span className="services-reference-menu__note">WHAT WE DO<br />IS WHAT WE LOVE &darr;</span> */}
                <div className="services-showcase__nav">
                  <div key={activeIdx} className="services-showcase__nav-active title-accent-bg">
                    <span className="services-showcase__nav-index">{activeSvc.index}</span>
                    <span className="services-showcase__nav-label ">{activeSvc.title}</span>
                  </div>
                </div>
                {/* <div className="services-reference-menu__links">
                  {SVCS.slice(0, 8).map((svc, index) => (
                    <button
                      key={svc.slug}
                      type="button"
                      className={activeIdx === index ? 'is-active' : ''}
                      onClick={() => seekToService(index)}
                    >
                      {svc.title}
                    </button>
                  ))}
                </div> */}
                
                
              </div>

              <div className="services-reference-main">
                <div
                  ref={viewportRef}
                  className="services-slides-viewport"
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    ref={trackRef}
                    className="services-slides-track"
                    style={{ width: 'max-content', height: '100%', gap: '200px' }}
                  >
                  {SVCS.map((svc, index) => ( 
                    <article
                      key={svc.slug}
                      className={`services-slide ${activeIdx === index ? 'is-active' : ''}`}
                      aria-hidden={activeIdx !== index}
                      style={{
                        '--service-color': SERVICE_COLORS[index % SERVICE_COLORS.length],
                        width: '850px',
                        height: '600px',
                        flex: '0 0 850px',
                      } as React.CSSProperties}
                    >
                    <div className="services-slide-image">
                      <Image
                        src={svc.images[0].src}
                        alt={svc.images[0].alt}
                        fill
                        sizes="(max-width: 1080px) 58vw, 55vw"
                        className="object-contain"
                        priority={index === 0}
                        loading={index === 0 ? undefined : 'eager'}
                      />
                    </div>
                    </article>
                  ))}
                  </div>
                </div>
                <div className="services-reference-project-count" aria-label="85 plus projects">
                  <strong ref={projectCountRef}>0+</strong>
                  <span>Projects</span>
                  <i aria-hidden="true" />
                </div>
              </div>

              <div className="services-reference-content">
                <div className="services-reference-content__title">
                  <span className="services-slide-panel__eyebrow">SERVICES / {activeSvc.index}</span>
                  <h2 className="title-accent-bg">{activeSvc.title}</h2>
                </div>
                <p>{activeSvc.description}</p>
                <a href={activeSvc.cta.href}>{activeSvc.cta.label} <span aria-hidden="true">&#8594;</span></a>
              </div>

              <div className="services-slide-footer">
                <div className="services-slide-numbers" aria-label="Service slides">
                  {SVCS.map((svc, index) => (
                    <button
                      key={svc.slug}
                      type="button"
                      className={activeIdx === index ? 'is-active' : ''}
                      onClick={() => seekToService(index)}
                    >
                      {svc.index}
                    </button>
                  ))}
                </div>
                <div className="services-slide-progress" aria-hidden="true">
                  <span style={{ transform: `scaleX(${(activeIdx + 1) / COUNT})` }} />
                </div>
                <a href={activeSvc.cta.href} className="services-slide-cta">
                  {activeSvc.cta.label} <span aria-hidden="true">&#8594;</span>
                </a>
                <span className="services-slide-down" aria-hidden="true">&#8595;</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
