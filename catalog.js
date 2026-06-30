/* ============ ANRA — catalog.js ============ */
const SORTS = [
  { key:'pop',        label:'по популярности', fn:(a,b)=>b.pop-a.pop },
  { key:'new',        label:'сначала новые',   fn:(a,b)=>(b.isNew?1:0)-(a.isNew?1:0) || b.pop-a.pop },
  { key:'price-asc',  label:'цена: по возрастанию', fn:(a,b)=>a.price-b.price },
  { key:'price-desc', label:'цена: по убыванию',    fn:(a,b)=>b.price-a.price },
  { key:'name',       label:'по названию (А–Я)', fn:(a,b)=>a.name.localeCompare(b.name,'ru') },
];
const PER_PAGE = 9;
const state = { cat:'all', sort:'pop', min:null, max:null, sale:false, isNew:false, page:1 };

/* read ?cat= from url */
const params = new URLSearchParams(location.search);
if(params.get('cat') && CATEGORIES.some(c=>c.key===params.get('cat'))) state.cat = params.get('cat');

function filtered(){
  return ALLPRODUCTS.filter(p=>{
    if(state.cat!=='all' && p.catKey!==state.cat) return false;
    if(state.min!=null && p.price<state.min) return false;
    if(state.max!=null && p.price>state.max) return false;
    if(state.sale && !p.old) return false;
    if(state.isNew && !p.isNew) return false;
    return true;
  }).sort(SORTS.find(s=>s.key===state.sort).fn);
}

function renderChips(){
  $('#chips').innerHTML = CATEGORIES.map(c=>{
    const n = c.key==='all'?ALLPRODUCTS.length:ALLPRODUCTS.filter(p=>p.catKey===c.key).length;
    return `<button class="chip ${c.key===state.cat?'active':''}" data-cat="${c.key}">${c.label} <span style="opacity:.5">${n}</span></button>`;
  }).join('');
}
function renderCatFilter(){
  $('#catFilter').innerHTML = '<h5>Категория</h5>' + CATEGORIES.map(c=>{
    const n = c.key==='all'?ALLPRODUCTS.length:ALLPRODUCTS.filter(p=>p.catKey===c.key).length;
    return `<label class="fopt"><input type="radio" name="catr" value="${c.key}" ${c.key===state.cat?'checked':''}/> ${c.label} <span class="cnt">${n}</span></label>`;
  }).join('');
}
function renderSortMenu(){
  $('#sortMenu').innerHTML = SORTS.map(s=>
    `<button data-sort="${s.key}" class="${s.key===state.sort?'active':''}">${s.label} <svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg></button>`).join('');
  $('#sortLabel').textContent = SORTS.find(s=>s.key===state.sort).label;
}
function render(){
  const all = filtered();
  const shown = all.slice(0, state.page*PER_PAGE);
  $('#catGrid').innerHTML = shown.map(productCard).join('') || `<p style="color:var(--muted);padding:40px 0;">По выбранным фильтрам ничего не найдено.</p>`;
  $('#resultCount').textContent = `${all.length} ${plural(all.length,'товар','товара','товаров')}`;
  $('#moreWrap').style.display = (shown.length < all.length) ? 'flex' : 'none';
}
function plural(n,a,b,c){ const m=n%100,d=n%10; if(m>10&&m<20)return c; if(d>1&&d<5)return b; if(d===1)return a; return c; }

function applyAndReset(){ state.page=1; render(); }

document.addEventListener('DOMContentLoaded', ()=>{
  renderChips(); renderCatFilter(); renderSortMenu(); render();
  initShared();

  // chips
  $('#chips').addEventListener('click', e=>{
    const b=e.target.closest('[data-cat]'); if(!b) return;
    state.cat=b.dataset.cat; renderChips(); renderCatFilter(); applyAndReset();
  });
  // sidebar category radios
  $('#catFilter').addEventListener('change', e=>{
    if(e.target.name==='catr'){ state.cat=e.target.value; renderChips(); applyAndReset(); }
  });
  // price
  $('#priceMin').addEventListener('input', e=>{ state.min=e.target.value?+e.target.value:null; applyAndReset(); });
  $('#priceMax').addEventListener('input', e=>{ state.max=e.target.value?+e.target.value:null; applyAndReset(); });
  // flags
  $('#flagSale').addEventListener('change', e=>{ state.sale=e.target.checked; applyAndReset(); });
  $('#flagNew').addEventListener('change', e=>{ state.isNew=e.target.checked; applyAndReset(); });
  // reset
  $('#resetFilters').addEventListener('click', ()=>{
    Object.assign(state,{cat:'all',min:null,max:null,sale:false,isNew:false,page:1});
    $('#priceMin').value=''; $('#priceMax').value=''; $('#flagSale').checked=false; $('#flagNew').checked=false;
    renderChips(); renderCatFilter(); render();
  });
  // sort dropdown
  const sort=$('#sort');
  $('#sortCur').addEventListener('click', ()=>sort.classList.toggle('open'));
  document.addEventListener('click', e=>{ if(!sort.contains(e.target)) sort.classList.remove('open'); });
  $('#sortMenu').addEventListener('click', e=>{
    const b=e.target.closest('[data-sort]'); if(!b) return;
    state.sort=b.dataset.sort; renderSortMenu(); sort.classList.remove('open'); applyAndReset();
  });
  // show more
  $('#showMore').addEventListener('click', ()=>{ state.page++; render(); });
});
