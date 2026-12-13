import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBarn = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBarn(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="barn"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m1.5 8.5 1.182-4.667L8 1.5l5.318 2.333L14.5 8.5m-9 1h5v4h-5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.75} d="m6 9.5 4 4m0-4-4 4" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m2.5 6H12a1.5 1.5 0 0 0 1.5-1.5V8.5h1m-9 5H4A1.5 1.5 0 0 1 2.5 12V8.5h-1" />{props.children}</SvgRoot>;
});
export default IconBarn;
