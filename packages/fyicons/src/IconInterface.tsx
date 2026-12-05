import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconInterface = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconInterface(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="interface"><path fill="currentColor" d="M6 2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm-.52 1.375a.44.44 0 0 0-.605.146L3.679 5.477l-.581-.748a.44.44 0 0 0-.696.542l.973 1.25a.44.44 0 0 0 .723-.042l1.527-2.5a.44.44 0 0 0-.146-.604M12.5 3a2.5 2.5 0 0 1 0 5h-2a2.5 2.5 0 0 1 0-5zm0 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-.9 6c.84 0 1.26 0 1.58.163.283.144.513.374.657.656.163.321.163.742.163 1.581v.2c0 .84 0 1.26-.163 1.58a1.5 1.5 0 0 1-.656.657C12.86 15 12.439 15 11.6 15H4.4c-.84 0-1.26 0-1.58-.163a1.5 1.5 0 0 1-.657-.656C2 13.86 2 13.439 2 12.6v-.2c0-.84 0-1.26.163-1.58.144-.283.374-.513.656-.657C3.14 10 3.561 10 4.4 10zm-6.1 2a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1z" />{props.children}</SvgRoot>;
});
export default IconInterface;
