import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMailboxFlag = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMailboxFlag(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="mailbox-flag"><path fill="currentColor" d="M11.5 1a.5.5 0 0 1 .265.924L10 3.026V6.5a.5.5 0 0 1-1 0V4H6.948A3.5 3.5 0 0 1 8 6.5V11h4.5a.5.5 0 0 0 .5-.5v-4a2.5 2.5 0 0 0-1.66-2.355.5.5 0 0 1 .338-.942A3.5 3.5 0 0 1 14 6.5v4a1.5 1.5 0 0 1-1.5 1.5H8v2H7v-2H2a1 1 0 0 1-1-1V6.5a3.5 3.5 0 0 1 3.867-3.48A.5.5 0 0 1 5 3h4V1.5a.5.5 0 0 1 .5-.5zm-7 3A2.5 2.5 0 0 0 2 6.5V11h5V6.5A2.5 2.5 0 0 0 4.5 4" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 7.5h-2" />{props.children}</SvgRoot>;
});
export default IconMailboxFlag;
