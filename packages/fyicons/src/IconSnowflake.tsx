import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconSnowflake = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconSnowflake(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="snowflake"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.999 3.5v8.75m0-8.75-1.75-1.75m1.75 1.75 1.75-1.75m-1.75 10.5 1.75 2m-1.75-2-1.75 2m5.647-4-3.68-2.125-3.898-2.25m7.578 4.375 2.39-.64m-2.39.64.64 2.39M4.319 5.876l-2.607.516m2.607-.516L3.462 3.36" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m4.101 10.25 3.68-2.125 3.898-2.25M4.101 10.25l-.64 2.39m.64-2.39-2.39-.64m9.968-3.735.857-2.516m-.857 2.516 2.607.516" />{props.children}</SvgRoot>;
});
export default IconSnowflake;
