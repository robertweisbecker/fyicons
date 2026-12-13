import { forwardRef, memo, type ComponentType } from 'react';
import { cn } from '@/lib/utils';
import type { IconProps as GeneratedIconProps } from 'fyicons';

export type IconProps<Name extends string = string> = GeneratedIconProps & {
  name: Name;
};

type ResolvedIcon = {
  Component: ComponentType<GeneratedIconProps>;
  /** Catalog ID, exposed as `data-source-id` on the rendered SVG. */
  sourceId?: string;
};

/**
 * Name-based icon component with the site's size, class, and accessibility
 * defaults. `resolve` maps a name to its React icon and throws on an unknown
 * name. Keep this module independent of the catalog.
 */
export function createIconRenderer<Name extends string = string>(
  resolve: (name: Name) => ResolvedIcon,
) {
  return memo(
    forwardRef<SVGSVGElement, IconProps<Name>>(function Icon(
      { name, className, title, size, style, ...props },
      ref,
    ) {
      const { Component, sourceId } = resolve(name);
      const named = Boolean(title) || Boolean(props['aria-label']);
      const labelled = named || Boolean(props['aria-labelledby']);
      // Generated icons default the size to 16 and set their own viewBox and fill.
      return (
        <Component
          {...props}
          ref={ref}
          size={size}
          aria-hidden={props['aria-hidden'] ?? (labelled ? undefined : true)}
          aria-label={props['aria-label'] ?? title}
          role={named ? (props.role ?? 'img') : props.role}
          focusable={props.focusable ?? false}
          data-source-id={sourceId}
          className={cn(
            'icon block shrink-0',
            size === undefined && 'size-4',
            className,
          )}
          style={
            size === undefined
              ? style
              : {
                  width: props.width ?? size,
                  height: props.height ?? size,
                  ...style,
                }
          }
          title={title}
        />
      );
    }),
  );
}

/**
 * Feature-local lookup of explicitly imported React icon components. The
 * `name` prop accepts only the keys of `entries`.
 */
export function createIconLookup<Name extends string>(
  entries: Record<Name, ComponentType<GeneratedIconProps>>,
) {
  return createIconRenderer<Name>((name) => {
    const Component = entries[name];
    if (!Component) throw new Error('Unknown static FYIcon: ' + name);
    return { Component };
  });
}
