import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileMusic = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileMusic(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-music"><path fill="currentColor" d="M7.672 1a2.5 2.5 0 0 1 1.767.732l2.829 2.829A2.5 2.5 0 0 1 13 6.328V12.5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 3 12.5V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v9.5A1.5 1.5 0 0 0 5.5 14h5a1.5 1.5 0 0 0 1.5-1.5V6.75a.75.75 0 0 0-.75-.75H8.5A1.5 1.5 0 0 1 7 4.5V2zm3 2.5a.5.5 0 0 0 .5.5h2.75l.045.002-2.563-2.563A1.5 1.5 0 0 0 8 2.037z" /><path fill="currentColor" d="m7.525 7.002.063.007.032.008q.03.006.057.016l.039.018a.5.5 0 0 1 .215.199l.016.026.053.106C8.19 7.76 8.577 8 9 8a.5.5 0 0 1 0 1c-.356 0-.698-.09-1-.251v2.25a1 1 0 1 1-1-1V7.5l.002-.028a.5.5 0 0 1 .053-.195q.008-.02.02-.039a.5.5 0 0 1 .171-.166l.03-.018.014-.006q.023-.01.047-.018.026-.01.053-.016.015-.004.032-.005L7.485 7H7.5z" />{props.children}</SvgRoot>;
});
export default IconFileMusic;
