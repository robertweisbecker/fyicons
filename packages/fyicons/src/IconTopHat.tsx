import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconTopHat = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconTopHat(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="top-hat"><path fill="currentColor" d="M8 2c1.085 0 1.99.117 2.627.234a11 11 0 0 1 .949.22l.054.016.016.005h.005v.002h.002l.074.03a.5.5 0 0 1 .272.445V8.49l.002.01-.002.009v3.143q.376-.069.693-.14c.537-.12.947-.242 1.219-.331q.204-.067.304-.106l.073-.028.015-.007h.003a.5.5 0 0 1 .478.872l-.09.049h-.003l-.007.004-.025.01q-.033.014-.092.036a8 8 0 0 1-.345.12c-.3.1-.74.228-1.31.356C11.77 12.745 10.109 13 8 13s-3.77-.255-4.91-.513c-.57-.128-1.01-.257-1.311-.355a8 8 0 0 1-.437-.156l-.025-.011-.007-.003-.003-.001a.5.5 0 0 1 .388-.922l.003.001.015.007.073.028q.1.038.304.106c.272.089.682.21 1.22.332q.315.07.69.14v-8.7a.5.5 0 0 1 .346-.476h.001l.001-.001.005-.001.016-.005.054-.017q.071-.021.202-.056c.175-.045.428-.104.747-.163A14.6 14.6 0 0 1 8 2m-3 9.809c.85.111 1.856.191 3 .191 1.145 0 2.148-.08 3-.191V9H5zM8 3c-1.015 0-1.859.11-2.447.218-.223.041-.41.083-.553.118V8h6V3.336q-.217-.054-.554-.118A13.6 13.6 0 0 0 8 3" />{props.children}</SvgRoot>;
});
export default IconTopHat;
