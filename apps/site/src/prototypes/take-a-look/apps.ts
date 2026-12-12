import { desktopApps } from '@/home/desktop/apps';
import { DesignApp } from '@/home/desktop/DesignApp';
import { FilesApp } from '@/home/desktop/FilesApp';
import { CodeApp } from '@/home/desktop/CodeApp';
import { AgentsApp } from '@/home/desktop/AgentsApp';
import { SocialApp } from '@/home/desktop/SocialApp';
import { MusicApp } from '@/home/desktop/MusicApp';

const previews = {
  design: {
    address: 'design.fyi/canvas',
    App: DesignApp,
    color: 'bg-violet-500',
  },
  files: { address: 'drive.fyi/album', App: FilesApp, color: 'bg-amber-500' },
  code: { address: 'code.fyi/fyicons', App: CodeApp, color: 'bg-emerald-600' },
  agents: { address: 'gas.town', App: AgentsApp, color: 'bg-blue-500' },
  social: { address: 'bird.fyi/dril', App: SocialApp, color: 'bg-rose-500' },
  music: {
    address: 'music.fyi/soft-signal',
    App: MusicApp,
    color: 'bg-neutral-800 text-green-400',
  },
} as const;

export const apps = desktopApps.map((app) => ({ ...app, ...previews[app.id] }));
export type AppName = (typeof apps)[number]['name'];
