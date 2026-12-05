import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookWideReading = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookWideReading(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-wide-reading"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5.953-1.089a3.476 3.476 0 0 1 5.17-.069c.134.146.377.05.377-.147V5.819a3.35 3.35 0 0 0-2.17-3.135c-1.737-.653-3.685.26-4.33 2M8 13.5l-.954-1.089a3.476 3.476 0 0 0-5.17-.069.217.217 0 0 1-.376-.147V5.887a3.08 3.08 0 0 1 2-2.886" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M8 5v8" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 6.5V5a3.5 3.5 0 0 0-3.5-3.5H4a.5.5 0 0 0-.5.5v7c0 .276.222.504.497.535C5.167 9.671 8 10.326 8 13.5" />{props.children}</SvgRoot>;
});
export default IconBookWideReading;
