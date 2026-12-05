import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTap = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTap(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="tap"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 1.5v2m4.596-.096-1.414 1.414M1.5 8h2m-.096-4.596 1.414 1.414m4.684 3.684v-2a1 1 0 1 0-2 0v4l-1.21-.807a1.32 1.32 0 0 0-1.79.307l1.643 2.957a3 3 0 0 0 2.622 1.543h1.735a3 3 0 0 0 3-3V10.12a1 1 0 0 0-.553-.895l-.391-.195a5 5 0 0 0-2.236-.528z" />{props.children}</SvgRoot>;
});
export default IconTap;
