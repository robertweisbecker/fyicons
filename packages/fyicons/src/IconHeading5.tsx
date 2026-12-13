import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconHeading5 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconHeading5(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="heading-5"><path fill="currentColor" d="M13.5 9a.5.5 0 0 1 0 1h-2.236l-.162 1.078A6 6 0 0 1 12 11h.054c1.149.007 2.017.984 1.984 2.098a2.06 2.06 0 0 1-1.728 1.971l-.045.008a2.12 2.12 0 0 1-2.092-.897l-.086-.128a.5.5 0 0 1 .826-.563l.087.127c.244.359.675.545 1.104.475l.045-.008c.501-.082.874-.508.89-1.016.016-.587-.439-1.064-.991-1.067H12c-.33 0-.67.049-.935.1a6 6 0 0 0-.399.093l-.02.006-.005.001-.635-.553.333-2.221.021-.09A.5.5 0 0 1 10.833 9zm-8-7a.5.5 0 0 1 0 1H5v3h5V3h-.5a.5.5 0 0 1 0-1h2a.5.5 0 0 1 0 1H11v4.5a.5.5 0 0 1-1 0V7H5v4h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H4V3h-.5a.5.5 0 0 1 0-1z" />{props.children}</SvgRoot>;
});
export default IconHeading5;
