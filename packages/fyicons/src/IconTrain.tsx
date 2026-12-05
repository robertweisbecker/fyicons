import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTrain = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTrain(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="train"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5 4.14-.92c.235-.052.45-.17.62-.34.474-.474.74-1.116.74-1.786V7.798a5.5 5.5 0 0 0-.58-2.46l-.867-1.732a2 2 0 0 0-1.79-1.106H5.737a2 2 0 0 0-1.789 1.106l-.866 1.733a5.5 5.5 0 0 0-.581 2.46v2.873a2 2 0 0 0 .586 1.414l.105.105a1.5 1.5 0 0 0 .735.404z" /><path stroke="currentColor" strokeLinejoin="round" d="m2.5 6.5 5.5 2 5.5-2" /><circle cx={11} cy={10} r={1} fill="currentColor" /><circle cx={5} cy={10} r={1} fill="currentColor" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.25 12.75 2.5 14.5m9.25-1.75 1.75 1.75" /><path stroke="currentColor" d="M12.5 4.5h-9" />{props.children}</SvgRoot>;
});
export default IconTrain;
