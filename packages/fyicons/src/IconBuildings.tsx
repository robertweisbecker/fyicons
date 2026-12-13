import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBuildings = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBuildings(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="buildings"><path fill="currentColor" d="M8.5 2A1.5 1.5 0 0 1 10 3.5V6h2.5A1.5 1.5 0 0 1 14 7.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5A1.5 1.5 0 0 1 3.5 2zm-5 1a.5.5 0 0 0-.5.5V13h2v-2a1 1 0 1 1 2 0v2h2V3.5a.5.5 0 0 0-.5-.5zM10 13h1v-.5a.5.5 0 0 1 1 0v.5h1V7.5a.5.5 0 0 0-.5-.5H10zm1.75-3a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5a.25.25 0 0 1 .25-.25zm-7-3a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 4 8.75v-1.5A.25.25 0 0 1 4.25 7zm3 0a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 7 8.75v-1.5A.25.25 0 0 1 7.25 7zm4 1a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5a.25.25 0 0 1 .25-.25zm-7-4a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 4 5.75v-1.5A.25.25 0 0 1 4.25 4zm3 0a.25.25 0 0 1 .25.25v1.5a.25.25 0 0 1-.25.25h-.5A.25.25 0 0 1 7 5.75v-1.5A.25.25 0 0 1 7.25 4z" />{props.children}</SvgRoot>;
});
export default IconBuildings;
