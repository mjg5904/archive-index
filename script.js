const el = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const key = 'archive-index-v1';
const find = id => catalog.find(item => item.id === id);
const fields = ['brand','year','category'];

// Validate saved data before using any IDs.
function warn(){
  el('storage').textContent = 'Storage unavailable. Changes may be lost on reload.';
}
function restore(){
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(ids) ? ids.filter(id => find(id)) : []);
  } catch { warn(); return new Set(); }
}
const saved = restore();
for(const field of fields){
  const values = [...new Set(catalog.map(item => item[field]))].sort();
  for(const value of values) el(field).add(new Option(value,value));
}

// Match every word and every active field. Sort only the filtered copy.
function search(words, filters, order){
  const terms = words.trim().toLowerCase().split(/\s+/);
  const matches = catalog.filter(item => {
    const text = [item.brand,item.year,item.name,item.category,item.tags].join(' ').toLowerCase();
    return terms.every(term => text.includes(term)) &&
      fields.every(f => !filters[f] || String(item[f]) === filters[f]);
  });
  return order ? matches.sort((a,b) => order*(a.year-b.year)) : matches;
}
function picture(item){
  return '<img src="art/'+item.id+'.svg" alt="'+item.name+' study">';
}
function saveButton(item,full=false){
  const active = saved.has(item.id);
  const label = active ? 'Remove from Saved' : 'Save piece';
  return `<button class="${full?'action':'save'}" data-save="${item.id}" aria-label="${label} — ${item.name}" aria-pressed="${active}">${full?label:active?'✓':'+'}</button>`;
}
function card(item){
  return `<article><button class="open" data-open="${item.id}"><div class="plate"><small>/ ${item.id}</small>${picture(item)}</div>
  <div class="meta">${item.brand.toUpperCase()} · ${item.year}</div><h3>${item.name}</h3></button>${saveButton(item)}</article>`;
}
function render(){
  const filters = Object.fromEntries(fields.map(f=>[f,el(f).value]));
  const items = search(el('query').value,filters,el('order').value);
  el('count').textContent = items.length+' / '+catalog.length+' PIECES';
  el('results').innerHTML = items.map(card).join('') || '<div class="empty">No matches. <button id="clear">Clear filters</button></div>';
  el('total').textContent = saved.size;
  el('shelf').innerHTML = [...saved].map(id=>card(find(id))).join('') ||
    '<div class="empty">Your selection is empty. <a href="#index">Find a piece ↑</a></div>';
}
function inspect(item){
  el('detail').innerHTML = picture(item)+`<div><small>${item.brand} / ${item.year} / ${item.category}</small>
    <h2 id="title">${item.name}</h2><p>${item.note}</p>${saveButton(item,true)}
    <a target="_blank" rel="noopener" href="${item.source}">${item.id==='02'?'The Met record':'Designer archive'} ↗</a>
    <p><small>Illustrative study · colors may vary</small></p></div>`;
}
el('filters').oninput = render;
el('filters').onsubmit = event => event.preventDefault();
el('filters').onreset = () => setTimeout(render,0);
el('close').onclick = () => dialog.close();
// Delegate events because filtering recreates the card buttons.
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if(!button) return;
  if(button.id==='clear') el('filters').reset();
  const {open,save} = button.dataset;
  if(open){ inspect(find(open)); dialog.showModal(); }
  if(save){
    if(saved.has(save)) saved.delete(save);
    else saved.add(save);
    try { localStorage.setItem(key, JSON.stringify([...saved])); }
    catch { warn(); }
    const area = button.closest('#results,#shelf,#detail');
    // Keep the opener in the document so Escape can return focus to it.
    if(dialog.open) {
      inspect(find(save));
      el('total').textContent = saved.size;
    } else render();
    const next = area.querySelector('[data-save="'+save+'"]') || area.querySelector('button,a');
    next?.focus({preventScroll:true});
  }
});
dialog.addEventListener('close', () => {
  const active = document.activeElement;
  const parent = active.closest('#results,#shelf');
  const id = active.dataset.open;
  render();
  if(parent && id){
    const next = parent.querySelector('[data-open="'+id+'"]') || parent.querySelector('button,a');
    next?.focus({preventScroll:true});
  }
});
render();
