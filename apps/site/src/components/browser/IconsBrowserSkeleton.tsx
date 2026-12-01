import type { CSSProperties } from 'react';
import { TilePlaceholders } from '@/components/browser/TilePlaceholders';
import {
  browserColumnsClassName,
  browserContainerClassName,
  defaultPreviewSize,
  iconGridClassName,
} from '@/components/browser/browser-layout';

/** Shown only while a navigation within the site loads the icon browser. */
export function IconsBrowserSkeleton() {
  return (
    <div className="[--icon-browser-max-width:100rem]">
      <p role="status" className="sr-only">
        Loading icons…
      </p>
      <div aria-hidden="true" className={browserContainerClassName}>
        <div className={browserColumnsClassName}>
          <div className="hidden h-[calc(100dvh-var(--site-header-height)-2rem)] w-(--sidebar-width) flex-col gap-2 pt-4 pr-4 pl-1 lg:flex">
            <div className="mb-8 h-24 rounded-lg bg-hover" />
            {Array.from({ length: 12 }, (_, index) => (
              <div key={index} className="h-6 rounded-md bg-hover" />
            ))}
          </div>
          <div className="w-full min-w-0">
            <div className="py-4">
              <div className="h-11 rounded-xl bg-surface outline-1 outline-line" />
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
          {/* The inspector keeps this column free at rest. */}
          <div className="hidden lg:block lg:w-[calc(var(--sidebar-width)+1.5rem)]" />
        </div>
      </div>
    </div>
  );
}
