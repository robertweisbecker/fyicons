import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiSmile = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiSmile(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-smile"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m3.03 7.5a.5.5 0 0 1 .866.5A4.502 4.502 0 0 1 4.1 10a.5.5 0 0 1 .866-.5 3.5 3.5 0 0 0 6.062 0M5.874 5.75c.483 0 .875.504.875 1.125S6.358 8 5.875 8 5 7.496 5 6.875s.392-1.125.875-1.125m4.25 0c.483 0 .875.504.875 1.125S10.608 8 10.125 8s-.875-.504-.875-1.125.392-1.125.875-1.125" />{props.children}</SvgRoot>;
});
export default IconEmojiSmile;
