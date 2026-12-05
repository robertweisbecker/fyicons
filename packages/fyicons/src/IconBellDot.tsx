import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBellDot = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBellDot(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bell-dot"><path fill="currentColor" d="M8.004 1a1 1 0 0 1 1 1v.1q.55.114 1.048.34a3 3 0 0 0 .002 1.127A4 4 0 0 0 4 7v1.842c0 .274-.086.54-.248.762l-.439.601a.5.5 0 0 0 .404.795h8.567a.5.5 0 0 0 .403-.795l-.438-.601A1.3 1.3 0 0 1 12 8.842V7a4 4 0 0 0-.202-1.252c.339.148.71.236 1.099.25Q12.999 6.482 13 7v1.842c0 .062.02.123.056.173l.439.601c.722.991.014 2.384-1.212 2.384H10.49a2.5 2.5 0 0 1-4.975 0H3.717c-1.227 0-1.935-1.393-1.212-2.384l.439-.602A.3.3 0 0 0 3 8.842V7c0-2.42 1.72-4.44 4.004-4.901V2a1 1 0 0 1 1-1m-1.48 11a1.499 1.499 0 0 0 2.956 0z" /><rect width={4} height={4} x={11} y={1} fill="currentColor" rx={2} />{props.children}</SvgRoot>;
});
export default IconBellDot;
