import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconError = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconError(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="error"><path fill="currentColor" d="M10.086 1c.398 0 .78.159 1.06.44l3.414 3.414a1.5 1.5 0 0 1 .44 1.06v4.172c0 .398-.158.78-.44 1.061l-3.414 3.414c-.28.281-.662.44-1.06.44H5.914a1.5 1.5 0 0 1-1.06-.44l-3.415-3.414A1.5 1.5 0 0 1 1 10.087V5.914c0-.398.158-.78.44-1.061L4.853 1.44c.28-.281.662-.44 1.06-.44zM5.914 2a.5.5 0 0 0-.353.147L2.146 5.561A.5.5 0 0 0 2 5.915v4.171c0 .133.053.26.146.354l3.415 3.414a.5.5 0 0 0 .353.147h4.172c.132 0 .26-.053.354-.147l3.414-3.414a.5.5 0 0 0 .146-.354V5.915a.5.5 0 0 0-.146-.354L10.44 2.147A.5.5 0 0 0 10.086 2zM8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-6c.212 0 .415.08.556.22a.68.68 0 0 1 .194.53l-.013.188-.224 3.375L8.5 8.5a.5.5 0 0 1-.162.332.5.5 0 0 1-.338.136.5.5 0 0 1-.338-.136A.5.5 0 0 1 7.5 8.5l-.013-.187-.224-3.375-.013-.188a.68.68 0 0 1 .194-.53A.8.8 0 0 1 8 4" />{props.children}</SvgRoot>;
});
export default IconError;
