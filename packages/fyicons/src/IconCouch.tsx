import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCouch = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCouch(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="couch"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m2.5 6.5.221-1.329A2 2 0 0 1 4.694 3.5h1.95a2 2 0 0 1 1.11.336L8 4l.246-.164a2 2 0 0 1 1.11-.336h1.95a2 2 0 0 1 1.973 1.671L13.5 6.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 9.5-.772-2.316a1 1 0 0 0-.949-.684H2.5a1 1 0 0 0-1 1v2.75a2.25 2.25 0 0 0 2.25 2.25h8.5a2.25 2.25 0 0 0 2.25-2.25V7.5a1 1 0 0 0-1-1h-.28a1 1 0 0 0-.948.684L11.5 9.5zm-2 3v1m11-1v1" />{props.children}</SvgRoot>;
});
export default IconCouch;
