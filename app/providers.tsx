'use client';

import { ReactNode } from 'react';
import { useLenis } from '@/lib/use-lenis';

export function Providers({ children }: { children: ReactNode }) {
  useLenis();
  return <>{children}</>;
}
