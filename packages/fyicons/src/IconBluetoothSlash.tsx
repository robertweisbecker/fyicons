import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBluetoothSlash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBluetoothSlash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bluetooth-slash"><path fill="currentColor" d="M7 1.526c0-.475.446-.687.815-.388l3.76 3.056c.365.278.364.888 0 1.165L8.36 7.96c-.14.113-.322.174-.484.259C7.893 8.785 8 9.353 8 9.92v3.564l1.646-1.316q.645-.518 1.291-1.033a.5.5 0 0 1 .703.078.5.5 0 0 1-.078.703l-1.291 1.033-2.459 1.967c-.37.295-.812.082-.812-.39V9.92c0-.324.034-.648.067-.971-.136.14-.274.278-.424.4L5.1 10.597l-1.286 1.04a.501.501 0 0 1-.629-.777L4.47 9.82l1.544-1.249c.343-.278.75-.479 1.106-.74C7.099 7.116 7 6.399 7 5.683zm1 4.157c0 .447-.04.894-.074 1.34l2.78-2.248L8 2.575z" /><path stroke="currentColor" strokeLinecap="round" d="M14.25 14.5 1.5 1.5" />{props.children}</SvgRoot>;
});
export default IconBluetoothSlash;
