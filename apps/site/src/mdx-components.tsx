import Link from 'next/link';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps, ReactNode } from 'react';
import { GitHubIcon, NpmIcon } from '@/components/site/BrandIcons';
import { IconsLink } from '@/components/site/IconsLink';
import { CodeBlock } from '@/components/CodeBlock';
import {
  TableOfContents,
  type DocHeading,
} from '@/components/docs/TableOfContents';
import {
  ColorInheritanceExample,
  GlobalStylingExample,
  NamedIconStylingExample,
  SpecificityStylingExample,
  ToolbarStylingExample,
} from '@/components/docs/StylingExamples';
import { cn } from '@/lib/utils';

// The wrapper also styles literal HTML in MDX, such as tables and headings.
function DocsArticle({
  children,
  headings,
}: {
  children: ReactNode;
  headings: DocHeading[];
}) {
  return (
    // A real page box gives Next.js a scroll target when changing docs routes.
    <div className="min-w-0 lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:items-start">
      <TableOfContents headings={headings} />
      <article
        data-docs-content=""
        className="typeset typeset-docs mx-auto w-full max-w-3xl min-w-0 pt-8 lg:col-start-1 lg:row-start-1 lg:pt-7"
      >
        {children}
      </article>
    </div>
  );
}

function Callout({ className, ...props }: ComponentProps<'aside'>) {
  return (
    <aside
      {...props}
      className={cn(
        'my-8 border-s-3 border-line px-5 py-1 lg:-mx-5 [&>:first-child]:mt-0',
        className,
      )}
    />
  );
}

const components: MDXComponents = {
  wrapper: ({ children }) => children,
  DocsArticle,
  pre: CodeBlock,
  CodeBlock,
  Callout,
  GitHubIcon,
  NpmIcon,
  ColorInheritanceExample,
  GlobalStylingExample,
  NamedIconStylingExample,
  SpecificityStylingExample,
  ToolbarStylingExample,
  table: (props) => (
    <div
      className="typeset-scroll"
      role="region"
      aria-label="Scrollable table"
      tabIndex={0}
    >
      <table {...props} />
    </div>
  ),
  a: ({ href, children, ...props }) =>
    href === '/icons/' ? (
      <IconsLink {...props}>{children}</IconsLink>
    ) : href?.startsWith('/') ? (
      <Link
        {...props}
        href={href}
        prefetch={
          /^\/(icons|examples|docs\/react)(?:\/|\?|#|$)/.test(href)
            ? false
            : undefined
        }
      >
        {children}
      </Link>
    ) : (
      <a {...props} href={href}>
        {children}
      </a>
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
