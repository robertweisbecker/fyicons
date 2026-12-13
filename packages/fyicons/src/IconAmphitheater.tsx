import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconAmphitheater = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconAmphitheater(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="amphitheater"><path stroke="currentColor" strokeLinecap="round" d="M1.5 5c0-.663.685-1.299 1.904-1.768S6.276 2.5 8 2.5s3.377.263 4.596.732C13.816 3.702 14.5 4.337 14.5 5" /><ellipse cx={8} cy={5} fill="currentColor" rx={4} ry={1} /><path stroke="currentColor" strokeLinecap="round" d="M14.5 10.75c0 .361-.168.719-.495 1.052s-.805.637-1.409.893a9.8 9.8 0 0 1-2.109.596A14.5 14.5 0 0 1 8 13.5c-.854 0-1.699-.071-2.487-.21a9.8 9.8 0 0 1-2.11-.595c-.603-.256-1.082-.559-1.408-.893-.327-.333-.495-.69-.495-1.052" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 5.25v5.5m-13-5.5v5.5M12.5 7v.5m0 2v.5m-2-2.5v1M8 7.5v1m2.5 2v1m-5-1v1m0-4v1M3.5 7v.5m0 2v.5m5 3.5V11a.5.5 0 0 0-1 0v2.5" />{props.children}</SvgRoot>;
});
export default IconAmphitheater;
