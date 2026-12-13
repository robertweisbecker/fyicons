import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconVan = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconVan(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="van"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M3 5.5h10l.5 4v2.75c0 .69-.56 1.25-1.25 1.25h-8.5c-.69 0-1.25-.56-1.25-1.25V9.5zm10 0v-1a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v1zm-6.5-3h3v1h-3zM3 8.5h10" /><circle cx={4.375} cy={11.625} r={0.625} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 13.5v-2h-3v2" /><circle cx={11.625} cy={11.625} r={0.625} fill="currentColor" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M12.5 13.5v.5a.5.5 0 0 1-1 0v-.5m-7 0v.5a.5.5 0 0 1-1 0v-.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 7.5h1m-13 0h1m5.5 1v-3" />{props.children}</SvgRoot>;
});
export default IconVan;
