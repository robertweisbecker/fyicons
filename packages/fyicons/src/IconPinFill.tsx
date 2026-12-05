import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPinFill = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPinFill(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="pin-fill"><path fill="currentColor" d="m6 11-2.414 2.414A2 2 0 0 1 2.172 14H2v-.172a2 2 0 0 1 .586-1.414L5 10zm2.563-8.865a2 2 0 0 1 3.036-.243l2.51 2.51a2 2 0 0 1-.244 3.035L11 9.505v1.374c0 .53-.211 1.04-.586 1.414l-.207.207a1 1 0 0 1-1.338.068l-.076-.068L3.5 7.207a1 1 0 0 1 0-1.414l.207-.207A2 2 0 0 1 5.121 5h1.373z" />{props.children}</SvgRoot>;
});
export default IconPinFill;
