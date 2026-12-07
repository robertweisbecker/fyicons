import { assetPath } from '@/lib/navigation';
import { cn } from '@/lib/utils';

const sizes = {
  desktop: { width: 96, height: 28 },
  mobile: { width: 44, height: 24 },
};

export function BrandWordmark({
  variant = 'desktop',
  className,
}: {
  variant?: keyof typeof sizes;
  className?: string;
}) {
  const { width, height } = sizes[variant];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0 fill-none', className)}
    >
      <use href={assetPath(`/brand-wordmarks.svg#${variant}`)} />
    </svg>
  );
}
