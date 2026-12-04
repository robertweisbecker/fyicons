'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';

/**
 * A link to the icon browser. Automatic prefetch stays off. The route starts to
 * load when the visitor hovers over the link or reaches it with the keyboard.
 * A tap is too short to help, and the code would delay the skeleton.
 */
export function IconsLink(
  props: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch'>,
) {
  const router = useRouter();
  function preload() {
    // The router fetches the route payload, but not the code.
    router.prefetch('/icons/');
    // A failed preload has no effect. The navigation loads the code again.
    import('@/components/browser/IconsBrowser').catch(() => {});
  }
  return (
    <Link
      {...props}
      href="/icons/"
      prefetch={false}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') preload();
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) preload();
      }}
    />
  );
}

/** A site route link without automatic prefetch. Icons links preload on intent. */
export function SiteLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href' | 'prefetch'> & { href: string }) {
  return href === '/icons/' ? (
    <IconsLink {...props} />
  ) : (
    <Link {...props} href={href} prefetch={false} />
  );
}
