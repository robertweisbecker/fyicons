import { useRef, useState } from 'react';
import {
  IconAtomReact,
  IconCheck,
  IconChevronDownSm,
  IconFileDiff,
  IconFolderTree,
  IconGitBranch,
  IconLineWrap,
  IconListCollapse,
  IconListExpand,
  IconPlus,
  IconSidebarLeft,
} from 'fyicons';
import { FileTree, fileFolders } from '@/components/FileTree';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { Tooltip } from '@/components/ui/tooltip';
import { Window } from '@/home/desktop/Window';
import { reviewChanges, reviewFiles } from '@/home/desktop/code-review-data';
import { cn } from '@/lib/utils';

const paths = reviewFiles.map((file) => file.path);
const folders = fileFolders(reviewFiles);

export function CodeApp() {
  const [selected, select] = useState(paths[0]);
  const [expanded, expand] = useState([paths[0]]);
  const [tree, setTree] = useState(folders);
  const [sidebar, setSidebar] = useState(true);
  const [staged, stage] = useState<string[]>([]);
  const [wrap, setWrap] = useState(true);
  const cards = useRef(new Map<string, HTMLElement>());
  const allStaged = staged.length === paths.length;
  const allOpen = expanded.length === paths.length;

  function showFile(path: string) {
    select(path);
    expand((current) =>
      current.includes(path) ? current : [...current, path],
    );
    requestAnimationFrame(() =>
      cards.current.get(path)?.scrollIntoView({ block: 'nearest' }),
    );
  }

  return (
    <Window title="fyicons">
      <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2 text-xs">
        <Toggle
          size="icon-sm"
          aria-label="Show file tree"
          pressed={sidebar}
          onPressedChange={setSidebar}
          className="mr-1 hidden @lg/window:inline-flex"
        >
          <IconSidebarLeft />
        </Toggle>
        <strong className="font-medium">Review</strong>
        <span className="ml-2 hidden items-center gap-1 rounded-md bg-inset px-2 py-1 text-muted @md/window:flex">
          <IconGitBranch />
          main
        </span>
        <span
          className="ml-auto hidden text-muted @sm/window:block"
          aria-live="polite"
        >
          {staged.length} of {paths.length} staged
        </span>
        <Tooltip label="Wrap lines">
          <Toggle
            size="icon-sm"
            aria-label="Wrap lines"
            pressed={wrap}
            onPressedChange={setWrap}
            className="ml-auto @sm/window:ml-1"
          >
            <IconLineWrap />
          </Toggle>
        </Tooltip>
        <Tooltip label={allOpen ? 'Collapse all' : 'Expand all'}>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={allOpen ? 'Collapse all diffs' : 'Expand all diffs'}
            onClick={() => expand(allOpen ? [] : paths)}
          >
            {allOpen ? <IconListCollapse /> : <IconListExpand />}
          </Button>
        </Tooltip>
        <Button
          variant="outline"
          size="sm"
          onClick={() => stage(allStaged ? [] : paths)}
          className="ml-1"
        >
          {allStaged ? <IconCheck /> : <IconPlus />}
          {allStaged ? 'Unstage all' : 'Stage all'}
        </Button>
      </div>
      <div className="flex min-h-0 flex-1">
        {sidebar && (
          <aside
            aria-label="Source files"
            className="hidden w-54 shrink-0 overflow-auto overscroll-contain border-r border-line bg-bg p-2 @lg/window:block @2xl/window:w-66"
          >
            <div className="mb-1 flex items-center gap-1.5 px-1 text-xs font-medium">
              <IconFileDiff />
              Changed files <span className="text-muted">{paths.length}</span>
              <Button
                className="ml-auto"
                variant="ghost"
                size="icon-xs"
                aria-label={tree.length ? 'Collapse folders' : 'Expand folders'}
                onClick={() => setTree(tree.length ? [] : folders)}
              >
                <IconFolderTree />
              </Button>
            </div>
            <FileTree
              files={reviewFiles}
              selected={selected}
              onSelect={showFile}
              openFolders={tree}
              onOpenFoldersChange={setTree}
              compact
            />
          </aside>
        )}
        <section
          aria-label="Code review"
          className="min-w-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-2 text-xs @xl/window:p-3"
        >
          {reviewChanges.map(({ path, before, after }) => {
            const open = expanded.includes(path);
            const saved = staged.includes(path);
            const label = saved ? 'Unstage' : 'Stage';
            const name = path.slice(path.lastIndexOf('/') + 1);
            return (
              <article
                key={path}
                ref={(node) => {
                  if (node) cards.current.set(path, node);
                  else cards.current.delete(path);
                }}
                className="overflow-hidden rounded-xl border border-line"
              >
                <div className="flex items-center gap-2 bg-bg pr-1.5">
                  <Button
                    variant="unstyled"
                    size="unstyled"
                    className="h-9 min-w-0 flex-1 justify-start gap-1.5 pl-2 text-left hover:bg-hover focus-visible:-outline-offset-2"
                    aria-label={'Review ' + path}
                    aria-expanded={open}
                    onClick={() => {
                      if (open)
                        expand(expanded.filter((file) => file !== path));
                      else showFile(path);
                    }}
                  >
                    <IconChevronDownSm
                      className={cn(
                        'shrink-0 text-muted',
                        !open && '-rotate-90',
                      )}
                    />
                    <IconAtomReact className="shrink-0 text-sky-500" />
                    <span className="truncate">
                      <span className="hidden text-muted @3xl/window:inline">
                        {path.slice(0, -name.length)}
                      </span>
                      {name}
                    </span>
                  </Button>
                  <span className="text-emerald-700 tabular-nums dark:text-emerald-400">
                    +{after.length}
                  </span>
                  <span className="text-red-500 tabular-nums">
                    −{before.length}
                  </span>
                  <Tooltip label={label + ' file'}>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={label + ' ' + name}
                      className={
                        saved ? 'text-emerald-600 dark:text-emerald-400' : ''
                      }
                      onClick={() =>
                        stage(
                          saved
                            ? staged.filter((file) => file !== path)
                            : [...staged, path],
                        )
                      }
                    >
                      {saved ? <IconCheck /> : <IconPlus />}
                    </Button>
                  </Tooltip>
                </div>
                {open && (
                  <pre
                    className="overflow-x-auto text-[11px] leading-5 @md/window:text-xs @md/window:leading-5"
                    aria-label={'Changes in ' + path}
                  >
                    <code>
                      {[before, after].map((lines, added) => (
                        <span
                          key={added}
                          className={cn(
                            'block',
                            !wrap && 'min-w-max',
                            added
                              ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                              : 'bg-red-500/10 text-red-800 dark:text-red-300',
                          )}
                        >
                          {lines.map((line, i) => (
                            <span key={i} className="flex gap-2 px-2">
                              <span className="w-4 shrink-0 text-right opacity-50">
                                {i + 1}
                              </span>
                              <span>{added ? '+' : '−'}</span>
                              <span
                                className={cn(
                                  wrap && 'wrap-anywhere whitespace-pre-wrap',
                                )}
                              >
                                {line}
                              </span>
                            </span>
                          ))}
                        </span>
                      ))}
                    </code>
                  </pre>
                )}
              </article>
            );
          })}
        </section>
      </div>
    </Window>
  );
}
