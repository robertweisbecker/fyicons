import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bus"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 13.5h6a1.5 1.5 0 0 0 1.5-1.5V4A1.5 1.5 0 0 0 11 2.5H5A1.5 1.5 0 0 0 3.5 4v8A1.5 1.5 0 0 0 5 13.5m-1.5-4h9m-6-5h3m-6 1h-.75a.25.25 0 0 0-.25.25v1.5c0 .138.112.25.25.25h.75m9-2h.75a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-.75" /><circle cx={5.5} cy={11.5} r={0.75} fill="currentColor" /><circle cx={10.5} cy={11.5} r={0.75} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M11.5 13.5v.5a.5.5 0 0 1-1 0v-.5m-5 0v.5a.5.5 0 0 1-1 0v-.5m3.5-4v-2" />{props.children}</SvgRoot>;
});
export default IconBus;
