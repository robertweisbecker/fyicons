import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShieldUser = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShieldUser(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shield-user"><path fill="currentColor" d="M7.324 1.242a2 2 0 0 1 1.352 0l4.33 1.555c.596.214.994.78.994 1.412v3.42a6.5 6.5 0 0 1-2.731 5.296L8.58 14.838l-.136.081a1 1 0 0 1-.888 0l-.136-.08-2.689-1.914A6.5 6.5 0 0 1 2 7.628V4.21c0-.633.398-1.198.993-1.412zM8 10a2.5 2.5 0 0 0-2.488 2.252L8 14.022l2.487-1.77A2.5 2.5 0 0 0 8 10m.338-7.816a1 1 0 0 0-.676 0L3.331 3.739a.5.5 0 0 0-.331.47v3.42c0 1.48.598 2.885 1.634 3.91.265-.93.903-1.7 1.743-2.14A2.5 2.5 0 1 1 10.5 7.5c0 .76-.342 1.44-.878 1.898a3.5 3.5 0 0 1 1.743 2.14A5.5 5.5 0 0 0 13 7.628v-3.42a.5.5 0 0 0-.331-.47zM8 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3" />{props.children}</SvgRoot>;
});
export default IconShieldUser;
