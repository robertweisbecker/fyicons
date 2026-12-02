import type { ReactNode } from 'react';
// The website stylesheet does not scan prototypes. This one does, and it is
// loaded only in development, where prototype routes exist.
import '@/styles.css';

export default function PrototypesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
