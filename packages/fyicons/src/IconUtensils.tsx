import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUtensils = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUtensils(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="utensils"><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M2.5 5.5h4v1a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z" /><path fill="currentColor" d="M12.5 1.5c-1.9 0-3 3.153-3 5.5v2.5h3z" /><path fill="currentColor" d="M12.5 1.5h.5V1h-.5zm-3 8H9v.5h.5zm3 0v.5a.5.5 0 0 0 .5-.5zm0-8V1c-1.257 0-2.133 1.034-2.664 2.156C9.288 4.312 9 5.76 9 7h1c0-1.108.262-2.408.74-3.416C11.232 2.543 11.856 2 12.5 2zM9.5 7H9v2.5h1V7zm0 2.5v.5h3V9h-3zm3 0h.5v-8h-1v8z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 5.5v9m2-13v4m-2-4v4m-2-4v4m10-4v13" /><path stroke="currentColor" strokeLinecap="round" d="M12.5 11.5a2 2 0 0 0-2-2" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.5 3.5v1a1 1 0 0 1-2 0v-1m0 0v1a1 1 0 0 1-2 0v-1m3 4a1 1 0 0 0-1 1m-1-1a1 1 0 0 1 1 1" />{props.children}</SvgRoot>;
});
export default IconUtensils;
