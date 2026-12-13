'use client';

import { usePreference } from '@ui-sdk/react/preferences';
import { themePreference } from '@/lib/preferences';
import { Stage, type StageProps } from '@/vendor/stageshow/stage';

export function ThemedStage<S extends object>(
  props: Omit<StageProps<S>, 'theme'>,
) {
  const theme = usePreference(themePreference).value;
  return <Stage {...props} theme={theme} />;
}
