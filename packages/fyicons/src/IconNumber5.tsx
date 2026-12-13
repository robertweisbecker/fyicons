import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNumber5 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNumber5(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="number-5"><path fill="currentColor" d="M11 3a.5.5 0 0 0 0-1zm-5.312-.5V2a.5.5 0 0 0-.49.396zm-1.15 5.435-.49-.104.878.419zM11.5 10l-.5.006zm-6.51 1.286a.5.5 0 0 0-.905.428l.453-.214zM8 13.584l-.01-.5zM11 2.5V2H5.688v1H11zm-5.312 0-.49-.104-1.15 5.435.49.104.489.103 1.15-5.434zm-1.15 5.435.387.316.034-.038q.043-.048.136-.136c.125-.116.317-.275.575-.435A4.36 4.36 0 0 1 8 7V6a5.36 5.36 0 0 0-2.857.793c-.32.198-.563.398-.728.551a4 4 0 0 0-.263.272l-.001.002-.001.001zM8 13.584l-.01-.5c-1.384.027-2.479-.694-3-1.798l-.452.214-.453.214c.693 1.465 2.153 2.404 3.925 2.37zM11.5 10l-.5.006c.02 1.664-1.455 3.048-3.01 3.078l.01.5.01.5c2.067-.04 4.017-1.841 3.99-4.09zM8 6.5V7c1.017 0 1.747.346 2.229.865.488.526.76 1.274.771 2.14l.5-.005.5-.006c-.013-1.066-.35-2.068-1.038-2.809C10.27 6.438 9.261 6 8 6z" />{props.children}</SvgRoot>;
});
export default IconNumber5;
