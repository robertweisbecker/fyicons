import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconPopcorn = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconPopcorn(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="popcorn"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.5 5.667c0-1.166-.895-2.111-2-2.111q-.24.001-.462.058C9.585 2.941 8.842 2.5 8 2.5s-1.586.44-2.04 1.114a2 2 0 0 0-.46-.058c-1.105 0-2 .945-2 2.11" /><path fill="currentColor" d="m13.5 5.75.49.095a.5.5 0 0 0-.611-.58zm-11 0 .121-.485a.5.5 0 0 0-.612.58zm8 .75-.186.464.15.06.157-.039zM8 5.5l.186-.464a.5.5 0 0 0-.372 0zm-2.5 1-.121.485.157.04.15-.06zm6.657 6.19.49.095zM13.5 5.75l-.49-.095-1.344 6.94.49.095.492.095 1.343-6.94zm-2.325 7.75V13h-6.35v1h6.35zm-7.332-.81.491-.095-1.343-6.94-.491.095-.49.095 1.342 6.94zM13.5 5.75l-.121-.485-3 .75.121.485.121.485 3-.75zm-3 .75.186-.464-2.5-1L8 5.5l-.186.464 2.5 1zM8 5.5l-.186-.464-2.5 1L5.5 6.5l.186.464 2.5-1zm-2.5 1 .121-.485-3-.75-.121.485-.121.485 3 .75zm-.675 7V13a.5.5 0 0 1-.49-.405l-.492.095-.49.095A1.5 1.5 0 0 0 4.824 14zm7.332-.81-.491-.095a.5.5 0 0 1-.491.405v1a1.5 1.5 0 0 0 1.473-1.215z" /><path stroke="currentColor" d="m10.5 6.5-1 7m-4-7 1 7" />{props.children}</SvgRoot>;
});
export default IconPopcorn;
