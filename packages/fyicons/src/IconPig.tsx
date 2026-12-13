import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPig = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPig(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pig"><path stroke="currentColor" strokeLinejoin="round" d="M4.5 3.5c.917 0 1.737.412 2.287 1.06.464-.044.955-.06 1.463-.06 2.9 0 5.25 1.139 5.25 3.5 0 .993-.372 1.905-1 2.646V12.5a1 1 0 0 1-1 1h-1v-1.432a6 6 0 0 1-2.25.432q-.383 0-.75-.016v.016a1 1 0 0 1-1 1h-1v-1.287c-.96-.272-1.715-.782-2.134-1.713H2.5a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h.576c.183-1.129.692-1.842 1.424-2.29z" /><path stroke="currentColor" strokeLinecap="round" d="M13.5 6.5c.597 0 1.127-.382 1.316-.949l.026-.077A1.5 1.5 0 0 0 13.419 3.5h-.669" /><circle cx={5.5} cy={7.5} r={0.75} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconPig;
