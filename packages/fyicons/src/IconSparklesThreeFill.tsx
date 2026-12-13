import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSparklesThreeFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSparklesThreeFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sparkles-three-fill"><path fill="currentColor" d="M9.499 3a.5.5 0 0 1 .485.378l.127.508a5.5 5.5 0 0 0 4.002 4.002l.507.126a.5.5 0 0 1 0 .97l-.507.128a5.5 5.5 0 0 0-4.002 4.002l-.127.507a.501.501 0 0 1-.96.037l-.3-.904a5.5 5.5 0 0 0-3.479-3.48l-.904-.3a.501.501 0 0 1 .037-.96l.507-.126a5.5 5.5 0 0 0 4.003-4.003l.126-.507A.5.5 0 0 1 9.499 3m-5.237 8.254a.25.25 0 0 1 .476 0l.164.518a.5.5 0 0 0 .327.326l.517.163a.25.25 0 0 1 0 .477l-.517.164a.5.5 0 0 0-.327.326l-.164.517a.25.25 0 0 1-.476 0l-.163-.517a.5.5 0 0 0-.327-.326l-.516-.164a.25.25 0 0 1 0-.477l.516-.163a.5.5 0 0 0 .327-.326zm-1-9.999a.25.25 0 0 1 .477 0l.404 1.277a.5.5 0 0 0 .326.326l1.278.403a.25.25 0 0 1 0 .478l-1.278.403a.5.5 0 0 0-.326.326l-.404 1.278a.25.25 0 0 1-.476 0l-.404-1.278a.5.5 0 0 0-.326-.326L1.257 3.74a.25.25 0 0 1 0-.478l1.276-.403a.5.5 0 0 0 .326-.326z" />{props.children}</SvgRoot>;
});
export default IconSparklesThreeFill;
