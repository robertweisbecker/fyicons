import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLaptopRemote = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLaptopRemote(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="laptop-remote"><path stroke="currentColor" strokeLinecap="round" d="M12.5 7.5v-4a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v4z" /><circle cx={8} cy={11.75} r={0.75} fill="currentColor" /><circle cx={8} cy={14.5} r={0.75} fill="currentColor" /><circle cx={2.5} cy={14.5} r={0.75} fill="currentColor" /><circle cx={10.75} cy={14.5} r={0.75} fill="currentColor" /><circle cx={5.25} cy={14.5} r={0.75} fill="currentColor" /><circle cx={13.5} cy={14.5} r={0.75} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 7.5V8A1.5 1.5 0 0 1 12 9.5H4A1.5 1.5 0 0 1 2.5 8v-.5z" />{props.children}</SvgRoot>;
});
export default IconLaptopRemote;
