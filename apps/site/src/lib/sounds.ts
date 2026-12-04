import type { PlayOptions, SoundName } from 'cuelume';

type Cuelume = typeof import('cuelume');

// Stay silent until the saved preference or Sound toggle enables playback.
// The sound engine loads only then, so pages without sound do not download it.
let enabled = false;
let engine: Cuelume | undefined;
let loading: Promise<Cuelume | undefined> | undefined;

function load() {
  return (loading ??= import('cuelume').then(
    (module) => {
      engine = module;
      module.setEnabled(enabled);
      return module;
    },
    () => {
      // A failed load leaves sound off. The next request tries again.
      loading = undefined;
      return undefined;
    },
  ));
}

export function setEnabled(value: boolean) {
  enabled = value;
  engine?.setEnabled(value);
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
  if (engine) return engine.unlock();
  return load().then((module) => (enabled && module ? module.unlock() : false));
}

// Sounds requested before the engine loads are skipped, as when sound is off.
export function play(name: SoundName, options?: PlayOptions) {
  if (enabled) engine?.play(name, options);
}

export function press(name: SoundName, options?: PlayOptions) {
  if (enabled) engine?.press(name, options);
}

export function release(name: SoundName) {
  if (enabled) engine?.release(name);
}
