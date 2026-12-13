import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconScales = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconScales(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="scales"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 5.5v6.75" /><rect width={3} height={3} x={6.5} y={2.5} stroke="currentColor" rx={1.5} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 12.5h-5" /><path fill="currentColor" d="M1.32 8c-.162 0-.277.151-.215.302C1.335 8.86 1.99 10 3.5 10s2.165-1.14 2.395-1.698C5.957 8.152 5.842 8 5.68 8zm9 0c-.162 0-.277.151-.215.302.23.559.885 1.698 2.395 1.698s2.165-1.14 2.395-1.698c.062-.15-.053-.302-.215-.302z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 8.5v-4m-9 4v-4m11-1a3.13 3.13 0 0 1-3.45.664L9.5 3.5m-8.068 0a3.28 3.28 0 0 0 3.562.645L6.5 3.5" />{props.children}</SvgRoot>;
});
export default IconScales;
