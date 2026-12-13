import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBirdFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBirdFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bird-fill"><path fill="currentColor" d="M4.988 2A3.01 3.01 0 0 1 8 5v.428c0 .195.061.384.17.544l6.41 1.035a.501.501 0 0 1 .304.813l-.284.342c-.874.903-2.158 1.387-3.31 1.616-.872.173-1.791-.108-2.623-.653L6.805 7.903a.556.556 0 0 0-.61.929l1.863 1.222c.98.642 2.196 1.063 3.448.814.3-.06.62-.137.949-.237l1.413 1.53a.5.5 0 0 1-.014.693 3.33 3.33 0 0 1-4.55.146H7.5A4.5 4.5 0 0 1 3 8.5V7.472a.64.64 0 0 0-.186-.451 2.8 2.8 0 0 1-.703-1.192L.938 4.891A.5.5 0 0 1 1.25 4h.918c.408-1.165 1.52-2 2.82-2M4.75 4a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5" />{props.children}</SvgRoot>;
});
export default IconBirdFill;
