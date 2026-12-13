import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileImage = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileImage(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-image"><path fill="currentColor" d="M9.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" /><path fill="currentColor" d="M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM5 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2z" /><path fill="currentColor" d="m5.933 9.547.419-.273zm.322.494-.419.273zm5.627.092-.41-.286zm1.028-.596a.5.5 0 1 0-.82-.574l.41.287zm-6.977.01-.419.273.322.494.419-.273.419-.273-.322-.494zm5.949.586.41.287.618-.883-.41-.287-.41-.287-.618.884zm-5.627-.092-.419.273c1.507 2.311 4.873 2.366 6.455.106l-.41-.287-.409-.286c-1.176 1.68-3.678 1.639-4.798-.08zM4 8.5V9c.61 0 1.18.309 1.514.82l.419-.273.419-.273A2.81 2.81 0 0 0 4 8z" />{props.children}</SvgRoot>;
});
export default IconFileImage;
