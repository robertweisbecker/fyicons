import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiAlienFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiAlienFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-alien-fill"><path fill="currentColor" d="M8.004 1c1.618.012 3.343.492 4.677 1.404C14.023 3.322 15 4.706 15 6.5c0 4.65-3.894 7.24-5.743 8.215a2.69 2.69 0 0 1-2.514 0C4.894 13.74 1 11.148 1 6.5c0-1.686.909-3.08 2.218-4.032C4.523 1.52 6.255.986 8.004 1m2.705 10.476c.2-.234-.032-.555-.331-.481-.618.151-1.472.317-2.253.317-.78 0-1.635-.166-2.253-.317-.3-.074-.53.247-.331.481.56.658 1.502 1.524 2.584 1.524s2.024-.866 2.584-1.524M6.137 6.782c-.524-.506-1.275-.95-2.07-.72-1.404.406-1.486 2.387.132 3.476.596.4 1.351.633 2.013.311.953-.463 1.171-1.862-.075-3.067m5.797-.72c-.796-.23-1.547.214-2.07.72-1.247 1.205-1.029 2.604-.076 3.067.662.322 1.417.09 2.013-.311 1.618-1.089 1.536-3.07.133-3.476" />{props.children}</SvgRoot>;
});
export default IconEmojiAlienFill;
