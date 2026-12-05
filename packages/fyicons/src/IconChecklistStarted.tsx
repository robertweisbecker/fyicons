import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconChecklistStarted = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconChecklistStarted(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="checklist-started"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M7.5 4.5h6m-6 7h6" /><path fill="currentColor" d="M4.108 13.296c.16.278.034.64-.284.682a2.5 2.5 0 0 1-.64.001c-.32-.042-.446-.405-.285-.684.119-.206.364-.296.602-.296.24 0 .487.09.607.297m-2.465-1.421c.24 0 .441.17.561.377s.163.463.043.67c-.16.279-.537.35-.732.094a2.5 2.5 0 0 1-.32-.555c-.123-.297.127-.587.448-.587m3.715 0c.322 0 .572.29.448.586a2.5 2.5 0 0 1-.317.551c-.195.257-.572.185-.733-.094-.119-.206-.077-.46.042-.666.12-.207.322-.378.56-.378m-3.11-1.801c.12.208.077.464-.043.672-.12.207-.323.378-.562.378-.322 0-.57-.29-.448-.586q.127-.302.321-.557c.195-.256.571-.185.732.093m2.507.005c.161-.279.538-.35.733-.094q.194.254.318.553c.124.297-.126.586-.448.586-.238 0-.44-.17-.56-.377-.12-.206-.162-.461-.043-.668m-1.254-1.08q.162 0 .32.022c.319.042.445.404.285.682-.12.208-.366.297-.605.297-.238 0-.482-.09-.6-.295-.162-.28-.036-.643.284-.685Q3.34 9 3.5 9" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m5.501 2.5-2.25 4-1.75-2" />{props.children}</SvgRoot>;
});
export default IconChecklistStarted;
