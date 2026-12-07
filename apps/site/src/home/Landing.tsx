'use client';
import { createIconLookup } from '@/components/icon-lookup';
import { DeferredContent } from '@/components/DeferredContent';
import {
  VariantPlaceholder,
  ConstructionPlaceholder,
  OpticalPlaceholder,
  GroupPlaceholder,
} from '@/home/DemoPlaceholders';
import { useEffect, useState } from 'react';
import { ShadcnIcon } from '@/components/site/BrandIcons';
import { DownloadIconsButton } from '@/components/DownloadIconsButton';
import { InstallCommand } from '@/components/InstallCommand';
import { IconsLink } from '@/components/site/IconsLink';
import { SearchTrigger } from '@/components/site/SearchTrigger';
import { ScrollArea } from '@/components/ui/scroll-area';
import { buttonVariants } from '@/components/ui/button';
import catalogSummary from '@/data/catalog-summary.json';
import { assetPath } from '@/lib/navigation';
import { useReducedMotionPreference } from '@/lib/use-media-query';
import { DesktopShowcase } from '@/home/desktop/DesktopShowcase';
import { IconSpecimen } from '@/home/IconSpecimen';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  'eye-closed': fy.IconEyeClosed,
  'eye-pupil': fy.IconEyePupil,
  'pen-tool-alt': fy.IconPenToolAlt,
  'arrow-right': fy.IconArrowRight,
  'atom-react': fy.IconAtomReact,
  asterisk: fy.IconAsterisk,
  'vector-svg': fy.IconVectorSvg,
  shapes: fy.IconShapes,
  'grid-ruler': fy.IconGridRuler,
  'border-width': fy.IconBorderWidth,
});

const features = [
  {
    icon: 'shapes',
    label: `${catalogSummary.count.toLocaleString('en-US')} icons`,
    className: 'text-lg tracking-tight',
  },
  { icon: 'grid-ruler', label: '16×16 grid', className: 'text-lg' },
  { icon: 'border-width', label: '1px stroke', className: 'text-lg' },
] as const;

const loadVariants = () =>
  import('@/home/VariantExamples').then((module) => module.VariantExamples);
const loadConstruction = () =>
  import('@/home/Construction').then((module) => module.Construction);
const loadOptical = () =>
  import('@/home/OpticalAdjustments').then(
    (module) => module.OpticalAdjustments,
  );
const loadGroups = () =>
  import('@/home/IconGroupCarousel').then((module) => module.IconGroupCarousel);

// Landing heading styles live here alongside the page's section composition.
const sectionHeadingClassName = 'text-3xl font-medium sm:text-4xl';
const featureHeadingClassName = 'text-2xl font-medium tracking-tight';
const installationHeadingClassName =
  'flex items-center gap-2 text-lg font-medium tracking-tight';

function BlinkingEyes() {
  const reducedMotion = useReducedMotionPreference();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let timer: number;
    function scheduleBlink() {
      timer = window.setTimeout(
        () => {
          setClosed(true);
          timer = window.setTimeout(() => {
            setClosed(false);
            scheduleBlink();
          }, 220);
        },
        2500 + Math.random() * 4000,
      );
    }
    function reset() {
      window.clearTimeout(timer);
      setClosed(false);
      if (!document.hidden) scheduleBlink();
    }

    reset();
    document.addEventListener('visibilitychange', reset);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', reset);
    };
  }, [reducedMotion]);

  const name = closed && !reducedMotion ? 'eye-closed' : 'eye-pupil';
  return (
    <>
      <Icon name={name} size={20} className="inline" />
      <Icon name={name} size={20} className="inline" />
    </>
  );
}

