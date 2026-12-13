import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlower = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlower(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flower"><path stroke="currentColor" d="M7.999 1.5a2.574 2.574 0 0 1 2.544 2.966l-.007.04.04-.018a2.574 2.574 0 1 1 1.57 4.84l-.042.005.032.032a2.574 2.574 0 1 1-4.116 2.99l-.021-.04-.02.04a2.574 2.574 0 1 1-4.115-2.99l.03-.031-.043-.007A2.574 2.574 0 1 1 5.424 4.49l.037.019-.006-.043A2.574 2.574 0 0 1 8 1.5Z" /><path fill="currentColor" d="M8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />{props.children}</SvgRoot>;
});
export default IconFlower;
