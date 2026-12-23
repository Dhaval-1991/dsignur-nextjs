'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, ArrowUpRight, Home, Search, Square, X } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';
import { solutions } from '@/data/solutions';

// ─── Types ───────────────────────────────────────────────
type PanelKey = 'solutions' | 'work' | null;
type NavKey = Exclude<PanelKey, null> | 'home' | 'about' | 'contact';
type SearchSuggestion = {
  title: string;
  href: string;
  category: 'Solution' | 'Work';
  detail: string;
  searchText: string; 
}; 

function HighlightedText({ text, query }: { text: string; query: string }) {
  const terms = query
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!terms.length) return <>{text}</>;

  const escapedTerms = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`\\b(${escapedTerms.join('|')})`, 'gi');
  return text.split(pattern).map((part, index) =>
    terms.some((term) => part.toLowerCase() === term.toLowerCase()) ? (
      <mark
        key={`${part}-${index}`}
        className="rounded-[2px] bg-[var(--color-accent)] px-0.5 text-[var(--color-accent-contrast)]"
      >
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

// ─── Data ────────────────────────────────────────────────
const NAV_ITEMS: { key: NavKey; label: string; href: string; dropdown?: boolean }[] = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'about', label: 'About', href: '/about' },
  { key: 'solutions', label: 'Solutions', href: '/solutions', dropdown: true },
  { key: 'work',      label: 'Work',      href: '/work', dropdown: true },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

// ─── MegaLinkItem ────────────────────────────────────────
function MegaLinkItem({
  href,
  thumb,
  thumbAlt,
  title, 
  sub,
  index,
}: {
  href: string;
  thumb: string;
  thumbAlt: string;
  title: string;
  sub?: string;
  index?: string; 
}) {
  return (
    <Link
      href={href}
      className="mega-item group flex items-center gap-3 border-b border-[#0A0A0A]/[0.07] py-0 transition-colors duration-200"
      style={{ minHeight: '72px' }}
    >
      {/* Thumbnail */}
      <div
        className="relative flex-shrink-0 overflow-hidden rounded-[3px] bg-[#eaeae4]"
        style={{ width: 92, height: 58 }}
      >
        <Image
          src={thumb}
          alt={thumbAlt}
          fill
          sizes="92px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          unoptimized
        />
      </div>
      {/* Text */}
      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 pr-3">
        <div className="min-w-0">
          {index && (
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#000]  mb-0.5 leading-none  group-hover:text-inherit">
              {index}
            </span>
          )}
          <span className="block text-[13.5px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-200 group-hover:text-inherit">
            {title}
          </span>
          {sub && (
            <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#000] mt-0.5 leading-none  group-hover:text-inherit">
              {sub}
            </span>
          )}
        </div>
        <ArrowUpRight
          size={13}
          className="flex-shrink-0 text-[#A7A7A2] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
        />
      </div>
    </Link>
  );
}

// ─── Panel grid ──────────────────────────────────────────
function PanelGrid({ panelKey }: { panelKey: Exclude<PanelKey, null> }) {
  if (panelKey === 'solutions') {
    const items = solutions.map((s) => ({
      href: `/solutions/${s.slug}`,
      thumb: projects.find((p) => s.relatedProjectSlugs.includes(p.slug))?.cover.src ||
        'https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=300',
      thumbAlt: s.title,
      title: s.title,
      sub: s.tagline,
      index: s.index,
    }));
    return <GridTwo items={items} />;
  }

  if (panelKey === 'work') {
    const items = projects.map((p) => ({
      href: `/work/${p.slug}`,
      thumb: p.cover.src,
      thumbAlt: p.cover.alt,
      title: p.title,
      sub: `${p.client} · ${p.year}`,
      index: p.index,
    }));
    return <GridTwo items={items} viewAllHref="/work" viewAllLabel="View All Work" />;
  }

  return null;
}

function GridTwo({
  items,
  viewAllHref,
  viewAllLabel,
}: {
  items: { href: string; thumb: string; thumbAlt: string; title: string; sub?: string; index?: string }[];
  viewAllHref?: string;
  viewAllLabel?: string;
}) {
  // Split into two columns, max 4 per column
  const col1 = items.slice(0, 4);
  const col2 = items.slice(4, 8);

  return (
    <div className="grid grid-cols-2 gap-x-4">
      <div>
        {col1.map((item) => (
          <MegaLinkItem key={item.href} {...item} />
        ))}
      </div>
      <div>
        {col2.map((item) => (
          <MegaLinkItem key={item.href} {...item} />
        ))}
        {viewAllHref && col2.length < 4 && (
          <Link
            href={viewAllHref}
            className="mega-item group flex items-center justify-between border-b border-[#0A0A0A]/[0.07] py-3 transition-colors duration-200"
            style={{ minHeight: '48px' }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7A7A2] group-hover:text-inherit transition-colors duration-200">
              {viewAllLabel}
            </span>
            <ArrowUpRight
              size={12}
              className="text-[#A7A7A2] transition-all duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-inherit"
            />
          </Link>
        )}
      </div>
      {viewAllHref && col2.length >= 4 && (
        <div className="col-span-2 border-t border-[#0A0A0A]/[0.07] pt-3">
          <Link
            href={viewAllHref}
            className="mega-item group flex items-center gap-2 transition-colors duration-200"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7A7A2] group-hover:text-inherit transition-colors duration-200">
              {viewAllLabel}
            </span>
            <ArrowUpRight
              size={12}
              className="text-[#A7A7A2] transition-all duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-inherit"
            />
          </Link>
        </div>
      )}
    </div>
  );
}

