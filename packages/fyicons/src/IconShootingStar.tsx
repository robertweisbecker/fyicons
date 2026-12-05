import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShootingStar = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShootingStar(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shooting-star"><path stroke="currentColor" strokeLinejoin="round" d="M5.212 7.777 2.696 7.48a.1.1 0 0 0-.098.15l1.295 2.18a.1.1 0 0 1 .005.093l-1.06 2.301a.1.1 0 0 0 .113.14l2.471-.56a.1.1 0 0 1 .09.025l1.862 1.72a.1.1 0 0 0 .167-.065l.233-2.523a.1.1 0 0 1 .05-.078l2.21-1.239a.1.1 0 0 0-.009-.179l-2.327-1a.1.1 0 0 1-.06-.073l-.494-2.485a.1.1 0 0 0-.173-.047L5.299 7.744a.1.1 0 0 1-.087.033Z" /><path fill="currentColor" d="M6.701 1.231c1.065-.265 2.194-.199 3.235.116a7.25 7.25 0 0 1 2.947 1.749 6.94 6.94 0 0 1 1.796 2.896c.318 1.026.376 2.168.062 3.244a4.96 4.96 0 0 1-1.797 2.595 5.3 5.3 0 0 1-1.765.857 6 6 0 0 1-1.336.208l-.75.035-.037-1.53.75-.005c.342 0 .682-.036 1.011-.112.475-.11.926-.302 1.324-.573a3.62 3.62 0 0 0 1.397-1.849c.271-.799.275-1.7.049-2.554-.243-.925-.746-1.795-1.419-2.508a6.3 6.3 0 0 0-2.499-1.63c-.897-.312-1.876-.41-2.804-.22A4.17 4.17 0 0 0 4.613 3.2c-.34.37-.608.809-.789 1.284a4.4 4.4 0 0 0-.258 1.087l-.025.243-.488-.04.015-.246a5 5 0 0 1 .238-1.227 4.6 4.6 0 0 1 .841-1.509c.651-.778 1.572-1.32 2.554-1.56" />{props.children}</SvgRoot>;
});
export default IconShootingStar;
