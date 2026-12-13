import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconMicrophoneSlash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconMicrophoneSlash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="microphone-slash"><path fill="currentColor" d="M12.5 7a.5.5 0 0 1 .5.5 5 5 0 0 1-4.503 4.975l.003.025v2a.5.5 0 0 1-1 0v-2l.002-.025A5 5 0 0 1 3 7.5a.5.5 0 0 1 1 0 4 4 0 1 0 8 0 .5.5 0 0 1 .5-.5M8 1a2.5 2.5 0 0 1 2.5 2.5v3.94a3.06 3.06 0 0 1-.896 2.164.5.5 0 0 1-.708 0l-3.25-3.25A.5.5 0 0 1 5.5 6V3.5A2.5 2.5 0 0 1 8 1m0 1a1.5 1.5 0 0 0-1.5 1.5v2.293l2.704 2.704c.19-.317.296-.681.296-1.058V3.5A1.5 1.5 0 0 0 8 2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m1.5 1.5 13 13" />{props.children}</SvgRoot>;
});
export default IconMicrophoneSlash;
