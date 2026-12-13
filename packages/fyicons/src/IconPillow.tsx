import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPillow = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPillow(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pillow"><path stroke="currentColor" strokeLinejoin="round" d="M2.5 8.75V7.016a1 1 0 0 0-.132-.497l-.744-1.303a.94.94 0 0 1-.124-.465v-.1a1.151 1.151 0 0 1 1.79-.958l.115.077c.637.424 1.52.355 2.24.097C6.2 3.668 6.974 3.5 8 3.5m5.5 5.25V7.016a1 1 0 0 1 .132-.497l.744-1.303a.94.94 0 0 0 .124-.465v-.1a1.151 1.151 0 0 0-1.79-.958l-.052.035c-.673.449-1.608.376-2.374.114C9.734 3.655 8.984 3.5 8 3.5m5.5 5.25v.646c0 .227.09.444.25.604l.064.064c.44.44.686 1.035.686 1.656 0 .43-.35.78-.78.78h-.728q-.492 0-.97-.12l-.522-.13s-1 .25-3.5.25M2.5 8.75v.646c0 .227-.09.444-.25.604l-.064.064A2.34 2.34 0 0 0 1.5 11.72c0 .43.35.78.78.78h.728q.492 0 .97-.12l.522-.13s1 .25 3.5.25" />{props.children}</SvgRoot>;
});
export default IconPillow;
