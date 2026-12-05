import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiPlus = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiPlus(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-plus"><path fill="currentColor" d="M4.425 1.982a7 7 0 0 1 4.08-.963.5.5 0 1 1-.073.997 6.001 6.001 0 0 0-1.468 11.895 6 6 0 0 0 7.017-6.388.5.5 0 0 1 .997-.08 7 7 0 0 1-4.031 6.907 7.003 7.003 0 0 1-9.832-5.088 7 7 0 0 1 3.31-7.28m5.758 8.38a.5.5 0 0 1 .581.813c-.753.539-1.75.826-2.765.826s-2.013-.288-2.766-.826a.5.5 0 0 1 .581-.813c.56.4 1.344.639 2.185.639.84 0 1.625-.24 2.184-.639M5.875 5.751c.484 0 .875.503.875 1.125C6.75 7.496 6.358 8 5.875 8S5.001 7.497 5 6.876c0-.622.392-1.125.875-1.125m4.25 0c.484 0 .876.503.876 1.125C11 7.496 10.608 8 10.126 8c-.484 0-.875-.504-.876-1.125 0-.622.392-1.125.876-1.125" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M13.5.5v4m2-2.005h-4" />{props.children}</SvgRoot>;
});
export default IconEmojiPlus;
