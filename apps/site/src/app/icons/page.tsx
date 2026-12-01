import type { Metadata } from 'next';
import { IconsBrowser } from '@/components/browser/IconsBrowser';
import { icons } from '@/lib/catalog';
import { categorizeIcons, parseIconCategories } from '@/lib/icon-categories';
import { getCategoryOptions } from '@/lib/category-options';
import categoryRules from '../../../public/icon-categories.json';

export const metadata: Metadata = {
  title: 'Icons',
  description:
    'Search and browse FYIcons by category. Inspect, copy, or download icons for your project.',
};

// The prerendered category filters. The browser still fetches the current rules.
const initial = categorizeIcons(icons, parseIconCategories(categoryRules));
const initialCategories = getCategoryOptions(initial.icons, initial.categories);

export default function IconsPage() {
  return <IconsBrowser initialCategories={initialCategories} />;
}
