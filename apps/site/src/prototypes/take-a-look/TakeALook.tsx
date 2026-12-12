'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IconEyePupil } from 'fyicons';
import { hasModifier, isEditableTarget } from '@/lib/keyboard';
import { Browser } from '@/prototypes/take-a-look/Browser';
import { Stack } from '@/prototypes/take-a-look/Stack';
import '@/prototypes/take-a-look/picker.css';

const variants = [
  { id: '2', name: 'Stack', Preview: Stack },
  { id: '3', name: 'Browser', Preview: Browser },
];

export function TakeALook() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const picker = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);

  function select(next: number) {
    const url = new URL(location.href);
    url.searchParams.set('v', variants[next].id);
    history.replaceState(null, '', url);
    setIndex(next);
    setRun((value) => value + 1);
  }

  useLayoutEffect(() => {
    // Keep existing links to the original Stack and Browser studies working.
    const requested = new URLSearchParams(location.search).get('v');
    setIndex(
      Math.max(
        0,
        variants.findIndex(({ id }) => id === requested),
      ),
    );
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() =>
        picker.current?.setAttribute('data-ready', ''),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useLayoutEffect(() => {
    function measure() {
      const active =
        picker.current?.querySelector<HTMLElement>('[data-active]');
      if (!active || !highlight.current) return;
      highlight.current.style.width = `${active.offsetWidth}px`;
      highlight.current.style.transform = `translateX(${active.offsetLeft}px)`;
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [index]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        hasModifier(event) ||
        isEditableTarget(event.target)
      )
        return;
      const { key } = event;
      const number = Number(key);
      if (number >= 1 && number <= variants.length) select(number - 1);
      else if (key.toLowerCase() === 'r') setRun((value) => value + 1);
      else if (key === 'ArrowLeft' || key === 'ArrowRight') {
        // Let app controls handle their own arrow navigation.
        if (
          event.target instanceof Element &&
          event.target.closest(
            '[role="tablist"], [role="tree"], [role="menu"], [data-slot="toggle-group"]',
          )
        )
          return;
        const step = key === 'ArrowLeft' ? -1 : 1;
        select((index + step + variants.length) % variants.length);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index]);

  const { Preview } = variants[index];
  return (
    <section
      aria-labelledby="look-heading"
      className="mx-auto min-h-[calc(100svh-var(--site-header-height))] max-w-7xl px-4 pt-[clamp(0.875rem,13svh-5rem,3rem)] pb-28 [--screen-height:clamp(28rem,calc(87svh-8.25rem),40.375rem)] sm:px-6 sm:[--screen-height:clamp(28rem,calc(87svh-8.25rem),38.375rem)]"
    >
      <h1
        id="look-heading"
        aria-label="Take a look"
        className="mb-6 text-center text-2xl font-medium tracking-tight"
      >
        Take a l<IconEyePupil size={20} className="inline" />
        <IconEyePupil size={20} className="inline" />k
      </h1>
      <Preview key={run} />
      <nav
        ref={picker}
        className="proto-picker"
        aria-label="Prototype variants"
      >
        <span
          ref={highlight}
          className="proto-picker-highlight"
          aria-hidden="true"
        />
        {variants.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            className="proto-picker-item"
            data-active={i === index ? '' : undefined}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
        <span className="proto-picker-divider" aria-hidden="true" />
        <button
          type="button"
          className="proto-picker-item proto-picker-replay"
          aria-label="Replay animation (R)"
          onClick={() => setRun((value) => value + 1)}
        >
          ↻
        </button>
      </nav>
    </section>
  );
}
