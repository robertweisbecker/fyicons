import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconQuestion = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconQuestion(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="question"><path stroke="currentColor" strokeLinecap="round" d="M4.5 4.5c.5-1.75 2.041-3.007 4-3.001s4 1.263 4 3.75C12.5 8.75 8.25 8.5 8 10.5" /><path fill="currentColor" d="M8 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />{props.children}</SvgRoot>;
});
export default IconQuestion;
