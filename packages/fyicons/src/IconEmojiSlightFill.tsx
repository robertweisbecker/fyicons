import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiSlightFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiSlightFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-slight-fill"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m2.88 9.478a.5.5 0 0 0-.697-.117c-.56.4-1.345.639-2.185.639s-1.625-.24-2.185-.639a.5.5 0 0 0-.58.814c.753.538 1.749.825 2.765.825s2.012-.287 2.766-.825a.5.5 0 0 0 .116-.698M5.875 5.75C5.392 5.75 5 6.254 5 6.875S5.392 8 5.875 8s.875-.504.875-1.125-.392-1.125-.875-1.125m4.25 0c-.483 0-.875.504-.875 1.125S9.642 8 10.125 8 11 7.496 11 6.875s-.392-1.125-.875-1.125" />{props.children}</SvgRoot>;
});
export default IconEmojiSlightFill;
