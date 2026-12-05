import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserCard = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserCard(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-card"><rect width={13} height={9} x={1.5} y={3.5} stroke="currentColor" rx={1.5} /><path fill="currentColor" d="M5.5 8a1.5 1.5 0 1 0-.001-3 1.5 1.5 0 0 0 0 3m-2.093 3c-.33 0-.555-.312-.388-.596C3.364 9.814 4.096 9 5.501 9c1.402 0 2.133.814 2.479 1.404.167.284-.058.596-.388.596z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 7.5h3m-2 2h2m-2-4h2" />{props.children}</SvgRoot>;
});
export default IconUserCard;
