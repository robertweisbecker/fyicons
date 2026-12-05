import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconUserBot = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconUserBot(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="user-bot"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.755V4A1.5 1.5 0 0 1 6 2.5h4A1.5 1.5 0 0 1 11.5 4v.755a.6.6 0 0 0 .173.418c.502.502.656 1.254.393 1.913l-.105.261A1.83 1.83 0 0 1 10.258 8.5H5.743c-.75 0-1.425-.457-1.703-1.153l-.105-.261a1.77 1.77 0 0 1 .393-1.913.6.6 0 0 0 .173-.418M6.5 4.5v1m3-1v1M8 1.5v2" /><rect width={2} height={2} x={7} fill="currentColor" rx={1} /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M4.11 11.672c-.548.398-.968.873-1.242 1.39-.388.73.304 1.438 1.132 1.438h8c.828 0 1.52-.707 1.132-1.439-.274-.516-.694-.99-1.243-1.39C10.858 10.922 9.46 10.5 8 10.5s-2.858.421-3.89 1.172" />{props.children}</SvgRoot>;
});
export default IconUserBot;
