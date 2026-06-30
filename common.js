/* ============================================================
   ANRA — common.js  (данные + общие компоненты для всех страниц)
   ============================================================ */
const $  = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const rub = n => n.toLocaleString('ru-RU').replace(/\s/g,'\u00A0')+'\u00A0\u20BD';

/* ---------- Каталог товаров (реальные позиции с текущего сайта) ---------- */
const ALLPRODUCTS = [
  // Косметика
  { id:'cream-body', catKey:'cosmetics', cat:'Косметика', name:'Крем для тела серии LAURUS', price:1890, old:2460, pop:9,
    desc:'Ежедневный уход за телом: глубоко восстанавливает, питает и защищает кожу.',
    spec:{'Серия':'LAURUS','Объём':'200 мл','Тип кожи':'сухая, обезвоженная','Эффект':'питание и восстановление'} },
  { id:'cream-eye', catKey:'cosmetics', cat:'Косметика', name:'Крем для кожи вокруг глаз', price:2100, old:2760, pop:7,
    desc:'Деликатный уход: уменьшает отёчность и восстанавливает упругость нежной кожи.',
    spec:{'Серия':'LAURUS','Объём':'30 мл','Зона':'вокруг глаз','Эффект':'против отёчности'} },
  { id:'fluid-face', catKey:'cosmetics', cat:'Косметика', name:'Флюид для лица серии LAURUS', price:1800, old:2040, pop:8,
    desc:'Восстанавливает кожу на клеточном уровне. Лёгкая текстура для нормальной кожи.',
    spec:{'Серия':'LAURUS','Объём':'50 мл','Текстура':'флюид','Эффект':'регенерация'} },
  // Эфирные масла
  { id:'gel-balm', catKey:'cosmetics', cat:'Косметика', name:'Гель-бальзам пролонгированного действия', price:1690, old:0, isNew:true, pop:7,
    desc:'Эвкалипт, лавр, герань и криптомерия. Долгий уход и комфорт для кожи тела.',
    spec:{'Состав':'эвкалипт, лавр, герань','Объём':'200 мл','Эффект':'пролонгированный уход'} },
  // Эфирные масла
  { id:'oil-cryptomeria', catKey:'oils', cat:'Эфирные масла', name:'Криптомерия японская / хвоя, 5 мл', price:1490, old:0, isNew:true, pop:8,
    desc:'100% эфирное масло криптомерии японской (Cryptoméria japónica). Свежий хвойный аромат, тонизирует и очищает воздух.',
    spec:{'Сырьё':'Cryptomeria japonica','Объём':'5 мл','Чистота':'100%','Аромат':'хвойный'} },
  { id:'oil-cedar', catKey:'oils', cat:'Эфирные масла', name:'Испанский кедр (Cedrela), 5 мл', price:1490, old:0, pop:6,
    desc:'100% эфирное масло премиум-класса. Цедрела — тропическое дерево Латинской Америки.',
    spec:{'Сырьё':'Cedrela odorata','Объём':'5 мл','Чистота':'100%','Аромат':'древесный'} },
  { id:'oil-goldenrod', catKey:'oils', cat:'Эфирные масла', name:'Золотарник (Solidago canadensis), 5 мл', price:1390, old:0, isNew:true, pop:7,
    desc:'100% эфирное масло золотарника канадского (Solidago canadensis). Тёплый травянисто-медовый аромат.',
    spec:{'Сырьё':'Solidago canadensis','Объём':'5 мл','Чистота':'100%','Аромат':'травянистый'} },
  // Гидролаты
  { id:'h-crypto', catKey:'hydro', cat:'Гидролаты', name:'Гидролат криптомерии', price:690, old:0, lat:'Cryptomeria japonica', pop:9,
    desc:'Тонизирует, освежает и успокаивает кожу. Хвойный аромат японской криптомерии.',
    spec:{'Сырьё':'Японская криптомерия','Объём':'100 мл','Спирт':'0%','Применение':'тоник, спрей'} },
  { id:'h-laurel', catKey:'hydro', cat:'Гидролаты', name:'Гидролат лавра', price:690, old:0, lat:'Laurus nobilis', pop:8,
    desc:'Матирует и сужает поры, помогает при жирной и проблемной коже.',
    spec:{'Сырьё':'Благородный лавр','Объём':'100 мл','Спирт':'0%','Применение':'тоник'} },
  { id:'h-euca', catKey:'hydro', cat:'Гидролаты', name:'Гидролат эвкалипта', price:690, old:0, lat:'Eucalyptus', pop:7,
    desc:'Освежает, очищает и поддерживает дыхание. Подходит для ингаляций.',
    spec:{'Сырьё':'Эвкалипт','Объём':'100 мл','Спирт':'0%','Применение':'ингаляции, тоник'} },
  { id:'h-neroli', catKey:'hydro', cat:'Гидролаты', name:'Натуральный тоник «Нероли»', price:890, old:0, lat:'Citrus aurantium neroli', isNew:true, pop:8,
    desc:'Освежающий цветочный тоник нероли. Тонизирует и выравнивает тон кожи.',
    spec:{'Сырьё':'Нероли','Объём':'250 мл','Спирт':'0%','Применение':'тоник, спрей'} },
  { id:'spray-adapt', catKey:'hydro', cat:'Гидролаты', name:'Спрей для адаптации ANRA', price:990, old:0, isNew:true, pop:7,
    desc:'Эвкалипт, лавр, герань и криптомерия. Помогает взбодриться и адаптироваться.',
    spec:{'Состав':'эвкалипт, лавр, герань','Объём':'150 мл','Спирт':'0%','Применение':'спрей для тела и воздуха'} },
  // Наборы
  { id:'kit-detox', catKey:'sets', cat:'Наборы', name:'Набор «Детокс»', price:3200, old:0, isNew:true, pop:6,
    desc:'Очищение и обновление: гидролат, пенка и сыворотка для перезагрузки кожи.',
    spec:{'Состав':'3 средства','Программа':'детокс','Упаковка':'эко-бокс'} },
  { id:'kit-hydra', catKey:'sets', cat:'Наборы', name:'Набор «Увлажнение»', price:3500, old:0, pop:7,
    desc:'Глубокое насыщение влагой: крем, флюид и гидролат в одной системе.',
    spec:{'Состав':'3 средства','Программа':'увлажнение','Упаковка':'эко-бокс'} },
  { id:'kit-anti', catKey:'sets', cat:'Наборы', name:'Набор «Антистресс»', price:3900, old:0, pop:8,
    desc:'Ароматерапия и восстановление: эфирные масла и успокаивающий уход.',
    spec:{'Состав':'масла + уход','Программа':'антистресс','Упаковка':'эко-бокс'} },
];
const CATEGORIES = [
  { key:'all', label:'Все' },
  { key:'cosmetics', label:'Косметика' },
  { key:'oils', label:'Эфирные масла' },
  { key:'hydro', label:'Гидролаты' },
  { key:'sets', label:'Наборы' },
];

