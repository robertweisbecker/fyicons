import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCouchModern = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCouchModern(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="couch-modern"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m2.5 6.5.221-1.329A2 2 0 0 1 4.694 3.5h2.497c.343 0 .656.194.809.5a.9.9 0 0 1 .809-.5h2.497a2 2 0 0 1 1.973 1.671L13.5 6.5" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.5 9.5-.772-2.316a1 1 0 0 0-.949-.684H2.5a1 1 0 0 0-1 1v2.75a2.25 2.25 0 0 0 2.25 2.25h8.5a2.25 2.25 0 0 0 2.25-2.25V7.5a1 1 0 0 0-1-1h-.28a1 1 0 0 0-.948.684L11.5 9.5zm-2 3v1m11-1v1" />{props.children}</SvgRoot>;
});
export default IconCouchModern;
