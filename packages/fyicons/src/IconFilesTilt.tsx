import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFilesTilt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFilesTilt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="files-tilt"><path fill="currentColor" d="M10.5 1c.133 0 .26.053.354.146l2 2a.5.5 0 0 1 .147.354V10a2 2 0 0 1-2 2h-.085a1.995 1.995 0 0 1-1.456 1.88l-3.36.941a2 2 0 0 1-2.473-1.413L1.896 6.875a2 2 0 0 1 1.394-2.44L5 3.957V3a2 2 0 0 1 2-2zM3.56 5.398a1 1 0 0 0-.697 1.22l1.73 6.534a1 1 0 0 0 1.238.705l3.36-.94A1 1 0 0 0 9.919 12H7a2 2 0 0 1-2-2V4.994zM7 2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V4h-1.25a.75.75 0 0 1-.75-.75V2z" />{props.children}</SvgRoot>;
});
export default IconFilesTilt;
