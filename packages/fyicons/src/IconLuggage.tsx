import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLuggage = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLuggage(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="luggage"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.9 13.5h3.2c.84 0 1.26 0 1.581-.164a1.5 1.5 0 0 0 .656-.655c.163-.32.163-.74.163-1.581V9.9c0-.84 0-1.26-.164-1.581a1.5 1.5 0 0 0-.655-.656c-.32-.163-.74-.163-1.581-.163H8.9c-.84 0-1.26 0-1.581.163a1.5 1.5 0 0 0-.656.656c-.163.32-.163.74-.163 1.581v1.2c0 .84 0 1.26.163 1.581a1.5 1.5 0 0 0 .656.656c.32.163.74.163 1.581.163m3.6-6v-1a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v1" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.55 12.5H3.9c-.84 0-1.26 0-1.581-.164a1.5 1.5 0 0 1-.656-.655c-.163-.32-.163-.74-.163-1.581V8.9c0-.84 0-1.26.163-1.581a1.5 1.5 0 0 1 .656-.656c.32-.163.74-.163 1.581-.163h2.6a1 1 0 0 1 1 1M5.5 6V2.5h-2V6" /><path stroke="currentColor" strokeLinecap="round" d="M2.5 13.5v-1" />{props.children}</SvgRoot>;
});
export default IconLuggage;
