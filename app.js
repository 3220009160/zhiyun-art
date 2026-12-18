'use strict';
const $ = id => document.getElementById(id);
const en = () => new URLSearchParams(location.search).get('lang') === 'en';
const t = pair => pair[en() ? 1 : 0];
const tr = (zh,eng) => t([zh,eng]);
const pad = n => String(n).padStart(2,'0');
const [viewer,canvas,large] = ['viewer','canvas','large'].map($);
const featuredIds = [0,1,10,3];
const featured = [['Alice','The Dream of Ales'], ['Marianna',''], ['Cold War',''], ['Oriental Secret Room','']];
let slide = 0, filter = 0, active = -1, frame = 0, touch;
const slug = id => '#project-' + id;
const bio = [
  "独立自主，细致有耐心。习惯结合角色经历与动作推敲服装和道具，用三维场景验证造型。多次担任小组组长，善于倾听意见、协调分工。曾在两人团队中主导游戏《Fairy Tailor》的美术制作流程。",
  "I work independently and pay close attention to detail. I design costumes and props around each character’s story and movements, then test them in 3D. I’ve led several teams, coordinated tasks and acted on feedback. In a team of two, I led art production for Fairy Tailor."
];
function chooseSlide(i) {
  slide = i;
  const [title,sub] = featured[i];
  $('hero').dataset.slide = i;
  $('scene').src = 'art/h'+featuredIds[i]+'.webp';
  $('scene').alt = projects[featuredIds[i]][0];
  $('headline').textContent = title;
  $('headline').classList.toggle('long', i !== 0);
  $('tag').textContent = t(projects[featuredIds[i]][2]);
  $('subtitle').textContent = sub;
  $('open').href = slug(featuredIds[i]);
  Array.from($('slides').children).forEach((button,j) => {
    button.setAttribute('aria-pressed',i === j);
    button.classList.toggle('active',i === j);
  });
}
const projectTitle=id=>id===17?tr('本科练习','Undergraduate Studies'):projects[id][0];
const wideProjects=new Set([0,10,2,4,17,11,5,14,13,20,12]);
function rigMedia(n) {
  const clips={301:[1],304:[2],320:[3],321:[4,5]}[n];
  if(!clips)return '';
  return '<div class="clips">'+clips.map(i=>`<video controls playsinline preload="none" poster="art/rig-${i}.jpg" aria-label="${tr('绑定演示','Rigging demo')} ${i}" src="art/rig-${i}.mp4"></video>`).join('')+'</div>';
}
function covers() {
  $('gallery').innerHTML = order.filter(id => !filter || projects[id][1].includes(filter)).map(id => {
    const [name,,kind] = projects[id];
    const image = id === 12 ? '105.jpg' : 'c'+id+'.webp';
    return `<a class="tile" href="${slug(id)}"><div class="cover"><img loading="lazy" decoding="async" src="art/${image}" alt=""></div>
       <h3>${projectTitle(id)}</h3><span>${t(kind)}${projects[id][4] ? ' · '+t(projects[id][4]) : ''}</span></a>`;
  }).join('');
  Array.from($('filters').children).forEach((button,j) => {
    button.setAttribute('aria-pressed',filter === j);
    button.classList.toggle('active',filter === j);
  });
}
function language() {
  document.documentElement.lang = tr('zh-CN','en');
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t.split('|')); });
  $('lang').textContent = tr('EN','中文');
  $('lang').setAttribute('aria-label',tr('View in English','切换至中文'));
  $('bio').textContent = t(bio);
  $('filters').setAttribute('aria-label',tr('作品分类','Filter projects'));
  $('slides').setAttribute('aria-label',tr('精选作品','Featured work'));
  viewer.setAttribute('aria-label',tr('作品大图','Image viewer'));
  $('filters').replaceChildren(...categories.map((label,i) => {
    const btn = document.createElement('button');
    btn.textContent = t(label);
    btn.onclick = () => { filter = i; covers(); };
    return btn;
  }));
  $('slides').replaceChildren(...featured.map((_,i) => {
    const btn = document.createElement('button');
    btn.setAttribute('aria-label',projects[featuredIds[i]][0]);
    btn.style.backgroundImage = 'url(art/h'+featuredIds[i]+'.webp)';
    btn.onclick = () => chooseSlide(i);
    return btn;
  }));
  chooseSlide(slide);
  covers();
}
function showProject(id) {
  const title=projectTitle(id);
  const [,,kind,description,collab,role] = projects[id];
  const next = order[(order.indexOf(id)+1)%order.length];
  const back = '<a href="#works" class="back">'+tr('全部作品','All projects')+'</a>';
  const demo = id === 20 ? `<a class="demo" target="_blank" rel="noopener noreferrer" href="https://youtu.be/eK8QPoJ-RuA">${tr('观看游戏演示','Watch gameplay')} · YouTube</a>` : '';
  const pdfFile = {12:'facial-rigging',11:'learning-you-leaving-you',13:'cinematography-ii',14:'cinematography-i'}[id];
  const documentLink = pdfFile ? `<a class="demo" href="documents/${pdfFile}.pdf" target="_blank" rel="noopener">${tr('打开完整 PDF','Open full PDF')} · ${pages[id].length}${tr(' 页',' pages')}</a>` : '';
  const photos = pages[id].map((n,j) => {
    const [width,height] = sizes[n];
    const label = title + tr(' · 图板 ',' · Sheet ') + (j+1);
    const sheetWidth = wideProjects.has(id) ? '100%' : `min(100%,${width}px,${(width*95/height).toFixed(2)}svh)`;
    return `<button class="sheet${height>width?' portrait':''}"  style="width:${sheetWidth};aspect-ratio:${width}/${height}" aria-label="${tr('放大','Enlarge ')}${label}" data-frame="${j}">
      <img src="art/${n}.jpg?v=read1" width="${width}" height="${height}" alt="${label}" ${j ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}></button>${rigMedia(n)}`;
  }).join('');
  $('project').innerHTML = `<div class="row">${back}<small>${t(kind)}</small></div>
    <h1 tabindex="-1">${title}</h1><div class="intro"><p>${t(description)}</p>${role ? `<section class="contribution"><h2>${tr('我的职责','My contribution')}<span>${t(collab)}</span></h2><p>${t(role)}</p></section>` : ''}${demo}${documentLink}</div>
    <div class="sheets">${photos}</div>
    <div class="more">${back}<a href="${slug(next)}">${tr('下一项','Next')} &nbsp;·&nbsp; ${projectTitle(next)}</a></div>`;
  $('project').querySelectorAll('.sheet img').forEach(img=>{
    const markReady = () => img.parentElement?.classList.add('loaded');
    if(img.complete && img.naturalWidth) markReady();
    else {
      img.onload=markReady;
      img.onerror=()=>img.parentElement?.classList.add('error');
    }
  });
}
history.scrollRestoration = 'manual';
function route(restore,keepLanguagePosition=false) {
  if (viewer.open) viewer.close();
  const id = Number(location.hash.match(/^#project-(\d+)$/)?.[1]);
  active = id===18 ? 17 : order.includes(id) ? id : -1;
  $('project').classList.toggle('reading',wideProjects.has(active));
  $('project').dataset.project=active;
  $('home').hidden = active !== -1;
  $('project').hidden = active === -1;
  if (active !== -1) {
    document.title = projectTitle(active) + ' | Zhiyun Chen';
    showProject(active);
    if (!keepLanguagePosition) document.querySelector('#project h1').focus({preventScroll:true});
  } else {
    $('project').replaceChildren();
    document.title = tr('陈芷蕴 · Zhiyun Chen | 角色原画与概念设计','Zhiyun Chen | Character Design & Game Art');
  }
  if (restore != null) window.scrollTo(0,restore);
  else if (active === -1 && ['#works','#about','#contact'].includes(location.hash)) $(location.hash.slice(1)).scrollIntoView();
  else window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  const target = link.hash;
  if (target === '#works' && active !== -1) { filter = 0; covers(); }
  if (location.hash !== target) {
    history.replaceState({scroll:window.scrollY,filter:filter,slide},'');
    history.pushState(null,'',target);
  }
  route();
});
window.addEventListener('popstate',e=>{
  if(viewer.open) viewer.close();
  filter = e.state?.filter ?? 0;
  slide = e.state?.slide ?? slide;
  language();
  route(e.state?.scroll);
});
$('lang').onclick = () => {
  const old = scrollY;
  const url = new URL(location.href);
  if (en()) url.searchParams.delete('lang'); else url.searchParams.set('lang','en');
  history.replaceState(history.state,'',url);
  language();
  route(old,true);
};
$('top').onclick = () => window.scrollTo(0,0);
function zoom(big,point) {
  const rect = large.getBoundingClientRect();
  const x = point ? point.clientX / canvas.clientWidth : .5;
  const y = point ? point.clientY / canvas.clientHeight : .5;
  const fit = Math.min(rect.width / large.naturalWidth,rect.height / large.naturalHeight);
  const imageX = .5 + (x-.5)*rect.width/(large.naturalWidth*fit);
  const imageY = large.classList.contains("reading-fit") ? (canvas.scrollTop+y*canvas.clientHeight)/rect.height : .5 + (y-.5)*rect.height/(large.naturalHeight*fit);
  large.classList.toggle('big',big);
  $('zoom').textContent = big ? tr('适应屏幕','Fit') : tr('放大','Zoom');
  canvas.scrollTo(big ? large.offsetWidth*imageX - canvas.clientWidth*x : 0,big ? large.offsetHeight*imageY - canvas.clientHeight*y : 0);
}
function showImage(index) {
  const group = pages[active];
  frame = (index + group.length) % group.length;
  const [w,h]=sizes[group[frame]];
  large.classList.toggle('reading-fit',wideProjects.has(active) && h>w);
  large.width=w; large.height=h;
  large.src = 'art/'+group[frame]+'.jpg?v=read1';
  large.alt = projectTitle(active)+' · '+(frame+1);
  $('count').textContent = pad(frame+1)+' / '+pad(group.length);
  $('prev').hidden = $('next').hidden = group.length === 1;
  if (!viewer.open) viewer.showModal();
  zoom(false);
}
$('project').onclick = e => {
  const button = e.target.closest('.sheet');
  if (button) showImage(Number(button.dataset.frame));
};
$('close').onclick = () => viewer.close();
$('prev').onclick = () => showImage(frame-1);
$('next').onclick = () => showImage(frame+1);
$('zoom').onclick = () => zoom(!large.classList.contains('big'));
large.onclick = e => zoom(!large.classList.contains('big'), e);
viewer.addEventListener('keydown',e=>{
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    showImage(frame + (e.key === 'ArrowLeft' ? -1 : 1));
  }
});
canvas.addEventListener('touchstart',e=>{touch = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
canvas.addEventListener('touchend',e=>{
  if (!touch || large.classList.contains('big')) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy)) showImage(frame+(dx<0?1:-1));
  touch=null;
},{passive:true});
language();
route();
