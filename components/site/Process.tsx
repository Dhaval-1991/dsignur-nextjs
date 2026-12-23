'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { process } from '@/data/studio';

export function Process() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<HTMLLIElement[]>([]);

  const setStepRef = (el: HTMLLIElement | null, i: number) => {
    if (el) stepRefs.current[i] = el;
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const steps = stepRefs.current.filter(Boolean);

    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(
          steps,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
          },
        );
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={rootRef}
      id="process"
      className="bg-background border-y border-ink/10 border-t-[0] py-18 md:py-24"
    >
      <div className="container-siteee px-6">
        <div className="mb-12 md:mb-16">
          <h2 className="font-sans font-medium tracking-tight text-display-sm pacifico-font title-accent-bg">
            How we work
          </h2>
          <p className="mt-4 max-w-lg text-body-lg text-ink/70">
            Five steps from first conversation to launch and beyond. Each one is
            designed to remove guesswork.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
          {process.map((step) => (
            <li
              key={step.index}
              ref={(el) => setStepRef(el, Number(step.index) - 1)}
              className="flex flex-col gap-3 border-t border-ink/10 pt-6"
            >
              <span className="label-mono-sm text-primary">{step.index}</span>
              <h3 className="pacifico-font text-[24px] sm:text-[30px] lg:text-[36px] font-medium tracking-tight">
                {step.title}
              </h3>
              <p className="text-body-sm text-ink/70">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
