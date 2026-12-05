const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ],
  );

const themes = ['light', 'dark'];
const sizes = [16, 64];
const bytes = (value) => `${value.toLocaleString('en-US')} B`;
const validSize = (value) => Number.isSafeInteger(value) && value >= 0;
const revision = (value) =>
  /^[0-9a-f]{40}$/.test(value) ? value.slice(0, 7) : value;

const picture = (src, alt, size) =>
  `<div class="cell" style="--size:${size}px">${src ? `<img src="${src}" alt="${escape(alt)}">` : ''}</div>`;

// One row per render size: Overlay, Before, After, Pixel diff. The 16 px row
// shows at 2x with unsmoothed pixels. The columns align across the two rows.
function row(change, view, theme, size) {
  const name = change.after?.name ?? change.before.name;
  const compared = change.before && change.after;
  const changed = compared && view.changedPixels;
  const overlay = changed
    ? `<div class="cell overlay" style="--size:${size}px" role="img" aria-label="Overlay for ${escape(name)}. Pink: before. Blue: after."><img class="old-layer" src="${view.overlayBefore}" alt=""><img class="new-layer" src="${view.overlayAfter}" alt=""></div>`
    : picture(null, '', size);
  const diff = changed
    ? `<div class="cell" style="--size:${size}px"><img src="${view.diff}" alt="Changed pixels for ${escape(name)}"></div>`
    : compared
      ? `<p class="unchanged">No pixel change</p>`
      : picture(null, '', size);
  return `<div class="row" data-theme="${theme}" data-size="${size}"><span class="size">${size}</span>${overlay}${picture(view.before, `Before: ${name}`, size)}${picture(view.after, `After: ${name}`, size)}${diff}</div>`;
}

function pixelCounts(change, previews, theme) {
  if (!change.before || !change.after) return '';
  const counts = sizes
    .map((size) => [size, previews[`${theme}-${size}`]?.changedPixels])
    .filter(([, count]) => count)
    .map(([size, count]) => `${count} at ${size} px`);
  return counts.length
    ? `<p class="pixel-count" data-theme="${theme}">Changed pixels: ${counts.join(' · ')}</p>`
    : '';
}

function sourceLine(icon, label, size) {
  if (!icon) return '';
  return `<p>${label}: <code>${escape(icon.componentName)}</code> · ${escape(icon.filename)}${validSize(size) ? ` · ${bytes(size)}` : ''}</p>`;
}

function sizeChange(svgBytes) {
  if (!validSize(svgBytes?.before) || !validSize(svgBytes?.after)) return '';
  const delta = svgBytes.after - svgBytes.before;
  if (delta === 0) return '<p>SVG size: no change</p>';
  const percent =
    svgBytes.before > 0
      ? ` (${((Math.abs(delta) / svgBytes.before) * 100).toFixed(1)}%)`
      : '';
  return `<p>SVG size: ${bytes(Math.abs(delta))} ${delta < 0 ? 'smaller' : 'larger'}${percent}</p>`;
}

function card(change, previews = {}) {
  const { before, after } = change;
  const name = after?.name ?? before.name;
  const search = [
    name,
    before?.name,
    before?.componentName,
    after?.componentName,
    ...change.identity,
  ]
    .join(' ')
    .toLowerCase();
  const status = !before
    ? 'new'
    : !after
      ? 'removed'
      : (change.visualChange ?? '');
  const rows = themes
    .flatMap((theme) =>
      sizes.map((size) => {
        const view = previews[`${theme}-${size}`];
        return view ? row(change, view, theme, size) : '';
      }),
    )
    .join('');
  const id = JSON.stringify(change.identity);
  return `<article data-id="${escape(id)}" data-name="${escape(name)}" data-status="${escape(status)}" data-search="${escape(search)}" data-flags="${change.flags.map(escape).join(' ')}" data-visual="${escape(change.visualChange ?? '')}">
  <div class="head"><h2>${before && after && before.name !== after.name ? `${escape(before.name)} → ` : ''}${escape(name)}</h2>${status ? `<span class="status" data-status="${escape(status)}">${escape(status)}</span>` : ''}<label class="approve"><input type="checkbox"> Approve</label></div>
  ${rows ? `<div class="grid"><div class="row labels" aria-hidden="true"><span></span><span><i class="key old"></i><i class="key new"></i>Overlay</span><span>Before</span><span>After</span><span>Pixel diff</span></div>${rows}</div>` : ''}
  ${themes.map((theme) => pixelCounts(change, previews, theme)).join('')}
  <details><summary>Details</summary>
    <p class="flags">${change.flags.map((flag) => `<span>${escape(flag)}</span>`).join(' ')}</p>
    ${sourceLine(before, 'Before', change.svgBytes?.before)}${sourceLine(after, 'After', change.svgBytes?.after)}${sizeChange(change.svgBytes)}
    <pre>${escape(JSON.stringify(change, null, 2))}</pre>
  </details>
</article>`;
}

