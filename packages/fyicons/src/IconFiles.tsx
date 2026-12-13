import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFiles = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFiles(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="files"><path fill="currentColor" d="M11.086 1a1.5 1.5 0 0 1 1.06.44l1.414 1.414a1.5 1.5 0 0 1 .44 1.06V10a2 2 0 0 1-2 2h-2v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V3a2 2 0 0 1 2-2zM4 5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V6.914a.5.5 0 0 0-.146-.353L7.439 5.146A.5.5 0 0 0 7.086 5zm4-3a1 1 0 0 0-1 1v1h.086a1.5 1.5 0 0 1 1.06.44l1.415 1.414A1.5 1.5 0 0 1 10 6.914V11h2a1 1 0 0 0 1-1V3.914a.5.5 0 0 0-.146-.353L11.44 2.146A.5.5 0 0 0 11.086 2z" /><path fill="currentColor" d="M11.75 4h1.75v-.5l-2-2H11v1.75c0 .414.336.75.75.75m-4 3H9.5v-.5l-2-2H7v1.75c0 .414.336.75.75.75" />{props.children}</SvgRoot>;
});
export default IconFiles;
