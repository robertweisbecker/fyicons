import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTree = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTree(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="tree"><path stroke="currentColor" strokeLinecap="round" d="m10.75 7.5 1.717 4.185a.5.5 0 0 1-.463.69H3.997a.5.5 0 0 1-.463-.69L5.25 7.5H4.178a.6.6 0 0 1-.485-.953L7.03 1.96a1.2 1.2 0 0 1 1.94 0l3.337 4.588a.6.6 0 0 1-.485.953z" /><path stroke="currentColor" strokeLinejoin="round" d="M6.5 12.5V14a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1.5" />{props.children}</SvgRoot>;
});
export default IconTree;
