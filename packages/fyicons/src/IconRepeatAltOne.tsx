import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconRepeatAltOne = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconRepeatAltOne(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="repeat-alt-one"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 11.5H11A2.5 2.5 0 0 0 13.5 9v-.5M8.499 4.497h-3.5a2.5 2.5 0 0 0-2.5 2.5v.5" /><path fill="currentColor" d="M7.823 6.315a.5.5 0 0 1-.82-.384V3.066a.5.5 0 0 1 .82-.384l1.719 1.433a.5.5 0 0 1 0 .768zm-2.644 7.002a.5.5 0 0 0 .82-.384v-2.865a.5.5 0 0 0-.82-.384L3.46 11.117a.5.5 0 0 0 0 .768z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5 5.5v-3l-1 .5" />{props.children}</SvgRoot>;
});
export default IconRepeatAltOne;