export default function Landing() {
  return (
    <>
      <div className="mx-auto max-w-7xl space-y-48 px-4 pb-16 sm:space-y-64 sm:px-6 sm:pb-24 [&>section:first-child]:mb-12 sm:[&>section:first-child]:mb-16">
        <section
          aria-label="Introduction"
          className="mx-auto grid max-w-135 grid-cols-1 items-center gap-6 px-2 pt-8 pb-12 md:max-w-292 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8 md:px-6 md:py-14 lg:gap-18 lg:px-8 lg:pt-18 lg:pb-16"
        >
          <div className="hero-copy pt-8 pb-0 md:pt-13 md:pb-7">
            <h1 className="hero-headline text-[clamp(32px,7vw,48px)] leading-[1.125] tracking-[-0.035em] md:text-[clamp(28px,3.3vw,42px)]">
              <span className="block font-normal whitespace-nowrap">
                Some icons I made{' '}
                <span className="relative inline-block">
                  for me,
                  {/* Match the Figma pen's arc to the f's terminal, in headline-relative units. */}
                  <Icon
                    name="pen-tool-alt"
                    className="pointer-events-none absolute top-[-0.8631em] left-[-0.31em] size-[0.9524em] opacity-30"
                  />
                </span>
              </span>
              <span className="block whitespace-nowrap">
                now <span className="font-bold text-ink">for you.</span>
                {/* oxlint-disable-next-line nextjs/no-img-element -- A 16px static SVG; next/image would serve it unoptimized, so it saves no bandwidth. */}
                <img
                  src={assetPath('/favicon.svg')}
                  alt=""
                  width={16}
                  height={16}
                  className="ml-[0.19em] inline-block size-[0.9524em] align-[-0.12em]"
                />
              </span>
            </h1>

            <div className="mt-7 mb-10 flex flex-col gap-10 leading-relaxed lg:mt-10">
              <div className="flex flex-col gap-5">
                <p className="text-xl tracking-[-.01em] text-balance text-muted">
                  Nice little icons for your nice little apps. Drawn
                  pixel-perfect to scale to any size.
                </p>
              </div>

              <div className="space-y-4">
                <SearchTrigger iconCount={catalogSummary.count} />
                <div className="flex flex-col flex-wrap items-stretch gap-4 md:flex-row md:items-center">
                  <IconsLink
                    className={buttonVariants({
                      variant: 'default',
                      size: 'lg',
                    })}
                  >
                    Browse all
                    <Icon name="arrow-right" />
                  </IconsLink>
                  <InstallCommand
                    command="npm i fyicons"
                    label="npm"
                    appearance="button"
                    variant="fancy-rainbow"
                  />
                </div>
              </div>
            </div>
          </div>
          <IconSpecimen />
        </section>

        <section aria-labelledby="desktop-showcase-heading">
          <div className="my-6 flex items-center justify-center gap-4">
            <h2
              id="desktop-showcase-heading"
              aria-label="Take a look"
              className={featureHeadingClassName}
            >
              Take a l
              <BlinkingEyes />k
            </h2>
          </div>
          <DesktopShowcase />
        </section>

        <section
          id="installation"
          aria-labelledby="installation-heading"
          className="scroll-mt-24 border-t border-line pt-10"
        >
          <h2
            id="installation-heading"
            className={`mb-8 ${sectionHeadingClassName} tracking-tight`}
          >
            Quick start
          </h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            <article className="flex min-w-0 flex-col gap-4">
              <h3 className={installationHeadingClassName}>
                <Icon name="atom-react" className="size-5 text-sky-400" />
                Package
              </h3>
              <p className="text-muted">
                Install the React components and use them in your project.
                Tree-shakable and optimized.
              </p>
              <p className="flex gap-1 text-[11px] text-muted/72">
                <Icon name="asterisk" className="size-3 text-red-500" />
                Other package managers supported.
              </p>
              <InstallCommand
                command="npm i fyicons"
                label="npm"
                className="mt-auto"
              />
            </article>
            <article className="flex min-w-0 flex-col gap-4">
              <h3 className={installationHeadingClassName}>
                <ShadcnIcon className="size-5 text-muted" />
                shadcn
              </h3>
              <p className="text-muted">
                Add editable icon components for more control. Just replace the
                icon name with the one you want.
              </p>
              <InstallCommand
                command="npx shadcn@latest add robertweisbecker/fyicons/{icon-name}"
                label="shadcn"
                className="mt-auto"
              />
            </article>
            <article className="flex min-w-0 flex-col gap-4">
              <h3 className={installationHeadingClassName}>
                <Icon name="vector-svg" className="size-5 text-orange-400" />
                SVGs
              </h3>
              <p className="text-balance text-muted">
                Get all {catalogSummary.count.toLocaleString('en-US')} icons as
                a ZIP. Use with any framework, or drag them (gently) into your
                designs.
              </p>
              <DownloadIconsButton className="mt-auto self-start max-md:w-full" />
            </article>
          </div>
        </section>

        <section
          aria-labelledby="features-heading"
          className="space-y-16 sm:space-y-24"
        >
          <div className="space-y-8 sm:space-y-10">
            <h2
              id="features-heading"
              className={`text-center ${sectionHeadingClassName}`}
            >
              Features
            </h2>
            <div className="grid grid-cols-3 border-y border-y-line py-10">
              {features.map(({ icon, label, className }) => (
                <div key={icon} className="flex flex-col items-center gap-5">
                  <Icon name={icon} className="size-8" />
                  <p className={className}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <section
            aria-labelledby="icon-variants-heading"
            className="space-y-6"
          >
            <h3 id="icon-variants-heading" className={featureHeadingClassName}>
              More than just outlines
            </h3>
            <ScrollArea.Root>
              <ScrollArea.Viewport
                className="relative"
                role="region"
                aria-labelledby="icon-variants-heading"
              >
                <ScrollArea.Content className="w-max pb-3 sm:w-full sm:min-w-0! sm:pb-0">
                  <DeferredContent
                    loader={loadVariants}
                    componentProps={{}}
                    fallback={<VariantPlaceholder />}
                  />
                </ScrollArea.Content>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar orientation="horizontal" />
            </ScrollArea.Root>
          </section>
          <section aria-labelledby="construction-heading">
            <div className="mb-6 flex flex-col gap-2 md:max-w-3xl">
              <h3 id="construction-heading" className={featureHeadingClassName}>
                Constructed with care
              </h3>
              <p className="text-lg font-medium text-pretty text-muted">
                Each icon is designed on a consistent, pixel-aligned grid, at
                the size you will actually use it.
              </p>
            </div>
            <DeferredContent
              loader={loadConstruction}
              componentProps={{}}
              fallback={<ConstructionPlaceholder />}
            />
          </section>
          <section aria-labelledby="optical-adjustments-heading">
            <DeferredContent
              loader={loadOptical}
              componentProps={{
                heading: (
                  <p
                    id="optical-adjustments-heading"
                    className="text-lg font-medium text-pretty text-muted"
                  >
                    But some rules are made to be broken.
                  </p>
                ),
              }}
              fallback={<OpticalPlaceholder />}
            />
          </section>
          <section aria-labelledby="icon-groups-heading">
            <div className="mb-6">
              <h3 id="icon-groups-heading" className={featureHeadingClassName}>
                Categories galore
              </h3>
            </div>
            <DeferredContent
              loader={loadGroups}
              componentProps={{}}
              fallback={<GroupPlaceholder />}
            />
            <div className="mt-8 flex justify-center">
              <IconsLink
                className={buttonVariants({
                  variant: 'default',
                  size: 'lg',
                  className: 'min-w-[min(100%,var(--container-xs))]',
                })}
              >
                View all icons
                <Icon name="arrow-right" size={20} />
              </IconsLink>
            </div>
          </section>
        </section>
      </div>
    </>
  );
}
