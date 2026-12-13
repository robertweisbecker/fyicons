import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBeer = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBeer(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="beer"><path stroke="currentColor" strokeLinejoin="round" d="M9.5 2.5c.62 0 1.172.282 1.538.725a.88.88 0 0 0 .774.287Q11.904 3.5 12 3.5a1.5 1.5 0 0 1 1.43 1.954c-.132.414-.067 1.229.037 1.65a1.126 1.126 0 1 1-2.16-.084c.084-.251-.016-.672-.225-.835a.41.41 0 0 0-.478-.02 1.994 1.994 0 0 1-2.673-.426.59.59 0 0 0-.45-.239H5a.5.5 0 0 1-.5-.5 1.5 1.5 0 0 1 .817-1.335.8.8 0 0 0 .348-.348 1.5 1.5 0 0 1 2.08-.618.87.87 0 0 0 .824.032c.278-.147.595-.231.931-.231Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 8.5v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2m-2 2h-1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1m3-2v2m2-2v2" />{props.children}</SvgRoot>;
});
export default IconBeer;
