import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBellNarrow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBellNarrow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bell-narrow"><path fill="currentColor" d="M8 1a1.75 1.75 0 0 1 1.644 2.346A4.1 4.1 0 0 1 12.1 7.1v2.228l.87 1.902A1.25 1.25 0 0 1 11.831 13H10l-.01.204a2 2 0 0 1-3.98 0L6 13H4.167a1.25 1.25 0 0 1-1.136-1.77L3.9 9.329V7.1a4.1 4.1 0 0 1 2.456-3.755A1.75 1.75 0 0 1 8.001 1m0 1a.75.75 0 0 0-.607 1.188c.228.314.119.816-.311.95A3.1 3.1 0 0 0 4.9 7.1v2.317a.6.6 0 0 1-.055.249l-.904 1.98a.25.25 0 0 0 .226.354h7.666l.064-.009a.25.25 0 0 0 .162-.344l-.904-1.981a.6.6 0 0 1-.055-.249V7.1c0-1.392-.918-2.57-2.182-2.962-.43-.134-.54-.637-.311-.95a.74.74 0 0 0 .143-.438.75.75 0 0 0-.673-.746z" />{props.children}</SvgRoot>;
});
export default IconBellNarrow;
