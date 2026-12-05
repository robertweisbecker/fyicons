import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCompassArrow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCompassArrow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="compass-arrow"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m2.684 2.663a.5.5 0 0 1 .653.653l-2.597 6.25a.5.5 0 0 1-.954-.106l-.478-2.769-2.768-.477a.5.5 0 0 1-.106-.954z" />{props.children}</SvgRoot>;
});
export default IconCompassArrow;
