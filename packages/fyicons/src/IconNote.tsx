import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconNote = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconNote(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="note"><path fill="currentColor" d="M12.5 1a.5.5 0 0 1 .5.5v8.068c0 .73-.29 1.43-.806 1.945l-2.681 2.681A2.75 2.75 0 0 1 7.568 15H4.5A1.5 1.5 0 0 1 3 13.5v-12a.5.5 0 0 1 .5-.5zM4 13.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-2.75a.75.75 0 0 1 .75-.75h2.75a.5.5 0 0 0 .5-.5V2H4zM9 11v2.293L11.293 11zm.1-3.8a.5.5 0 0 1 .8.6l-.2.266a1.52 1.52 0 0 1-1.993.397.52.52 0 0 0-.72.193l-.051.09a.5.5 0 1 1-.872-.491l.05-.089a1.52 1.52 0 0 1 2.103-.563.52.52 0 0 0 .682-.136zM10.5 4a.5.5 0 0 1 0 1h-.448a1.85 1.85 0 0 0-.822.194l-.976.489a1.32 1.32 0 0 1-1.526-.248.32.32 0 0 0-.456 0l-.418.419a.5.5 0 1 1-.708-.708l.42-.418a1.32 1.32 0 0 1 1.869 0 .32.32 0 0 0 .372.06l.976-.488c.394-.197.828-.3 1.269-.3z" />{props.children}</SvgRoot>;
});
export default IconNote;
