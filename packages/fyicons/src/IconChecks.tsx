import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChecks = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChecks(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="checks"><path fill="currentColor" d="M13.832 3.475a.5.5 0 0 1 .836.55l-5.75 8.75a.5.5 0 0 1-.772.078l-3.75-3.75a.5.5 0 1 1 .708-.707l3.315 3.316z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.75 8.75 5.5 12.5m5.75-8.75L8.112 8.523" />{props.children}</SvgRoot>;
});
export default IconChecks;
