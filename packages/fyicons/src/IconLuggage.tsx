import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLuggage = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLuggage(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="luggage"><path fill="currentColor" d="M8.5 5H3.4c-.84 0-1.26 0-1.581.163a1.5 1.5 0 0 0-.656.656C1 6.139 1 6.559 1 7.4v1.2c0 .84 0 1.26.163 1.581a1.5 1.5 0 0 0 .656.656c.32.163.74.163 1.581.163h5.1V8c0-.466 0-.699.076-.883a1 1 0 0 1 .541-.54C9.301 6.5 9.534 6.5 10 6.5A1.5 1.5 0 0 0 8.5 5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 5.5v-1a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v1m7 7h2c.7 0 1.05 0 1.318-.136a1.25 1.25 0 0 0 .546-.546c.136-.268.136-.618.136-1.318v-2c0-.7 0-1.05-.136-1.317a1.25 1.25 0 0 0-.546-.547C13.55 6.5 13.2 6.5 12.5 6.5h-2c-.7 0-1.05 0-1.317.136a1.25 1.25 0 0 0-.547.547C8.5 7.45 8.5 7.8 8.5 8.5v2c0 .7 0 1.05.136 1.318.12.235.311.426.547.546.267.136.617.136 1.317.136m2-6v-4h-2v4" /><path stroke="currentColor" strokeLinecap="round" d="M13.5 13.5v-1m-4 1v-1" />{props.children}</SvgRoot>;
});
export default IconLuggage;
