import * as React from 'react';
import type { IconProps } from './types';
import SvgRoot, { useIdPrefix } from './base';
const IconEmojiLaughing = /* @__PURE__ */React.forwardRef<SVGSVGElement, IconProps>(function IconEmojiLaughing(props, ref) {
  const idPrefix = useIdPrefix();
  return <SvgRoot fill="none" viewBox="0 0 16 16" {...props} ref={ref} idPrefix={idPrefix} iconName="emoji-laughing"><path fill="currentColor" d="M11.66 7.958c-.922-.161-1.565-.501-2.43-1.23a.244.244 0 0 1 0-.374c.783-.654 1.516-1.145 2.642-1.277.226-.027.336.243.169.397l-.969.894a.25.25 0 0 0-.01.357l.798.837c.159.167.027.436-.2.396m-7.299 0c.923-.161 1.565-.501 2.431-1.23a.244.244 0 0 0-.001-.374C6.008 5.7 5.275 5.209 4.149 5.077c-.226-.027-.336.243-.168.397l.968.894a.25.25 0 0 1 .011.357l-.798.837c-.16.167-.028.436.2.396m.178 1.655c-.141-.369.248-.67.621-.542.92.317 1.905.49 2.932.49a9 9 0 0 0 2.786-.442c.376-.123.76.185.612.552-.564 1.403-1.903 2.39-3.465 2.39-1.583-.001-2.936-1.014-3.486-2.448" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12.607 12.637a6.5 6.5 0 0 1-9.192 0m-1.841-3.69a6.5 6.5 0 1 1 12.892-.145" /><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="m12.5 8.5 2.205.735a1.162 1.162 0 1 1-1.47 1.47zm-9 0-2.205.735a1.162 1.162 0 1 0 1.47 1.47z" />{props.children}</SvgRoot>;
});
export default IconEmojiLaughing;
