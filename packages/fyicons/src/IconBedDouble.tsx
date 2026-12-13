import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBedDouble = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBedDouble(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bed-double"><path stroke="currentColor" strokeLinejoin="round" d="M14.5 12.5V10A1.5 1.5 0 0 0 13 8.5H3A1.5 1.5 0 0 0 1.5 10v2.5z" /><path stroke="currentColor" d="M12.5 5.5V4.25a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0-.75.75V5.5" /><path stroke="currentColor" d="M6.5 8.5h-4V6.662a1 1 0 0 0-.051-.316l-.133-.397a.5.5 0 0 1 .633-.633l.397.133a1 1 0 0 0 .316.051h1.676a1 1 0 0 0 .316-.051l.397-.133a.5.5 0 0 1 .633.633l-.133.397a1 1 0 0 0-.051.316zm7 0h-4V6.662a1 1 0 0 0-.051-.316l-.133-.397a.5.5 0 0 1 .633-.633l.397.133a1 1 0 0 0 .316.051h1.676a1 1 0 0 0 .316-.051l.397-.133a.5.5 0 0 1 .633.633l-.133.397a1 1 0 0 0-.051.316z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 12.5v1m-11-1v1" />{props.children}</SvgRoot>;
});
export default IconBedDouble;
