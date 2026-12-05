import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWrench = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWrench(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="wrench"><path fill="currentColor" d="M6.32.993a.5.5 0 0 1 .68.466V3a1 1 0 0 0 2 0V1.46a.5.5 0 0 1 .68-.467A3.63 3.63 0 0 1 12 4.375l-.012.292a3.62 3.62 0 0 1-1.996 2.949l.64 4.338a2.66 2.66 0 0 1-2.48 3.043L8 15a2.66 2.66 0 0 1-2.632-3.046l.637-4.34a3.62 3.62 0 0 1-1.993-2.948L4 4.375c0-1.542.964-2.859 2.32-3.382M10 3a2 2 0 0 1-4 0v-.686c-.61.48-1 1.226-1 2.061l.009.211a2.63 2.63 0 0 0 1.718 2.257.5.5 0 0 1 .324.542L6.358 12.1A1.66 1.66 0 0 0 8 14.001l.187-.011a1.66 1.66 0 0 0 1.455-1.89l-.695-4.714a.5.5 0 0 1 .324-.543 2.63 2.63 0 0 0 1.72-2.257l.009-.21c0-.836-.39-1.581-1-2.062zm-2 8.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5" />{props.children}</SvgRoot>;
});
export default IconWrench;
