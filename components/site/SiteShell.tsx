'use client';

import { ReactNode } from 'react';
import { CustomCursor } from './CustomCursor';
import { Header } from './Header';
import { NavOverlay } from './NavOverlay';
import { ExperimentalFooter } from './ExperimentalFooter';
import { ScrollProgress } from './ScrollProgress';
import { Preloader } from './Preloader';
import { RouteLoader } from './RouteLoader';
import { ColorSwitcher } from './ColorSwitcher';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Preloader />
      <RouteLoader />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <NavOverlay />
      <ColorSwitcher />
      <main className="relative overflow-x-safe">{children}</main>
      <ExperimentalFooter />
    </>
  );
}
