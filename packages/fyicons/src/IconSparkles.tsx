import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSparkles = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSparkles(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sparkles"><path fill="currentColor" d="M6.156 3.52c.35-.672 1.344-.672 1.694 0l.064.155.14.386a6.9 6.9 0 0 0 4.276 4.031c.878.286.878 1.528 0 1.814a6.91 6.91 0 0 0-4.416 4.417c-.288.88-1.534.88-1.822 0a6.91 6.91 0 0 0-4.416-4.417c-.878-.286-.878-1.528 0-1.814l.387-.139a6.92 6.92 0 0 0 4.029-4.278zm.847.574a7.9 7.9 0 0 1-4.896 4.905 7.9 7.9 0 0 1 4.896 4.905 7.9 7.9 0 0 1 4.895-4.905 7.9 7.9 0 0 1-4.895-4.905m5.258-2.839a.25.25 0 0 1 .476 0l.404 1.276a.5.5 0 0 0 .326.328l1.278.403a.25.25 0 0 1 0 .477l-1.278.403a.5.5 0 0 0-.326.326l-.404 1.277a.25.25 0 0 1-.476 0l-.404-1.277a.5.5 0 0 0-.326-.326l-1.276-.403a.25.25 0 0 1 0-.477l1.276-.403a.5.5 0 0 0 .326-.327z" />{props.children}</SvgRoot>;
});
export default IconSparkles;
