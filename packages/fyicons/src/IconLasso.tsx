import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconLasso = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconLasso(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="lasso"><path stroke="currentColor" strokeLinecap="round" d="M9.5 14.5c2.516-.418 4.267-3.233 2.75-4.75-1.064-1.064-3.194-.816-4.25 0-1.832 1.416.159 4.09 2.5 1.75" /><path fill="currentColor" d="m12.238 9.074-.426.262.524.852.426-.262L12.5 9.5zM14.5 5.25l.493-.082zM7 1.75l-.1-.49zM1.5 7l.5.005zm3.892 4.988a.5.5 0 1 0 .216-.976L5.5 11.5zM12.5 9.5l.262.426.002-.001.003-.002.035-.023.09-.061a5.7 5.7 0 0 0 1.174-1.13c.615-.795 1.185-1.995.927-3.541l-.493.082-.493.082c.199 1.193-.231 2.118-.731 2.764a4.7 4.7 0 0 1-.96.925l-.08.054h.001zm2-4.25.493-.082c-.238-1.428-1.3-2.61-2.749-3.325-1.454-.718-3.34-.99-5.343-.583l.1.49.099.49c1.8-.366 3.46-.113 4.702.5 1.249.616 2.034 1.569 2.205 2.592zM7 1.75l-.1-.49C3.307 1.99 1.027 4.584 1 6.995L1.5 7l.5.005c.02-1.801 1.818-4.1 5.1-4.765zM1.5 7 1 6.995C.972 9.48 2.88 11.43 5.392 11.988L5.5 11.5l.108-.488c-2.162-.48-3.63-2.1-3.608-4.007z" />{props.children}</SvgRoot>;
});
export default IconLasso;
