import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPinSlash = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPinSlash(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pin-slash"><path fill="currentColor" d="M8.564 2.135a2 2 0 0 1 3.035-.243l2.51 2.51a2 2 0 0 1-.243 3.035L11 9.505v1.374c0 .53-.212 1.039-.586 1.414l-.207.207a1 1 0 0 1-1.415 0L7 10.707l-2.56 2.56A2.5 2.5 0 0 1 2.672 14H2v-.672a2.5 2.5 0 0 1 .733-1.767L5.293 9 3.5 7.207a1 1 0 0 1 0-1.414l.208-.207A2 2 0 0 1 5.122 5h1.373zM3.44 12.268a1.5 1.5 0 0 0-.39.681 1.5 1.5 0 0 0 .683-.389L6.293 10 6 9.707zm7.452-9.67a1 1 0 0 0-1.517.123l-2.22 3.072L7.007 6H5.122c-.265 0-.52.106-.707.293l-.207.207L9.5 11.793l.208-.207c.187-.187.292-.442.293-.707V8.994l.207-.15 3.072-2.218a1 1 0 0 0 .122-1.518z" /><path stroke="currentColor" strokeLinecap="round" d="m1.5 1.5 13 13" />{props.children}</SvgRoot>;
});
export default IconPinSlash;
