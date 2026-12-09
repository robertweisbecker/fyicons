import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  treeFromPaths,
  type TreeItemData,
} from '@ui-sdk/react/tree';
import type { ComponentProps } from 'react';
import { createIconLookup } from '@/components/icon-lookup';
import { cn } from '@/lib/utils';
import * as fy from 'fyicons';

/** Icons for project files and folders, shared with the code review demo. */
export const FileIcon = createIconLookup({
  'atom-react': fy.IconAtomReact,
  'chevron-down-sm': fy.IconChevronDownSm,
  'chevron-right-sm': fy.IconChevronRightSm,
  folder: fy.IconFolder,
  'folder-open': fy.IconFolderOpen,
  ghost: fy.IconGhost,
  'letter-m': fy.IconSquareLetterM,
  'markdown-fill': fy.IconMarkdownFill,
  page: fy.IconPage,
  'square-dot': fy.IconSquareDot,
  'file-text': fy.IconFileText,
  'file-image': fy.IconFileImage,
  'file-video': fy.IconFileVideo,
  'file-audio': fy.IconFileAudio,
});

export type ProjectFile = {
  path: string;
  icon: ComponentProps<typeof FileIcon>['name'];
  change?: string;
};
export const fileIconColors: Record<string, string> = {
  atom: 'text-sky-400',
  'atom-react': 'text-sky-400',
  'markdown-fill': 'text-zinc-500',
  'file-image': 'text-pink-500',
  'file-video': 'text-violet-500',
  'file-audio': 'text-emerald-500',
};
export function fileFolders(files: readonly ProjectFile[]) {
  return [
    ...new Set(
      files.flatMap(({ path }) => {
        const parts = path.split('/').slice(0, -1);
        return parts.map((_, index) => parts.slice(0, index + 1).join('/'));
      }),
    ),
  ];
}

function FileRow({ file, label }: { file: ProjectFile; label: string }) {
  return (
    <>
      <span className="size-4 shrink-0" />
      <FileIcon name={file.icon} className={fileIconColors[file.icon]} />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {file.change === 'M' ? (
        <FileIcon name="letter-m" className="text-muted" />
      ) : (
        file.change && (
          <span aria-hidden className="text-xs text-muted">
            {file.change}
          </span>
        )
      )}
    </>
  );
}

function FolderRow({
  label,
  open,
  changed,
}: {
  label: string;
  open: boolean;
  changed: boolean;
}) {
  return (
    <>
      <TreeItemIndicator className="text-muted">
        <FileIcon name={open ? 'chevron-down-sm' : 'chevron-right-sm'} />
      </TreeItemIndicator>
      <FileIcon
        name={open ? 'folder-open' : 'folder'}
        className="text-blue-500"
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {changed && <FileIcon name="square-dot" className="text-muted" />}
    </>
  );
}

function rowDescription(file: ProjectFile | undefined, changed: boolean) {
  if (file) return file.change === 'M' ? 'Modified' : undefined;
  return changed ? 'Contains changed files' : undefined;
}

/**
 * A file explorer. Folders come before files at each level; otherwise the
 * rows keep the order of `files`.
 */
export function FileTree({
  files,
  selected,
  onSelect,
  openFolders,
  onOpenFoldersChange,
  compact = false,
}: {
  files: readonly ProjectFile[];
  selected: string;
  onSelect: (path: string) => void;
  openFolders: string[];
  onOpenFoldersChange: (folders: string[]) => void;
  compact?: boolean;
}) {
  const byPath = new Map(files.map((file) => [file.path, file]));
  const changedFolders = new Set(
    fileFolders(files.filter((file) => file.change)),
  );
  const items = treeFromPaths(files.map((file) => file.path));
  const render = (item: TreeItemData) => {
    const file = byPath.get(item.value);
    const changed = changedFolders.has(item.value);
    return (
      <TreeItem
        key={item.value}
        value={item.value}
        label={item.label}
        title={file?.path}
        aria-description={rowDescription(file, changed)}
        className="outline-none"
      >
        <TreeItemLabel
          className={cn(
            'flex w-full min-w-0 cursor-default items-center gap-2 px-2 hover:bg-current/8 data-[selected]:bg-current/10 [:focus-visible>&]:outline-2 [:focus-visible>&]:-outline-offset-2 [:focus-visible>&]:outline-muted',
            compact ? 'h-7 rounded-md text-xs' : 'h-9 rounded-lg text-sm',
          )}
        >
          {file ? (
            <FileRow file={file} label={item.label} />
          ) : (
            <FolderRow
              label={item.label}
              open={openFolders.includes(item.value)}
              changed={changed}
            />
          )}
        </TreeItemLabel>
        {item.children && (
          <TreeGroup
            className={cn(
              'border-l border-line pl-2',
              compact ? 'ml-2' : 'ml-4',
            )}
          >
            {item.children.map(render)}
          </TreeGroup>
        )}
      </TreeItem>
    );
  };
  return (
    <Tree
      aria-label="Files"
      items={items}
      value={selected}
      activation="manual"
      // Only files can be selected. A folder press expands or collapses it.
      // Space on the selected file asks to clear the value; the file stays
      // selected and is reported again, as for Enter and a press.
      onValueChange={(value) => {
        if (value === null) onSelect(selected);
        else if (byPath.has(value)) onSelect(value);
      }}
      // Enter or a press on the selected file changes no value, so it reports here.
      onAction={(value) => {
        if (value === selected) onSelect(value);
      }}
      expanded={openFolders}
      onExpandedChange={onOpenFoldersChange}
    >
      {items.map(render)}
    </Tree>
  );
}
