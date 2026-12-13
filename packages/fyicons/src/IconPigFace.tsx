import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPigFace = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPigFace(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pig-face"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 3.5c-2.35 0-4.05.458-5.25 2.567-.7 1.237-1.25 2.337-1.25 3.712C1.5 12.575 4.4 14.5 8 14.5m0-11c2.35 0 4.05.458 5.25 2.567.7 1.237 1.25 2.337 1.25 3.712 0 2.796-2.9 4.721-6.5 4.721" /><path stroke="currentColor" strokeLinejoin="round" d="m9.5 3.5.634-.634a1.25 1.25 0 0 1 .884-.366h3.232c.138 0 .25.113.251.25.017 1.81.185 2.493-1.001 3.75m-7-3-.634-.634a1.25 1.25 0 0 0-.884-.366H1.75a.253.253 0 0 0-.251.25C1.482 4.56 1.314 5.244 2.5 6.5" /><path fill="currentColor" d="M10.5 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5m-5 0a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 10.75C10.5 9.645 9.38 8.5 8 8.5s-2.5 1.145-2.5 2.25S6.62 12.5 8 12.5s2.5-.645 2.5-1.75" /><path fill="currentColor" d="M6.875 11.25a.625.625 0 1 0 0-1.25.625.625 0 0 0 0 1.25m2.25 0a.625.625 0 1 0 0-1.25.625.625 0 0 0 0 1.25" />{props.children}</SvgRoot>;
});
export default IconPigFace;
