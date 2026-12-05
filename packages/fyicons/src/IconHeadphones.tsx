import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHeadphones = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHeadphones(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="headphones"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m13.52 11.5.552-2.244C15.042 5.31 12.056 1.5 7.993 1.5S.943 5.31 1.914 9.256l.552 2.244" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.746 14.5H4.25a1.75 1.75 0 0 1-1.75-1.75v-2.5c0-.966.784-1.75 1.75-1.75h1.496a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75m4.497 0h1.243a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1.243a.75.75 0 0 0-.75.75v4.5c0 .414.335.75.75.75" />{props.children}</SvgRoot>;
});
export default IconHeadphones;
