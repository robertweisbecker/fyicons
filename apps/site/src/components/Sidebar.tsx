'use client';

import { Button } from '@base-ui/react/button';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { UIIcon, type IconSlot } from '@/components/UIIcon';
import { cn } from '@/lib/utils';
import { sidebarClassName } from '@/components/layout-classes';

export function Sidebar({
  className,
  children,
  ...props
}: ComponentProps<'aside'>) {
  return (
    <aside {...props} className={cn(sidebarClassName, className)}>
      {children}
    </aside>
  );
}

export function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-7">
      <h2 className="mb-3 ps-2.5 text-xs text-muted">{title}</h2>
      <div className="flex flex-col gap-px">{children}</div>
    </div>
  );
}

/** The row that sidebar links, buttons, and options share. */
export const sidebarItemClassName =
  'flex min-h-8 w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-xs text-ink/72 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

type ItemProps = {
  active?: boolean;
  icon?: IconSlot;
  children: ReactNode;
  'aria-label'?: string;
} & (
  { href: string; onClick?: () => void } | { href?: never; onClick: () => void }
);

export function SidebarItem({
  active,
  icon,
  children,
  href,
  ...props
}: ItemProps) {
  const className = cn(
    sidebarItemClassName,
    active ? 'bg-active text-ink' : 'hover:bg-hover hover:text-ink',
  );
  const content = (
    <>
      {typeof icon === 'string' ? (
        <UIIcon
          name={icon}
          className={cn('text-muted', active && 'text-ink')}
        />
      ) : (
        icon
      )}
      {children}
    </>
  );
  return href ? (
    <Link
      {...props}
      prefetch={false}
      href={href}
      aria-current={active ? 'page' : undefined}
      className={className}
    >
      {content}
    </Link>
  ) : (
    <Button {...props} aria-pressed={active} className={className}>
      {content}
    </Button>
  );
}
