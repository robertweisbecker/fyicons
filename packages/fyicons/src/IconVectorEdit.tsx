import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconVectorEdit = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconVectorEdit(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="vector-edit"><path fill="currentColor" d="M10.5 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m-8 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" /><path stroke="currentColor" strokeLinejoin="round" d="m8.727 13.985-2.233-6.54a.75.75 0 0 1 .952-.951l6.539 2.233c.695.237.67 1.229-.036 1.43l-2.415.69a1 1 0 0 0-.687.687l-.69 2.415c-.201.706-1.193.731-1.43.036Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 2.5a7 7 0 0 0-7 7" />{props.children}</SvgRoot>;
});
export default IconVectorEdit;
