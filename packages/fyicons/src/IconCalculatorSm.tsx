import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCalculatorSm = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCalculatorSm(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="calculator-sm"><path stroke="currentColor" strokeLinejoin="round" d="M6.7 13.5h2.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V5.7c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C10.98 2.5 10.42 2.5 9.3 2.5H6.7c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C3.5 4.02 3.5 4.58 3.5 5.7v4.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.428.218.988.218 2.108.218Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 4.5v1h-5v-1zM5.5 8a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0m4 0a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0m-4 3a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0m4 0a.5.5 0 1 1 1 0 .5.5 0 0 1-1 0" />{props.children}</SvgRoot>;
});
export default IconCalculatorSm;
