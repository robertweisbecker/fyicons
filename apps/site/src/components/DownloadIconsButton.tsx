'use client';

import { useState } from 'react';
import { IconDownloadSquare } from 'fyicons';

import { Button, type ButtonProps } from '@/components/ui/button';
import { notify } from '@/components/ui/toast';

export function DownloadIconsButton({
  className,
  size,
}: Pick<ButtonProps, 'className' | 'size'>) {
  const [packing, setPacking] = useState(false);

  async function download() {
    setPacking(true);
    try {
      const { downloadAll } = await import('@/lib/downloads');
      downloadAll();
    } catch {
      notify('Download failed. Please try again.');
    } finally {
      setPacking(false);
    }
  }

  return (
    <Button
      data-download-icons="all"
      disabled={packing}
      onClick={() => void download()}
      aria-busy={packing}
      className={className}
      size={size}
      focusableWhenDisabled
    >
      <IconDownloadSquare data-icon="inline-start" />
      {packing ? 'Preparing…' : 'Download all'}
    </Button>
  );
}
