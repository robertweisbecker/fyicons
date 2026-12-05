import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSnowman = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSnowman(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="snowman"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.25 3.5s1.25.6 1.25 2.5c0 .712-.313 1.284-.83 1.702 1.284.551 1.83 1.565 1.83 2.81 0 3.45-2.015 3.988-4.5 3.988s-4.5-.539-4.5-3.987c0-1.246.546-2.26 1.83-2.81C4.812 7.284 4.5 6.711 4.5 6c0-1.9 1.25-2.5 1.25-2.5z" /><path fill="currentColor" d="M10.5 3.5V2s-.703-.5-2.5-.5-2.5.5-2.5.5v1.5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 3.5h-2m-7 0h2m5 0V2s-.703-.5-2.5-.5-2.5.5-2.5.5v1.5m5 0h-5" /><circle cx={8} cy={9.5} r={0.5} fill="currentColor" /><circle cx={9.625} cy={5.375} r={0.625} fill="currentColor" /><circle cx={6.375} cy={5.375} r={0.625} fill="currentColor" /><circle cx={8} cy={11.5} r={0.5} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m13.5 8.5-1 1m1-1v-2m0 2h1m-12 0 1 1m-1-1-1-1m1 1-1 1" /><path fill="currentColor" d="M7.5 6.5a.38.38 0 0 0 .096.354A.57.57 0 0 0 8 7c.16 0 .31-.053.404-.146A.38.38 0 0 0 8.5 6.5l-.012-.062-.226-1.125-.012-.063a.26.26 0 0 0-.094-.145.25.25 0 0 0-.156-.06.25.25 0 0 0-.156.06.26.26 0 0 0-.094.145l-.013.063-.224 1.125z" />{props.children}</SvgRoot>;
});
export default IconSnowman;