// ─── Lower area ──────────────────────────────────────────
function LowerArea() {
  const recent = projects.slice(0, 4);
  return (
    <div className="lower-area mt-0 grid grid-cols-2 gap-4 border-t border-[#0A0A0A]/[0.07] pt-4">
      {/* Recent work */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A7A7A2] mb-3">
          Recent Work
        </p>
        <ul className="space-y-1">
          {recent.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex items-center gap-1.5 text-[13px] text-[#0A0A0A] hover:text-[var(--color-accent)] transition-colors duration-150"
              >
                <span className="h-px w-3 bg-current flex-shrink-0 opacity-40 group-hover:opacity-100 group-hover:w-4 transition-all duration-150" />
                {p.title}
                <span className="text-[#A7A7A2] group-hover:text-[var(--color-accent)]"> — {p.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact card */}
      <div
        className="contact-card rounded-[5px] p-4 flex flex-col justify-between"
        style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-contrast)', minHeight: 120 }}
      >
        <p className="text-[12.5px] leading-[1.45] font-medium max-w-[220px]">
          We create bold brands, digital experiences and motion designed to be remembered.
        </p>
        <div>
          <a
            href={siteConfig.phoneHref}
            className="block font-mono text-[12px] uppercase tracking-[0.04em] mt-3 mb-1 hover:opacity-80 transition-opacity"
            style={{ color: 'var(--color-accent-contrast)' }}
          >
            {siteConfig.phone}
          </a>
          <div className="flex items-center justify-between">
            <div className="flex gap-4 font-mono text-[10px] uppercase tracking-[0.16em] opacity-80">
              <Link href="/about" className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-accent-contrast)' }}>About</Link>
              <Link href="/blog"  className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-accent-contrast)' }}>Blog</Link>
              <Link href="/faq"   className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-accent-contrast)' }}>FAQ</Link>
            </div>
            <span
              className="font-hand italic text-[15px] opacity-70"
              style={{ color: 'var(--color-accent-contrast)' }}
            >
              {siteConfig.tagline}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Header ─────────────────────────────────────────
