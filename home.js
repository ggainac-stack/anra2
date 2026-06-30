/* ============ ANRA — home.js ============ */

const BLOG = [
  { tags:['#Гидролаты'], title:'Чем гидролат отличается от тоника и термальной воды', lead:'Разбираем состав и три способа применять гидролат каждый день.', read:'4 мин' },
  { tags:['#Ароматерапия'], title:'Хвойные масла Абхазии: как они работают', lead:'Криптомерия, лавр и кедр — польза дикорастущих хвойных для тела и ума.', read:'6 мин' },
  { tags:['#Уход'], title:'Уход за чувствительной кожей без агрессии', lead:'Почему натуральные формулы — мягкая замена салонной косметике.', read:'5 мин' },
  { tags:['#Бизнес'], title:'Натуральное сырьё для бренда: на что смотреть', lead:'Гид по выбору поставщика эфирных масел и гидролатов оптом.', read:'7 мин' },
];

/* ---------- плитки категорий ---------- */
const CAT_TILES = [
  { key:'cosmetics', cls:'c-cosm',  label:'Косметика', note:'Кремы, флюиды, сыворотки' },
  { key:'oils',      cls:'c-oils',  label:'Эфирные масла', note:'100% чистые дистилляты' },
  { key:'hydro',     cls:'c-hydro', label:'Гидролаты', note:'Тоник, спрей, уход 3-в-1' },
  { key:'sets',      cls:'c-sets',  label:'Наборы', note:'Готовые бьюти-системы' },
];
function renderCatTiles(){
  const CATIMG={cosmetics:'p-body-cream.png',oils:'p-cedar-oil.png',hydro:'p-cedar-hydro.png',sets:'p-set.png'};
  $('#catTiles').innerHTML = CAT_TILES.map(c=>{
    const n = ALLPRODUCTS.filter(p=>p.catKey===c.key).length;
    return `<a class="cat-tile ${c.cls}" href="catalog.html?cat=${c.key}">
      <div class="ct-art"><image-slot id="cat-${c.key}" fit="contain" placeholder="${c.label}" src="${CATIMG[c.key]?CATIMG[c.key]+'?v=20260630c':''}"></image-slot></div>
      <h3>${c.label}</h3>
      <span class="ct-note">${c.note}</span>
      <span class="ct-go">${n} товаров <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    </a>`;
  }).join('');
}

/* ---------- бестселлеры ---------- */
let teaserCat = 'all';
function renderTeaserFilters(){
  $('#teaserFilters').innerHTML = CATEGORIES.map(c=>
    `<button data-cat="${c.key}" class="${c.key===teaserCat?'active':''}">${c.label}</button>`).join('');
}
function renderTeaser(){
  const list = (teaserCat==='all' ? ALLPRODUCTS : ALLPRODUCTS.filter(p=>p.catKey===teaserCat))
    .slice().sort((a,b)=>b.pop-a.pop).slice(0,4);
  $('#teaserGrid').innerHTML = list.map(productCard).join('');
}

