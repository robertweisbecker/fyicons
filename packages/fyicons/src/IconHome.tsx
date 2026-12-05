import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHome = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHome(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="home"><path stroke="currentColor" strokeLinecap="round" d="M12.5 8.5v4a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1l.001-4H2.207a.707.707 0 0 1-.5-1.207l5.232-5.232a1.5 1.5 0 0 1 2.121 0l5.232 5.232a.707.707 0 0 1-.5 1.206z" /><path stroke="currentColor" d="M9.5 13.5V10a1.5 1.5 0 1 0-3 0v3.5z" />{props.children}</SvgRoot>;
});
export default IconHome;