const styles = `
  *{box-sizing:border-box}
  :root{color-scheme:light dark;--bg:light-dark(#f4f4f2,#101010);--panel:light-dark(#fff,#1a1a1a);--fg:light-dark(#202020,#f2f2f2);--muted:light-dark(#666,#9a9a9a);--line:light-dark(#dedede,#2e2e2e);--column:64px}
  .row[data-size="16"]{--zoom:2}.row[data-size="64"]{--zoom:1}
  @media(min-width:1260px){:root{--column:128px}.row[data-size="64"]{--zoom:2}}
  body{font:14px/1.4 system-ui,sans-serif;margin:0;color:var(--fg);background:var(--bg);-webkit-text-size-adjust:100%}
  h1,h2,p{margin:0}h1{font-size:18px}h2{font-size:14px;overflow-wrap:anywhere}
  code,pre{font:12px/1.5 ui-monospace,monospace;overflow-wrap:anywhere}
  button,input,select{font:inherit;color:inherit}
  :focus-visible{outline:2px solid light-dark(#555,#bbb);outline-offset:2px}
  header{padding:12px 12px 4px}
  .title{display:flex;align-items:baseline;gap:8px}#count,.revisions{color:var(--muted);font-size:12px;font-variant-numeric:tabular-nums}
  .notice{margin-top:6px;border-left:3px solid var(--muted);padding-left:8px;font-size:12px}
  .controls{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--bg);border-bottom:1px solid var(--line)}
  .find{display:flex;gap:8px;margin-top:10px}
  .find input,.find select{min-height:40px;min-width:0;padding:0 10px;border:1px solid var(--line);border-radius:9px;background:var(--panel);font-size:16px}
  .find input{flex:2 1 150px}.find select{flex:1 1 110px}
  .chips{display:flex;gap:6px;flex:1 1 100%;margin:0 -12px;padding:2px 12px;overflow-x:auto;scrollbar-width:none}
  .chips button{flex:none;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--muted);cursor:pointer;white-space:nowrap}
  .chips button[aria-pressed=true]{color:var(--bg);background:var(--fg);border-color:var(--fg)}.chips span{font-variant-numeric:tabular-nums;opacity:.7}
  #copy{flex:1 1 auto;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:9px;background:var(--panel);cursor:pointer;white-space:nowrap}#copy:disabled{color:var(--muted);cursor:default}
  #handoff{flex:1 1 100%;min-height:120px;padding:8px;border:1px solid var(--line);border-radius:9px;background:var(--panel);font:12px/1.5 ui-monospace,monospace}
  @media(min-width:760px){.chips{flex:1 1 0;margin:0;padding:2px 0}#copy{flex:none}}
  .seg{display:inline-flex;padding:2px;border-radius:9px;background:color-mix(in srgb,var(--fg) 8%,transparent)}
  .seg button{min-height:36px;padding:0 12px;border:0;border-radius:7px;background:none;color:var(--muted);cursor:pointer}
  .seg button[aria-pressed=true]{color:var(--fg);background:var(--panel);box-shadow:0 1px 2px rgb(0 0 0/.14)}
  main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,calc(var(--column)*4 + 76px)),1fr));gap:10px;padding:10px 12px}
  article{min-width:0;padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
  article[hidden]{display:none}
  .head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
  .approve{display:flex;align-items:center;gap:6px;min-height:36px;margin-left:auto;font-size:12px;color:var(--muted);cursor:pointer;white-space:nowrap}.approve input{width:18px;height:18px;margin:0;accent-color:#00975a}
  article.approved{border-color:#00975a}article.approved .approve{color:var(--fg)}
  .status,.flags span{font-size:11px;color:var(--muted);background:color-mix(in srgb,var(--fg) 7%,transparent);border-radius:4px;padding:1px 6px;white-space:nowrap}
  .status[data-status=significant]{color:light-dark(#8a4a00,#f0b060)}
  .grid{display:grid;gap:8px}
  .row{display:grid;grid-template-columns:16px repeat(4,var(--column));gap:8px;align-items:start}
  .labels{font-size:11px;color:var(--muted);align-items:end}.labels span{white-space:nowrap}
  .size{font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
  .row[data-theme=light]{--canvas:#fff}.row[data-theme=dark]{--canvas:#171717}
  body[data-theme=light] [data-theme=dark],body[data-theme=dark] [data-theme=light]{display:none}
  .cell{position:relative;width:calc(var(--size)*var(--zoom));height:calc(var(--size)*var(--zoom));background:var(--canvas);outline:1px solid var(--line)}
  .cell:empty{background:none;outline-style:dashed}
  .cell img{display:block;width:100%;height:100%;image-rendering:pixelated}
  .overlay img{position:absolute;inset:0;opacity:.5}
  .unchanged{font-size:11px;line-height:1.3;color:var(--muted)}
  .key{display:inline-block;width:7px;height:7px;margin-right:2px}.key.old,.key.new{border-radius:50%}
  .key.old{background:#e03781}.key.new{background:#0079d7}.key.removed{background:#d23042}.key.other{background:#00975a}
  .pixel-count{margin-top:8px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
  details{margin-top:4px;font-size:12px;color:var(--muted)}summary{cursor:pointer;min-height:36px;padding-top:9px}
  details p{margin:0 0 6px}.flags{display:flex;gap:4px;flex-wrap:wrap}
  pre{white-space:pre-wrap;max-height:300px;overflow:auto;margin:0}
  footer,.empty{padding:4px 12px 24px;font-size:12px;color:var(--muted)}footer span{white-space:nowrap}
`;

