import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconDoor = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconDoor(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="door"><path fill="currentColor" d="M11.3 1c.201 0 .383 0 .533.012.156.012.322.042.484.125.236.12.426.31.546.546.083.162.113.328.125.484.013.15.012.332.012.533V14h1v1H2v-1h1V2.7c0-.201 0-.383.012-.533a1.3 1.3 0 0 1 .125-.484c.12-.236.31-.426.546-.546a1.3 1.3 0 0 1 .484-.125C4.317.999 4.499 1 4.7 1zM4.7 2c-.218 0-.352 0-.452.009a1 1 0 0 0-.092.012l-.015.004-.004.002a.25.25 0 0 0-.11.11l-.002.004-.004.015a1 1 0 0 0-.012.092C4 2.348 4 2.482 4 2.7V14h8V2.7c0-.218 0-.352-.009-.452a1 1 0 0 0-.012-.092l-.004-.015-.002-.004a.25.25 0 0 0-.11-.11l-.004-.002-.015-.004a1 1 0 0 0-.092-.012A6 6 0 0 0 11.3 2zM10 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />{props.children}</SvgRoot>;
});
export default IconDoor;
