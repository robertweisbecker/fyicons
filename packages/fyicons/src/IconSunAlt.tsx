import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSunAlt = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSunAlt(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sun-alt"><path fill="currentColor" d="M7.998 12.75a.5.5 0 0 1 .5.5v1.25a.5.5 0 0 1-1 0v-1.25a.5.5 0 0 1 .5-.5m-3.49-.797a.5.5 0 0 1 .808.588l-.734 1.012a.5.5 0 0 1-.81-.588zm6.282-.11a.5.5 0 0 1 .698.11l.736 1.012a.5.5 0 0 1-.81.588l-.734-1.012a.5.5 0 0 1 .11-.698M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6M2.85 9.146a.5.5 0 0 1 .31.952l-1.19.386a.5.5 0 0 1-.308-.95zm9.666.322a.5.5 0 0 1 .63-.322l1.188.387a.5.5 0 0 1-.309.951l-1.188-.386a.5.5 0 0 1-.321-.63M1.34 5.837a.5.5 0 0 1 .63-.321l1.188.386a.5.5 0 0 1-.308.952l-1.189-.387a.5.5 0 0 1-.321-.63m12.684-.321a.5.5 0 0 1 .309.95l-1.188.388a.5.5 0 0 1-.31-.952zm-10.14-3.18a.5.5 0 0 1 .698.111l.734 1.012a.5.5 0 1 1-.808.588l-.736-1.012a.5.5 0 0 1 .112-.698m7.53.111a.5.5 0 0 1 .81.588l-.736 1.012a.5.5 0 0 1-.808-.588zM7.998 1a.5.5 0 0 1 .5.5v1.25a.5.5 0 0 1-1 0V1.5a.5.5 0 0 1 .5-.5" />{props.children}</SvgRoot>;
});
export default IconSunAlt;