// Approvals stay in this browser (localStorage) for one base and head pair.
// "Copy approved" makes a plain-text list to give to an agent.
const script = `
  const body=document.body,search=document.querySelector('#search'),flag=document.querySelector('#flag'),chips=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('article')],count=document.querySelector('#count'),copy=document.querySelector('#copy'),handoff=document.querySelector('#handoff');
  const key='fyicons-icon-review:'+body.dataset.base+':'+body.dataset.head;
  let approved=new Set();try{approved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
  const box=(card)=>card.querySelector('.approve input');
  let filter='';
  function matches(card){if(flag.value&&!card.dataset.flags.split(' ').includes(flag.value))return false;if(filter==='review:approved')return box(card).checked;if(filter==='review:pending')return !box(card).checked;return !filter||card.dataset.visual===filter.slice(7)}
  function update(){let shown=0;const query=search.value.trim().toLowerCase();for(const card of cards){card.hidden=!(card.dataset.search.includes(query)&&matches(card));if(!card.hidden)shown++}count.textContent=shown===cards.length?shown+' icons':shown+' of '+cards.length+' icons';document.querySelector('#empty').hidden=shown!==0}
  function review(){const done=cards.filter((card)=>box(card).checked);for(const card of cards)card.classList.toggle('approved',box(card).checked);copy.textContent='Copy approved ('+done.length+')';copy.disabled=!done.length;document.querySelector('[data-filter="review:approved"] span').textContent=done.length;document.querySelector('[data-filter="review:pending"] span').textContent=cards.length-done.length;handoff.hidden=true;try{localStorage.setItem(key,JSON.stringify(done.map((card)=>card.dataset.id)))}catch{}}
  function line(card){return '- '+card.dataset.name+(['new','removed'].includes(card.dataset.status)?' ('+card.dataset.status+')':'')}
  function list(){const done=cards.filter((card)=>box(card).checked),open=cards.filter((card)=>!box(card).checked);return ['FYIcons icon review','Compared: '+body.dataset.base+' -> '+body.dataset.head,'','Approved ('+done.length+' of '+cards.length+'):',...done.map(line),...(open.length?['','Not approved ('+open.length+'):',...open.map(line)]:[])].join('\\n')}
  for(const card of cards){box(card).checked=approved.has(card.dataset.id);box(card).addEventListener('change',()=>{review();update()})}
  review();
  copy.addEventListener('click',async()=>{const text=list();let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{handoff.value=text;handoff.hidden=false;handoff.select();try{ok=document.execCommand('copy')}catch{}}copy.textContent=ok?'Copied':'Copy the text below';if(ok)handoff.hidden=true;setTimeout(()=>{const n=cards.filter((card)=>box(card).checked).length;copy.textContent='Copy approved ('+n+')'},1600)});
  search.addEventListener('input',update);flag.addEventListener('change',update);
  for(const chip of chips)chip.addEventListener('click',()=>{filter=chip.dataset.filter;for(const other of chips)other.setAttribute('aria-pressed',other===chip);update()});
  for(const button of document.querySelectorAll('[data-set-theme]'))button.addEventListener('click',()=>{body.dataset.theme=button.dataset.setTheme;for(const other of document.querySelectorAll('[data-set-theme]'))other.setAttribute('aria-pressed',other===button)});
`;

