import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldLock = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldLock(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-lock"><path fill="currentColor" d="M7.324 1.242a2 2 0 0 1 1.352 0l4.33 1.555c.596.214.994.78.994 1.412v3.419a6.5 6.5 0 0 1-2.731 5.297L8.58 14.838l-.136.08a.99.99 0 0 1-.888 0l-.136-.08-2.689-1.913A6.5 6.5 0 0 1 2 7.628V4.209a1.5 1.5 0 0 1 .993-1.412zm1.014.942a1 1 0 0 0-.676 0L3.331 3.738A.5.5 0 0 0 3 4.21v3.419c0 1.78.861 3.45 2.312 4.481L8 14.023l2.688-1.914A5.5 5.5 0 0 0 13 7.628V4.209a.5.5 0 0 0-.331-.47zm-.339 1.815c1.104 0 2 .897 2 2.001v1.013c.193.012.332.039.45.098.187.096.34.249.437.437.109.214.11.494.11 1.054v.8c0 .56-.001.84-.11 1.054a1 1 0 0 1-.438.437c-.214.108-.494.109-1.053.109h-2.8c-.559 0-.84 0-1.054-.11a1 1 0 0 1-.437-.436c-.11-.214-.109-.494-.109-1.054v-.8c0-.56 0-.84.109-1.054.095-.188.249-.34.437-.437.12-.06.26-.086.459-.098V6a2 2 0 0 1 1.999-2.001m0 4.002a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m0-3.001a1 1 0 0 0-1 1v1.002h2V6a1 1 0 0 0-1-1" />{props.children}</SvgRoot>;
});
export default IconShieldLock;
