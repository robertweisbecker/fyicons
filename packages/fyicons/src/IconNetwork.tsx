import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNetwork = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNetwork(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="network"><path fill="currentColor" d="M8 1.165a1.835 1.835 0 0 1 .5 3.599v1.809c.466.138.849.465 1.064.891L11.4 6.87a1.834 1.834 0 0 1 3.577-.636 1.835 1.835 0 0 1-3.269 1.587l-1.97.637a1.74 1.74 0 0 1-.445.97l1.31 1.8a1.835 1.835 0 1 1-.81.588l-1.36-1.872a1.8 1.8 0 0 1-.43.056 1.8 1.8 0 0 1-.433-.056l-1.36 1.873a1.834 1.834 0 1 1-.81-.588l1.309-1.803a1.74 1.74 0 0 1-.443-.965l-1.973-.64a1.835 1.835 0 1 1 .31-.95l1.836.595A1.75 1.75 0 0 1 7.5 6.574v-1.81A1.834 1.834 0 0 1 8 1.165m3.91 11.295a.836.836 0 1 0-.186 1.166.836.836 0 0 0 .186-1.166m-6.65-.185a.836.836 0 1 0-.982 1.353.836.836 0 0 0 .981-1.353M8 7.5A.75.75 0 1 0 8 9a.75.75 0 0 0 0-1.5m6.024-.958a.835.835 0 1 0-1.588.518.835.835 0 0 0 1.588-.518M3.028 6.006a.835.835 0 1 0-.515 1.589.835.835 0 0 0 .515-1.589m4.842.5-.008.001A2 2 0 0 1 8 6.5zM8 2.166a.835.835 0 1 0 0 1.67.835.835 0 0 0 0-1.67" />{props.children}</SvgRoot>;
});
export default IconNetwork;
