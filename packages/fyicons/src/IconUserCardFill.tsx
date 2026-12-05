import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserCardFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserCardFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-card-fill"><path fill="currentColor" d="M13 3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5.502 9c-1.404 0-2.136.815-2.482 1.404-.167.285.057.596.387.596h4.187c.33 0 .554-.311.387-.596C7.636 9.814 6.904 9 5.502 9m4.997 0a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zM5.495 5a1.5 1.5 0 1 0 .002 3 1.5 1.5 0 0 0-.002-3M9.5 7a.5.5 0 0 0 0 1h2.999a.5.5 0 0 0 0-1zm.999-2a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1z" />{props.children}</SvgRoot>;
});
export default IconUserCardFill;
