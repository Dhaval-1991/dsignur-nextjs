'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { services } from '@/data/services';

export function ServicesSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<HTMLButtonElement[]>([]);

  const setItemRef = (el: HTMLButtonElement | null, i: number) => {
    if (el) itemRefs.current[i] = el;
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const items = itemRefs.current.filter(Boolean);

    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top 60%',
      onEnter: () => {
        gsap.fromTo(
          items,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.06,
          },
        );
      },
    });

    return () => st.kill();
  }, []);

  const handleHover = (i: number) => {
    setActiveIndex(i);
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0.3, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' },
      );
    }
  };

  const active = services[activeIndex];

  return (
    <section
      ref={rootRef}
      id="services"
      className="bg-ink py-22 text-background md:py-30"
    >
      <div className="container-site">
        <div className="mb-12 md:mb-16">
          <h2 className="font-sans text-display-sm font-medium tracking-tight md:text-display-md title-accent-bg">
            What we make
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <ul>
              {services.map((service, i) => (
                <li key={service.slug}>
                  <button
                    ref={(el) => setItemRef(el, i)}
                    onMouseEnter={() => handleHover(i)}
                    onClick={() => setActiveIndex(i)}
                    className="group flex w-full items-center justify-between border-b border-background/20 py-5 text-left transition-colors md:py-6"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span
                        className={`label-mono-sm transition-colors ${
                          activeIndex === i ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {service.index}
                      </span>
                      <span
                        className={`font-sans text-heading-md font-medium tracking-tight transition-colors md:text-heading-lg ${
                          activeIndex === i
                            ? 'text-background'
                            : 'text-background/50'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <span
                      className={`label-mono-sm transition-opacity ${
                        activeIndex === i ? 'opacity-100' : 'opacity-0'
                      } text-accent`}
                    >
                      ●
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="sticky top-24">
              <div
                ref={imageRef}
                className="relative aspect-[4/5] overflow-hidden rounded-sm bg-background/5"
              >
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <p className="label-mono-sm text-accent mb-3">
                    {active.index} — {active.title}
                  </p>
                  <p className="font-sans text-heading-sm font-medium tracking-tight text-balance">
                    {active.tagline}
                  </p>
                  <p className="text-body-sm text-background/70 mt-3 max-w-sm">
                    {active.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
