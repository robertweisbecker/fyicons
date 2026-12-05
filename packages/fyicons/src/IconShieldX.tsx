import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldX = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldX(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-x"><path fill="currentColor" d="M7.324 1.242a2 2 0 0 1 1.352 0l4.33 1.555c.596.214.994.78.994 1.412v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.838l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.913A6.5 6.5 0 0 1 2 7.628V4.209c0-.633.398-1.198.993-1.412zm1.014.942a1 1 0 0 0-.676 0L3.331 3.738A.5.5 0 0 0 3 4.21v3.419c0 1.78.862 3.45 2.312 4.481L8 14.023l2.688-1.914A5.5 5.5 0 0 0 13 7.628V4.209a.5.5 0 0 0-.331-.47zm1.307 3.462a.5.5 0 0 1 .707.708L8.705 8l1.647 1.646a.5.5 0 0 1-.707.707L7.998 8.708l-1.646 1.646a.5.5 0 0 1-.707-.707L7.29 8 5.645 6.354a.5.5 0 1 1 .707-.708l1.646 1.647z" />{props.children}</SvgRoot>;
});
export default IconShieldX;
