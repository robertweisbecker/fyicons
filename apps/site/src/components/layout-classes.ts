// Class names that a client component and a server-rendered placeholder of it
// share. This module has no client code, so either side can import it.

export const sidebarClassName =
  'sticky top-[calc(var(--site-header-height)+1rem)] hidden max-h-[calc(100dvh-var(--site-header-height)-2rem)] w-(--sidebar-width) shrink-0 self-start overflow-y-auto overscroll-contain pt-4 pr-4 pl-1 lg:block';

export const searchFieldClassName =
  'flex h-11 min-w-0 items-center gap-3 rounded-xl bg-surface ps-3 pe-2 shadow-sm outline-1 outline-offset-[--surface-outline-offset] outline-line focus-within:ring-2 focus-within:ring-focus hover:not-focus-within:outline-border';
