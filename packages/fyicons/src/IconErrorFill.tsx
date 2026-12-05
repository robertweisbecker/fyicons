import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconErrorFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconErrorFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="error-fill"><path fill="currentColor" d="M10.086 1a1.5 1.5 0 0 1 1.06.44l3.414 3.414a1.5 1.5 0 0 1 .44 1.06v4.172c0 .398-.158.78-.44 1.061l-3.414 3.414c-.28.281-.662.44-1.06.44H5.914a1.5 1.5 0 0 1-1.06-.44l-3.415-3.414A1.5 1.5 0 0 1 1 10.087V5.914c0-.398.158-.78.44-1.061L4.853 1.44A1.5 1.5 0 0 1 5.914 1zM8 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-6a.8.8 0 0 0-.556.22.68.68 0 0 0-.194.53l.013.188.224 3.375.013.187a.5.5 0 0 0 .162.332.5.5 0 0 0 .338.136.51.51 0 0 0 .5-.468l.013-.187.224-3.375.013-.188a.68.68 0 0 0-.194-.53A.8.8 0 0 0 8 4" />{props.children}</SvgRoot>;
});
export default IconErrorFill;
