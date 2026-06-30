/* ============ ANRA — product.js (карточка товара) ============ */
let pDescCache = {};

function relatedFor(p){
  return ALLPRODUCTS.filter(x=>x.catKey===p.catKey && x.id!==p.id).slice(0,4);
}

/* ---------- отзывы ---------- */
const REVIEW_AUTHORS = ['Анна К.','Мария С.','Ольга В.','Екатерина Л.','Ирина П.','Наталья Д.','Светлана М.','Юлия Р.'];
const REVIEW_TEXTS = [
  'Состав действительно чистый, кожа стала мягче уже через неделю. Аромат натуральный, ненавязчивый.',
  'Беру не первый раз. Качество стабильное, упаковка приятная, доставка быстрая.',
  'Подошло чувствительной коже — никакого раздражения. Очень довольна, буду заказывать ещё.',
  'Заметила результат быстро. Чувствуется, что продукт натуральный, без липкости.',
  'Отличное средство по своей цене. Расход экономичный, хватает надолго.',
  'Покупала в подарок — оценили и аромат, и эффект. Рекомендую.',
];
function reviewsFor(p){
  const {rating,count}=ratingFor(p);
  const out=[];
  for(let i=0;i<3;i++){
    const seed=(p.pop*13 + p.name.length*7 + i*29);
    out.push({
      author:REVIEW_AUTHORS[seed%REVIEW_AUTHORS.length],
      text:REVIEW_TEXTS[(seed+i)%REVIEW_TEXTS.length],
      stars: i===0?5:(rating>=5?5:(i%2?5:4)),
      date:['Июнь 2026','Май 2026','Апрель 2026'][i%3],
    });
  }
  return {rating,count,items:out};
}
function reviewsBlock(p){
  const {rating,count,items}=reviewsFor(p);
  const dist=[{s:5,pct:rating>=5?92:84},{s:4,pct:rating>=5?6:12},{s:3,pct:2},{s:2,pct:0},{s:1,pct:0}];
  const bars=dist.map(d=>`<div class="rv-bar"><span class="rv-bs">${d.s}★</span><span class="rv-track"><span style="width:${d.pct}%"></span></span><span class="rv-bp">${d.pct}%</span></div>`).join('');
  const cards=items.map(r=>`
    <article class="rv-card">
      <div class="rv-top">
        <div class="rv-av">${r.author[0]}</div>
        <div class="rv-meta"><div class="rv-name">${r.author} <span class="rv-ver">✓ покупка подтверждена</span></div><div class="rv-date">${r.date}</div></div>
        ${starsHtml(r.stars,'rv-stars')}
      </div>
      <p class="rv-text">${r.text}</p>
    </article>`).join('');
  return `
    <div class="section-head" style="margin-bottom:30px;"><span class="eyebrow">Отзывы покупателей</span><h2 style="font-weight:500;margin-top:12px;">Что говорят о товаре</h2></div>
    <div class="rv-grid">
      <div class="rv-summary">
        <div class="rv-score">${rating.toFixed(1)}</div>
        ${starsHtml(Math.round(rating),'rv-bigstars')}
        <div class="rv-count">${count} отзывов</div>
        <div class="rv-bars">${bars}</div>
        <button class="btn btn-outline btn-sm rv-write" data-consult>Оставить отзыв</button>
      </div>
      <div class="rv-listwrap">
        <div class="rv-list">${cards}</div>
        <button class="btn btn-outline btn-sm rv-more" id="rvMore">Показать все отзывы</button>
      </div>
    </div>`;
}

function benefitsFor(p){
  const map = {
    cosmetics:['Чистый натуральный состав','Без парабенов и агрессивных ПАВ','Подходит для чувствительной кожи'],
    oils:['100% эфирное масло без примесей','Дикорастущее сырьё из Абхазии','Для ароматерапии и ухода'],
    hydro:['0% спирта в составе','Замена тоника и термальной воды','Первичный дистиллят'],
    sets:['Готовая система ухода','Экономия при покупке набором','Фирменная эко-упаковка'],
  };
  return map[p.catKey] || map.cosmetics;
}

