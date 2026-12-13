import packageInfo from 'fyicons/package.json' with { type: 'json' };
import type { IconRecord } from '@/lib/catalog';
import { resolveIconSources } from '@/lib/icon-source';
import { createBrowserBundle } from '../../../../scripts/lib/browser-bundle.ts';
import runtime from '../../../../scripts/lib/browser-element-runtime.js?raw';

/** Build a standalone script from the same verified artwork as the selected ZIP. */
export async function createSelectedScript(selection: readonly IconRecord[]) {
  const icons = await resolveIconSources(selection);
  return createBrowserBundle(icons, packageInfo.version, runtime);
}
