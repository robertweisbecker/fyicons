import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookWideOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookWideOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-wide-open"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5.956-1.093a3.476 3.476 0 0 1 5.167-.072c.135.145.377.05.377-.148V5.82a3.35 3.35 0 0 0-2.17-3.135c-1.737-.653-3.684.26-4.33 2M8 13.5l-.956-1.093a3.476 3.476 0 0 0-5.167-.072.217.217 0 0 1-.377-.147v-6.37a3.35 3.35 0 0 1 2.17-3.134c1.737-.653 3.684.26 4.33 2M8 4.5v9" />{props.children}</SvgRoot>;
});
export default IconBookWideOpen;