/* ---------- гидролаты (фокус) ---------- */
function renderHydro(){
  const el=$('#hydroGrid'); if(!el) return;
  el.innerHTML = ALLPRODUCTS.filter(p=>p.catKey==='hydro').slice(0,3).map(p=>`
    <article class="hcard">
      ${slot('h-'+p.id, p.name, prodImg(p.id))}
      <div class="hc-body">
        <h3>${p.name}</h3>
        ${p.lat?`<div class="lat">${p.lat}</div>`:''}
        <p>${p.desc||''}</p>
        <div class="hc-foot">
          <div class="price" style="color:#fff;">${rub(p.price)}</div>
          <a class="btn btn-light btn-sm" href="product.html?id=${p.id}">Выбрать</a>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- наборы ---------- */
function renderSets(){
  const el=$('#setGrid'); if(!el) return;
  el.innerHTML = ALLPRODUCTS.filter(p=>p.catKey==='sets').slice(0,3).map((p,i)=>`
    <article class="set">
      <div class="set-media">${slot('set-'+p.id, p.name, prodImg(p.id))}<span class="set-step">Программа 0${i+1}</span></div>
      <div class="set-body">
        <h3>${p.name}</h3>
        <p>${p.desc||''}</p>
        <div class="set-foot">
          <span class="price">${rub(p.price)}</span>
          <a href="product.html?id=${p.id}" class="btn btn-primary btn-sm">Заказать набор</a>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- квиз-подбор ---------- */
const QUIZ = [
  { q:'Для чего ищете уход?', sub:'Шаг 1 из 3', a:[
    { t:'Уход за лицом', goal:'face' },
    { t:'Уход за телом', goal:'body' },
    { t:'Аромат и настроение', goal:'mood' },
  ]},
  { q:'Какая у вас кожа?', sub:'Шаг 2 из 3', a:[
    { t:'Сухая, обезвоженная', skin:'dry' },
    { t:'Жирная или комбинированная', skin:'oily' },
    { t:'Чувствительная', skin:'sensitive' },
    { t:'Нормальная', skin:'normal' },
  ]},
  { q:'Что вам ближе?', sub:'Шаг 3 из 3', a:[
    { t:'Отдельные средства', format:'single' },
    { t:'Готовый набор', format:'set' },
  ]},
];
let quizStep = 0;
const quizAns = {};

function renderQuiz(){
  const panel = $('#quizPanel');
  if(quizStep < QUIZ.length){
    const step = QUIZ[quizStep];
    panel.innerHTML = `
      <span class="eyebrow">Подбор ухода · ANRA AI</span>
      <div class="quiz-progress"><span style="width:${(quizStep)/QUIZ.length*100}%"></span></div>
      <div class="quiz-sub">${step.sub}</div>
      <h2 class="quiz-q">${step.q}</h2>
      <div class="quiz-opts">${step.a.map((o,i)=>`<button class="quiz-opt" data-i="${i}">${o.t}</button>`).join('')}</div>
      ${quizStep>0?`<button class="quiz-back" id="quizBack">← Назад</button>`:''}
    `;
  } else {
    const recs = quizRecommend();
    panel.innerHTML = `
      <span class="eyebrow">Готово · ANRA AI</span>
      <h2 class="quiz-q">Мы подобрали для вас</h2>
      <p class="quiz-result-sub">На основе ответов — подойдёт для вашей цели и типа кожи.</p>
      <div class="quiz-recs">${recs.map(quizRecRow).join('')}</div>
      <div class="quiz-actions">
        <a href="catalog.html?cat=${quizCatKey()}" class="btn btn-primary">Смотреть в каталоге</a>
        <button class="btn btn-outline" id="quizRestart">Пройти заново</button>
      </div>
    `;
  }
}
function quizCatKey(){
  if(quizAns.format==='set') return 'sets';
  if(quizAns.goal==='mood') return 'oils';
  if(quizAns.goal==='face') return 'cosmetics';
  if(quizAns.goal==='body') return 'cosmetics';
  return 'all';
}
function quizRecommend(){
  let pool;
  if(quizAns.format==='set') pool = ALLPRODUCTS.filter(p=>p.catKey==='sets');
  else if(quizAns.goal==='mood') pool = ALLPRODUCTS.filter(p=>p.catKey==='oils');
  else if(quizAns.goal==='body') pool = ALLPRODUCTS.filter(p=>/тела|body/i.test(p.name) || p.catKey==='hydro');
  else pool = ALLPRODUCTS.filter(p=>p.catKey==='cosmetics' || p.catKey==='hydro');
  if(quizAns.skin==='sensitive') pool = pool.sort((a,b)=> (/глаз|пенк|гидролат/i.test(b.name)?1:0)-(/глаз|пенк|гидролат/i.test(a.name)?1:0));
  pool = pool.slice().sort((a,b)=>b.pop-a.pop);
  if(pool.length<3) pool = pool.concat(ALLPRODUCTS.filter(p=>!pool.includes(p)).sort((a,b)=>b.pop-a.pop));
  return pool.slice(0,3);
}
function quizRecRow(p){
  return `<a class="qrec" href="product.html?id=${p.id}">
    <div class="qrec-img">${slot('q-'+p.id, p.name, prodImg(p.id))}</div>
    <div class="qrec-body"><div class="qrec-cat">${p.cat}</div><div class="qrec-name">${p.name}</div></div>
    <div class="qrec-price">${rub(p.price)}</div>
  </a>`;
}

/* ---------- блог ---------- */
function renderBlog(){
  $('#blogGrid').innerHTML = BLOG.map((p,i)=>`
    <a class="post" href="blog.html">
      ${slot('blog-'+i, 'Обложка статьи')}
      <div class="pb">
        <div class="ptags">${p.tags.map(t=>`<span class="ptag">${t}</span>`).join('')}</div>
        <h3>${p.title}</h3>
        <p class="lead">${p.lead}</p>
        <div class="meta">${p.read} чтения · Блог ANRA</div>
      </div>
    </a>`).join('');
}

document.addEventListener('DOMContentLoaded', ()=>{
  // видео в hero: показываем, только если задан источник
  const hv=document.querySelector('.hero .hero-video');
  if(hv){
    const src=hv.querySelector('source');
    const has=(src&&src.getAttribute('src'))||hv.getAttribute('src');
    if(has){ const host=hv.closest('.hero'); host&&host.classList.add('has-video'); hv.play&&hv.play().catch(()=>{}); }
  }
  renderCatTiles(); renderTeaserFilters(); renderTeaser(); renderHydro(); renderSets(); renderQuiz(); renderBlog();
  initShared();

  const lf=$('#leadForm'); if(lf) lf.addEventListener('submit', e=>{
    e.preventDefault();
    if(!lf.name.value.trim()||!lf.contact.value.trim()){ toast('Заполните имя и контакт'); return; }
    toast('Заявка отправлена! Свяжемся с вами на вашем языке.'); lf.reset();
  });

  $('#teaserFilters').addEventListener('click', e=>{
    const b=e.target.closest('[data-cat]'); if(!b) return;
    teaserCat=b.dataset.cat; renderTeaserFilters(); renderTeaser();
  });

  // quiz
  $('#quizPanel').addEventListener('click', e=>{
    const opt=e.target.closest('.quiz-opt');
    if(opt){
      const choice = QUIZ[quizStep].a[+opt.dataset.i];
      Object.assign(quizAns, choice);
      delete quizAns.t;
      quizStep++; renderQuiz(); return;
    }
    if(e.target.closest('#quizBack')){ quizStep=Math.max(0,quizStep-1); renderQuiz(); return; }
    if(e.target.closest('#quizRestart')){ quizStep=0; for(const k in quizAns) delete quizAns[k]; renderQuiz(); return; }
  });
});
