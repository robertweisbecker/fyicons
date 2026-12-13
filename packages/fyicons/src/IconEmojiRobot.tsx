import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiRobot = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiRobot(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-robot"><path stroke="currentColor" strokeLinejoin="round" d="M6.5 13.5h3c1.886 0 2.828 0 3.414-.586s.586-1.528.586-3.414v-1c0-1.886 0-2.828-.586-3.414S11.386 4.5 9.5 4.5h-3c-1.886 0-2.828 0-3.414.586S2.5 6.614 2.5 8.5v1c0 1.886 0 2.828.586 3.414s1.528.586 3.414.586Z" /><rect width={4} height={1} x={6} y={11} fill="currentColor" rx={0.5} /><rect width={2} height={2.5} x={10} y={6.5} fill="currentColor" rx={1} /><rect width={2} height={2.5} x={4} y={6.5} fill="currentColor" rx={1} /><path fill="currentColor" d="M7.43 10h1.14a.25.25 0 0 0 .216-.374l-.569-.996a.25.25 0 0 0-.434 0l-.57.996a.25.25 0 0 0 .218.374" /><rect width={2} height={2} x={7} y={1} fill="currentColor" rx={1} /><path fill="currentColor" d="m6.75 4.5 1.042-2.25h.416L9.25 4.5z" /><path stroke="currentColor" strokeLinejoin="round" d="M13.5 9.5c.471 0 .707 0 .854-.146.146-.147.146-.383.146-.854s0-.707-.146-.854C14.207 7.5 13.97 7.5 13.5 7.5m-11 2c-.471 0-.707 0-.854-.146C1.5 9.207 1.5 8.97 1.5 8.5s0-.707.146-.854C1.793 7.5 2.03 7.5 2.5 7.5" />{props.children}</SvgRoot>;
});
export default IconEmojiRobot;
