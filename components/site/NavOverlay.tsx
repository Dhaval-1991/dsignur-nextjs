'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { mainNav, siteConfig, footerNav } from '@/data/site';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { solutions } from '@/data/solutions';

type AccordionKey = 'work' | 'services' | 'solutions' | 'agency' | null;

export function NavOverlay() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<AccordionKey>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.open !== undefined) {
        setOpen(customEvent.detail.open);
      }
    };
    window.addEventListener('nav-toggle', handler as EventListener);
    return () => window.removeEventListener('nav-toggle', handler as EventListener);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        window.dispatchEvent(new CustomEvent('nav-toggle', { detail: { open: false } }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleAccordion = (key: AccordionKey) => {
    setExpanded(expanded === key ? null : key);
  };

  // Primary pages always visible in the menu
  const primaryPages = mainNav.filter((item) =>
    ['Home', 'Contact'].includes(item.label),
  );

  return (
    <div
      className={`fixed inset-0 z-[70] transition-transform duration-700 ease-studio ${
        open ? 'translate-y-0' : '-translate-y-full'
      }`}
      aria-hidden={!open}
    >
      <div className="flex h-full w-full flex-col bg-ink text-background overflow-y-auto">
        <div className="container-site flex h-16 items-center justify-between md:h-20 hidden">
          <Image
            src="/my-logo-white.png"
            alt={siteConfig.name}
            width={145}
            height={36}
            className="header-logo"
            style={{ objectFit: 'contain' }}
          />
          <span className="label-mono-sm text-muted">{siteConfig.location}</span>
        </div>

        <div className="container-site flex flex-1 flex-col justify-between pb-12 md:pb-20 pt-24">
          {/* Desktop: full nav grid */}
          <nav className="hidden md:grid md:grid-cols-2 md:gap-x-16 md:gap-y-3">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-4 md:gap-6"
              >
                <span className="label-mono-sm text-muted max-lg:hidden">{item.index}</span>
                <span className="font-sans text-display-sm font-medium leading-none tracking-tight transition-colors group-hover:text-accent md:text-display-sm">
                  {item.label}
                </span>
                <ArrowUpRight
                  size={32}
                  className="mb-2 hidden text-muted transition-all group-hover:text-accent md:block"
                />
              </Link>
            ))}
          </nav>

          {/* Mobile: accordion groups */}
          <nav className="flex flex-col gap-1 md:hidden">
            {/* Primary pages */}
            {primaryPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-4 py-2"
              >
                <span className="label-mono-sm max-md:hidden text-muted">{item.index}</span>
                <span className="font-sans text-display-sm font-medium leading-none tracking-tight transition-colors group-hover:text-accent">
                  {item.label}
                </span>
                <ArrowUpRight size={24} className="mb-1 max-md:hidden text-muted transition-all group-hover:text-accent" />
              </Link>
            ))}

            {/* Work accordion */}
            <AccordionGroup
              label="Work"
              isOpen={expanded === 'work'}
              onToggle={() => toggleAccordion('work')}
            >
              <Link href="/work" className="block py-2 text-body text-background hover:text-accent transition-colors">
                View all work
              </Link>
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  className="block py-2 text-body-sm text-background/70 hover:text-accent transition-colors"
                >
                  {p.title} — {p.category}
                </Link>
              ))}
            </AccordionGroup>

            {/* Services accordion */}
            <AccordionGroup
              label="Services"
              isOpen={expanded === 'services'}
              onToggle={() => toggleAccordion('services')}
            >
              <Link href="/services" className="block py-2 text-body text-background hover:text-accent transition-colors">
                View all services
              </Link>
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="block py-2 text-body-sm text-background/70 hover:text-accent transition-colors"
                >
                  {s.title}
                </Link>
              ))}
            </AccordionGroup>

            {/* Solutions accordion */}
            <AccordionGroup
              label="Solutions"
              isOpen={expanded === 'solutions'}
              onToggle={() => toggleAccordion('solutions')}
            >
              <Link href="/solutions" className="block py-2 text-body text-background hover:text-accent transition-colors">
                View all solutions
              </Link>
              {solutions.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="block py-2 text-body-sm text-background/70 hover:text-accent transition-colors"
                >
                  {s.title}
                </Link>
              ))}
            </AccordionGroup>

            {/* Agency accordion */}
            <AccordionGroup
              label="Agency"
              isOpen={expanded === 'agency'}
              onToggle={() => toggleAccordion('agency')}
            >
              <Link href="/about" className="block py-2 text-body text-background hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/blog" className="block py-2 text-body text-background hover:text-accent transition-colors">
                Blog
              </Link>
              <Link href="/faq" className="block py-2 text-body text-background hover:text-accent transition-colors">
                FAQ
              </Link>
            </AccordionGroup>
          </nav>

          {/* Bottom contact + social */}
          <div className="mt-8 grid grid-cols-2 gap-8 border-t border-background/20 pt-8 md:mt-0 max-md:hidden">
            <div>
              <p className="label-mono-sm text-muted mb-3">Contact</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-body text-background hover:text-accent"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phoneHref}
                className="text-body-sm text-muted mt-1 block hover:text-accent"
              >
                {siteConfig.phone}
              </a>
              <p className="text-body-sm text-muted mt-1">{siteConfig.address}</p>
            </div>
            <div>
              <p className="label-mono-sm text-muted mb-3">Social</p>
              <ul className="space-y-1">
                {footerNav.social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-body-sm text-background hover:text-accent"
                    >
                      {s.label} — @dsignur.com_
                    </a>
                  </li>
                ))}
              </ul>
              <p className="handwritten-tag text-accent mt-4">{siteConfig.tagline}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccordionGroup({
  label,
  isOpen,
  onToggle,
  children,
}: {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-background/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3"
        aria-expanded={isOpen}
      >
        <span className="font-sans text-display-sm font-medium leading-none tracking-tight">
          {label}
        </span>
        <span className="text-muted">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </button>
      {isOpen && (
        <div className="pb-3 pl-4">
          {children}
        </div>
      )}
    </div>
  );
}
