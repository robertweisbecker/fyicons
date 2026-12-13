import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDoorOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDoorOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="door-open"><path fill="currentColor" d="m8.398.07.098.026.121.054q.117.066.203.167l.077.109.044.09c.036.09.048.173.053.233.007.076.007.165.007.24v.01h2.3c.201 0 .383 0 .533.012.156.013.322.042.484.125.235.12.427.31.546.546.083.162.112.328.125.484.012.15.012.332.012.533v11.298h.501a.501.501 0 0 1-.001 1h-.5V15h-4v.014c0 .074 0 .162-.006.238a.8.8 0 0 1-.098.324.75.75 0 0 1-.4.33.8.8 0 0 1-.337.03c-.075-.008-.162-.026-.235-.04l-4.483-.897h-.941a.5.5 0 0 1 0-1h.5V2.156c0-.11 0-.22.007-.312a1 1 0 0 1 .077-.334 1 1 0 0 1 .344-.42c.107-.075.216-.115.312-.142.09-.025.198-.046.305-.067L7.924.105c.073-.014.16-.032.235-.04A.8.8 0 0 1 8.4.07M4.242 1.861a4 4 0 0 0-.232.051l-.005.001v.005A4 4 0 0 0 4 2.156V14.09l4 .8V1.11zm4.759 12.136h3V2.7c0-.218 0-.352-.009-.452a1 1 0 0 0-.013-.092l-.003-.015-.002-.004a.25.25 0 0 0-.11-.11l-.004-.002-.015-.003a1 1 0 0 0-.092-.013A6 6 0 0 0 11.301 2H9zM6.5 8c.414 0 .75.448.75 1s-.336 1-.75 1-.75-.448-.75-1 .336-1 .75-1" />{props.children}</SvgRoot>;
});
export default IconDoorOpen;
