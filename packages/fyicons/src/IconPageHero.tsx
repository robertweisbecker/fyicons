import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPageHero = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPageHero(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="page-hero"><path stroke="currentColor" strokeLinecap="round" d="M5.5 9.5h5m-5 2h3" /><path stroke="currentColor" d="M5 14.5h6a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 11 1.5H5A1.5 1.5 0 0 0 3.5 3v10A1.5 1.5 0 0 0 5 14.5Z" /><path fill="currentColor" d="m8.496 5.664-1.664-1.11A3.3 3.3 0 0 0 5 4v3h6V6H9.606a2 2 0 0 1-1.11-.336" /><rect width={2} height={2} x={9} y={3} fill="currentColor" rx={1} />{props.children}</SvgRoot>;
});
export default IconPageHero;
