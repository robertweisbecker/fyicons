import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCamp = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCamp(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="camp"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 13.5h-5l3-6h5l3 6zm3-6-3 6" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M5.5 7V2.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.5a1.62 1.62 0 0 1-1.447-.894L5.5 1.5l-.553 1.106A1.62 1.62 0 0 1 3.5 3.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 5.5a1.48 1.48 0 0 1-1.371-.928L5.5 3l-.629 1.572c-.224.56-.767.928-1.371.928" /><path fill="currentColor" d="M12 2q.117 0 .231.015a1.25 1.25 0 1 0 1.753 1.753Q14 3.882 14 4a2 2 0 1 1-2-2" />{props.children}</SvgRoot>;
});
export default IconCamp;
