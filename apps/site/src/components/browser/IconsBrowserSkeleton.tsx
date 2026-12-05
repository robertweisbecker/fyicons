import type { CSSProperties } from 'react';
import {
  searchFieldClassName,
  sidebarClassName,
} from '@/components/layout-classes';
import { cn } from '@/lib/utils';
import { InspectorGap } from '@/components/browser/InspectorGap';
import { TilePlaceholders } from '@/components/browser/TilePlaceholders';
import {
  browserColumnsClassName,
  browserContainerClassName,
  browserRootClassName,
  defaultPreviewSize,
  iconGridClassName,
} from '@/components/browser/browser-layout';

/** Shown only while a navigation within the site loads the icon browser. */
export function IconsBrowserSkeleton() {
  return (
    <div className={browserRootClassName}>
      <p role="status" className="sr-only">
        Loading icons…
      </p>
      <div aria-hidden="true" className={browserContainerClassName}>
        <div className={browserColumnsClassName}>
          <div className={cn(sidebarClassName, 'flex-col gap-2 lg:flex')}>
            <div className="mb-8 h-24 rounded-lg bg-hover" />
            {Array.from({ length: 12 }, (_, index) => (
              <div key={index} className="h-6 rounded-md bg-hover" />
            ))}
          </div>
          <div className="w-full min-w-0">
            <div className="py-4">
              <div className={searchFieldClassName} />
            </div>
            <div className="mb-4 h-10" />
            <div
              className={iconGridClassName}
              style={
                { '--preview-size': `${defaultPreviewSize}px` } as CSSProperties
              }
            >
              <TilePlaceholders count={120} />
            </div>
          </div>
          <InspectorGap />
        </div>
      </div>
    </div>
  );
}
