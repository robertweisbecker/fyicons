import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBedSide = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBedSide(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bed-side"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.5 2.5v10m13 0V8A1.5 1.5 0 0 0 13 6.5H4.5v4" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m14.5 10-1 .5c-.63.315-1.37.315-2 0a2.24 2.24 0 0 0-2 0c-.63.315-1.37.315-2 0a2.24 2.24 0 0 0-2 0l-.424.212a.398.398 0 0 1-.576-.356V9.5m0 1h-3" /><path fill="currentColor" d="M1.5 3.5V3a.5.5 0 0 0-.5.5zm4 3V7a.5.5 0 0 0 .5-.5zm-1.25-2-.347.36.07.068.091.036zm-2.75 2H1a.5.5 0 0 0 .5.5zm3.371-1.75.186-.465zM1.5 3.5V4h.906V3H1.5zm4 2.177H5V6.5h1v-.823zM3.796 4.061l-.348.36.455.439.347-.36.347-.36-.454-.438zm.454.439-.186.464.622.249.185-.464.186-.465-.621-.248zm1.25 2V6h-4v1h4zm-4 0H2v-3H1v3zm.906-3V4a1.5 1.5 0 0 1 1.042.42l.348-.359.347-.36A2.5 2.5 0 0 0 2.406 3zM5.5 5.677H6a1.5 1.5 0 0 0-.943-1.393l-.186.465-.185.464A.5.5 0 0 1 5 5.677z" />{props.children}</SvgRoot>;
});
export default IconBedSide;
