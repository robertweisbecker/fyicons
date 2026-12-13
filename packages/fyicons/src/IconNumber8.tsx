import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber8 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber8(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-8"><path stroke="currentColor" strokeLinecap="round" d="M8 7.625c-1.505 0-3.614.648-3.625 2.917C4.365 12.578 5.99 13.5 8 13.5s3.635-.922 3.625-2.958C11.614 8.272 9.505 7.625 8 7.625Z" /><path fill="currentColor" d="m7.998 2.965.004-1a5 5 0 0 0-1.02.1C5.68 2.278 4.19 3.42 4.25 4.996q0 .09.005.183c.017.877.58 1.8 1.361 2.199.772.42 1.601.494 2.384.498h.037c.777.007 1.605-.071 2.37-.499.775-.407 1.32-1.329 1.338-2.198q.005-.09.005-.183c.06-1.578-1.436-2.71-2.73-2.925a5 5 0 0 0-1.018-.105zq.415.002.817.084c1.066.205 1.971.949 1.935 1.945q0 .067-.004.13c.014 1.263-1.302 2.001-2.712 2.001H8c-1.425.041-2.77-.732-2.747-2l-.003-.13c-.034-1 .868-1.749 1.933-1.95q.4-.08.815-.08m.004-1-.004 1z" />{props.children}</SvgRoot>;
});
export default IconNumber8;
