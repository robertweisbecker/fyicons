import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBrainSide = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBrainSide(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="brain-side"><path stroke="currentColor" d="M7 2.5c.829 0 1.56.404 2.015 1.025a.295.295 0 0 0 .381.083A2.75 2.75 0 0 1 13.5 6q-.002.368-.095.708c-.03.111.01.23.103.3a2.5 2.5 0 0 1-1.258 4.48.27.27 0 0 0-.25.262v.75a2 2 0 0 1-2 2h-.25a.25.25 0 0 1-.25-.25v-1.5a.25.25 0 0 0-.25-.25H9a3 3 0 0 1-2.762-1.835.26.26 0 0 0-.24-.165H3.5a2 2 0 0 1-1.124-3.653.29.29 0 0 0 .127-.257L2.5 6.5a2 2 0 0 1 2-2c.029 0 .054-.02.06-.049A2.5 2.5 0 0 1 7 2.5Z" /><path stroke="currentColor" strokeLinecap="round" d="M8.512 4.402a2.75 2.75 0 0 1 4.88.838M12 6.5a2.5 2.5 0 0 1 1.595 4.425m-4.932 1.552A2.5 2.5 0 0 1 7.486 8.01" />{props.children}</SvgRoot>;
});
export default IconBrainSide;
