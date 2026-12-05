import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconScales = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconScales(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="scales"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8 5.5v6.75" /><rect width={2} height={2} x={7} y={3.5} stroke="currentColor" rx={1} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M10.5 12.5h-5" /><path fill="currentColor" d="M1.32 7c-.162 0-.277.151-.215.302C1.335 7.86 1.99 9 3.5 9s2.165-1.14 2.395-1.698C5.957 7.152 5.842 7 5.68 7zm9 0c-.162 0-.277.151-.215.302C10.335 7.86 10.99 9 12.5 9s2.165-1.14 2.395-1.698c.062-.15-.053-.302-.215-.302z" /><path stroke="currentColor" strokeLinejoin="round" d="M12.5 7.5v-3m-9 3v-3" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 3.5a3.43 3.43 0 0 1-3.512.83l-1.949-.65a3.5 3.5 0 0 0-1.107-.18" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M1.432 3.5a3.58 3.58 0 0 0 3.624.804l1.838-.622A3.5 3.5 0 0 1 8 3.5" />{props.children}</SvgRoot>;
});
export default IconScales;
