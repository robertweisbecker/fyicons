import { useRef, type ReactNode } from 'react';
import { Listbox, ListboxItem } from '@ui-sdk/react/listbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { CatalogIcon } from '@/components/CatalogIcon';
import {
  Sidebar,
  SidebarSection,
  sidebarItemClassName,
} from '@/components/Sidebar';
import { cn } from '@/lib/utils';
import type { CategoryOption } from '@/lib/category-options';

type Props = {
  options: CategoryOption[];
  value: string;
  onValueChange: (value: string) => void;
};
function CategoryLabel({ option }: { option: Props['options'][number] }) {
  return (
    <>
      <CatalogIcon name={option.icon} />
      <span className="truncate">{option.label}</span>
      <Badge size="sm" className="ms-auto">
        {option.count}
      </Badge>
    </>
  );
}
export function CategorySidebar({
  options,
  value,
  onValueChange,
  displayControls,
}: Props & { displayControls: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  return (
    <Sidebar
      aria-label="Icon filters"
      className="h-[calc(100dvh-var(--site-header-height)-2rem)] overflow-hidden lg:flex lg:flex-col"
    >
      <div
        role="group"
        aria-label="Icon display"
        className="mb-8 flex shrink-0 flex-col gap-5 px-1"
      >
        {displayControls}
      </div>
      <ScrollArea.Root className="-mr-4 -ml-1 flex-1">
        <ScrollArea.Viewport
          role="region"
          aria-label="Categories"
          // Base UI makes an overflowing viewport a tab stop; the list is the one tab stop.
          tabIndex={-1}
          className="h-full scroll-py-1 pr-4 pl-1"
        >
          <ScrollArea.Content className="min-w-0!">
            <SidebarSection title="Categories">
              <Listbox
                ref={list}
                aria-label="Icon categories"
                activation="manual"
                // keepInView scrolls only the list, not the ScrollArea viewport around it.
                onHighlight={(_, { index }) =>
                  list.current?.children
                    .item(index)
                    ?.scrollIntoView({ block: 'nearest' })
                }
                value={value}
                onValueChange={(next) => {
                  if (next !== null) onValueChange(next);
                }}
                className="flex flex-col gap-px"
              >
                {options.map((option) => (
                  <ListboxItem
                    key={option.value}
                    value={option.value}
                    label={option.label}
                    aria-label={option.label}
                    // shadcn's data-selected variant matches "true"; ui-sdk sets the bare attribute.
                    className={cn(
                      sidebarItemClassName,
                      'cursor-default hover:text-ink not-data-[selected]:hover:bg-hover data-highlighted:text-ink not-data-[selected]:data-highlighted:bg-hover data-[selected]:bg-active data-[selected]:text-ink',
                    )}
                  >
                    <CategoryLabel option={option} />
                  </ListboxItem>
                ))}
              </Listbox>
            </SidebarSection>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar />
      </ScrollArea.Root>
    </Sidebar>
  );
}

export function CategoryMenu({ options, value, onValueChange }: Props) {
  const selected =
    options.find((option) => option.value === value) ?? options[0];
  return (
    <div className="min-w-0 lg:hidden">
      <Select
        size="sm"
        items={options}
        value={selected.value}
        onValueChange={(next) => {
          if (next !== null) onValueChange(next);
        }}
      >
        <SelectTrigger
          variant="text"
          className="max-w-full"
          aria-label={
            value === 'all' ? 'Categories' : `Categories: ${selected.label}`
          }
          title={selected.label}
        >
          <CatalogIcon name={selected.icon} />
          <SelectValue className="truncate" />
        </SelectTrigger>
        <SelectContent aria-label="Icon categories">
          <SelectGroup>
            {options.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                label={option.label}
                leading={<CatalogIcon name={option.icon} />}
                trailing={<Badge size="sm">{option.count}</Badge>}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
