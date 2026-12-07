import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { cn } from '@/lib/utils';
import { IconCheckThickSm } from 'fyicons';

export function Checkbox({
  className,
  ...props
}: Omit<CheckboxPrimitive.Root.Props, 'className' | 'children'> & {
  className?: string;
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      {...props}
      className={cn(
        'group/checkbox peer inline-flex size-6 shrink-0 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-muted data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
    >
      <span
        data-slot="checkbox-control"
        className="flex size-4 items-center justify-center rounded border border-muted bg-surface group-aria-invalid/checkbox:border-danger group-data-checked/checkbox:border-border group-data-checked/checkbox:bg-control-accent group-data-checked/checkbox:text-white"
      >
        <CheckboxPrimitive.Indicator data-slot="checkbox-indicator">
          <IconCheckThickSm className="block" />
        </CheckboxPrimitive.Indicator>
      </span>
    </CheckboxPrimitive.Root>
  );
}