function renderProduct(p){
  const root = document.getElementById('productRoot');
  const catLabel = (CATEGORIES.find(c=>c.catKey===p.catKey)||{}).label || p.cat;
  const benefits = benefitsFor(p).map(b=>`<li>${SVG_CHECK} ${b}</li>`).join('');
  const specRows = Object.entries(p.spec).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  root.innerHTML = `
  <div class="crumbs" style="margin-bottom:28px;"><a href="index.html">Главная</a> · <a href="catalog.html">Каталог</a> · <a href="catalog.html?cat=${p.catKey}">${p.cat}</a> · <span>${p.name}</span></div>
  <div class="product-top">
    <div class="pgallery">
      <div class="pthumbs">
        <image-slot id="pimg-${p.id}-1" fit="cover" placeholder="Фото 1"></image-slot>
        <image-slot id="pimg-${p.id}-2" fit="cover" placeholder="Фото 2"></image-slot>
        <image-slot id="pimg-${p.id}-3" fit="cover" placeholder="Фото 3"></image-slot>
      </div>
      <div class="pmain"><image-slot id="pimg-${p.id}-main" fit="contain" placeholder="${p.name}"${PRODIMG[p.id]?` src="${prodImg(p.id)}"`:''}></image-slot></div>
    </div>
    <div class="pinfo">
      <span class="card-cat">${p.cat}</span>
      <h1 class="p-title">${p.name}</h1>
      ${p.lat?`<div class="p-lat">${p.lat}</div>`:''}
      ${ratingRow(p)}
      <div class="p-price">${p.old?`<s>${rub(p.old)}</s>`:''}${rub(p.price)}</div>
      <p class="p-desc">${p.desc}</p>
      <div class="p-add">
        <div class="qty"><button id="qMinus" aria-label="−">−</button><span id="qVal">1</span><button id="qPlus" aria-label="+">+</button></div>
        <button class="btn btn-primary" id="pAdd" style="flex:1;">Добавить в корзину</button>
        <button class="card-fav" id="pFav" data-id="${p.id}" aria-label="В избранное" style="position:static;width:46px;height:46px;border:1px solid var(--line-2);">${SVG.heart}</button>
      </div>
      <ul class="p-benefits">${benefits}</ul>
      <div class="p-deliv">${SVG_TRUCK} Бесплатная доставка от 5000 ₽ · отгрузка 1–2 дня</div>
      ${(window.ANRA_articleForProduct&&window.ANRA_articleForProduct(p.id))?(()=>{const a=window.ANRA_articleForProduct(p.id);return `<a class="p-article" href="blog.html?post=${a.id}"><span class="pa-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V5a2 2 0 0 1 2-2h13v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg></span><span class="pa-txt"><span class="pa-k">${a.cat==='Рецепты'?'Рецепт в блоге':'Статья в блоге'}</span><span class="pa-t">${a.title}</span></span><span class="pa-go">→</span></a>`;})():''}
    </div>
  </div>

  <div class="p-detail">
    <div class="tabs" style="max-width:560px;"><button class="active" id="ptSpec">Характеристики</button><button id="ptDesc">Описание · ANRA AI</button></div>
    <div id="ppSpec" class="p-pane"><table class="spec-table" style="max-width:560px;">${specRows}</table></div>
    <div id="ppDesc" class="p-pane" style="display:none;max-width:720px;">
      <div class="ai-banner"><div class="ai-ico">${SVG.robot}</div><div><b>ANRA AI</b><span>Искусственный интеллект расскажет о товаре</span></div></div>
      <div class="ai-content" id="pDescContent"></div>
    </div>
  </div>

  <section class="p-reviews" id="reviews">${reviewsBlock(p)}</section>

  <section class="p-related">
    <div class="section-head" style="margin-bottom:36px;"><span class="eyebrow">Вам может понравиться</span><h2 style="font-weight:500;margin-top:12px;">Из той же линейки</h2></div>
    <div class="grid">${relatedFor(p).map(productCard).join('')}</div>
  </section>`;

  // qty
  let qty=1;
  const qv=document.getElementById('qVal');
  document.getElementById('qMinus').addEventListener('click',()=>{qty=Math.max(1,qty-1);qv.textContent=qty;});
  document.getElementById('qPlus').addEventListener('click',()=>{qty++;qv.textContent=qty;});
  document.getElementById('pAdd').addEventListener('click',()=>{ addToCart(p.id, qty); openCart(); });
  document.getElementById('pFav').addEventListener('click',e=>{ toggleFav(p.id); });
  // tabs
  document.getElementById('ptSpec').addEventListener('click',()=>pSwitch('spec',p));
  document.getElementById('ptDesc').addEventListener('click',()=>pSwitch('desc',p));
  const rvMore=document.getElementById('rvMore');
  if(rvMore) rvMore.addEventListener('click',()=>{ document.querySelector('.rv-list').classList.add('open'); rvMore.style.display='none'; });
}

function pSwitch(t,p){
  document.getElementById('ptSpec').classList.toggle('active',t==='spec');
  document.getElementById('ptDesc').classList.toggle('active',t==='desc');
  document.getElementById('ppSpec').style.display = t==='spec'?'block':'none';
  document.getElementById('ppDesc').style.display = t==='desc'?'block':'none';
  if(t==='desc') pGenDesc(p);
}
async function pGenDesc(p){
  const el=document.getElementById('pDescContent');
  if(pDescCache[p.id]){ el.innerHTML=pDescCache[p.id]; return; }
  el.innerHTML=`<div class="typing">ANRA AI генерирует описание <i></i><i></i><i></i></div>`;
  const fb=aiFallback(p);
  try{
    if(window.claude && window.claude.complete){
      const prompt=`Ты — ANRA AI, помощник бренда натуральной косметики ANRA (Абхазия, дикорастущее сырьё, без спирта и химии). Напиши продающее, тёплое и честное описание товара «${p.name}» (${p.cat}). Характеристики: ${JSON.stringify(p.spec)}. Структура строго в HTML без markdown: один <p> вступления; <h4>Особенности</h4> и <ul> из 3-4 <li>; <h4>Как применять</h4> и <p>. Только на русском, без воды, тон премиального натурального бренда, без emoji.`;
      const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),12000));
      let out=await Promise.race([window.claude.complete(prompt), timeout]);
      if(out) out=out.replace(/```[a-z]*\n?/gi,'').replace(/```/g,'').trim();
      const html = out && out.includes('<') ? out : fb;
      pDescCache[p.id]=html; el.innerHTML=html;
    } else { pDescCache[p.id]=fb; el.innerHTML=fb; }
  }catch(e){ el.innerHTML=fb; }
}

const SVG_CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
const SVG_TRUCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="6" width="13" height="11" rx="1"/><path d="M14 9h4l3 3v5h-7z"/><circle cx="6" cy="19" r="1.6"/><circle cx="18" cy="19" r="1.6"/></svg>';

document.addEventListener('DOMContentLoaded', ()=>{
  initShared();
  const id = new URLSearchParams(location.search).get('id');
  const p = ALLPRODUCTS.find(x=>x.id===id) || ALLPRODUCTS[0];
  document.title = p.name + ' — ANRA';
  renderProduct(p);
  updateFavBadge();
});
