import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconRepeatAlt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconRepeatAlt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="repeat-alt"><path fill="currentColor" d="M13.5 8a.5.5 0 0 1 .5.5V9a3 3 0 0 1-3 3H6v.933a.5.5 0 0 1-.82.385l-1.72-1.433a.5.5 0 0 1 0-.769l1.72-1.432a.5.5 0 0 1 .82.385V11h5a2 2 0 0 0 2-2v-.5a.5.5 0 0 1 .5-.5m-3.497-4.934a.5.5 0 0 1 .82-.384l1.72 1.432a.5.5 0 0 1 0 .768l-1.72 1.433a.5.5 0 0 1-.82-.384v-.935H5a2 2 0 0 0-2 2V7.5a.5.5 0 0 1-1 0v-.504c0-1.656 1.344-3 3-3h5.003z" />{props.children}</SvgRoot>;
});
export default IconRepeatAlt;
