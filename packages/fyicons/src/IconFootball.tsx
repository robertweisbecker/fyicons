import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFootball = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFootball(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="football"><path stroke="currentColor" strokeLinejoin="round" d="M12.17 12.17c-2.398 2.399-7.05 2.401-9.253 2.249-.384-.027-.577-.04-.772-.15a1.1 1.1 0 0 1-.401-.414c-.103-.199-.11-.39-.124-.774-.078-2.15.077-6.619 2.46-9.001 2.382-2.383 6.852-2.538 9.002-2.46.382.014.574.021.773.124.155.08.33.249.415.401.109.195.122.388.148.772.153 2.203.15 6.856-2.248 9.254Z" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14 5.5A4.26 4.26 0 0 1 10.5 2M2 10.5A4.26 4.26 0 0 1 5.5 14m5-7.5-1-1m-1 3-1-1m-1 3-1-1" />{props.children}</SvgRoot>;
});
export default IconFootball;
