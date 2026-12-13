import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconJackOLantern = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconJackOLantern(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="jack-o-lantern"><path stroke="currentColor" strokeLinejoin="round" d="M8 4.5s1.63-.978 2.786-1C14.054 3.438 14.5 7.077 14.5 10c0 3.628-4.279 4.5-7 4.5-2.54 0-6-1.352-6-4.5 0-2.923.446-6.562 3.714-6.5C6.37 3.522 8 4.5 8 4.5Z" /><path fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.493 8.538c.507 0 1-.536 1-.536l-1-1.464-1 1.464s.492.536 1 .536m-5 0c.507 0 1-.536 1-.536l-1-1.464-1 1.464s.492.536 1 .536" /><path fill="currentColor" d="M5 11h1v-1h3v1h1v-1h1.5c.276 0 .504.228.428.493C11.55 11.812 9.738 13 8 13v-1H7v.875c-1.382-.338-2.624-1.317-2.93-2.382-.075-.265.153-.493.43-.493H5z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.75 4.25 6.5 1.5h2" />{props.children}</SvgRoot>;
});
export default IconJackOLantern;
