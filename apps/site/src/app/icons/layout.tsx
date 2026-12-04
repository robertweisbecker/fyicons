import type { ReactNode } from 'react';
import { NavigationBoundary } from '@/components/browser/NavigationBoundary';
import { IconsBrowserSkeleton } from '@/components/browser/IconsBrowserSkeleton';

// The boundary is in the layout because the layout does not wait for the code
// of the page. The skeleton can appear while that code loads.
export default function IconsLayout({ children }: { children: ReactNode }) {
  return (
    <NavigationBoundary fallback={<IconsBrowserSkeleton />}>
      {children}
    </NavigationBoundary>
  );
}
