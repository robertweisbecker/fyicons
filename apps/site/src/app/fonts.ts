import localFont from 'next/font/local';

// Share the family so obliques load on demand while only upright Allo is
// preloaded. All files are subsets; see the website contribution guide.
export const allo = localFont({
  src: '../assets/fonts/AlloVariable.woff2',
  weight: '400 800',
  style: 'normal',
  variable: '--font-allo',
  display: 'swap',
  // styles.css declares a fallback measured against the site's text, so lines
  // keep their wraps when Allo arrives after the first paint.
  adjustFontFallback: false,
  fallback: ['Allo Fallback'],
  declarations: [{ prop: 'font-family', value: 'Allo' }],
});

export const alloObliques = localFont({
  src: [
    {
      path: '../assets/fonts/Allo-RegularOblique.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../assets/fonts/Allo-MediumOblique.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../assets/fonts/Allo-SemiBoldOblique.woff2',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../assets/fonts/Allo-BoldOblique.woff2',
      weight: '700',
      style: 'italic',
    },
    {
      path: '../assets/fonts/Allo-ExtraBoldOblique.woff2',
      weight: '800',
      style: 'italic',
    },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'font-family', value: 'Allo' }],
});

export const paperMono = localFont({
  src: '../assets/fonts/PaperMono-Variable.woff2',
  weight: '100 800',
  variable: '--font-paper-mono',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});
