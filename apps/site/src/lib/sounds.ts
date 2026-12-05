import type { PlayOptions, SoundName } from 'cuelume';
import { lazyModule } from '@/lib/lazy-module';

// Stay silent until the saved preference or Sound toggle enables playback.
// The sound engine loads only then, so pages without sound do not download it.
let enabled = false;
const sounds = lazyModule(() =>
  import('cuelume').then((engine) => {
    engine.setEnabled(enabled);
    return engine;
  }),
);

/** Loads the engine. A failed load leaves sound off; the next request retries. */
function load() {
  return sounds.load().catch(() => undefined);
}

export function setEnabled(value: boolean) {
  enabled = value;
  sounds.get()?.setEnabled(value);
  if (value) void load();
}

/** Start loading the sound engine before sound is turned on. */
export function preloadSounds() {
  void load();
}

/**
 * Starts audio from a user gesture. Some browsers start audio only within the
 * gesture, so a loaded engine unlocks at once. Otherwise it unlocks after it
 * loads, which those browsers can refuse.
 */
export function unlock(): Promise<boolean> {
  if (!enabled) return Promise.resolve(false);
  const engine = sounds.get();
  if (engine) return engine.unlock();
  return load().then((loaded) => (enabled && loaded ? loaded.unlock() : false));
}

// Sounds requested before the engine loads are skipped, as when sound is off.
function playing() {
  return enabled ? sounds.get() : undefined;
}

export function play(name: SoundName, options?: PlayOptions) {
  playing()?.play(name, options);
}

export function press(name: SoundName, options?: PlayOptions) {
  playing()?.press(name, options);
}

export function release(name: SoundName) {
  playing()?.release(name);
}
