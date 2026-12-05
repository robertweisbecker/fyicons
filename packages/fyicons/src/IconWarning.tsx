import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconWarning = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconWarning(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="warning"><path fill="currentColor" d="M6.293 1.835c.78-1.276 2.634-1.276 3.414 0l5.575 9.123c.814 1.333-.145 3.043-1.707 3.043H2.425c-1.562 0-2.522-1.71-1.707-3.043zm2.56.522a1 1 0 0 0-1.707 0L1.571 11.48A1 1 0 0 0 2.425 13h11.15a1 1 0 0 0 .854-1.521zM8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6c.212 0 .415.08.556.22.14.14.207.331.194.53l-.013.188-.224 3.375L8.5 8.5a.5.5 0 0 1-.162.331.5.5 0 0 1-.338.137.5.5 0 0 1-.338-.137.5.5 0 0 1-.162-.33l-.013-.188-.224-3.375-.013-.188a.68.68 0 0 1 .194-.53A.8.8 0 0 1 8 4" />{props.children}</SvgRoot>;
});
export default IconWarning;
