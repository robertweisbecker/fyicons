import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShootingStar = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShootingStar(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shooting-star"><path stroke="currentColor" strokeLinejoin="round" d="M5.212 7.777 2.696 7.48a.1.1 0 0 0-.098.15l1.295 2.18a.1.1 0 0 1 .005.093l-1.06 2.301a.1.1 0 0 0 .113.14l2.471-.559a.1.1 0 0 1 .09.024l1.862 1.72a.1.1 0 0 0 .167-.065l.233-2.523a.1.1 0 0 1 .05-.078l2.21-1.239a.1.1 0 0 0-.009-.179l-2.327-1a.1.1 0 0 1-.06-.073l-.494-2.485a.1.1 0 0 0-.173-.047L5.299 7.744a.1.1 0 0 1-.087.033Z" /><path fill="currentColor" d="M6.563 1.098c1.138.078 2.227.43 3.226.931a10.9 10.9 0 0 1 2.919 2.16c.794.828 1.473 1.79 1.918 2.89.366.916.579 1.951.395 3.016-.149.904-.665 1.806-1.437 2.37a4.3 4.3 0 0 1-1.545.716 5.6 5.6 0 0 1-1.285.158.73.73 0 0 1-.529-.216.76.76 0 0 1 .006-1.074.73.73 0 0 1 .531-.21c.324.008.644-.016.948-.08.386-.08.745-.222 1.048-.431.497-.338.834-.861.966-1.483.158-.727.043-1.553-.236-2.329-.337-.934-.9-1.812-1.585-2.58a9.8 9.8 0 0 0-2.567-2.048c-.885-.487-1.856-.836-2.844-.94-.81-.084-1.644.007-2.334.374a2.7 2.7 0 0 0-.812.656c-.21.254-.37.55-.477.87a.337.337 0 0 1-.417.215.336.336 0 0 1-.223-.413c.115-.396.304-.778.56-1.112.27-.355.616-.653 1-.875.852-.494 1.842-.626 2.774-.565" />{props.children}</SvgRoot>;
});
export default IconShootingStar;
