import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconShark = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconShark(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="shark"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14.5 6.5c-1-1.5-2-2-2-2l1-3c-3.5 0-5 2-5 2" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M12.5 12.5c-1.194.624-2.4-.75-4 1l2.4 1 .8 1 .143-.178a3 3 0 0 0 .657-1.874z" /><path fill="currentColor" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="m8.5 9.5-1 2a2.5 2.5 0 0 1-1-2z" /><path fill="currentColor" d="M3.084 8.973a.5.5 0 0 0 .832.554L3.5 9.25zM9 7h.5V6H9zM3.5 9.25l.416.277C4.823 8.167 6.666 7 9 7V6C6.334 6 4.177 7.333 3.084 8.973z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M8.5 3.5c-6 0-8 4-8 4s1 2 5 2c.905 0 2.285-.102 3.5 0 .8.067 1.527.255 2 .5 1.551.803 1.5 2.5 1.5 2.5 1.658-.764 2-2 2-3V7.75" /><path fill="currentColor" fillRule="evenodd" d="M4.165 6.495a.665.665 0 1 1-1.33 0 .665.665 0 0 1 1.33 0" clipRule="evenodd" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M9.5 6.5h6l-2 2 1 1" />{props.children}</SvgRoot>;
});
export default IconShark;
