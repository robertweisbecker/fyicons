import { useDemoActivity } from '@/components/DeferredContent';
import { useEffect, useState } from 'react';
import { createIconLookup } from '@/components/icon-lookup';
import { cn } from '@/lib/utils';
import { useMinuteClock } from '@/lib/use-minute-clock';
import * as fy from 'fyicons';

const Icon = createIconLookup({
  battery: fy.IconBattery,
  'battery-charging': fy.IconBatteryCharging,
  'battery-empty': fy.IconBatteryEmpty,
  'battery-full-charging': fy.IconBatteryFullCharging,
  'battery-low': fy.IconBatteryLow,
  'battery-medium': fy.IconBatteryMedium,
});

const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export function DeviceClock({ className }: { className?: string }) {
  const active = useDemoActivity();
  const now = useMinuteClock(active);

  return (
    <time
      dateTime={now?.toISOString()}
      className={cn('whitespace-nowrap tabular-nums', className)}
    >
      {now ? dateTimeFormat.format(now) : '…'}
    </time>
  );
}

interface DeviceBatteryManager extends EventTarget {
  readonly level: number;
  readonly charging: boolean;
}

function hasBatteryApi(
  value: Navigator,
): value is Navigator & { getBattery: () => Promise<DeviceBatteryManager> } {
  return 'getBattery' in value && typeof value.getBattery === 'function';
}

function batteryIcon(level: number, charging: boolean) {
  if (charging) {
    return level === 100 ? 'battery-full-charging' : 'battery-charging';
  }
  if (level === 0) return 'battery-empty';
  if (level <= 20) return 'battery-low';
  return level <= 70 ? 'battery-medium' : 'battery';
}

export function DeviceBattery({
  percentageClassName,
}: {
  percentageClassName?: string;
}) {
  const active = useDemoActivity();
  const [battery, setBattery] = useState<{
    level: number;
    charging: boolean;
  } | null>(null);

  useEffect(() => {
    const batteryNavigator = navigator;
    if (!active || !hasBatteryApi(batteryNavigator)) return undefined;

    let disposed = false;
    let unsubscribe = () => {};
    const connect = async () => {
      try {
        const manager = await batteryNavigator.getBattery();
        if (disposed) return;
        const update = () =>
          setBattery({
            level: Math.round(manager.level * 100),
            charging: manager.charging,
          });
        manager.addEventListener('levelchange', update);
        manager.addEventListener('chargingchange', update);
        unsubscribe = () => {
          manager.removeEventListener('levelchange', update);
          manager.removeEventListener('chargingchange', update);
        };
        update();
      } catch {
        // Battery access may be unavailable or blocked by the browser.
      }
    };
    void connect();
    return () => {
      disposed = true;
      unsubscribe();
    };
  }, [active]);

  const { level, charging } = battery ?? { level: 1000, charging: false };
  const icon = batteryIcon(level, charging);
  const percentage = `${level.toLocaleString()}%`;
  const label = `Battery: ${percentage}${charging ? ', charging' : ''}${battery ? '' : ' (demo)'}`;

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className="flex items-center gap-1 tabular-nums"
    >
      <span className={percentageClassName}>{percentage}</span>
      <Icon name={icon} />
    </span>
  );
}
