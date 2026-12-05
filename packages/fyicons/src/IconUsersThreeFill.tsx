import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUsersThreeFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUsersThreeFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="users-three-fill"><path fill="currentColor" d="M8 9c.558 0 1.11.104 1.626.305a4.3 4.3 0 0 1 1.379.867q.26.247.472.531l.01.015q.263.353.44.752a1.1 1.1 0 0 1 .085.347c.042.65-.597 1.183-1.338 1.183H5.326c-.67 0-1.257-.436-1.332-1h-.003a1 1 0 0 1 0-.229v-.007l.006-.048q.008-.048.023-.098l.052-.148q.113-.255.26-.49l.036-.058q.032-.049.066-.096l.067-.095.02-.028v.001q.212-.285.474-.532a4.3 4.3 0 0 1 1.379-.867A4.5 4.5 0 0 1 8 9m-5 1c.24 0 .478.045.702.129a5 5 0 0 0-.545.937c-.14.317-.188.634-.169.934H1.785c-.434 0-.799-.365-.633-.766A2 2 0 0 1 3 10m9.999 0a2 2 0 0 1 1.848 1.234c.165.401-.2.766-.634.766H13.01c.02-.3-.03-.617-.17-.934a5 5 0 0 0-.545-.937c.225-.084.463-.129.703-.129M3 6.75a1.251 1.251 0 0 1 0 2.5 1.25 1.25 0 1 1 0-2.5m10.001 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M7.997 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5" />{props.children}</SvgRoot>;
});
export default IconUsersThreeFill;
