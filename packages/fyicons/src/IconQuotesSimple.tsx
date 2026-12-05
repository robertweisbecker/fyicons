import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconQuotesSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconQuotesSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="quotes-simple"><path fill="currentColor" d="M11.998 3a3 3 0 0 1 3 3v.023c.06 1.618-.577 3.032-1.44 4.07-.861 1.034-1.996 1.753-2.986 1.901a.5.5 0 1 1-.148-.988c.677-.102 1.61-.645 2.365-1.553q.295-.354.533-.764c-.4.197-.848.311-1.324.311a3 3 0 0 1 0-6m-8 0a3 3 0 0 1 3 3v.023c.06 1.618-.577 3.032-1.44 4.07-.861 1.034-1.996 1.753-2.986 1.901a.5.5 0 1 1-.148-.988c.677-.102 1.61-.645 2.365-1.553q.295-.354.533-.764c-.4.197-.848.311-1.324.311a3 3 0 1 1 0-6" />{props.children}</SvgRoot>;
});
export default IconQuotesSimple;
