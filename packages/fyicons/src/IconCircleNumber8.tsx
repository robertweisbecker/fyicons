import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconCircleNumber8 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconCircleNumber8(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="circle-number-8"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m.008 3c.525.002 1.009.168 1.367.49.364.325.57.787.57 1.306 0 .395-.174.794-.437 1.1.364.266.662.7.662 1.354 0 .591-.265 1.07-.688 1.388-.408.307-.94.447-1.482.447l-.203-.007c-.47-.031-.922-.172-1.28-.44A1.69 1.69 0 0 1 5.83 9.25c0-.656.3-1.089.666-1.354-.263-.306-.436-.706-.436-1.1 0-.52.206-.98.57-1.307.358-.32.84-.487 1.366-.489zm-.352 3.506c-.124.013-.315.05-.482.14-.19.101-.344.261-.344.604 0 .265.107.453.288.589.195.146.499.246.882.246s.687-.1.882-.246a.7.7 0 0 0 .288-.589c0-.344-.155-.503-.343-.604A1.4 1.4 0 0 0 8.25 8.5h-.495zM8.002 6c-.319 0-.554.1-.704.234a.73.73 0 0 0-.238.562c0 .12.064.306.208.466.12.133.267.216.42.234l.067.004h.495l.066-.004a.68.68 0 0 0 .421-.234.76.76 0 0 0 .208-.466.73.73 0 0 0-.238-.562C8.557 6.1 8.321 6 8.002 6" />{props.children}</SvgRoot>;
});
export default IconCircleNumber8;
