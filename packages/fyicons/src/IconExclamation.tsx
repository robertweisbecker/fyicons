import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconExclamation = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconExclamation(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="exclamation"><path fill="currentColor" d="M9 2a.91.91 0 0 0-.263-.707A1.04 1.04 0 0 0 8 1c-.281 0-.55.105-.737.293A.91.91 0 0 0 7 2l.025.425.45 7.65.025.425a.5.5 0 0 0 .16.333.5.5 0 0 0 .34.139c.125 0 .246-.05.34-.139a.5.5 0 0 0 .16-.333l.025-.425.45-7.65zM8 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />{props.children}</SvgRoot>;
});
export default IconExclamation;