export function renderHtml(report, previews) {
  const cards = report.changes
    .map((change, index) => card(change, previews[index]))
    .join('\n');
  const flags = [
    ...new Set(report.changes.flatMap((change) => change.flags)),
  ].sort();
  const visual = (type) =>
    report.changes.filter((change) => change.visualChange === type).length;
  const chips = [
    ['', 'All', report.changes.length],
    ['visual:significant', 'Significant', visual('significant')],
    ['visual:subtle', 'Subtle', visual('subtle')],
    ['visual:identical', 'Identical', visual('identical')],
    ['review:approved', 'Approved', 0],
    ['review:pending', 'Not approved', report.changes.length],
  ]
    .map(
      ([value, label, total]) =>
        `<button type="button" data-filter="${value}" aria-pressed="${value === ''}">${label} <span>${total}</span></button>`,
    )
    .join('');
  const notices = [
    report.reactGeneratorChanged &&
      'The React generator changed. Do the package tests.',
    report.categoriesChanged && 'Category rules changed.',
    report.collectionChanged &&
      'Collection metadata changed. Read changes.json.',
  ]
    .filter(Boolean)
    .map((notice) => `<p class="notice">${notice}</p>`)
    .join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FYIcons — Icon changes</title>
<style>${styles}</style></head>
<body data-theme="light" data-base="${escape(report.base)}" data-head="${escape(report.head)}"><header>
  <div class="title"><h1>Icon changes</h1><p id="count" role="status">${report.totals.changed} icons</p></div>
  <p class="revisions" title="${escape(report.base)} → ${escape(report.head)}">${escape(revision(report.base))} → ${escape(revision(report.head))} · ${report.totals.before} → ${report.totals.after} icons</p>
  ${notices}
  <div class="find"><input type="search" id="search" placeholder="Search" aria-label="Search by name, export, or source ID" autocomplete="off"><select id="flag" aria-label="Flag"><option value="">Any flag</option>${flags.map((flag) => `<option>${escape(flag)}</option>`).join('')}</select></div>
</header>
<div class="controls">
  <div class="chips" role="group" aria-label="Filter">${chips}</div>
  <div class="seg" role="group" aria-label="Background"><button type="button" data-set-theme="light" aria-pressed="true">Light</button><button type="button" data-set-theme="dark" aria-pressed="false">Dark</button></div>
  <button type="button" id="copy" disabled>Copy approved (0)</button>
  <textarea id="handoff" aria-label="Approved icon list" readonly hidden></textarea>
</div>
<main>${cards}</main>
<p id="empty" class="empty"${report.changes.length ? ' hidden' : ''}>No matching icons.</p>
<footer><span><i class="key old"></i>Before</span> · <span><i class="key new"></i>After</span> · <span><i class="key removed"></i>More color before</span> · <span><i class="key other"></i>Other pixel change</span>. Pixel checks use the source SVG files, not the React components.</footer>
<script>${script}</script></body></html>\n`;
}
