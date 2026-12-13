import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookWideOpen = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookWideOpen(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-wide-open"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5 1.395-.996a4 4 0 0 1 4.34-.2l.389.227a.25.25 0 0 0 .376-.216V5.818a3.35 3.35 0 0 0-2.17-3.134c-1.737-.653-3.684.26-4.33 2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m8 13.5-1.4-1a4 4 0 0 0-4.333-.203l-.391.227a.25.25 0 0 1-.376-.216v-6.49a3.35 3.35 0 0 1 2.17-3.134c1.737-.653 3.684.26 4.33 2M8 4.5v9" />{props.children}</SvgRoot>;
});
export default IconBookWideOpen;
