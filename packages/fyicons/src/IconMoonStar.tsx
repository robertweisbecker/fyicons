import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMoonStar = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMoonStar(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="moon-star"><path fill="currentColor" d="M7.358 1.03a.501.501 0 0 1 .405.846 4.5 4.5 0 0 0 6.361 6.36.501.501 0 0 1 .846.404 7 7 0 1 1-7.612-7.61m-1.13 1.238A6 6 0 0 0 8 14a6 6 0 0 0 5.731-4.23A5.47 5.47 0 0 1 11 10.5a5.5 5.5 0 0 1-4.772-8.232" /><path stroke="currentColor" strokeLinejoin="round" d="m13.4 2.887.99.38a.25.25 0 0 1 0 .466l-.99.38a.5.5 0 0 0-.288.288l-.38.99a.25.25 0 0 1-.466 0l-.38-.99a.5.5 0 0 0-.288-.288l-.99-.38a.25.25 0 0 1 0-.466l.99-.38a.5.5 0 0 0 .288-.288l.38-.99a.25.25 0 0 1 .467 0l.38.99a.5.5 0 0 0 .287.288Z" />{props.children}</SvgRoot>;
});
export default IconMoonStar;
