import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChatRoundFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChatRoundFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chat-round-fill"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" d="M8.002 1.5a6.5 6.5 0 1 1-2.56 12.475c-.4-.173-.869-.11-1.258.09-.611.31-1.38.435-2.268.435-.416 0-.555-.545-.251-.83.39-.368.715-1.12.843-1.78.043-.22-.02-.443-.132-.636A6.5 6.5 0 0 1 8.002 1.5Z" />{props.children}</SvgRoot>;
});
export default IconChatRoundFill;
