import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCapsule = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCapsule(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="capsule"><path fill="currentColor" d="M3.5 9.5 7 6l3 3-3.5 3.5a2.121 2.121 0 0 1-3-3" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8.5 2.5-6 6a3.536 3.536 0 0 0 5 5l6-6a3.536 3.536 0 0 0-5-5" />{props.children}</SvgRoot>;
});
export default IconCapsule;
