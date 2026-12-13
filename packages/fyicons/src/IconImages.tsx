import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconImages = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconImages(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="images"><path stroke="currentColor" d="M5.906 2.982a2 2 0 0 1 2.45-1.414l4.732 1.268a2 2 0 0 1 1.414 2.45l-1.268 4.731a2 2 0 0 1-1.664 1.464V6a1.5 1.5 0 0 0-1.5-1.5H5.5z" /><path fill="currentColor" d="M12 7.5a.5.5 0 0 0-1 0zm-9.5 4 .474.158.044-.131-.474-.158-.475-.158-.043.13zm4.756-1.244-.353.354.211.211.354-.353.353-.354-.211-.211zM11.5 8.798h.5V7.5h-1v1.298zm-1.615 2.24.158.475A2.86 2.86 0 0 0 12 8.798h-1c0 .801-.513 1.513-1.273 1.766zm-2.417-.57-.354.353a2.86 2.86 0 0 0 2.929.692l-.158-.475-.158-.474a1.86 1.86 0 0 1-1.906-.45zm-4.924.9.474.159c.552-1.655 2.651-2.15 3.885-.917l.353-.354.354-.353C5.85 8.143 2.856 8.85 2.07 11.21zM8.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" /><rect width={9} height={9} x={2.5} y={4.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" rx={1.5} />{props.children}</SvgRoot>;
});
export default IconImages;