export function Header() {
  const pathname = usePathname();
  const [activePanel, setActivePanel] = useState<PanelKey>(null);
  const [displayPanel, setDisplayPanel] = useState<PanelKey>(null); // what's visually rendered
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [appReady, setAppReady] = useState(false);
  const [isTouchNav, setIsTouchNav] = useState(false);

  const searchSuggestions = useMemo<SearchSuggestion[]>(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    const matches: SearchSuggestion[] = [
      ...solutions.map((solution) => ({
        title: solution.title,
        href: `/solutions/${solution.slug}`,
        category: 'Solution' as const,
        detail: solution.tagline,
        searchText: `${solution.title} ${solution.tagline} ${solution.services.join(' ')}`,
      })),
      ...projects.map((project) => ({
        title: project.title,
        href: `/work/${project.slug}`,
        category: 'Work' as const,
        detail: `${project.client} · ${project.category}`,
        searchText: `${project.title} ${project.client} ${project.category} ${project.services.join(' ')}`,
      })),
    ];

    const queryTerms = query.split(/\s+/).filter(Boolean);
    return matches
      .filter((item) => {
        const searchable = item.searchText.toLowerCase();
        return queryTerms.every((term) => {
          const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`\\b${escapedTerm}`, 'i').test(searchable);
        });
      })
      .slice(0, 6);
  }, [searchQuery]);

  const shellRef    = useRef<HTMLDivElement>(null);
  const panelRef    = useRef<HTMLDivElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isAnimating = useRef(false);
  const prevKey     = useRef<PanelKey>(null);
  const [sectionTheme, setSectionTheme] = useState<'light' | 'dark'>('dark'); // ← add this
  
  // ── App-ready state: wait for preloader to finish ────
  useEffect(() => {
    const onReady = () => setAppReady(true);
    window.addEventListener('app-ready', onReady);
    // Fallback: if event already fired or preloader skipped
    const fallbackId = window.setTimeout(onReady, 6000);
    return () => {
      window.removeEventListener('app-ready', onReady);
      clearTimeout(fallbackId);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const update = () => setIsTouchNav(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // ── Track which section is behind the header ─────────
  useEffect(() => {
  if (typeof window === 'undefined') return;
  
  setSectionTheme('dark');
  let observer: IntersectionObserver | null = null;

  const setupObserver = () => {
    if (observer) observer.disconnect();

    const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
    if (!sections.length) return;

    const headerLine = 44;

    observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.find((entry) => entry.isIntersecting);
        setSectionTheme(
          intersecting
            ? (intersecting.target.getAttribute('data-header-theme') as 'light' | 'dark')
            : 'dark'
        );
      },
      {
        rootMargin: `-${headerLine}px 0px -${window.innerHeight - headerLine - 1}px 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer!.observe(section));
  };

  // Wait a tick for layout (fonts, images, GSAP ScrollTrigger pin setup) to settle
  const rafId = requestAnimationFrame(() => {
    setTimeout(setupObserver, 100);
  });

  // Recompute if viewport size changes (also catches ScrollTrigger.refresh() layout shifts)
  window.addEventListener('resize', setupObserver);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', setupObserver);
    observer?.disconnect();
  };
}, [pathname]);

  // ── Close on route change ─────────────────────────────
  useEffect(() => {
    closePanel(0);
    setMobileOpen(false);
  }, [pathname]);

  // ── Escape key ───────────────────────────────────────
  useEffect(() => { 
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePanel(0);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
  }, [searchOpen]);

  // ── Click outside ────────────────────────────────────
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!shellRef.current?.contains(e.target as Node)) {
        closePanel(0);
      }
    };
    window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, []);

  // ── Sync NavOverlay with mobile state ────────────────
  useEffect(() => {
    const locked = searchOpen || mobileOpen;
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  const toggleMobile = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    window.dispatchEvent(new CustomEvent('nav-toggle', { detail: { open: next } }));
  };

  // ── Panel open animation ──────────────────────────────
  const openPanel = useCallback((key: Exclude<PanelKey, null>) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (switchTimer.current) clearTimeout(switchTimer.current);

    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;

    const wasOpen = activePanel !== null;
    setActivePanel(key);

    if (!wasOpen) {
      // First open: animate panel in
      setDisplayPanel(key);
      isAnimating.current = true;

      const items = content.querySelectorAll('.mega-item, .lower-area');
      gsap.killTweensOf([panel, content]);
      if (items.length) gsap.killTweensOf(items);

      gsap.set(panel, { clipPath: 'inset(0% 0% 100% 0%)', display: 'block', opacity: 1 });
      if (items.length) gsap.set(items, { opacity: 0, y: 10 });

      gsap.timeline({ onComplete: () => { isAnimating.current = false; } })
        .to(panel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42, ease: 'power4.out' })
        .to(items.length ? items : panel, { opacity: 1, y: 0, duration: 0.25, ease: 'power3.out', stagger: 0.03 }, 0.12);

    } else if (prevKey.current !== key) {
      // Switch: cross-fade content
      const items = content.querySelectorAll('.mega-item, .lower-area');
      gsap.killTweensOf(items);

      gsap.to(items, {
        opacity: 0,
        y: -6,
        duration: 0.15,
        ease: 'power2.in',
        onComplete: () => {
          setDisplayPanel(key);
          // DOM updates, then animate in
          switchTimer.current = setTimeout(() => {
            const newItems = content.querySelectorAll('.mega-item, .lower-area');
            gsap.set(newItems, { opacity: 0, y: 8 });
            gsap.to(newItems, { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out', stagger: 0.025 });
          }, 16);
        },
      });
    }

    prevKey.current = key;
  }, [activePanel]);

  // ── Panel close animation ─────────────────────────────
  const closePanel = useCallback((delay = 140) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      const panel = panelRef.current;
      const content = contentRef.current;
      if (!panel) { setActivePanel(null); setDisplayPanel(null); return; }

      const items = content?.querySelectorAll('.mega-item, .lower-area') ?? [];
      gsap.killTweensOf([panel, items]);

      gsap.timeline({
        onComplete: () => {
          setActivePanel(null);
          setDisplayPanel(null);
          prevKey.current = null;
          gsap.set(panel, { display: 'none' });
        },
      })
        .to(items, { opacity: 0, y: -5, duration: 0.18, ease: 'power2.in', stagger: 0.015 })
        .to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.3, ease: 'power3.in' }, 0.06);
    }, delay);
  }, []);

  const handleNavEnter = (key: Exclude<PanelKey, null>) => openPanel(key);
  const handleNavLeave = () => closePanel(140);
  const handlePanelEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const handlePanelLeave = () => closePanel(140);

  const isActive = (href: string) => pathname === href;
  const openSearch = () => {
    closePanel(0);
    setSearchOpen(true);
  };

  return (
    <>
      {searchOpen && (
        <div
          className="search-overlay fixed inset-0 z-[1100] flex items-center justify-center px-6"
          data-lenis-prevent
          style={{ background: 'rgba(0,0,0,0.88)' }}
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <form
            className="search-overlay-form relative w-full max-w-3xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) window.location.href = `/search?query=${encodeURIComponent(searchQuery.trim())}`;
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <label className="sr-only" htmlFor="overlay-search">Search the site</label>
            <Search
              size={28}
              strokeWidth={1.5}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-white/70"
            />
            <input
              ref={searchInputRef}
              id="overlay-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services, projects, articles..."
              className="w-full border-b-2 border-white/80 bg-transparent py-4 pl-12 pr-14 text-2xl font-medium tracking-tight text-white outline-none placeholder:text-white/45 md:text-4xl"
            />
            {searchQuery.trim() && (
              <div
                className="search-suggestions absolute left-0 right-0 top-full mt-4 h-[300px] overflow-y-auto rounded-[4px] border border-white/15 bg-black/80 backdrop-blur-md"
                role="listbox"
                aria-label="Search suggestions"
              >
                {searchSuggestions.length > 0 ? (
                  searchSuggestions.map((suggestion) => (
                    <Link
                      key={suggestion.href}
                      href={suggestion.href}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 text-white transition-colors last:border-b-0 hover:bg-white/10"
                      role="option"
                    >
                      <span className="min-w-0">
                        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                          {suggestion.category}
                        </span>
                        <span className="block truncate text-base font-medium group-hover:text-[var(--color-accent)]">
                          <HighlightedText text={suggestion.title} query={searchQuery} />
                        </span>
                        <span className="block truncate text-xs text-white/50">
                          <HighlightedText text={suggestion.detail} query={searchQuery} />
                        </span>
                      </span>
                      <ArrowUpRight size={17} className="flex-shrink-0 text-white/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  ))
                ) : (
                  <p className="px-5 py-4 text-sm text-white/55">
                    No matching solution or work found.
                  </p>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              aria-label="Close search"
            >
              <X size={21} />
            </button>
          </form>
        </div>
      )}

      {/* Invisible backdrop */}
      {activePanel && (
        <div
          className="fixed inset-0 z-[79]"
          style={{ background: 'rgba(0,0,0,0.06)' }}
          onClick={() => closePanel(0)}
          aria-hidden
        />
      )}

      <header
        className={`xl:px-10 px-6  site-header ${appReady ? 'header-visible' : 'header-hidden'}`}
        style={{
          position: 'fixed',
          top: 18,
          left: '50%',
          transform: 'translateX(-50%)',
          width: ' 100%',
          zIndex: 1000,
        }}
        aria-label="Main navigation"
      >
        <div
          ref={shellRef}
          style={{
            width: '100%',
            borderRadius: activePanel ? '8px 8px 0 0' : 8,
            overflow: 'visible',
            transition: 'border-radius 0.15s ease',
            background: 'transparent',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          {/* ── Top bar ─────────────────────────────── */}
          <div
            className="header-bar"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 52,
              paddingLeft: 0,
              paddingRight: 0,
            }}
          >
            <div className="flex min-w-0 flex-1 items-center">
              {/* ── Left: Logo + Home ───────────────── */}
              <Link
                href="/"
                className="flex items-center gap-2.5 group flex-shrink-0"
                style={{ textDecoration: 'none', height: '100%' }}
                aria-label="DSIGNUR Home"
              >
                <div
                  style={{
                    display: 'block',
                    width: 'clamp(96px, 7vw, 122px)',
                    maxWidth: 122,
                    maxHeight: 30,
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 886 250"
                    width="100%"
                    height="auto"
                    style={{ display: 'block' }}
                    aria-hidden="true"
                  >
                    <g
                      fill={sectionTheme === 'light' ? '#ffffff' : '#0A0A0A'}
                      style={{ transition: 'fill 0.3s ease' }}
                    >
                      <g>
                        <path fillRule="evenodd" d="m130.88 0.74h15.45v187.07h-15.45v-25.07c-5.61 7.34-12.71 13.49-21.21 18.33-11.63 6.63-23.76 9.99-36.05 9.99-20.23 0-37.69-7.2-51.89-21.4-14.21-14.2-21.41-31.47-21.41-51.31 0-19.83 7.2-37.09 21.41-51.3 14.2-14.2 31.66-21.41 51.89-21.41 12.68 0 25.06 3.42 36.79 10.15 8.36 4.79 15.21 10.79 20.47 17.91zm-57.55 59.17c-15.63 0-29.27 5.86-40.54 17.41-11.29 11.57-17.02 25.43-17.02 41.18 0 15.75 5.68 29.56 16.87 41.03 11.18 11.46 24.82 17.26 40.54 17.26 15.73 0 29.53-5.81 41.01-17.29 11.47-11.46 17.28-25.21 17.28-40.85 0-15.65-5.82-29.51-17.3-41.17-11.47-11.66-25.22-17.57-40.84-17.57z"/>
                        <path d="m231.17 107.54c-6.3-3.94-12.66-7.69-18.89-11.16-5.95-3.3-11.12-6.98-15.36-10.94-3.83-3.57-5.69-7.3-5.69-11.4 0-4.03 1.59-7.34 4.85-10.12 3.41-2.9 7.22-4.3 11.64-4.3 8.66 0 15.67 4.2 21.44 12.84l5.49 8.24v-23.18l-0.79-0.86c-6.86-7.51-15.26-11.31-24.95-11.31-9.56 0-17.52 2.67-23.67 7.96-6.28 5.4-9.46 12.13-9.46 20 0 7.69 2.47 14.5 7.36 20.25 4.62 5.46 10.25 10.15 16.71 13.94q9.3 5.47 18.75 11.07c5.98 3.55 11.14 7.9 15.33 12.93 4 4.8 5.95 10.6 5.95 17.72 0 6.95-3.11 13.13-9.5 18.89-6.48 5.85-14.28 8.68-23.84 8.68-15.39 0-26.29-7.53-33.3-23.04l-5.73-12.68v28.86l0.37 0.68c3.43 6.22 8.87 11.26 16.19 14.96 7.19 3.65 15.05 5.49 23.36 5.49 13.13 0 24.51-4.39 33.8-13.06 9.36-8.72 14.1-19.45 14.1-31.88 0-8.49-2.43-16.14-7.22-22.74-4.63-6.38-10.33-11.71-16.94-15.84z"/>
                        <path fillRule="evenodd" d="m453.44 48.89h15.45v123.52c0 23.53-6.64 42.41-19.73 56.13-13.14 13.75-30.57 20.72-51.8 20.72-11.62 0-23.09-2.69-34.09-7.98-11.05-5.32-19.78-12.41-25.95-21.05l-0.56-0.78v-26.39l5.64 10.41c4.82 8.91 12.54 16.47 22.93 22.46 10.42 6.01 21.2 9.05 32.03 9.05 16.38 0 29.96-5.59 40.35-16.63 10.44-11.08 15.73-26.54 15.73-45.94v-9.12c-5.29 7.12-12.19 13.13-20.63 17.93-11.82 6.73-24.25 10.14-36.93 10.14-20.03 0-37.44-7.2-51.74-21.4-14.3-14.2-21.56-31.47-21.56-51.31 0-19.84 7.26-37.11 21.56-51.32 14.31-14.19 31.72-21.39 51.74-21.39 13.27 0 25.84 3.36 37.39 10 8.2 4.72 14.95 10.76 20.17 18.03zm-57.11 11.32c-15.74 0-29.54 5.81-41.01 17.28-11.47 11.47-17.29 25.32-17.29 41.16 0 15.83 5.82 29.68 17.29 41.15 11.47 11.47 25.27 17.29 41.01 17.29 15.72 0 29.36-5.81 40.53-17.26 11.2-11.48 16.87-25.33 16.87-41.18 0-15.85-5.67-29.71-16.87-41.18-11.17-11.46-24.81-17.26-40.53-17.26z"/>
                        <path d="m562.19 45.64c-21.27 0-37.5 7.53-48.4 22.42v-19.17h-15.46v138.92h15.46v-80.38c0-12.87 4.77-23.76 14.6-33.3 9.7-9.43 21.08-14.22 33.8-14.22 12.84 0 23.49 4.63 32.53 14.13 8.96 9.43 13.5 20.66 13.5 33.39v80.38h15.45v-80.38c0-17.09-5.95-31.81-17.69-43.76-11.77-11.96-26.5-18.03-43.79-18.03z"/>
                        <path d="m760.05 129.28c0 12.86-4.78 23.76-14.6 33.3-9.72 9.43-21.09 14.21-33.8 14.21-12.85 0-23.49-4.62-32.54-14.13-9.08-9.55-13.5-20.47-13.5-33.38v-80.39h-15.45v80.39c0 17.09 5.96 31.81 17.7 43.76 11.75 11.96 26.49 18.02 43.79 18.02 21.26 0 37.49-7.53 48.4-22.41v19.16h15.45v-138.92h-15.45z"/>
                        <path d="m884.47 55.69c-8.96-6.67-18.5-10.05-28.38-10.05-9.74 0-18.69 2.32-26.61 6.9q-7.1 4.12-12.03 9.64v-13.29h-15.46v138.92h15.46v-91.61c0-9.69 3.62-17.98 11.07-25.34 7.46-7.37 15.8-10.95 25.51-10.95 9.69 0 18.37 3.97 26.53 12.12l5.12 5.12v-20.56z"/>
                        <path d="m281.23 187.81h15.45v-138.63h-15.45z"/>
                        <path d="m288.95 0.77c-6.03 0-10.94 4.91-10.94 10.95 0 6.03 4.91 10.94 10.94 10.94 6.04 0 10.95-4.91 10.95-10.94 0-6.04-4.91-10.95-10.95-10.95z"/>
                      </g>
                      <path d="m854.34 45.7q-0.03 0-0.06 0c-7.81 0-15.58 1.88-22.46 5.44-6.14 3.13-11.94 7.56-17.75 13.57-9.68 10.18-16.87 21.91-23.99 34.05-2.37 4.08-4.71 8.22-6.97 12.23-4.17 7.37-8.48 15-12.96 22.2-5.68 9.09-13.47 20.65-23.44 29.5-6.77 5.94-17.7 13.1-31.31 13.39l-0.15 0.01c-11.08 0.77-22.52-2.85-32.19-10.2-8.18-6.36-15.71-15.06-24.42-28.21-4.8-7.3-9.42-15.07-13.89-22.59-2.21-3.72-4.49-7.56-6.81-11.36-6.97-11.33-14.59-23.25-24.28-33.58-7.54-8.27-20.11-18.98-37.29-23.06-7.44-1.6-14.93-2.06-22.29-1.37-7.88 0.88-15.15 2.85-21.63 5.86-6.3 3.02-12.46 7.13-18.32 12.22-5.94 5.24-10.88 11.03-14.54 15.52-8.01 10.12-14.97 20.86-21.69 31.25-7.85 12.12-15.27 23.57-24.18 34.05-3.68 4.42-8 8.82-13.18 13.45-5.51 4.54-10.33 7.83-15.16 10.35-10.22 5.39-22.4 8.3-35.23 8.39l-2.98 0.02v14.26l3.01-0.01c15.12-0.04 29.61-3.48 41.87-9.92 5.72-2.96 11.55-6.92 17.83-12.09l0.08-0.07c5.78-5.11 10.62-10.02 14.8-15.01 9.73-11.42 17.85-23.89 25.69-35.94 6.81-10.45 13.23-20.31 20.59-29.51 4.87-5.94 8.83-10.15 12.82-13.65 4.81-4.15 9.82-7.49 14.85-9.89 4.96-2.29 10.64-3.8 16.82-4.49 5.73-0.52 11.63-0.14 17.46 1.1 10.6 2.58 20.85 9.06 29.67 18.77 8.76 9.36 15.86 20.56 22.37 31.22 2.23 3.69 4.49 7.5 6.66 11.19 4.52 7.65 9.2 15.56 14.23 23.27 6.92 10.47 15.63 22.46 27.78 31.98 11.29 8.75 25.08 13.59 38.43 13.59q1.98 0 3.94-0.14c13.99-0.36 28.83-6.7 40.75-17.38 11.32-10.16 19.56-22.36 26.14-32.97 4.66-7.57 9.01-15.35 13.22-22.87 2.22-3.97 4.52-8.07 6.8-12.04 5.91-10.23 12.94-21.95 21.71-31.45 4.59-4.86 9.07-8.41 13.73-10.85 4.95-2.62 10.31-3.99 15.96-4.07l2.95-0.05v-14.1z"/>
                    </g>
                  </svg>
                </div>
                {/* <span className="max-sm:!hidden" style={{ width: 1, height: 24, background: 'rgba(10,10,10,0.12)', flexShrink: 0 }} />
                <div className="max-sm:!hidden" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 22,
                      height: 22,
                      background: '#0A0A0A',
                      borderRadius: 4,
                      flexShrink: 0,
                    }}
                  > 
                    <Home size={11} color="#fff" strokeWidth={2} />
                  </div>
                  <div style={{ lineHeight: 1 }}>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-geist-sans)',
                        fontSize: 15,
                        fontWeight: 600,
                        color: '#0A0A0A',
                        letterSpacing: '-0.02em',
                        lineHeight: '1.3',
                      }}
                    >
                      Home
                    </span>
                    <span
                      className="header-home-subtitle"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-ibm-plex-mono)',
                        fontSize: 'clamp(0.5rem, 0.48vw, 0.62rem)',
                        color: '#A7A7A2',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        lineHeight: 1,
                        marginTop: 1,
                        whiteSpace: 'nowrap',
                        opacity: 0.58,
                      }}
                    >
                      WHERE IDEAS TAKE SHAPE.
                    </span>
                  </div> 
                </div>*/}
              </Link> 
            </div>

            {/* ── Center: Desktop nav ───────────────── */}
            <nav
              className="rounded hidden xl:flex flex-shrink-0 items-center gap-1"
              style={{
                height: 52,
                padding: '0 30px',
                background: 'rgba(255,255,255,0.28)',
                border: '1px solid rgba(255,255,255,0.52)',
                borderRadius: activePanel ? '30' : 30,
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: activePanel
                  ? '0 2px 16px rgba(15,23,42,0.08)'
                  : '0 2px 12px rgba(15,23,42,0.06)',
                transition: 'border-radius 0.15s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease',
                opacity: 1,
              }}
            >
              {NAV_ITEMS.map(({ key, label, href, dropdown }) => {
                const active = isActive(href) || activePanel === key;
                const isOpenPanel = dropdown && activePanel === key;
                return (
                  <div
                    key={key}
                    onMouseEnter={dropdown ? () => handleNavEnter(key as Exclude<PanelKey, null>) : undefined}
                    onMouseLeave={dropdown ? handleNavLeave : undefined}
                    style={{ position: 'relative' }}
                  >
                    <Link
                      href={href}
                      aria-expanded={dropdown ? activePanel === key : undefined}
                      aria-haspopup={dropdown ? 'true' : undefined}
                      onClick={(e) => {
                        if (dropdown && isTouchNav) {
                          e.preventDefault();
                          if (isOpenPanel) {
                            closePanel(0);
                          } else {
                            openPanel(key as Exclude<PanelKey, null>);
                          }
                        }
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '6px 12px',
                        borderRadius: 6,
                        fontFamily: 'var(--font-geist-sans)',
                        fontSize: 15,
                        fontWeight: active ? 600 : 500,
                        color: sectionTheme === 'light' ? '#ffffff' : '#0A0A0A',
                        textDecoration: 'none',
                        transition: 'color 0.2s ease, background 0.15s',
                        background: active
                          ? sectionTheme === 'light'
                            ? 'rgba(255,255,255,0.12)'
                            : 'rgba(10,10,10,0.05)'
                          : 'transparent',
                        letterSpacing: '-0.01em',
                      }}
                      className="nav-trigger"
                    >
                      {label}
                      {dropdown && (
                        <ChevronDown
                          size={12}
                          style={{
                            marginLeft: 1,
                            transition: 'transform 0.2s ease, color 0.2s ease',
                            transform: activePanel === key ? 'rotate(180deg)' : 'rotate(0deg)',
                            color: sectionTheme === 'light' ? '#ffffff' : '#0A0A0A',
                          }}
                        />
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* ── Right: Search + CTA + Mobile toggle ── */}
            <div className="flex flex-1 items-center justify-end gap-2">
              <button
                type="button"
                aria-label="Search"
                className="hidden xl:flex items-center justify-center"
                style={{
                  width: 52,
                  height: 52,
                  color: '#0A0A0A',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.52)',
                  background: 'rgba(255,255,255,0.28)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
                  transition: 'background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s',
                  padding: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.38)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.28)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.52)';
                }}
                onClick={openSearch}
              >
                <Search size={22} strokeWidth={1.8} />
              </button>
              {/* Black CTA — desktop */}
              <Link
                href="/contact"
                className="hidden xl:flex items-center gap-2 cta-button"
                style={{
                  background: '#0A0A0A',
                  color: '#fff',
                  padding: '8px 14px 8px 16px',
                  borderRadius: 5,
                  fontFamily: '"Pacifico", cursive',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  gap: 8,
                  transition: 'background 0.2s',
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--color-accent)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = '#0A0A0A';
                }}
              >
                START A PROJECT
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 20,
                    height: 20,
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                >
                  <Square size={8} color="#fff" fill="#fff" />
                </span>
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={toggleMobile}
                className="xl:hidden"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                style={{
                  // display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '13px 14px',
                  background: '#0A0A0A',
                  color: '#fff',
                  borderRadius: 5,
                  fontFamily: 'var(--font-ibm-plex-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <span className={`menu-icon ${mobileOpen ? 'is-open' : ''}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>

          {/* ── Mega panel ──────────────────────────── */}
          <div
            ref={panelRef}
            onMouseEnter={handlePanelEnter}
            onMouseLeave={handlePanelLeave}
            style={{
              display: 'none',
              width: 800,
              maxWidth: 'calc(100vw - 48px)',
              margin: '0 auto',
              background: '#F7F7F3',
              border: '1px solid rgba(10,10,10,0.08)',
              borderTop: 'none',
              borderRadius: '0 0 8px 8px',
              padding: '16px 20px 20px',
              boxShadow: '0 8px 32px rgba(15,23,42,0.09)',
              overflow: 'hidden',
            }}
          >
            <div ref={contentRef}>
              {displayPanel && <PanelGrid panelKey={displayPanel} />}
              {displayPanel && <LowerArea />}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
