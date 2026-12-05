import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEnvelopeFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEnvelopeFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="envelope-fill"><path fill="currentColor" d="M13 3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.59 8.7a1 1 0 0 1-1.18 0L2 4.746v1.236l3.066 2.243-1.92 1.92a.5.5 0 1 0 .708.707l2-2 .027-.033.94.687a2 2 0 0 0 2.359 0l.938-.687.028.034 2 2a.5.5 0 1 0 .707-.707l-1.92-1.921L14 5.983V4.747z" />{props.children}</SvgRoot>;
});
export default IconEnvelopeFill;
