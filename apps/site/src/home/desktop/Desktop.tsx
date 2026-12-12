import {
  IconCookieBiteFill,
  IconSwitchesCupertino,
  IconWifiFill,
} from 'fyicons';
import { DeviceBattery, DeviceClock } from '@/home/DeviceStatus';

export function DesktopBar({ title }: { title: string }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-3 border-b border-line bg-surface/60 px-3 text-xs backdrop-blur-md">
      <IconCookieBiteFill className="rotate-75" />
      <strong aria-live="polite" className="font-semibold">
        {title}
      </strong>
      <span className="hidden @sm/desktop:block">File</span>
      <span className="hidden @sm/desktop:block">Edit</span>
      <span className="hidden @sm/desktop:block">View</span>
      <div className="ml-auto flex items-center gap-3">
        <DeviceBattery percentageClassName="hidden @sm/desktop:inline" />
        <IconWifiFill />
        <IconSwitchesCupertino />
        <DeviceClock className="hidden @2xl/desktop:inline" />
      </div>
    </div>
  );
}

export function WindowLights() {
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 flex h-9 w-20 items-center justify-center gap-2"
      aria-hidden="true"
    >
      <span className="size-3.5 rounded-full bg-red-400" />
      <span className="size-3.5 rounded-full bg-yellow-400" />
      <span className="size-3.5 rounded-full bg-green-500" />
    </div>
  );
}
