import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiScared = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiScared(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-scared"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m0 7c1.657 0 3 1.12 3 2.5 0 .24-.245.382-.477.321a10 10 0 0 0-2.525-.321c-.871 0-1.717.112-2.522.321-.232.06-.476-.082-.476-.321C5 10.12 6.343 9 8 9M6.125 6C6.608 6 7 6.448 7 7s-.392 1-.875 1-.875-.448-.875-1 .392-1 .875-1m3.75 0c.483 0 .875.448.875 1s-.392 1-.875 1S9 7.552 9 7s.392-1 .875-1M6.5 4a.5.5 0 0 1 0 1c-.508 0-.995.202-1.354.56l-.292.294a.5.5 0 1 1-.708-.708l.293-.292A2.9 2.9 0 0 1 6.5 4m3 0a2.9 2.9 0 0 1 2.06.854l.293.292a.5.5 0 0 1-.707.708l-.293-.293A1.9 1.9 0 0 0 9.5 5a.5.5 0 0 1 0-1" />{props.children}</SvgRoot>;
});
export default IconEmojiScared;
