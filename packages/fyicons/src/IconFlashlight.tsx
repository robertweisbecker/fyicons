import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFlashlight = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFlashlight(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="flashlight"><path stroke="currentColor" strokeLinejoin="round" d="M7.5 3.5 6.12 4.916a2 2 0 0 0-.566 1.312l-.02.462a2 2 0 0 1-.623 1.367l-2.907 2.755a1.75 1.75 0 0 0-.082 2.457l.593.642a1.75 1.75 0 0 0 2.523.05l2.91-2.91a2 2 0 0 1 1.33-.584l.494-.021a2 2 0 0 0 1.311-.566L12.5 8.5z" /><path stroke="currentColor" strokeLinecap="round" d="m6.5 9.5-1 1" /><path stroke="currentColor" strokeLinejoin="round" d="m12.5 8.5.616-.616a1.25 1.25 0 0 0 0-1.768L9.884 2.884a1.25 1.25 0 0 0-1.768 0L7.5 3.5" /><path stroke="currentColor" strokeLinecap="round" d="m5.75 10.75-.5-.5" />{props.children}</SvgRoot>;
});
export default IconFlashlight;
