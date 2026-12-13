'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconSunFill, IconMoon, IconBeaker } from 'fyicons';

import packageInfo from 'fyicons/package.json' with { type: 'json' };
import { BrandWordmark } from '@/components/site/BrandWordmark';
import { GitHubIcon, NpmIcon } from '@/components/site/BrandIcons';
import { SiteLink } from '@/components/site/IconsLink';
import { SoundToggle } from '@/components/site/SoundToggle';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Tooltip, TooltipGroup } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { Theme } from '@/lib/theme';
import {
  githubHref,
  npmHref,
  siteNavigation,
  isActiveRoute,
} from '@/lib/navigation';

const isDevelopment = process.env.NODE_ENV === 'development';

const iconLinkClassName = cn(
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  'hidden md:inline-flex',
);
const externalLinks = [
  { label: 'GitHub', href: githubHref, Icon: GitHubIcon },
  { label: 'NPM', href: npmHref, Icon: NpmIcon },
];
const separator = (
  <span
    aria-hidden="true"
    className="hidden h-4 w-px shrink-0 bg-ink/30 md:block"
  />
);

// Keep Examples reachable while temporarily omitting it from the header.
const headerNavigation = siteNavigation.filter(
  ({ href }) => href !== '/examples/',
);

export function SiteHeader({
  theme,
  toggleTheme,
}: {
  theme: Theme;
  toggleTheme: () => void;
}) {
  const pathname = usePathname();
  const prototypesActive = isActiveRoute(pathname, '/prototypes/');
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 w-full items-center gap-0.5 pr-[max(.5rem,env(safe-area-inset-right))] pl-[max(.5rem,env(safe-area-inset-left))] sm:gap-6 sm:pr-[max(1.5rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))]">
        <Link
          prefetch={false}
          className={cn(
            buttonVariants({ variant: 'unstyled', size: 'unstyled' }),
            'gap-2 text-sm',
          )}
          aria-label="fyicons.com home"
          href="/"
        >
          <BrandWordmark className="hidden sm:block" />
          <BrandWordmark variant="mobile" className="sm:hidden" />
          <Badge
            variant="outline"
            size="sm"
            className="font-mono max-md:hidden"
          >
            v{packageInfo.version}
          </Badge>
        </Link>
        <nav
          className="flex min-w-0 flex-1 items-center justify-end gap-1"
          aria-label="Main"
        >
          {headerNavigation.map(({ href, label }) => {
            const active = isActiveRoute(pathname, href);
            return (
              <SiteLink
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  buttonVariants({ variant: active ? 'neutral' : 'ghost' }),
                  'rounded-full max-sm:min-h-9',
                )}
              >
                {label}
              </SiteLink>
            );
          })}
          {isDevelopment && (
            <Tooltip label="Prototypes">
              <Link
                prefetch={false}
                href="/prototypes/"
                aria-label="Prototypes"
                aria-current={prototypesActive ? 'page' : undefined}
                className={cn(
                  buttonVariants({
                    variant: prototypesActive ? 'neutral' : 'ghost',
                  }),
                  'rounded-full max-sm:size-9 max-sm:p-0',
                )}
              >
                <IconBeaker />
                <span className="max-sm:hidden">Prototypes</span>
              </Link>
            </Tooltip>
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <TooltipGroup side="bottom">
            {separator}
            {externalLinks.map(({ label, href, Icon }) => (
              <Tooltip key={label} label={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={iconLinkClassName}
                >
                  <Icon />
                </a>
              </Tooltip>
            ))}
            {separator}
            <SoundToggle />
            <Tooltip label={`${theme === 'dark' ? 'Light' : 'Dark'} mode`}>
              <Button
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                variant="ghost"
                size="icon"
                className="max-sm:size-9"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? <IconSunFill /> : <IconMoon />}
              </Button>
            </Tooltip>
          </TooltipGroup>
        </div>
      </div>
    </header>
  );
}
