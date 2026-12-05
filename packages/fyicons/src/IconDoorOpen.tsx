import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDoorOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDoorOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="door-open"><path fill="currentColor" d="m8.398.07.098.026.121.055q.117.066.203.167l.077.108.044.09a.8.8 0 0 1 .053.233c.007.076.007.165.007.24v1.01h2.3c.201 0 .383 0 .533.012.156.013.322.042.484.125.235.12.427.311.546.546.083.162.112.328.125.484.012.15.012.332.012.533v10.298h1.001v1h-1.001V15h-4v.014c0 .074 0 .163-.006.238a.8.8 0 0 1-.098.324.75.75 0 0 1-.4.33.8.8 0 0 1-.337.03c-.075-.008-.162-.026-.235-.04l-4.487-.898H2v-1h1V2.157c0-.11 0-.22.007-.313a1 1 0 0 1 .077-.334 1 1 0 0 1 .344-.42c.107-.075.216-.115.312-.142.09-.025.198-.045.305-.067L7.924.106c.073-.015.16-.033.235-.041A.8.8 0 0 1 8.4.07M4.242 1.863a4 4 0 0 0-.232.05l-.005.001v.005A4 4 0 0 0 4 2.156V14.09l4 .8V1.11zm4.759 12.135h3V3.7c0-.217 0-.352-.009-.452a1 1 0 0 0-.018-.111.25.25 0 0 0-.11-.11l-.004-.001-.015-.004a1 1 0 0 0-.092-.013A6 6 0 0 0 11.3 3H9zM6.5 8c.414 0 .75.448.75 1s-.336 1-.75 1-.75-.448-.75-1 .336-1 .75-1" />{props.children}</SvgRoot>;
});
export default IconDoorOpen;
