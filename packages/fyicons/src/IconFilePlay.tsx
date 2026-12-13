import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFilePlay = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFilePlay(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-play"><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2z" /><path fill="currentColor" d="M6 11.237V7.763a.75.75 0 0 1 1.11-.658l3.183 1.737a.75.75 0 0 1 0 1.316l-3.184 1.737A.75.75 0 0 1 6 11.237" />{props.children}</SvgRoot>;
});
export default IconFilePlay;
