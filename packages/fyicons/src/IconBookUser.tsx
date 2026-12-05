import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookUser = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookUser(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-user"><path fill="currentColor" d="M12 1a1 1 0 0 1 1 1v9.5l-.003.023a.5.5 0 0 1-.013.095q-.007.027-.016.05-.005.018-.012.034l-.031.058-.013.021a.5.5 0 0 1-.057.07l-.018.015-.049.041-.035.022-.03.018a1.177 1.177 0 0 0 0 2.106l.03.017.035.022.049.04q.008.008.017.014l.005.006q.03.03.053.065l.013.022.031.058q.007.016.012.033.01.026.016.05a.4.4 0 0 1 .013.097L13 14.5l-.002.014-.005.053-.007.043v.005l-.013.043a.5.5 0 0 1-.347.323l-.033.01A.5.5 0 0 1 12.5 15H5a2 2 0 0 1-2-2V3.5A2.5 2.5 0 0 1 5.5 1zM5 12a1 1 0 1 0 0 2h6.313a2.21 2.21 0 0 1 0-2zm.5-10A1.5 1.5 0 0 0 4 3.5v7.77A2 2 0 0 1 5 11h7V2z" /><path fill="currentColor" d="M8.5 7a1.5 1.5 0 1 0-.001-3 1.5 1.5 0 0 0 0 3m-2.093 3c-.33 0-.555-.312-.388-.596C6.364 8.814 7.096 8 8.501 8c1.402 0 2.133.814 2.479 1.404.167.284-.058.596-.388.596z" />{props.children}</SvgRoot>;
});
export default IconBookUser;
