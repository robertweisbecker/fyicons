import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconOffice = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconOffice(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="office"><path fill="currentColor" d="M8.5 2A1.5 1.5 0 0 1 10 3.5V6h2.5A1.5 1.5 0 0 1 14 7.5V14H2V3.5A1.5 1.5 0 0 1 3.5 2zm-5 1a.5.5 0 0 0-.5.5V13h2v-1a1 1 0 1 1 2 0v1h2V3.5a.5.5 0 0 0-.5-.5zM10 13h1v-.5a.5.5 0 0 1 1 0v.5h1V7.5a.5.5 0 0 0-.5-.5H10zm1.75-3a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5a.25.25 0 0 1 .25-.25zm-6.5-1.5a.25.25 0 0 1 .25.25v1a.25.25 0 0 1-.25.25h-1A.25.25 0 0 1 4 9.75v-1a.25.25 0 0 1 .25-.25zm2.5 0a.25.25 0 0 1 .25.25v1a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-1a.25.25 0 0 1 .25-.25zm4-.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25v-.5a.25.25 0 0 1 .25-.25zm-6.5-1.75a.25.25 0 0 1 .25.25v1a.25.25 0 0 1-.25.25h-1A.25.25 0 0 1 4 7.5v-1a.25.25 0 0 1 .25-.25zm2.5 0A.25.25 0 0 1 8 6.5v1a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-1a.25.25 0 0 1 .25-.25zM5.25 4a.25.25 0 0 1 .25.25v1a.25.25 0 0 1-.25.25h-1A.25.25 0 0 1 4 5.25v-1A.25.25 0 0 1 4.25 4zm2.5 0a.25.25 0 0 1 .25.25v1a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25v-1A.25.25 0 0 1 6.75 4z" />{props.children}</SvgRoot>;
});
export default IconOffice;
