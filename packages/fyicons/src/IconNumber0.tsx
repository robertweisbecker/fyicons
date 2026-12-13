import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber0 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber0(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-0"><path stroke="currentColor" d="M8 2.25c2.607 0 4.5 2.418 4.5 5.75s-1.893 5.75-4.5 5.75S3.5 11.332 3.5 8 5.393 2.25 8 2.25Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m10.5 3.5-5 9" />{props.children}</SvgRoot>;
});
export default IconNumber0;
