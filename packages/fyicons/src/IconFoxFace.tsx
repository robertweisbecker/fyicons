import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFoxFace = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFoxFace(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="fox-face"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 13.5c1.173-.055 2.143-1.708 3.116-2.256 1.074-.605 2.172-.752 3.384-.744 0-2.5-2-3-2-3 1-1.5 1-3 1-5-1 0-3.5 1-4.11 3H8m0 8c-1.173-.055-2.143-1.708-3.116-2.256-1.073-.605-2.172-.752-3.384-.744 0-2.5 2-3 2-3-1-1.5-1-3-1-5 1 0 3.5 1 4.11 3H8" /><path fill="currentColor" fillRule="evenodd" d="M7.112 9.207c-.294.299-.833.244-1.205-.123-.372-.366-.435-.905-.142-1.204s.833-.243 1.205.123c.372.367.435.906.142 1.204" clipRule="evenodd" /><path fill="currentColor" d="M9.013 8.034c-.364.384-.414.925-.112 1.21.303.283.843.202 1.207-.182s.414-.926.111-1.21c-.302-.284-.842-.203-1.206.182M8 12.5c0-.375 1-.375 1-1.125 0-.31-.5-.375-1-.375s-1 .064-1 .375c0 .75 1 .75 1 1.125" />{props.children}</SvgRoot>;
});
export default IconFoxFace;
