'use client';

import { useEffect, useRef } from 'react';
import { IconVolumeHighFill, IconVolumeNone } from 'fyicons';
import { Button } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip';
import { notify } from '@/components/ui/toast';
import { usePreference } from '@ui-sdk/react/preferences';
import { soundPreference } from '@/lib/preferences';
import { play, setEnabled, unlock } from '@/lib/sounds';

export function SoundToggle() {
  const enabled = usePreference(soundPreference).value === 'true';
  const attempt = useRef(0);

  useEffect(() => {
    setEnabled(enabled);
  }, [enabled]);

  useEffect(
    () => () => {
      attempt.current++;
      setEnabled(false);
    },
    [],
  );

  async function toggleSound() {
    const currentAttempt = ++attempt.current;
    const next = !enabled;
    setEnabled(next);
    soundPreference.set(next ? 'true' : 'false');
    if (!next) return;
    const ready = await unlock();
    if (attempt.current !== currentAttempt) return;
    if (ready) {
      play('toggle', { emphasis: 'subtle' });
    } else {
      setEnabled(false);
      soundPreference.set('false');
      notify('Sound is unavailable in this browser. Try turning it on again.');
    }
  }

  return (
    <Tooltip label={`Sound ${enabled ? 'on' : 'off'}`}>
      <Button
        aria-label="Interaction sounds"
        aria-pressed={enabled}
        variant="ghost"
        size="icon"
        className="max-sm:size-9"
        onClick={() => void toggleSound()}
      >
        {enabled ? <IconVolumeHighFill /> : <IconVolumeNone />}
      </Button>
    </Tooltip>
  );
}
