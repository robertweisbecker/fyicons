import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookOpen3 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookOpen3(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-open-3"><path fill="currentColor" d="M2.39 3.423a4.25 4.25 0 0 1 5.62-.086 4.5 4.5 0 0 1 5.767.239l.059.054A.5.5 0 0 1 14 4v9.5a.5.5 0 0 1-.79.408l-.136-.097a3.17 3.17 0 0 0-4.142.424l-.567.606a.5.5 0 0 1-.73 0l-.567-.606a3.17 3.17 0 0 0-4.142-.424l-.137.097A.5.5 0 0 1 2 13.5V4a.5.5 0 0 1 .164-.37zm5.047.74a3.25 3.25 0 0 0-4.374 0L3 4.22v8.396a4.17 4.17 0 0 1 4.5.646V4.22zM13 4.224a3.5 3.5 0 0 0-4.5 0v9.039a4.17 4.17 0 0 1 4.5-.647z" />{props.children}</SvgRoot>;
});
export default IconBookOpen3;
