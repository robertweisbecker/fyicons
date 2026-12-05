import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSuitcase = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSuitcase(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="suitcase"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.7 13.5h4.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874c.218-.428.218-.988.218-2.108V7.7c0-1.12 0-1.68-.218-2.108a2 2 0 0 0-.874-.874C11.98 4.5 11.42 4.5 10.3 4.5H5.7c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C2.5 6.02 2.5 6.58 2.5 7.7v2.6c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874c.428.218.988.218 2.108.218m4.8-9v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v1m0 0v9m5-9v9" />{props.children}</SvgRoot>;
});
export default IconSuitcase;
