import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookWideReading = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookWideReading(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-wide-reading"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5 1.394-.996a4 4 0 0 1 4.34-.2l.39.227a.25.25 0 0 0 .375-.216V5.82a3.35 3.35 0 0 0-2.17-3.135c-1.736-.653-3.684.26-4.33 2M8 13.5l-1.395-.996a4 4 0 0 0-4.34-.2l-.39.227a.25.25 0 0 1-.375-.216V5.5a3 3 0 0 1 3-3" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M8 5v8" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 6.5V3.563A3.063 3.063 0 0 0 4.938.5.44.44 0 0 0 4.5.938v8.128a.5.5 0 0 0 .43.495l.494.071A3 3 0 0 1 8 12.602v.898" />{props.children}</SvgRoot>;
});
export default IconBookWideReading;
