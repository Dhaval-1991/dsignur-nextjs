'use client';

import { useEffect, useRef, useState } from 'react';
import { X, Sparkles } from 'lucide-react';

type Swatch = {
  name: string;
  hex: string;
  fg: string;
};

const SWATCHES: Swatch[] = [
  { name: 'Primary Blue', hex: '#2457FF', fg: '#FFFFFF' },
  { name: 'Accent Yellow', hex: '#F1E500', fg: '#0A0A0A' },
  { name: 'Energetic Red', hex: '#FF2851', fg: '#FFFFFF' },
  { name: 'Electric Green', hex: '#18F15B', fg: '#0A0A0A' },
];

const DEFAULT_HEX = '#2457FF';
const DEFAULT_FG = '#FFFFFF';
const STORAGE_KEY = 'dsignur-theme-color';
const STORAGE_KEY_FG = 'dsignur-theme-fg';

function applyColor(hex: string, fg: string) {
  const root = document.documentElement;
  root.style.setProperty('--theme-accent', hex);
  root.style.setProperty('--theme-accent-contrast', fg);
  root.style.setProperty('--color-accent', hex);
  root.style.setProperty('--color-accent-contrast', fg);
  root.style.setProperty('--color-selection', hex);
  root.style.setProperty('--color-ring', hex);
  root.dataset.themeColor = hex;
  root.dataset.themeFg = fg;
}

export function ColorSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(DEFAULT_HEX);
  const [fg, setFg] = useState(DEFAULT_FG);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    // Color restore
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedFg = localStorage.getItem(STORAGE_KEY_FG);
    const matchedSw = saved ? SWATCHES.find((s) => s.hex === saved) : null;
    if (matchedSw) {
      const fgVal = savedFg || matchedSw.fg || DEFAULT_FG;
      setActive(matchedSw.hex);
      setFg(fgVal);
      applyColor(matchedSw.hex, fgVal);
    } else {
      setActive(DEFAULT_HEX);
      setFg(DEFAULT_FG);
      applyColor(DEFAULT_HEX, DEFAULT_FG);
    }

    // Clean up any legacy shape key
    localStorage.removeItem('dsignur-theme-shape');
  }, []);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelectColor = (sw: Swatch) => {
    setActive(sw.hex);
    setFg(sw.fg);
    applyColor(sw.hex, sw.fg);
    localStorage.setItem(STORAGE_KEY, sw.hex);
    localStorage.setItem(STORAGE_KEY_FG, sw.fg);
  };

  if (!mounted) return null;

  const isLight = active === '#F1E500' || active === '#18F15B';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-[90] select-none"
    >
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2 rounded-full border border-black/15 bg-background/85 px-3 py-2 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-background hover:shadow-md hover:border-black/30"
          style={{
            borderColor: isLight ? 'rgba(10,10,10,0.2)' : `${active}66`,
          }}
          aria-label="Open color picker"
          aria-expanded={false}
        >
          {/* Active color preview with authentic brush stroke */}
          <span
            className="h-3.5 w-6 transition-transform group-hover:scale-110"
            style={{
              backgroundColor: active,
              WebkitMaskImage: 'url("/brush-stroke-mask.svg")',
              maskImage: 'url("/brush-stroke-mask.svg")',
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
        </button>
      )}

      {open && (
        <div
          className="flex flex-col gap-3 rounded-2xl border border-black/15 bg-background/95 p-3.5 shadow-2xl backdrop-blur-xl transition-all duration-300"
          style={{
            minWidth: 190,
            borderColor: isLight ? 'rgba(10,10,10,0.25)' : `${active}88`,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles size={11} className="text-ink/60" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                Accent Color
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex h-5 w-5 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-black/5 hover:text-ink"
              aria-label="Close color picker"
            >
              <X size={12} />
            </button>
          </div>

          {/* Color palette */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              {SWATCHES.map((sw) => {
                const isSelected = active === sw.hex;
                return (
                  <button
                    key={sw.hex}
                    onClick={() => handleSelectColor(sw)}
                    className={`h-6 w-6 rounded-full border transition-all duration-200 hover:scale-115 ${
                      isSelected
                        ? 'ring-2 ring-ink ring-offset-2 ring-offset-background scale-110 border-transparent shadow-sm'
                        : 'border-black/20 hover:border-black/50'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                    aria-label={sw.name}
                    aria-pressed={isSelected}
                    title={sw.name}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50">
                {SWATCHES.find((s) => s.hex === active)?.name}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
