import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBrowsers = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBrowsers(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="browsers"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 10.728V13a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 13V8A1.5 1.5 0 0 1 3 6.5h1" /><rect width={10} height={8} x={4.5} y={2.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" rx={1.5} /><path stroke="currentColor" strokeLinecap="round" d="M14.5 5.5h-10" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.5h-3" />{props.children}</SvgRoot>;
});
export default IconBrowsers;
