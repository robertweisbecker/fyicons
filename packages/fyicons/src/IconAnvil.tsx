import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAnvil = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAnvil(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="anvil"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 3.5v3c-2.5 0-4.019 1.237-4 3.25.013 1.408 2 2.75 2 2.75v1h-8v-1s1.97-1.592 2-3c.048-2.277-3.5-3-5-3v-2h4v-1z" />{props.children}</SvgRoot>;
});
export default IconAnvil;
