import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSparklesThree = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSparklesThree(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="sparkles-three"><path fill="currentColor" d="M9.499 3a.5.5 0 0 1 .485.379l.127.507a5.5 5.5 0 0 0 4.002 4.002l.507.126a.5.5 0 0 1 0 .971l-.507.127a5.5 5.5 0 0 0-4.002 4.002l-.127.507a.501.501 0 0 1-.96.037l-.3-.903a5.5 5.5 0 0 0-3.479-3.48l-.904-.3a.501.501 0 0 1 .037-.96l.507-.127a5.5 5.5 0 0 0 4.003-4.002l.126-.507a.5.5 0 0 1 .485-.38m-5.237 8.255a.25.25 0 0 1 .476 0l.164.517a.5.5 0 0 0 .327.326l.517.163a.25.25 0 0 1 0 .477l-.517.164a.5.5 0 0 0-.327.326l-.164.517a.25.25 0 0 1-.476 0l-.163-.517a.5.5 0 0 0-.327-.326l-.516-.164a.25.25 0 0 1 0-.476l.516-.164a.5.5 0 0 0 .327-.326zm5.237-6.09a6.5 6.5 0 0 1-3.408 3.367 6.5 6.5 0 0 1 3.375 3.376A6.5 6.5 0 0 1 12.833 8.5a6.5 6.5 0 0 1-3.334-3.335m-6.236-3.91a.25.25 0 0 1 .476 0l.404 1.277a.5.5 0 0 0 .326.326l1.278.403a.25.25 0 0 1 0 .478l-1.278.403a.5.5 0 0 0-.326.327l-.404 1.277a.25.25 0 0 1-.476 0l-.404-1.277a.5.5 0 0 0-.326-.327L1.257 3.74a.25.25 0 0 1 0-.478l1.276-.403a.5.5 0 0 0 .326-.326z" />{props.children}</SvgRoot>;
});
export default IconSparklesThree;
