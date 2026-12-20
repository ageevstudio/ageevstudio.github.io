'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const catalog=PORTFOLIO.sections.flatMap(s=>s.items.map(w=>({...w,ai:s.id==='ai-videos'||w.id==='disco'})));
const dialog=$('dialog'),film=$('dialog video'),grid=$('.grid'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let lang='ru', queue=[],index=0,mode='home',filter='all',flight=null,oldURL='',activePreview=null;
try{const saved=localStorage.getItem('ageev.lang');if(languages.includes(saved))lang=saved}catch{}
const t=k=>strings[k].split('|')[languages.indexOf(lang)];
const filters={all:()=>true,wide:w=>!w.vertical&&!w.square,tall:w=>w.vertical,short:w=>w.vertical&&w.id!=='on-moi'};
const label=w=>{
 if(lang==='ru')return w;
 const [title,text]=translations[w.id].split('|')[languages.indexOf(lang)-1].split('/');
 return {...w,title,text,kind:w.vertical?(filters.short(w)?t('short'):t('tall')):w.square?'Telegram':w.ai?t('ai'):t('wide')};
};
function localize(){
 document.documentElement.lang=lang;
 document.title=t('name')+' — '+t('edit')+' / '+t('ai');
 $('#lang').value=lang;
 $('.brand').lastChild.textContent=t('name');
 for(const [selector,key] of Object.entries({'#bio':'about','#editTitle':'edit','#aiTitle':'ai','.dark p':'editsub','.light p':'aisub','.feature h2':'archive','.feature p':'story'}))$(selector).textContent=t(key);
 $('.mini').textContent='←  '+t('back');
 $('.show').textContent='▶  '+t('reel');
 $('.watch').textContent='▶  '+t('watch');
 for(const key of ['close','prev','next'])$('#'+key).setAttribute('aria-label',t(key));
 $('.compare input').setAttribute('aria-label',t('compare'));
 $$('.compare img').forEach(im=>im.alt='');
 $('.filters').replaceChildren();
 for(const key of Object.keys(filters)){
  const b=document.createElement('button');b.textContent=t(key);b.dataset.key=key;
  b.onclick=()=>{if(filter!==key){filter=key;render(true)}};
  $('.filters').append(b);
 }
}
$('#lang').onchange=e=>{
 lang=e.target.value;try{localStorage.setItem('ageev.lang',lang)}catch{}
 localize();route(false,true);
};
function stopPreview(){
 if(!activePreview)return;
 const v=activePreview;activePreview=null;
 v.pause();v.removeAttribute('src');v.load();v.remove();
}
function preview(card,w){
 if(reduce.matches||flight||dialog.open||!matchMedia('(hover:hover)').matches)return;
 stopPreview();
 const v=document.createElement('video');activePreview=v;
 v.muted=true;v.playsInline=true;v.loop=true;v.src='media/'+w.id+'.preview.mp4?v=studio';
 v.onplaying=()=>v.classList.add('ready');
 card.querySelector('img').after(v);v.play().catch(()=>{});
}
function render(animate=false){
 stopPreview();
 grid.classList.toggle('vertical',['short','tall'].includes(filter));
 grid.replaceChildren();
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===filter));
 const list=catalog.filter(w=>w.ai===(mode==='ai')&&filters[filter](w));
 list.forEach((w,i)=>{
  const item=label(w),b=document.createElement('button');b.className='card';b.dataset.id=w.id;
  b.innerHTML='<span class="pic"><img alt=""><small></small></span><b></b><small></small>';
  const img=b.querySelector('img');img.loading=i<8?'eager':'lazy';img.src='media/'+w.id+'.jpg';
  if((w.vertical||w.square)&&!grid.classList.contains('vertical')){
   const pic=img.parentNode;pic.classList.add('framed');
   pic.style.setProperty('--still','url("media/'+w.id+'.jpg")');
  }
  b.querySelector('.pic small').textContent=w.time;
  b.querySelector('b').textContent=item.title;
  b.lastChild.textContent=item.kind+' · '+(w.square?'1:1':w.vertical?'9:16':'16:9');
  b.onclick=()=>play(w,list);
  b.onmouseenter=()=>preview(b,w);b.onmouseleave=stopPreview;
  grid.append(b);
  if(animate&&!reduce.matches)b.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,delay:Math.min(i,5)*32,fill:'backwards',easing:'ease-out'});
 });
}
function replaceHash(hash){
 try{history.replaceState(null,'',location.href.split('#')[0]+hash)}catch{}
}
const mediaSizes={
 "ai-photo-live": [
  394162,
  394162
 ],
 "city": [
  281879230,
  97234987
 ],
 "coffee": [
  74055961,
  32337857
 ],
 "corporate": [
  1127378524,
  101604664
 ],
 "course": [
  113554310,
  34885516
 ],
 "disco": [
  18660857,
  18660857
 ],
 "dnd-main": [
  207614455,
  49825768
 ],
 "dnd-r1": [
  59404464,
  19354199
 ],
 "dnd-r2": [
  43744343,
  16315543
 ],
 "dnd-r3": [
  73168448,
  22552787
 ],
 "japan": [
  121652673,
  44928435
 ],
 "mini-film": [
  84832673,
  84832665
 ],
 "on-moi": [
  190692846,
  65284807
 ],
 "party": [
  145896176,
  76376671
 ],
 "perfume": [
  80096450,
  38001941
 ],
 "phone-drop": [
  17312637,
  17312637
 ],
 "phone-repair": [
  4229323,
  5229614
 ],
 "reel1": [
  37110917,
  10330501
 ],
 "reel2": [
  31338103,
  9748637
 ],
 "santa-circle": [
  7319478,
  7319478
 ],
 "santa-h": [
  25448287,
  25448287
 ],
 "showreel": [
  51763405,
  23316909
 ],
 "wed-r1": [
  55437591,
  18106101
 ],
 "wed-r2": [
  71914886,
  21155753
 ],
 "wed-r3": [
  74646420,
  23461355
 ]
};
const originalURL='https://github.com/ageevstudio/ageevstudio.github.io/releases/download/v1.0.0/';
const webURL='https://firstdebuger.github.io/Portfolio/media/';
const quality=$('#quality'),notice=$('#notice');
const ui={
 quality:'Качество видео|Video quality|Videoqualität|Calidad de vídeo|Qualité vidéo|视频画质',
 original:'Оригинал|Original|Original|Original|Original|原画',
 web:'Веб-версия|Web version|Webversion|Versión web|Version web|网络版',
 fallback:'Открыта резервная версия|Playing backup version|Ersatzversion aktiv|Reproduciendo copia de respaldo|Lecture de secours|正在播放备用版本',
 error:'Не удалось загрузить видео|Video unavailable|Video nicht verfügbar|Vídeo no disponible|Vidéo indisponible|视频无法加载'
};
const msg=k=>ui[k].split('|')[languages.indexOf(lang)];
let preference=navigator.connection?.saveData?'web':'original',loadTimer;
try{const q=localStorage.getItem('ageev.quality');if(['web','original'].includes(q))preference=q}catch{}
function resetSource(){
 clearTimeout(loadTimer);
 film.onerror=film.onloadedmetadata=film.oncanplay=null;
}
function loadVideo(id,source,position=0,resume=true,retry=true){
 resetSource();
 quality.value=source;
 notice.textContent=retry?'':msg('fallback');
 film.src=source==='original'?originalURL+id+'.mp4':webURL+id+'.mp4?v=studio';
 const fail=()=>{
  if(!dialog.open)return;
  const at=film.currentTime||position;
  resetSource();
  if(retry)loadVideo(id,source==='original'?'web':'original',at,resume,false);
  else notice.textContent=msg('error');
 };
 film.onerror=fail;
 film.onloadedmetadata=()=>{if(position>0)film.currentTime=Math.min(position,film.duration)};
 film.oncanplay=()=>clearTimeout(loadTimer);
 if(retry&&resume)loadTimer=setTimeout(()=>{if(film.readyState<2)fail()},16000);
 if(resume)film.play().catch(()=>{});
}
quality.onchange=()=>{
 preference=quality.value;
 try{localStorage.setItem('ageev.quality',preference)}catch{}
 loadVideo(queue[index].id,preference,film.currentTime,!film.paused||!!film.error);
};
function play(w,list=[w]){
 stopPreview();queue=list;index=queue.indexOf(w);
 if(!dialog.open){oldURL='#'+(mode==='home'?'':mode);dialog.showModal()}
 const item=translations[w.id]?label(w):w;
 $('#heading').textContent=item.title;
 $('dialog p').textContent=item.text||'';
 dialog.classList.toggle('bio',!w.id);
 $('.playerbar').hidden=list.length<2;
 $('#meta').textContent=(w.time||'')+' · '+(w.square?'1:1':w.vertical?'9:16':'16:9');
 film.hidden=!w.id;
 $('.sources').hidden=!w.id;
 if(w.id){
  film.poster=w.id==='showreel'?'cover-perfume.jpg':w.id==='ai-photo-live'?'media/ai-photo-color.jpg':'media/'+w.id+'.jpg';
  const sizes=mediaSizes[w.id];
  quality.setAttribute('aria-label',msg('quality'));
  ['original','web'].forEach((key,i)=>{
   const bytes=sizes[i];
   quality.options[i].textContent=msg(key)+' · '+(bytes>=1e9?(bytes/1e9).toFixed(2)+' GB':Math.max(1,Math.round(bytes/1e6))+' MB');
  });
  loadVideo(w.id,preference);
  if(translations[w.id])replaceHash('#'+w.id);
 }
 dialog.scrollTop=0;
}
function step(n){if(queue.length>1)play(queue[(index+n+queue.length)%queue.length],queue)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
dialog.onclose=()=>{
 if(dialog.open)return;
 resetSource();film.pause();film.removeAttribute('src');film.removeAttribute('poster');film.load();
 if(queue[index]?.id&&location.hash==='#'+queue[index].id)replaceHash(oldURL==='#'?'':oldURL);
};
document.addEventListener('keydown',e=>{
 if(!dialog.open||e.target===film||e.target===quality)return;
 if(e.key==='ArrowRight')step(1);
 if(e.key==='ArrowLeft')step(-1);
});
$('.show').onclick=()=>play({title:t('reel')+' · '+t('silent'),id:'showreel'});
$('#bio').onclick=()=>play({title:t('name'),text:t('bio').replaceAll('¶','\n\n')});
$('.watch').onclick=()=>play({title:t('archive'),id:'ai-photo-live'});
$('.compare input').oninput=e=>$('.compare').style.setProperty('--split',e.target.value+'%');

// Both layers use the same local box so the flying posters start behind the lip.
function captureFolder(){
 const src=$('.folder'),box=src.getBoundingClientRect();
 const layer=document.createElement('div');layer.className='flight';layer.setAttribute('aria-hidden','true');
 const backdrop=$('#landing').cloneNode(true);
 backdrop.removeAttribute('id');
 backdrop.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
 backdrop.className='departing';
 backdrop.style.top=$('#landing').getBoundingClientRect().top+'px';
 backdrop.style.width=$('#landing').offsetWidth+'px';
 backdrop.querySelector('.folder').style.visibility='hidden';
 layer.append(backdrop);
 const back=src.cloneNode(true),lip=src.cloneNode(true);
 back.querySelector('.front').remove();lip.querySelectorAll('img').forEach(im=>im.remove());lip.classList.add('lip');
 back.querySelectorAll('img').forEach((im,i)=>im.style.transform=getComputedStyle(src.querySelectorAll('img')[i]).transform);
 const x=box.left+box.width/2,y=box.top+box.height/2,w=src.offsetWidth,h=src.offsetHeight;
 for(const part of [back,lip]){
  Object.assign(part.style,{left:x-w/2+'px',top:y-h/2+'px',width:w+'px',height:h+'px'});
  layer.append(part);
 }
 const angle=getComputedStyle(src.querySelector('.front')).transform;
 document.body.append(layer);
 return {layer,back,lip,x,y,w,h,angle};
}
function finishFlight(){
 if(!flight)return;
 const f=flight;flight=null;
 f.animations.forEach(a=>a.cancel());f.layer.remove();
 document.documentElement.classList.remove('flying');
 $('#gallery').inert=false;
 if(mode==='edit')$('.mini').focus({preventScroll:true});
}
function launch(origin){
 const {layer,back,lip,x,y,w,h,angle}=origin;
 const animations=[];flight={layer,animations};
 document.documentElement.classList.add('flying');
 $('#gallery').inert=true;
 const run=(el,frames,duration,delay=0,easing='ease-out',fill='both')=>{
  const a=el.animate(frames,{duration,delay,easing,fill});animations.push(a);return a;
 };
 const fade=[{opacity:0},{opacity:1}];
 run(layer.querySelector('.departing'),[{opacity:1},{opacity:0}],440,0,'ease-in-out');
 run(lip.querySelector('.front'),[{transform:angle},{transform:'rotateX(-65deg)'}],360);
 back.querySelectorAll('img').forEach(el=>run(el,[{opacity:1},{opacity:0,transform:'translateY(35%) scale(.8)'}],300));
 for(const part of [back,lip])run(part,[{opacity:1,transform:'rotate(-7deg)'},{opacity:0,transform:'translateY(38px) scale(.66) rotate(-3deg)'}],450,510,'ease-in-out');
 for(const el of $$('.switch,h1,.filters'))run(el,fade,360,600);
 const rects=$$('.card').map(card=>({card,r:card.querySelector('.pic').getBoundingClientRect()}));
 let count=0,last;
 for(const {card,r} of rects){
  if(r.top>=innerHeight+50||count>=9){run(card,fade,250,890);continue}
  const i=count++,delay=90+78*i;
  const img=card.querySelector('.pic').cloneNode(true);
  img.querySelector('img').loading='eager';
  img.querySelector('small').remove();
  Object.assign(img.style,{width:r.width+'px',height:r.height+'px',zIndex:20+i});
  layer.append(img);
  const targetX=r.left+r.width/2,targetY=r.top+r.height/2;
  const direction=targetX<x?-1:1,tilt=[-13,8,15,-9,6,12][i%6];
  const start=Math.min(.76,w*.68/r.width),rise=Math.max(r.height*.34+10,y-h*.85);
  const at=(cx,cy,scale,deg)=>'translate3d('+(cx-r.width/2)+'px,'+(cy-r.height/2)+'px,0) rotate('+deg+'deg) scale('+scale+')';
  run(img,[
   {offset:0,transform:at(x,y+h*.06,start,-7),opacity:0,easing:'ease-out'},
   {offset:.08,transform:at(x,y-h*.13,start,-7),opacity:1,easing:'cubic-bezier(.22,.5,.5,1)'},
   {offset:.32,transform:at(x+(targetX-x)*.16+direction*w*.09,rise+i%3*13,start*1.08,tilt),opacity:1,easing:'cubic-bezier(.32,0,.24,1)'},
   {offset:1,transform:at(targetX,targetY,1,0),opacity:1}
  ],1060,delay,'linear');
  run(img,[{opacity:1},{opacity:0}],130,delay+1040,'linear','forwards');
  last=run(card,fade,220,delay+960);
 }
 (last||animations.at(-1)).finished.then(()=>{if(flight?.layer===layer)finishFlight()}).catch(()=>{});
}
function route(allowFlight=false,keep=false){
 finishFlight();
 if(dialog.open)dialog.close();
 const key=location.hash.slice(1),target=catalog.find(w=>w.id===key);
 const dest=target?(target.ai?'ai':'edit'):['edit','ai'].includes(key)?key:'home';
 const origin=allowFlight&&mode==='home'&&dest==='edit'&&!target&&!reduce.matches&&Element.prototype.animate?captureFolder():null;
 const previous=mode;
 mode=dest;
 if(!keep)filter='all';
 stopPreview();
 document.body.className=mode==='home'?'home':mode==='ai'?'neuro':'';
 $('#landing').hidden=mode!=='home';$('#gallery').hidden=mode==='home';
 $('.feature').hidden=mode!=='ai';$('.filters').hidden=mode==='ai';
 $('#other').textContent=t(mode==='ai'?'edit':'ai')+' ↗';
 $('h1').textContent=t(mode==='ai'?'ai':'edit');
 if(!keep)scrollTo(0,0);
 if(mode!=='home'){
  render(!origin&&!keep);
  if(origin)launch(origin);
  else if(!keep)$('.mini').focus({preventScroll:true});
 }else if(previous!=='home')$('#'+previous).focus({preventScroll:true});
 if(target)play(target,catalog.filter(w=>w.ai===target.ai));
}
$('.brand').onclick=$('.mini').onclick=()=>location.hash='';
$('#ai').onclick=()=>location.hash='ai';
$('#edit').onclick=()=>location.hash='edit';
$('#other').onclick=()=>location.hash=mode==='edit'?'ai':'edit';
window.addEventListener('hashchange',()=>route(true));
window.addEventListener('resize',finishFlight);
reduce.addEventListener('change',()=>{finishFlight();stopPreview()});
localize();route();