/* ---------- иконки ---------- */
const SVG = {
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.49 4.04 3 5.5l7 7Z"/></svg>',
  robot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="13" r="1" fill="currentColor"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};
function slot(id, ph, src){
  if(!src && typeof PRODIMG!=='undefined'){
    if(PRODIMG[id]) src=prodImg(id);
    else { for(const k in PRODIMG){ if(id===k||id.endsWith('-'+k)){ src=prodImg(k); break; } } }
  }
  return `<image-slot id="${id}" placeholder="${ph}"${src?` src="${src}"`:''}></image-slot>`;
}
const IMGV='?v=20260630e';
function prodImg(id){ return PRODIMG[id] ? PRODIMG[id]+IMGV : ''; }
const PRODIMG = {
  'cream-body':'p-body-cream.png',
  'cream-eye':'p-eye-cream.png',
  'fluid-face':'p-fluid-face.png',
  'gel-balm':'p-gel-balm.png',
  'oil-cedar':'p-cedar-oil.png',
  'oil-cryptomeria':'p-cryptomeria.png',
  'oil-goldenrod':'p-goldenrod.png',
  'h-crypto':'p-cedar-hydro.png',
  'h-laurel':'p-cedar-tonic.png',
  'h-neroli':'p-neroli.png',
  'h-euca':'p-euca.png',
  'spray-adapt':'p-adapt-spray.png',
  'kit-anti':'p-kit-anti.png',
  'kit-detox':'p-kit-detox.png',
  'kit-hydra':'p-kit-hydra.png',
};

/* ---------- рейтинги (детерминированно из pop) ---------- */
function ratingFor(p){
  const r = (p.pop % 2 === 0) ? 5.0 : 4.9;                   // только 4.9 / 5.0
  const count = 24 + (p.pop*7 + p.name.length*3) % 180;       // ~24–200
  return { rating: r, count };
}
function starsHtml(rating, cls=''){
  let s='';
  for(let i=1;i<=5;i++){
    const f = Math.max(0, Math.min(1, rating-(i-1)));        // 0 / .x / 1
    const pct = Math.round(f*100);
    s += `<span class="star"><svg viewBox="0 0 24 24"><defs><linearGradient id="g${i}-${pct}"><stop offset="${pct}%" stop-color="currentColor"/><stop offset="${pct}%" stop-color="transparent"/></linearGradient></defs><path fill="url(#g${i}-${pct})" stroke="currentColor" stroke-width="1.4" d="M12 2.6l2.7 5.5 6 .9-4.35 4.24 1.03 6L12 16.9 6.62 19.24l1.03-6L3.3 9l6-.9z"/></svg></span>`;
  }
  return `<span class="stars ${cls}">${s}</span>`;
}
function ratingRow(p){
  const {rating,count}=ratingFor(p);
  return `<div class="rate-row">${starsHtml(rating)}<span class="rate-val">${rating.toFixed(1)}</span><span class="rate-cnt">· ${count} отзывов</span></div>`;
}

