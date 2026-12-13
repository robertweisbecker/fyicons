import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSparkle = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSparkle(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sparkle"><path fill="currentColor" d="M8.003 1c.529 0 .984.374 1.088.893l.1.496a5.64 5.64 0 0 0 4.423 4.424l.496.1a1.11 1.11 0 0 1 0 2.175l-.496.1a5.64 5.64 0 0 0-4.424 4.424l-.1.496a1.11 1.11 0 0 1-2.175 0l-.1-.496a5.64 5.64 0 0 0-4.423-4.424l-.496-.1A1.11 1.11 0 0 1 1.002 8c0-.529.375-.984.894-1.087l.496-.1a5.64 5.64 0 0 0 4.423-4.424l.1-.496A1.11 1.11 0 0 1 8.003 1m0 1a.11.11 0 0 0-.107.088l-.1.497a6.64 6.64 0 0 1-5.208 5.208l-.497.1a.11.11 0 0 0 0 .215l.497.1a6.64 6.64 0 0 1 5.208 5.208l.1.497a.11.11 0 0 0 .107.088.11.11 0 0 0 .107-.088l.1-.498a6.64 6.64 0 0 1 5.208-5.207l.497-.1A.11.11 0 0 0 14.003 8a.11.11 0 0 0-.088-.107l-.497-.1A6.64 6.64 0 0 1 8.21 2.585l-.1-.497A.11.11 0 0 0 8.003 2" />{props.children}</SvgRoot>;
});
export default IconSparkle;
