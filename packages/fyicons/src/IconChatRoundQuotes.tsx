import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChatRoundQuotes = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChatRoundQuotes(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chat-round-quotes"><path fill="currentColor" d="M8.001 1a7 7 0 1 1-2.758 13.434c-.23-.099-.54-.076-.835.075-.71.361-1.568.491-2.494.491a.904.904 0 0 1-.877-.67 1.02 1.02 0 0 1 .282-1.024l.1-.11c.104-.126.211-.302.31-.516.13-.28.23-.595.287-.886.012-.065 0-.164-.074-.29A7 7 0 0 1 8.001 1m0 1a6 6 0 0 0-5.193 9.002c.15.26.262.607.19.981a5 5 0 0 1-.36 1.116c-.153.33-.354.656-.598.898.79-.011 1.428-.131 1.914-.379.483-.246 1.11-.35 1.684-.103A6 6 0 1 0 8 2M5.55 5.674A1.75 1.75 0 0 1 7.47 6.91q.029.07.04.149l.016.109A3.5 3.5 0 0 1 4.92 11.05c-.202.05-.395-.096-.424-.303-.028-.202.111-.387.303-.457A2.02 2.02 0 0 0 5.98 9.147a1.75 1.75 0 0 1-1.918-1.495A1.75 1.75 0 0 1 5.55 5.674m4.499 0a1.75 1.75 0 0 1 1.92 1.236q.03.07.042.149l.015.109A3.5 3.5 0 0 1 9.42 11.05c-.203.05-.395-.096-.424-.303-.028-.202.111-.387.303-.457a2.02 2.02 0 0 0 1.18-1.143 1.751 1.751 0 0 1-.43-3.474" />{props.children}</SvgRoot>;
});
export default IconChatRoundQuotes;
