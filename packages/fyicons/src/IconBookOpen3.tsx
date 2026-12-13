import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookOpen3 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookOpen3(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-open-3"><path fill="currentColor" d="M2.158 2.862a4.25 4.25 0 0 1 5.184 0l.657.506.507-.389a4.5 4.5 0 0 1 5.488 0l.81.624A.5.5 0 0 1 15 4v9.5a.5.5 0 0 1-.757.428l-1.367-.817a3.17 3.17 0 0 0-3.252 0l-1.367.817a.5.5 0 0 1-.514 0l-1.367-.817a3.17 3.17 0 0 0-3.252 0l-1.367.817A.501.501 0 0 1 1 13.5V4c0-.155.072-.302.195-.397zm4.573.793a3.25 3.25 0 0 0-3.962 0L2 4.245v8.373l.61-.365a4.17 4.17 0 0 1 4.28 0l.61.365V4.246zm6.653.117a3.5 3.5 0 0 0-4.268 0l-.616.474v8.372l.61-.365a4.17 4.17 0 0 1 4.28 0l.61.365V4.246z" />{props.children}</SvgRoot>;
});
export default IconBookOpen3;
