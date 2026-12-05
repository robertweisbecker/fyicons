import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconFontSerif = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconFontSerif(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="font-serif"><path fill="currentColor" d="M11.88 6.152A2.5 2.5 0 0 1 15 8.575v1.805l-.001.022v1.558c0 .047.047.08.092.066a.5.5 0 0 1 .316.95 1.07 1.07 0 0 1-1.37-.736 3.35 3.35 0 0 1-2.121.76h-.039c-1.285 0-2.212-1.222-1.903-2.455a1.99 1.99 0 0 1 1.983-1.51l.562.015c.5.015.998-.044 1.48-.172v-.303a1.5 1.5 0 0 0-1.871-1.453l-.174.044a1.5 1.5 0 0 0-.938.72l-.08.145a.5.5 0 0 1-.873-.49l.08-.143c.335-.597.9-1.032 1.564-1.201zM4.297 3.464c.226-.613 1.053-.652 1.354-.116l.054.116L8.85 12H9a.5.5 0 0 1 0 1H7.5a.5.5 0 0 1 0-1h.283l-.74-2.006Q7.024 9.998 7 10H3l-.045-.005L2.215 12H2.5a.5.5 0 1 1 0 1H1a.5.5 0 0 1 0-1h.151zM14 9.906c-.495.11-1.002.16-1.51.144l-.561-.016a.994.994 0 0 0-.985.753.974.974 0 0 0 .934 1.213h.039a2.35 2.35 0 0 0 1.804-.845 1.2 1.2 0 0 0 .279-.754zM3.322 9h3.356L5 4.445z" />{props.children}</SvgRoot>;
});
export default IconFontSerif;
