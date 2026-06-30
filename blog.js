/* ============ ANRA — blog.js ============ */
const POSTS = (window.ANRA_ARTICLES || []);

let blogTag = 'Все';
function blogTags(){
  // Рецепты выводим сразу после «Все»
  const cats = Array.from(new Set(POSTS.map(p=>p.cat)));
  cats.sort((a,b)=> (a==='Рецепты'?-1:b==='Рецепты'?1:0));
  return ['Все', ...cats];
}
function renderBlogTags(){
  $('#blogTags').innerHTML = blogTags().map(t=>
    `<button data-tag="${t}" class="${t===blogTag?'active':''}">${t}</button>`).join('');
}
function renderBlogList(){
  const list = blogTag==='Все' ? POSTS : POSTS.filter(p=>p.cat===blogTag);
  $('#blogGrid').innerHTML = list.map((p,i)=>`
    <a class="post" href="blog.html?post=${p.id}" data-post="${p.id}">
      ${slot('bp-'+p.id, 'Обложка статьи')}
      <div class="pb">
        <div class="ptags"><span class="ptag${p.cat==='Рецепты'?' ptag-recipe':''}">#${p.cat}</span></div>
        <h3>${p.title}</h3>
        <p class="lead">${p.lead}</p>
        <div class="meta">${p.date} · ${p.read} чтения</div>
      </div>
    </a>`).join('');
}

/* модальное окно статьи */
function buildArticleModal(){
  if(document.getElementById('artModal')) return;
  const m=document.createElement('div');
  m.className='modal-back'; m.id='artModal';
  m.innerHTML=`<div class="drawer art-drawer">
    <div class="drawer-head"><span class="dh-title" id="artCat">Статья</span><button class="icon-btn" id="artClose" aria-label="Закрыть"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>
    <div class="drawer-body">
      <div class="art-cover">${slot('art-cover','Обложка статьи')}</div>
      <h2 class="art-title" id="artTitle"></h2>
      <div class="art-meta" id="artMeta"></div>
      <div class="ai-content" id="artBody"></div>
      <div class="art-products" id="artProducts"></div>
    </div>
  </div>`;
  document.body.appendChild(m);
  const close=()=>{ m.classList.remove('open'); document.body.style.overflow=''; history.replaceState(null,'',location.pathname); };
  m.querySelector('#artClose').addEventListener('click', close);
  m.addEventListener('click', e=>{ if(e.target===m) close(); });
  window.ANRA_closeArt=close;
}
function openArticle(id){
  const a=window.ANRA_articleById(id); if(!a) return;
  buildArticleModal();
  $('#artCat').textContent = a.cat;
  $('#artTitle').textContent = a.title;
  $('#artMeta').textContent = a.date+' · '+a.read+' чтения';
  $('#artBody').innerHTML = a.body || ('<p>'+a.lead+'</p>');
  // связанные товары
  const prods=(a.products||[]).map(pid=> (typeof ALLPRODUCTS!=='undefined') ? ALLPRODUCTS.find(p=>p.id===pid):null).filter(Boolean);
  $('#artProducts').innerHTML = prods.length ? '<h4 class="art-ph">Товары из рецепта</h4>'+prods.map(p=>
    `<a class="art-prod" href="product.html?id=${p.id}"><span class="ap-img">${slot('ap-'+p.id,p.name)}</span><span class="ap-info"><span class="ap-name">${p.name}</span><span class="ap-price">${rub(p.price)}</span></span><span class="ap-go">Купить →</span></a>`).join('') : '';
  $('#artModal').classList.add('open'); document.body.style.overflow='hidden';
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderBlogTags(); renderBlogList(); initShared();
  $('#blogTags').addEventListener('click', e=>{
    const b=e.target.closest('[data-tag]'); if(!b) return;
    blogTag=b.dataset.tag; renderBlogTags(); renderBlogList();
  });
  $('#blogGrid').addEventListener('click', e=>{
    const a=e.target.closest('[data-post]'); if(a){ e.preventDefault(); openArticle(a.dataset.post); history.replaceState(null,'','?post='+a.dataset.post); }
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'&&window.ANRA_closeArt) window.ANRA_closeArt(); });
  // открыть статью по ?post=
  const pid=new URLSearchParams(location.search).get('post');
  if(pid) openArticle(pid);
});
