import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTable = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTable(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="table"><rect width={13} height={9} x={1.5} y={3.5} stroke="currentColor" rx={1.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.5 3.5v9m-4-6h13m-13 3h13" />{props.children}</SvgRoot>;
});
export default IconTable;
