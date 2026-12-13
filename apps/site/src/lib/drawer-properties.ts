// Base UI registers these properties when the first drawer mounts. A
// registration recalculates the style of every element, and on the icons page
// that happened in the first tap on a tile. The root layout registers them in
// the head, before the page has its elements. Base UI then ignores its own
// registration. A test compares this list with the properties that Base UI
// registers.
export const drawerProperties = [
  {
    name: '--drawer-swipe-movement-x',
    syntax: '<length>',
    inherits: false,
    initialValue: '0px',
  },
  {
    name: '--drawer-swipe-movement-y',
    syntax: '<length>',
    inherits: false,
    initialValue: '0px',
  },
  {
    name: '--drawer-snap-point-offset',
    syntax: '<length>',
    inherits: false,
    initialValue: '0px',
  },
  {
    name: '--drawer-swipe-progress',
    syntax: '<number>',
    inherits: false,
    initialValue: '0',
  },
  {
    name: '--drawer-swipe-strength',
    syntax: '<number>',
    inherits: false,
    initialValue: '1',
  },
] satisfies PropertyDefinition[];

// Each property has its own `try`, because a registered name throws.
export const drawerPropertiesScript = `if(typeof CSS!=='undefined'&&'registerProperty' in CSS)${JSON.stringify(drawerProperties)}.forEach(function(p){try{CSS.registerProperty(p)}catch(e){}})`;
