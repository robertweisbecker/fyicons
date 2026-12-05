import type { Metadata } from 'next';
import { IconsBrowser } from '@/components/browser/IconsBrowser';

export const metadata: Metadata = {
  title: 'Icons',
  description:
    'Search and browse FYIcons by category. Inspect, copy, or download icons for your project.',
};

export default function IconsPage() {
  return <IconsBrowser />;
}
