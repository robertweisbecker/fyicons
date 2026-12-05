import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBag = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBag(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bag"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.5 13.5h3c1.4 0 2.1 0 2.635-.273a2.5 2.5 0 0 0 1.092-1.092C13.5 11.6 13.5 10.9 13.5 9.5v-1c0-1.4 0-2.1-.273-2.635a2.5 2.5 0 0 0-1.092-1.093C11.6 4.5 10.9 4.5 9.5 4.5h-3c-1.4 0-2.1 0-2.635.272a2.5 2.5 0 0 0-1.093 1.093C2.5 6.4 2.5 7.1 2.5 8.5v1c0 1.4 0 2.1.272 2.635a2.5 2.5 0 0 0 1.093 1.092C4.4 13.5 5.1 13.5 6.5 13.5" /><path stroke="currentColor" strokeLinecap="round" d="M5.5 7.5V4a2.5 2.5 0 0 1 5 0v3.5" />{props.children}</SvgRoot>;
});
export default IconBag;