/* ---------- карточка товара ---------- */
function productCard(p){
  const badge = p.old ? `<span class="card-badge">−${Math.round((1-p.price/p.old)*100)}%</span>`
              : (p.isNew ? `<span class="card-badge new">NEW</span>` : '');
  return `<article class="card" data-id="${p.id}">
    <div class="card-media">
      ${badge}
      <button class="card-fav${isFav(p.id)?' on':''}" aria-label="В избранное">${SVG.heart}</button>
      <a class="media-link" href="product.html?id=${p.id}">${PRODIMG[p.id]?`<image-slot id="img-${p.id}" shape="rect" fit="contain" placeholder="${p.name}" src="${prodImg(p.id)}"></image-slot>`:slot('img-'+p.id, p.name)}</a>
      <div class="card-quick"><button data-quick="${p.id}">Быстрый просмотр</button></div>
    </div>
    <div class="card-body">
      <span class="card-cat">${p.cat}</span>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      ${ratingRow(p)}
      <div class="card-foot">
        <div class="price">${p.old?`<s>${rub(p.old)}</s>`:''}${rub(p.price)}</div>
        <button class="card-add" data-cart="${p.id}" aria-label="В корзину">${SVG.plus}</button>
      </div>
    </div>
  </article>`;
}

/* ---------- AI drawer ---------- */
let aiCache = {};
function openAI(id){
  const p = ALLPRODUCTS.find(x=>x.id===id); if(!p) return;
  $('#aiName').textContent = p.name;
  $('#aiCat').textContent = p.cat;
  $('#aiPrice').textContent = rub(p.price);
  const aiImg=$('#ai-prod-img');
  if(aiImg){ if(PRODIMG[id]){ aiImg.setAttribute('src', prodImg(id)); } else { aiImg.removeAttribute('src'); } }
  $('#specTable').innerHTML = Object.entries(p.spec).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  switchTab('spec');
  $('#aiContent').dataset.id = id;
  $('#aiContent').innerHTML = '';
  $('#aiModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeAI(){ const m=$('#aiModal'); if(m){m.classList.remove('open');document.body.style.overflow='';} }
function switchTab(t){
  $('#tabSpec').classList.toggle('active', t==='spec');
  $('#tabDesc').classList.toggle('active', t==='desc');
  $('#paneSpec').style.display = t==='spec'?'block':'none';
  $('#paneDesc').style.display = t==='desc'?'block':'none';
  if(t==='desc') ensureDescription();
}
async function ensureDescription(){
  const el = $('#aiContent'); const id = el.dataset.id;
  if(aiCache[id]){ el.innerHTML = aiCache[id]; return; }
  const p = ALLPRODUCTS.find(x=>x.id===id);
  el.innerHTML = `<div class="typing">ANRA AI генерирует описание <i></i><i></i><i></i></div>`;
  const fallback = aiFallback(p);
  try{
    if(window.claude && window.claude.complete){
      const prompt = `Ты — ANRA AI, помощник бренда натуральной косметики ANRA (Абхазия, дикорастущее сырьё, без спирта и химии). Напиши продающее, тёплое и честное описание товара «${p.name}» (${p.cat}). Характеристики: ${JSON.stringify(p.spec)}. Структура строго в HTML без markdown: один <p> вступления; <h4>Особенности</h4> и <ul> из 3-4 <li>; <h4>Как применять</h4> и <p>. Только на русском, без воды, тон премиального натурального бренда, без emoji.`;
      let out = await window.claude.complete(prompt);
      if(out) out = out.replace(/```[a-z]*\n?/gi,'').replace(/```/g,'').trim();
      const html = out && out.includes('<') ? out : fallback;
      aiCache[id]=html; el.innerHTML=html;
    } else { aiCache[id]=fallback; el.innerHTML=fallback; }
  }catch(e){ aiCache[id]=fallback; el.innerHTML=fallback; }
}
function aiFallback(p){
  const feats = Object.entries(p.spec).slice(0,4).map(([k,v])=>`<li><b>${k}:</b> ${v}</li>`).join('');
  return `<p>${p.name} — продукт бренда ANRA из дикорастущего сырья экологических предгорий Абхазии. ${p.desc} Первичный концентрат без спирта, парабенов и синтетических ароматизаторов.</p>
  <h4>Особенности</h4><ul>${feats}</ul>
  <h4>Как применять</h4><p>Используйте ежедневно как часть бьюти-ритуала. Для максимального эффекта сочетайте с другими средствами линейки ANRA.</p>
  <p style="font-size:13px;color:var(--muted);margin-top:16px;">Описание подготовлено ANRA AI на основе характеристик товара.</p>`;
}

/* ---------- toast ---------- */
function toast(msg){
  const t=$('#toast'); if(!t) return;
  t.textContent=msg; t.classList.add('show');
  clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),2600);
}
/* ---------- корзина ---------- */
const CART_KEY='anra_cart';
let CART = (()=>{ try{ return JSON.parse(localStorage.getItem(CART_KEY))||[]; }catch(e){ return []; } })();
function cartSave(){ try{ localStorage.setItem(CART_KEY, JSON.stringify(CART)); }catch(e){} }
function cartCount(){ return CART.reduce((s,i)=>s+i.qty,0); }
function cartTotal(){ return CART.reduce((s,i)=>{ const p=ALLPRODUCTS.find(x=>x.id===i.id); return s+(p?p.price*i.qty:0); },0); }
function updateCartBadge(){
  const n=cartCount();
  $$('#cartCount').forEach(b=>{ b.textContent=n; });
  const btn=$('#cartBtn'); if(btn) btn.classList.toggle('has', n>0);
}
function addToCart(id, qty=1){
  const line=CART.find(i=>i.id===id);
  if(line) line.qty+=qty; else CART.push({id, qty});
  cartSave(); updateCartBadge(); renderCart();
  const btn=$('#cartBtn'); if(btn){ btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse'); }
  toast('Добавлено в корзину');
}
function removeFromCart(id){ CART=CART.filter(i=>i.id!==id); cartSave(); updateCartBadge(); renderCart(); }
function setQty(id, qty){ const l=CART.find(i=>i.id===id); if(!l) return; l.qty=Math.max(1,qty); cartSave(); updateCartBadge(); renderCart(); }
function openCart(){ const m=$('#cartModal'); if(!m) return; renderCart(); m.classList.add('open'); document.body.style.overflow='hidden'; }
function closeCart(){ const m=$('#cartModal'); if(m){ m.classList.remove('open'); document.body.style.overflow=''; } }
function renderCart(){
  const body=$('#cartBody'), foot=$('#cartFoot'); if(!body||!foot) return;
  if(!CART.length){
    body.innerHTML=`<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6h15l-1.6 9H7.5z"/><path d="M6 6L5.2 3H2.5"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg><p>Корзина пуста</p><span>Добавьте товары из каталога</span><a href="catalog.html" class="btn btn-primary btn-sm">В каталог</a></div>`;
    foot.style.display='none';
    return;
  }
  foot.style.display='';
  body.innerHTML = CART.map(i=>{
    const p=ALLPRODUCTS.find(x=>x.id===i.id); if(!p) return '';
    return `<div class="cart-line" data-line="${p.id}">
      <div class="cl-img">${slot('cart-'+p.id, p.name)}</div>
      <div class="cl-info">
        <div class="cl-cat">${p.cat}</div>
        <a class="cl-name" href="product.html?id=${p.id}">${p.name}</a>
        <div class="cl-qty">
          <button data-dec="${p.id}" aria-label="−">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="+">+</button>
        </div>
      </div>
      <div class="cl-right">
        <div class="cl-price">${rub(p.price*i.qty)}</div>
        <button class="cl-remove" data-rm="${p.id}" aria-label="Удалить"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
      </div>
    </div>`;
  }).join('');
  const total=cartTotal();
  const freeLeft=Math.max(0,5000-total);
  foot.innerHTML = `
    ${freeLeft>0?`<div class="cart-ship">До бесплатной доставки осталось <b>${rub(freeLeft)}</b></div>`:`<div class="cart-ship free">✓ Бесплатная доставка</div>`}
    <div class="cart-total"><span>Итого</span><b>${rub(total)}</b></div>
    <button class="btn btn-primary btn-block" id="cartCheckout">Оформить заказ</button>`;
}

/* ---------- избранное ---------- */
const FAV_KEY='anra_fav';
let FAV = (()=>{ try{ return JSON.parse(localStorage.getItem(FAV_KEY))||[]; }catch(e){ return []; } })();
function favSave(){ try{ localStorage.setItem(FAV_KEY, JSON.stringify(FAV)); }catch(e){} }
function isFav(id){ return FAV.includes(id); }
function updateFavBadge(){
  const n=FAV.length;
  const b=$('#favCount'); if(b) b.textContent=n;
  const btn=$('#favBtn'); if(btn) btn.classList.toggle('has', n>0);
  $$('.card-fav').forEach(el=>{ const card=el.closest('[data-id]'); if(card) el.classList.toggle('on', isFav(card.dataset.id)); });
  const pf=$('#pFav'); if(pf && pf.dataset.id) pf.classList.toggle('on', isFav(pf.dataset.id));
}
function toggleFav(id){
  if(!id) return;
  if(isFav(id)) FAV=FAV.filter(x=>x!==id); else FAV.push(id);
  favSave(); updateFavBadge(); renderFav();
  toast(isFav(id)?'Добавлено в избранное':'Удалено из избранного');
}
function openFav(){ const m=$('#favModal'); if(!m) return; renderFav(); m.classList.add('open'); document.body.style.overflow='hidden'; }
function closeFav(){ const m=$('#favModal'); if(m){ m.classList.remove('open'); document.body.style.overflow=''; } }
function renderFav(){
  const body=$('#favBody'); if(!body) return;
  if(!FAV.length){
    body.innerHTML=`<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.49 4.04 3 5.5l7 7Z"/></svg><p>В избранном пусто</p><span>Нажимайте на сердечко у товара</span><a href="catalog.html" class="btn btn-primary btn-sm">В каталог</a></div>`;
    return;
  }
  body.innerHTML = FAV.map(id=>{
    const p=ALLPRODUCTS.find(x=>x.id===id); if(!p) return '';
    return `<div class="cart-line">
      <div class="cl-img">${slot('fav-'+p.id, p.name)}</div>
      <div class="cl-info">
        <div class="cl-cat">${p.cat}</div>
        <a class="cl-name" href="product.html?id=${p.id}">${p.name}</a>
        <button class="btn btn-outline btn-sm" data-cart="${p.id}" style="margin-top:8px;">В корзину</button>
      </div>
      <div class="cl-right">
        <div class="cl-price">${rub(p.price)}</div>
        <button class="cl-remove" data-unfav="${p.id}" aria-label="Удалить"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
      </div>
    </div>`;
  }).join('');
}

/* ---------- поиск ---------- */
function srRow(p){
  return `<button class="sr" data-sr="${p.id}"><span class="nm">${p.name}</span><span class="cat">${p.cat}</span><span class="pr">${rub(p.price)}</span></button>`;
}
function renderSearch(q){
  const res=$('#searchRes'); if(!res) return;
  q=(q||'').trim().toLowerCase();
  if(!q){
    res.innerHTML = `<div class="search-hint">Популярное</div>` +
      ALLPRODUCTS.slice().sort((a,b)=>b.pop-a.pop).slice(0,5).map(srRow).join('');
    return;
  }
  const list = ALLPRODUCTS.filter(p=> (p.name+' '+p.cat+' '+(p.lat||'')).toLowerCase().includes(q)).slice(0,7);
  res.innerHTML = list.length ? list.map(srRow).join('')
    : `<div class="search-empty">Ничего не найдено по запросу «${q}». Попробуйте: масло, гидролат, крем, набор.</div>`;
}

/* ---------- header / lang / shared listeners ---------- */
const I18N_NAV = { /* зарезервировано для мультиязычности */ };

/* ---------- модальное окно консультации ---------- */
function buildConsultModal(){
  if(document.getElementById('consultModal')) return;
  const m=document.createElement('div');
  m.className='consult-back'; m.id='consultModal';
  m.innerHTML=`<div class="consult-dialog">
    <button class="consult-close" id="consultClose" aria-label="Закрыть"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
    <span class="eyebrow">Консультация</span>
    <h3>Поможем подобрать подходящее решение</h3>
    <p class="cd-sub">Оставьте заявку — специалист свяжется с вами на вашем языке, ответит на вопросы по продуктам или рассчитает оптовые условия.</p>
    <form class="lead-form" id="consultForm" novalidate>
      <div class="field"><label>Имя</label><input type="text" name="name" placeholder="Как к вам обращаться" required /></div>
      <div class="field"><label>Телефон или Email</label><input type="text" name="contact" placeholder="+7 ___ ___ __ __ / you@email.com" required /></div>
      <div class="field"><label>Цель обращения</label>
        <div class="seg">
          <label><input type="radio" name="status" value="self" checked /><span class="opt">Для себя</span></label>
          <label><input type="radio" name="status" value="biz" /><span class="opt">Для бизнеса</span></label>
        </div>
      </div>
      <button type="submit" class="btn">Получить консультацию</button>
      <p class="consent">Нажимая кнопку, вы соглашаетесь с <a href="#">политикой конфиденциальности</a>.</p>
    </form>
  </div>`;
  document.body.appendChild(m);
  const close=()=>{ m.classList.remove('open'); document.body.style.overflow=''; };
  window.ANRA_openConsult=()=>{ m.classList.add('open'); document.body.style.overflow='hidden'; };
  window.ANRA_closeConsult=close;
  m.querySelector('#consultClose').addEventListener('click', close);
  m.addEventListener('click', e=>{ if(e.target===m) close(); });
  m.querySelector('#consultForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f=e.target;
    if(!f.name.value.trim()||!f.contact.value.trim()){ toast('Заполните имя и контакт'); return; }
    toast('Заявка отправлена! Свяжемся с вами на вашем языке.'); f.reset(); close();
  });
}
function initShared(){
  buildConsultModal();
  // авто-подстановка фото в любые статичные слоты товаров (id оканчивается на ключ PRODIMG)
  if(typeof PRODIMG!=='undefined'){
    document.querySelectorAll('image-slot[id]').forEach(el=>{
      if(el.getAttribute('src')) return;
      const id=el.id; let src='';
      if(PRODIMG[id]) src=prodImg(id);
      else { for(const k in PRODIMG){ if(id===k||id.endsWith('-'+k)){ src=prodImg(k); break; } } }
      if(src) el.setAttribute('src', src);
    });
  }
  // delegated clicks
  document.addEventListener('click', e=>{
    const ai=e.target.closest('[data-ai]'); if(ai){ openAI(ai.dataset.ai); return; }
    const q=e.target.closest('[data-quick]'); if(q){ openAI(q.dataset.quick); return; }
    const fav=e.target.closest('.card-fav'); if(fav){ const card=fav.closest('[data-id]'); if(card) toggleFav(card.dataset.id); return; }
    const cart=e.target.closest('[data-cart]'); if(cart){ e.preventDefault(); addToCart(cart.dataset.cart); return; }
    // cart drawer interactions
    const inc=e.target.closest('[data-inc]'); if(inc){ const l=CART.find(i=>i.id===inc.dataset.inc); setQty(inc.dataset.inc,(l?l.qty:1)+1); return; }
    const dec=e.target.closest('[data-dec]'); if(dec){ const l=CART.find(i=>i.id===dec.dataset.dec); setQty(dec.dataset.dec,(l?l.qty:1)-1); return; }
    const rm=e.target.closest('[data-rm]'); if(rm){ removeFromCart(rm.dataset.rm); return; }
    const unfav=e.target.closest('[data-unfav]'); if(unfav){ toggleFav(unfav.dataset.unfav); return; }
    const consult=e.target.closest('.head-cta,[data-consult],a[href$="#lead"],a[href="index.html#lead"]');
    if(consult){ e.preventDefault(); if(window.ANRA_openConsult) window.ANRA_openConsult(); if(window.ANRA_closeMenu) window.ANRA_closeMenu(); return; }
    if(e.target.id==='cartCheckout'){ CART=[]; cartSave(); updateCartBadge(); renderCart(); toast('Заказ оформлен! Менеджер свяжется с вами.'); return; }
  });
  // AI drawer controls
  const close=$('#aiClose'); if(close) close.addEventListener('click', closeAI);
  const modal=$('#aiModal'); if(modal) modal.addEventListener('click', e=>{ if(e.target.id==='aiModal') closeAI(); });
  const ts=$('#tabSpec'); if(ts) ts.addEventListener('click', ()=>switchTab('spec'));
  const td=$('#tabDesc'); if(td) td.addEventListener('click', ()=>switchTab('desc'));
  const ac=$('#aiCart'); if(ac) ac.addEventListener('click', ()=>{ const id=$('#aiContent')&&$('#aiContent').dataset.id; if(id){ addToCart(id); closeAI(); } });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeAI(); closeCart(); closeFav(); if(window.ANRA_closeMenu) window.ANRA_closeMenu(); if(window.ANRA_closeConsult) window.ANRA_closeConsult(); } });
  // cart drawer
  updateCartBadge();
  const cb=$('#cartBtn'); if(cb) cb.addEventListener('click', openCart);
  const cc=$('#cartClose'); if(cc) cc.addEventListener('click', closeCart);
  const cm=$('#cartModal'); if(cm) cm.addEventListener('click', e=>{ if(e.target.id==='cartModal') closeCart(); });
  // favorites drawer
  updateFavBadge();
  const fb=$('#favBtn'); if(fb) fb.addEventListener('click', openFav);
  const fc=$('#favClose'); if(fc) fc.addEventListener('click', closeFav);
  const fm=$('#favModal'); if(fm) fm.addEventListener('click', e=>{ if(e.target.id==='favModal') closeFav(); });
  // language dropdown
  const lang=$('#lang');
  if(lang){
    $('#langCur').addEventListener('click', ()=>lang.classList.toggle('open'));
    document.addEventListener('click', e=>{ if(!lang.contains(e.target)) lang.classList.remove('open'); });
    $$('.lang-menu button').forEach(b=>b.addEventListener('click', ()=>{
      $$('.lang-menu button').forEach(x=>x.classList.remove('active')); b.classList.add('active');
      const code=b.dataset.lang; $('#langCur').childNodes[0].nodeValue=code.toUpperCase()+' ';
      lang.classList.remove('open');
      if(window.ANRA_setLang) window.ANRA_setLang(code);
      toast(code==='ru'?'Язык: Русский':(code==='en'?'Language: English':(code==='zh'?'语言：中文':(code==='fr'?'Langue : Français':'Бызшәа: Аҧсшәа'))));
    }));
  }
  // search
  const sBtn=$('#searchBtn'), sOv=$('#searchOverlay'), sIn=$('#searchInput'), sRes=$('#searchRes'), sCl=$('#searchClose');
  if(sBtn && sOv){
    const openS=()=>{ sOv.classList.add('open'); document.body.style.overflow='hidden'; renderSearch(''); setTimeout(()=>sIn&&sIn.focus(),140); };
    const closeS=()=>{ sOv.classList.remove('open'); document.body.style.overflow=''; };
    sBtn.addEventListener('click', openS);
    if(sCl) sCl.addEventListener('click', closeS);
    sOv.addEventListener('click', e=>{ if(e.target===sOv) closeS(); });
    if(sIn) sIn.addEventListener('input', ()=>renderSearch(sIn.value));
    if(sRes) sRes.addEventListener('click', e=>{ const r=e.target.closest('[data-sr]'); if(r){ closeS(); openAI(r.dataset.sr); } });
  }

  // burger + мобильное меню (панель справа)
  const burger=$('#burger');
  const navHome=document.querySelector('header.site .wrap');
  const openMenu=()=>{ const nav=$('#mnav'); if(nav){ document.body.appendChild(nav); nav.classList.add('show'); $('#menuBackdrop')?.classList.add('show'); document.body.style.overflow='hidden'; } };
  const closeMenu=()=>{ const nav=$('#mnav'); if(nav){ nav.classList.remove('show'); $('#menuBackdrop')?.classList.remove('show'); document.body.style.overflow=''; if(navHome && nav.parentNode!==navHome) navHome.appendChild(nav); } };
  window.ANRA_closeMenu=closeMenu;
  if(burger) burger.addEventListener('click', ()=>{
    const nav=$('#mnav'); if(!nav) return;
    if(!nav.dataset.enhanced){
      nav.dataset.enhanced='1';
      // close button
      const cb=document.createElement('button'); cb.className='menu-close'; cb.setAttribute('aria-label','Закрыть');
      cb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>';
      cb.addEventListener('click', closeMenu); nav.insertBefore(cb, nav.firstChild);
      // language row
      // language selector (как на ПК: один, кликабельный)
      const LANGS=[['ru','Русский'],['en','English'],['zh','中文'],['fr','Français'],['ab','Аҧсшәа']];
      const wrap=document.createElement('div'); wrap.className='menu-lang';
      const cur=(window.ANRA_getLang&&window.ANRA_getLang())||'ru';
      wrap.innerHTML='<span class="ml-label">Язык</span>'+
        '<div class="ml-sel" id="mlSel"><button class="ml-cur" id="mlCur" type="button">'+
        (LANGS.find(l=>l[0]===cur)||LANGS[0])[1]+' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg></button>'+
        '<div class="ml-menu">'+LANGS.map(l=>'<button type="button" data-lang="'+l[0]+'"'+(l[0]===cur?' class="active"':'')+'>'+l[1]+'</button>').join('')+'</div></div>';
      nav.appendChild(wrap);
      const sel=wrap.querySelector('#mlSel');
      wrap.querySelector('#mlCur').addEventListener('click',e=>{ e.stopPropagation(); sel.classList.toggle('open'); });
      wrap.querySelectorAll('.ml-menu button').forEach(b=>b.addEventListener('click',()=>{
        const code=b.dataset.lang;
        if(window.ANRA_setLang) window.ANRA_setLang(code);
        wrap.querySelectorAll('.ml-menu button').forEach(x=>x.classList.remove('active')); b.classList.add('active');
        wrap.querySelector('#mlCur').childNodes[0].nodeValue=(LANGS.find(l=>l[0]===code)||LANGS[0])[1]+' ';
        sel.classList.remove('open');
      }));
      document.addEventListener('click',e=>{ if(!sel.contains(e.target)) sel.classList.remove('open'); });
      // CTA консультации (на мобиле head-cta скрыт)
      const cta=document.createElement('button'); cta.className='menu-cta'; cta.setAttribute('data-consult',''); cta.textContent='Получить консультацию';
      nav.appendChild(cta);
      // контакты (на мобиле FAB скрыт) — мессенджеры + телефон
      const contacts=document.createElement('div'); contacts.className='menu-contacts';
      contacts.innerHTML='<div class="mc-title">Связаться</div>'+
        '<a class="mc-row" href="tel:+79675552320"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.8 2z"/></svg>+7 967 555 23 20</a>';
      nav.appendChild(contacts);
      // backdrop
      const bd=document.createElement('div'); bd.className='menu-backdrop'; bd.id='menuBackdrop';
      bd.addEventListener('click', closeMenu); document.body.appendChild(bd);
      // close on nav link tap
      nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
    }
    if($('#mnav').classList.contains('show')) closeMenu(); else openMenu();
  });

  // category bar — горизонтальное меню с мега-дропдаунами
  const catnav=$('#catnav');
  if(catnav && typeof ALLPRODUCTS!=='undefined'){
    const MENU=[
      {label:'Бестселлеры', href:'catalog.html'},
      {label:'Косметика', cat:'cosmetics', subs:['Кремы','Флюиды','Сыворотки','Чувствительная кожа']},
      {label:'Эфирные масла', cat:'oils', subs:['Хвойные','Цитрусовые','Для ароматерапии','Для SPA']},
      {label:'Гидролаты', cat:'hydro', subs:['Для лица','Тонизирующие','Успокаивающие','Спреи']},
      {label:'Наборы', cat:'sets', subs:['Детокс','Увлажнение','Антистресс','Подарочные']},
    ];
    const chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg>';
    catnav.innerHTML=MENU.map(m=>{
      if(!m.cat) return '<div class="catnav-item"><a class="catnav-link" href="'+m.href+'">'+m.label+'</a></div>';
      const items=ALLPRODUCTS.filter(x=>x.catKey===m.cat).slice(0,4);
      const subs=m.subs.map(s=>'<a class="cmx-sub" href="catalog.html?cat='+m.cat+'">'+s+'</a>').join('');
      const cards=items.map(x=>'<a class="cmx-card" href="product.html?id='+x.id+'"><span class="cmx-img">'+slot('mega-'+m.cat+'-'+x.id, x.name, prodImg(x.id))+'</span><span class="cmx-nm">'+x.name+'</span><span class="cmx-pr">'+rub(x.price)+'</span></a>').join('');
      return '<div class="catnav-item"><a class="catnav-link" href="catalog.html?cat='+m.cat+'">'+m.label+chev+'</a>'+
        '<div class="catnav-mega"><div class="cmx-inner"><div class="cmx-subs"><div class="cmx-h">'+m.label+'</div>'+subs+
        '<a class="cmx-all" href="catalog.html?cat='+m.cat+'">Все · '+m.label+' →</a></div><div class="cmx-cards">'+cards+'</div></div></div></div>';
    }).join('');
    catnav.querySelectorAll('.catnav-item').forEach(it=>{
      let t;
      it.addEventListener('mouseenter',()=>{ clearTimeout(t); catnav.querySelectorAll('.catnav-item.open').forEach(x=>{if(x!==it)x.classList.remove('open');}); if(it.querySelector('.catnav-mega')) it.classList.add('open'); });
      it.addEventListener('mouseleave',()=>{ t=setTimeout(()=>it.classList.remove('open'),150); });
    });
  }

  // тень шапки при скролле
  const hdr=document.querySelector('header.site');
  if(hdr){ const onScroll=()=>hdr.classList.toggle('scrolled', window.scrollY>8); onScroll(); window.addEventListener('scroll', onScroll, {passive:true}); }

  // плавное появление: только крупные блоки, минимум нагрузки на скролл
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const sel='.section-head,.sol-media,.heritage-text,.wprod,.lead-cta,.store-map';
    const els=document.querySelectorAll(sel);
    if(els.length){
      const io=new IntersectionObserver((es)=>{es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('anim-in'); io.unobserve(e.target);} });},{threshold:0,rootMargin:'0px 0px -5% 0px'});
      els.forEach(el=>io.observe(el));
    }
  }
}
