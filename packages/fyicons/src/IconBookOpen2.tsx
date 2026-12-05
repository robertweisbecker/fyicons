import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconBookOpen2 = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconBookOpen2(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="book-open-2"><path fill="currentColor" d="M13.127 1.991c.515.045.873.492.873.975v8.23c0 .537-.418.952-.915 1.008-1.666.188-2.837.841-3.59 1.44-.377.301-.65.59-.826.799a4 4 0 0 0-.191.245l-.035.046c-.04.08-.1.151-.18.202a.5.5 0 0 1-.689-.163l-.008-.013-.044-.063a4 4 0 0 0-.19-.245 6 6 0 0 0-.827-.798c-.753-.6-1.924-1.252-3.59-1.44A1.024 1.024 0 0 1 2 11.205v-8.23c0-.482.358-.93.873-.974l.106-.004c1.705.035 3.067.814 3.986 1.558.442.357.788.713 1.03.987a9 9 0 0 1 1.04-.997c.919-.743 2.281-1.523 3.986-1.558zM3 11.204l.003.004a.04.04 0 0 0 .024.012c1.882.212 3.226.955 4.1 1.652q.204.163.373.319V5.509a7.7 7.7 0 0 0-1.164-1.177C5.525 3.676 4.386 3.04 3 3zM13 2.99c-1.386.04-2.525.677-3.336 1.333A7.7 7.7 0 0 0 8.5 5.5v7.682q.17-.156.372-.319c.875-.697 2.219-1.44 4.1-1.652a.04.04 0 0 0 .025-.012l.003-.004z" />{props.children}</SvgRoot>;
});
export default IconBookOpen2;
