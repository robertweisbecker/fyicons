import { Drawer } from '@base-ui/react/drawer';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const Sheet = Drawer.Root;
export const SheetTrigger = Drawer.Trigger;
export const SheetClose = Drawer.Close;
export const SheetTitle = Drawer.Title;
export const SheetDescription = Drawer.Description;

const sheetVariants = cva(
  'flex w-80 max-w-full flex-col bg-dialog text-ink translate-x-[var(--drawer-swipe-movement-x,0px)] transition-[translate,opacity] duration-[calc(240ms*var(--drawer-swipe-strength,1))] ease-out data-swiping:transition-none data-swiping:select-none data-ending-style:translate-x-[calc(100%+2rem)]',
  {
    variants: {
      side: { left: 'left-0', right: 'right-0' },
      presentation: {
        overlay:
          'fixed m-4 rounded-xl z-50 shadow-2xl outline-1 outline-ink/10 outline-offset-(--surface-outline-offset) data-starting-style:translate-x-6 data-starting-style:opacity-0 data-ending-style:opacity-0 inset-y-4',
        docked:
          'relative z-20 h-[calc(100dvh-var(--site-header-height))] border-s-line outline-none',
      },
    },
    compoundVariants: [
      { side: 'left', presentation: 'docked', className: 'border-r' },
      { side: 'right', presentation: 'docked', className: 'border-l' },
    ],
    defaultVariants: {
      side: 'right',
      presentation: 'overlay',
    },
  },
);

export function SheetContent({
  className,
  side,
  presentation,
  container,
  backdrop = true,
  ...props
}: Omit<Drawer.Popup.Props, 'className'> &
  VariantProps<typeof sheetVariants> & {
    className?: string;
    backdrop?: boolean;
    container?: Drawer.Portal.Props['container'];
  }) {
  return (
    <Drawer.Portal container={container}>
      {backdrop && (
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-black/30" />
      )}
      <Drawer.Viewport>
        <Drawer.Popup
          data-slot="sheet-content"
          {...props}
          className={cn(sheetVariants({ side, presentation }), className)}
        />
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}
