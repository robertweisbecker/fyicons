import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFileSearch = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFileSearch(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="file-search"><path fill="currentColor" d="M12 9a3 3 0 0 1 2.443 4.736l1.41 1.41a.5.5 0 1 1-.707.707l-1.41-1.41A3 3 0 1 1 12 9M8.836 1a1.5 1.5 0 0 1 1.06.44l2.664 2.664a1.5 1.5 0 0 1 .44 1.06V7.5a.5.5 0 0 1-1 0V5.164A.5.5 0 0 0 11.97 5H10.5A1.5 1.5 0 0 1 9 3.5V2.03A.5.5 0 0 0 8.836 2H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2.5a.5.5 0 0 1 0 1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />{props.children}</SvgRoot>;
});
export default IconFileSearch;
