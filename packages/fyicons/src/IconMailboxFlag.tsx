import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMailboxFlag = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMailboxFlag(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="mailbox-flag"><path fill="currentColor" d="M11.5 1a.5.5 0 0 1 .265.924L10.042 3H11.5A3.5 3.5 0 0 1 15 6.5V11a1 1 0 0 1-1 1H8v2H7v-2H2a1 1 0 0 1-1-1V6.5A3.5 3.5 0 0 1 4.5 3H9V1.5a.5.5 0 0 1 .5-.5zm-7 3A2.5 2.5 0 0 0 2 6.5V11h5V6.5A2.5 2.5 0 0 0 4.5 4m2.448 0A3.5 3.5 0 0 1 8 6.5V11h6V6.5A2.5 2.5 0 0 0 11.5 4H10v2.5a.5.5 0 0 1-1 0V4z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 6.5h-2" />{props.children}</SvgRoot>;
});
export default IconMailboxFlag;
