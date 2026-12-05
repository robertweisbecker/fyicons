import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBellNarrowSlash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBellNarrowSlash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="bell-narrow-slash"><path fill="currentColor" d="M8 1a1.75 1.75 0 0 1 1.643 2.346A4.1 4.1 0 0 1 12.1 7.1v2.228l.87 1.902.06.157a1.25 1.25 0 0 1-.975 1.59l.858 1.239a.5.5 0 0 1-.823.568L10.854 13h-.853l-.011.204a2 2 0 0 1-3.98 0L6 13H4.167a1.25 1.25 0 0 1-1.137-1.77l.869-1.902V7.1c0-1.03.38-1.97 1.008-2.689L3.088 1.784a.5.5 0 0 1 .823-.568l1.746 2.522a4 4 0 0 1 .698-.393A1.75 1.75 0 0 1 8 1m0 1a.75.75 0 0 0-.608 1.188c.228.314.119.816-.311.95a3.1 3.1 0 0 0-.857.42L11.377 12h.454a.25.25 0 0 0 .248-.291l-.02-.062-.905-1.981a.6.6 0 0 1-.055-.249V7.1a3.1 3.1 0 0 0-2.182-2.962c-.43-.134-.539-.637-.311-.95A.75.75 0 0 0 8 2M5.5 5.267A3.1 3.1 0 0 0 4.899 7.1v2.317a.6.6 0 0 1-.055.249l-.904 1.98a.25.25 0 0 0 .227.354h5.995z" />{props.children}</SvgRoot>;
});
export default IconBellNarrowSlash;
