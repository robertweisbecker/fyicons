export type Theme = 'light' | 'dark';

export const themeStorageKey = 'fyicons-theme-v1';

// Earlier versions saved the theme as JSON, and a tab that still runs them can
// save it again. Save the plain value that the theme preference reads. This
// runs in the head before paint.
export const themeScript = `try{var k='${themeStorageKey}',t=localStorage.getItem(k);if(t==='"dark"'||t==='"light"'){t=t.slice(1,-1);localStorage.setItem(k,t)}if(t==='dark'){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]').content='#0a0a0a'}}catch{}`;
