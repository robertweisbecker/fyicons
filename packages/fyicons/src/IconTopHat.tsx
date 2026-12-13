import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTopHat = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTopHat(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="top-hat"><path fill="currentColor" d="M8 2c1.085 0 1.99.117 2.627.234a11 11 0 0 1 .949.22l.054.016.016.005h.005v.002h.002l.074.03a.5.5 0 0 1 .272.445v8.7q.376-.069.693-.14c.537-.12.947-.242 1.219-.331q.204-.067.304-.106l.073-.028.015-.007h.003a.5.5 0 0 1 .478.872l-.09.049h-.003l-.007.004-.025.01q-.033.014-.092.036a8 8 0 0 1-.345.12c-.3.1-.74.228-1.31.356-1.047.236-2.532.467-4.398.504Q8.27 13 8.004 13H8v-.001V13q-.27 0-.517-.009c-1.864-.037-3.348-.268-4.394-.504-.57-.128-1.01-.257-1.31-.355a8 8 0 0 1-.437-.156l-.025-.011-.007-.003-.003-.001a.5.5 0 0 1 .388-.922l.003.001.015.007.073.028q.1.038.304.106c.272.089.682.21 1.22.332q.315.07.69.14v-8.7a.5.5 0 0 1 .346-.476h.001l.001-.001.005-.001.016-.005.054-.017q.071-.021.202-.056c.175-.045.428-.104.747-.163A14.6 14.6 0 0 1 8 2m0 1c-1.015 0-1.859.11-2.447.218-.223.041-.41.083-.553.118v8.314c.107.033.246.073.42.112.455.1 1.147.205 2.117.231q.227.005.463.006c1.216 0 2.055-.12 2.579-.237a5 5 0 0 0 .42-.112V3.336a10 10 0 0 0-.553-.118A13.6 13.6 0 0 0 8 3" /><path stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" d="M4.5 8.5h7" />{props.children}</SvgRoot>;
});
export default IconTopHat;
