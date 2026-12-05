import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlagPennant = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlagPennant(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flag-pennant"><path fill="currentColor" d="M3.5 1a.5.5 0 0 1 .5.5v.416l9.941 4.122 1.115.462-1.115.462L4 11.083V14.5a.5.5 0 0 1-1 0v-13a.5.5 0 0 1 .5-.5m.5 9.001L12.444 6.5 4 2.998z" /><circle cx={6.5} cy={6.5} r={1.5} fill="currentColor" />{props.children}</SvgRoot>;
});
export default IconFlagPennant;
