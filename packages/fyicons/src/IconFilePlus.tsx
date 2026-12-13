import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFilePlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFilePlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-plus"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2zm2.995 5a.5.5 0 0 1 .5.5v1.495H10a.5.5 0 0 1 0 1H8.495V11.5a.5.5 0 0 1-1 0V9.995H6a.5.5 0 0 1 0-1h1.495V7.5a.5.5 0 0 1 .5-.5" />{props.children}</SvgRoot>;
});
export default IconFilePlus;
