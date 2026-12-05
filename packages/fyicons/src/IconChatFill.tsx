import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChatFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChatFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="chat-fill"><path fill="currentColor" d="M9.4 1c1.96 0 2.94 0 3.689.382a3.5 3.5 0 0 1 1.53 1.53C14.998 3.66 15 4.64 15 6.6v.8c0 1.96 0 2.94-.382 3.689a3.5 3.5 0 0 1-1.53 1.53c-.672.342-1.53.374-3.12.378a6.7 6.7 0 0 1-2.517 1.7l-.562.214a.512.512 0 0 1-.683-.59 2.05 2.05 0 0 0-.15-1.324c-1.604-.003-2.469-.034-3.145-.379a3.5 3.5 0 0 1-1.53-1.53C1.002 10.34 1 9.36 1 7.4v-.8c0-1.96 0-2.94.382-3.689a3.5 3.5 0 0 1 1.53-1.53C3.66 1.002 4.64 1 6.6 1z" />{props.children}</SvgRoot>;
});
export default IconChatFill;
