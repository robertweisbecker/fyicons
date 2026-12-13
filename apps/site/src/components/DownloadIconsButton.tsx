import { IconDownloadSquare } from 'fyicons';
import { buttonVariants, type ButtonProps } from '@/components/ui/button';
import { assetPath } from '@/lib/navigation';
import { cn } from '@/lib/utils';

export function DownloadIconsButton({
  className,
  size,
}: Pick<ButtonProps, 'className' | 'size'>) {
  return (
    <a
      data-slot="button"
      data-download-icons="all"
      className={cn(buttonVariants({ size }), className)}
      href={assetPath('/downloads/fyicons.zip')}
      download="fyicons.zip"
    >
      <IconDownloadSquare data-icon="inline-start" />
      Download all
    </a>
  );
}
