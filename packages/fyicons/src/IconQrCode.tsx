import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconQrCode = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconQrCode(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="qr-code"><rect width={4} height={4} x={2.5} y={2.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" rx={0.5} /><rect width={4} height={4} x={9.5} y={2.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" rx={0.5} /><rect width={4} height={4} x={2.5} y={9.5} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" rx={0.5} /><path fill="currentColor" d="M11 4h1v1h-1zM4 4h1v1H4zm0 7h1v1H4zm5-2h2v1H9zm0 4h1v1H9zm4-4h1v1h-1zm-2 3h1v2h-1zm2-1h1v3h-1zm-1-1h1v1h-1zm-1 0h1v1h-1zm-2 1h2v1H9z" />{props.children}</SvgRoot>;
});
export default IconQrCode;
