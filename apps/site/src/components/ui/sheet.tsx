import { Drawer } from '@base-ui/react/drawer';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const Sheet = Drawer.Root;
export const SheetClose = Drawer.Close;
export const SheetTitle = Drawer.Title;

const sheetVariants = cva(
  'right-0 flex w-80 max-w-full flex-col bg-dialog text-ink translate-x-[var(--drawer-swipe-movement-x,0px)] transition-[translate,opacity] duration-[calc(240ms*var(--drawer-swipe-strength,1))] ease-out data-swiping:transition-none data-swiping:select-none data-ending-style:translate-x-[calc(100%+2rem)]',
  {
    variants: {
      presentation: {
        overlay:
          'fixed m-4 rounded-xl z-50 shadow-2xl outline-1 outline-ink/10 outline-offset-(--surface-outline-offset) data-starting-style:translate-x-6 data-starting-style:opacity-0 data-ending-style:opacity-0 inset-y-4',
        docked:
          'relative z-20 h-[calc(100dvh-var(--site-header-height))] border-l border-s-line outline-none',
      },
    },
    defaultVariants: {
      presentation: 'overlay',
    },
  },
);

export function SheetContent({
  className,
  presentation,
  container,
  ...props
}: Omit<Drawer.Popup.Props, 'className'> &
  VariantProps<typeof sheetVariants> & {
    className?: string;
    container?: Drawer.Portal.Props['container'];
  }) {
  return (
    <Drawer.Portal container={container}>
      <Drawer.Viewport>
        <Drawer.Popup
          data-slot="sheet-content"
          {...props}
          className={cn(sheetVariants({ presentation }), className)}
        />
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}
