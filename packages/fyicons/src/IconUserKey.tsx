import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserKey = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserKey(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-key"><path fill="currentColor" d="M8 9q.508 0 1.001.078v1.013a5.5 5.5 0 0 0-1-.091c-1.34 0-2.618.485-3.553 1.334a4.44 4.44 0 0 0-1.23 1.854.51.51 0 0 0 .115.535c.145.16.388.277.667.277h7v1H4a1.9 1.9 0 0 1-1.41-.607 1.51 1.51 0 0 1-.319-1.527 5.44 5.44 0 0 1 1.504-2.271C4.903 9.569 6.424 9 8 9m0-8a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5m5.5 5a2.5 2.5 0 0 1 .5 4.95V12l1 1-1 1v1l-1 1-1-.857v-3.194A2.5 2.5 0 0 1 12.5 7zM13 8.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5" />{props.children}</SvgRoot>;
});
export default IconUserKey;
