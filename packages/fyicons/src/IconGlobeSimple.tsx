import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconGlobeSimple = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconGlobeSimple(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="globe-simple"><path fill="currentColor" d="M8 1a7 7 0 0 1 6.988 7.394.5.5 0 0 1-.021.28 7 7 0 0 1-13.935 0 .5.5 0 0 1-.021-.28A7 7 0 0 1 8 1M6.015 9c.046 1.236.22 2.403.524 3.31.193.573.427 1.01.685 1.295.25.277.504.395.776.395s.527-.118.776-.395c.258-.285.492-.722.685-1.295.304-.907.478-2.074.524-3.31zm-3.93 0a6 6 0 0 0 3.967 4.675 6 6 0 0 1-.461-1.047c-.346-1.03-.53-2.31-.577-3.628zm8.901 0c-.047 1.317-.231 2.598-.577 3.628-.127.377-.28.732-.462 1.047A6 6 0 0 0 13.915 9zm-4.78-6.728A6 6 0 0 0 2 8h3.003v-.009c.028-1.66.268-3.34.714-4.624.138-.398.3-.77.49-1.095M8 2c-.194 0-.414.097-.657.383-.247.29-.48.733-.68 1.312-.4 1.152-.632 2.717-.66 4.305h3.994c-.028-1.588-.26-3.153-.66-4.305-.2-.579-.433-1.022-.68-1.312C8.414 2.097 8.194 2 8 2m1.793.272c.189.326.352.697.49 1.095.446 1.284.686 2.965.714 4.624V8H14c0-2.69-1.77-4.965-4.207-5.728" />{props.children}</SvgRoot>;
});
export default IconGlobeSimple;
