import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiSlight = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiSlight(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-slight"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m2.183 8.361a.5.5 0 0 1 .58.814c-.753.538-1.749.825-2.765.825s-2.012-.287-2.766-.825a.5.5 0 0 1 .581-.814c.56.4 1.345.639 2.185.639s1.625-.24 2.185-.639M5.875 5.75c.483 0 .875.504.875 1.125S6.358 8 5.875 8 5 7.496 5 6.875s.392-1.125.875-1.125m4.25 0c.483 0 .875.504.875 1.125S10.608 8 10.125 8s-.875-.504-.875-1.125.392-1.125.875-1.125" />{props.children}</SvgRoot>;
});
export default IconEmojiSlight;
