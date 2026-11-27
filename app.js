const baStroke = [[.78,.42],[.75,.56],[.60,.60],[.42,.60],[.25,.56],[.22,.43]];
const items = {
  letters: [
    {char:'ا',name:{ru:'Алиф',tt:'Әлиф'},hint:{ru:'Ведите линию сверху вниз.',tt:'Сызыкны өстән аска таба сызыгыз.'},strokes:[[[.50,.22],[.50,.36],[.50,.50],[.50,.64],[.50,.78]]],dots:[]},
    {char:'ب',name:{ru:'Ба',tt:'Бә'},hint:{ru:'Начните справа. Точка находится под буквой.',tt:'Уң яктан башлагыз. Нокта хәрефнең астында урнаша.'},strokes:[baStroke],dots:[[.50,.73]]},
    {char:'ت',name:{ru:'Та',tt:'Тә'},hint:{ru:'Начните справа. Две точки находятся над буквой.',tt:'Уң яктан башлагыз. Ике нокта хәрефнең өстендә урнаша.'},strokes:[[[.78,.45],[.75,.59],[.60,.63],[.42,.63],[.25,.59],[.22,.46]]],dots:[[.55,.33],[.45,.33]]},
    {char:'د',name:{ru:'Даль',tt:'Дәл'},hint:{ru:'Ведите линию от верхней части влево.',tt:'Өске өлештән сулга таба сызыгыз.'},strokes:[[[.44,.34],[.54,.45],[.60,.58],[.48,.63],[.35,.62]]],dots:[]},
    {char:'ر',name:{ru:'Ра',tt:'Ра'},hint:{ru:'Проведите плавную дугу ниже строки.',tt:'Сызык астына таба йомшак дуга сызыгыз.'},strokes:[[[.58,.42],[.59,.55],[.53,.68],[.41,.76],[.29,.77]]],dots:[]},
    {char:'ن',name:{ru:'Нун',tt:'Нун'},hint:{ru:'Начните справа и закончите чашу слева.',tt:'Уң яктан башлагыз һәм сул якта тәмамлагыз.'},strokes:[[[.70,.42],[.71,.58],[.61,.72],[.45,.73],[.31,.62],[.30,.45]]],dots:[[.50,.50]]},
    {char:'و',name:{ru:'Вау',tt:'Вау'},hint:{ru:'Сначала петля, затем хвост вниз.',tt:'Башта боҗра, аннары аска таба койрык сызыгыз.'},strokes:[[[.52,.48],[.44,.42],[.51,.33],[.60,.41],[.58,.56],[.48,.69],[.34,.75]]],dots:[]}
  ],
  marks: [
    {char:'بَ',name:{ru:'Фатха',tt:'Фәтхә'},hint:{ru:'Добавьте короткую черту над буквой «Ба».',tt:'«Бә» хәрефенең өстенә кыска сызык өстәгез.'},strokes:[baStroke,[[.43,.30],[.58,.27]]],dots:[[.50,.73]]},
    {char:'بِ',name:{ru:'Касра',tt:'Кәсрә'},hint:{ru:'Добавьте короткую черту под буквой «Ба».',tt:'«Бә» хәрефенең астына кыска сызык өстәгез.'},strokes:[baStroke,[[.39,.82],[.54,.79]]],dots:[[.50,.73]]},
    {char:'بُ',name:{ru:'Дамма',tt:'Даммә'},hint:{ru:'Добавьте маленький знак над буквой «Ба».',tt:'«Бә» хәрефенең өстенә кечкенә билге өстәгез.'},strokes:[baStroke,[[.49,.28],[.45,.20],[.53,.18],[.57,.23],[.51,.31]]],dots:[[.50,.73]]}
  ]
};

const copy={
  ru:{title:'Арабские прописи · Тренажёр арабского письма',description:'Арабские прописи — интерактивный тренажёр письма пальцем и стилусом.',heroKicker:'Интерактивный тренажёр арабского письма',heroTitle:'Арабские<br>прописи',heroDesc:'Посмотрите движение буквы и повторите его пальцем или стилусом. Можно тренироваться столько раз, сколько нужно.',pilotBadge:'Пробный образец',stageNav:'Разделы тренажёра',lettersTab:'Буквы',marksTab:'Огласовки',startHere:'Начните здесь',chooseLetter:'Выберите букву',chooseMark:'Выберите огласовку',letterCount:'7 букв',markCount:'3 огласовки',itemList:'Выбор для письма',letterPosition:(n,total)=>`Буква ${n} из ${total}`,markPosition:(n,total)=>`Огласовка ${n} из ${total}`,boardLabel:'Пишите здесь',canvasLabel:'Поле для письма пальцем или стилусом',demoButton:'Показать движение',guideOff:'Без подсказки',guideOn:'Показать подсказку',clearButton:'Стереть',nextLetter:'Следующая буква',nextMark:'Следующая огласовка',tipTitle:'Учимся постепенно',tipText:'Сначала обведите букву по образцу. Затем скройте подсказку и напишите её самостоятельно. Огласовки можно потренировать отдельно.',footer:'Арабские прописи · Образец для обсуждения',statusStart:'Золотая точка показывает, где начать.',statusFree:'Напишите самостоятельно, ориентируясь на образец сверху.',statusTrace:'Следуйте по точкам.',statusClear:'Поле чистое. Попробуйте написать ещё раз.',statusDemo:'Смотрите направление движения, затем повторите пальцем.',statusDemoDone:'Теперь попробуйте сами. Писать можно сколько угодно раз.',statusDrawing:'Продолжайте движение. Если хотите начать снова, нажмите «Стереть».'},
  tt:{title:'Гарәпчә язу · Гарәп хәрефләрен язу тренажёры',description:'Гарәпчә язу — бармак яки стилус белән язу өчен интерактив тренажёр.',heroKicker:'Гарәп хәрефләрен язу тренажёры',heroTitle:'Гарәпчә<br>язу',heroDesc:'Хәрефнең ничек язылганын карагыз һәм бармак яки стилус белән кабатлагыз. Кирәк кадәр күнегергә мөмкин.',pilotBadge:'Сынау үрнәге',stageNav:'Тренажёр бүлекләре',lettersTab:'Хәрефләр',marksTab:'Хәрәкәләр',startHere:'Моннан башлагыз',chooseLetter:'Хәрефне сайлагыз',chooseMark:'Хәрәкәне сайлагыз',letterCount:'7 хәреф',markCount:'3 хәрәкә',itemList:'Язу өчен сайлау',letterPosition:(n,total)=>`Хәреф ${n} / ${total}`,markPosition:(n,total)=>`Хәрәкә ${n} / ${total}`,boardLabel:'Монда языгыз',canvasLabel:'Бармак яки стилус белән язу кыры',demoButton:'Язуны күрсәтү',guideOff:'Үрнәксез',guideOn:'Үрнәкне күрсәтү',clearButton:'Сөртү',nextLetter:'Киләсе хәреф',nextMark:'Киләсе хәрәкә',tipTitle:'Адымлап өйрәнәбез',tipText:'Башта хәрефне үрнәк буенча языгыз. Аннары үрнәкне яшереп, мөстәкыйль язып карагыз. Хәрәкәләрне аерым күнектерергә мөмкин.',footer:'Гарәпчә язу · Фикер алышу өчен үрнәк',statusStart:'Алтынсу нокта кайдан башларга икәнен күрсәтә.',statusFree:'Өстәге үрнәккә карап, мөстәкыйль язып карагыз.',statusTrace:'Нокталар буенча языгыз.',statusClear:'Язу кыры чистартылды. Тагын бер кат язып карагыз.',statusDemo:'Язу юнәлешен карагыз, аннары бармак белән кабатлагыз.',statusDemoDone:'Хәзер үзегез язып карагыз. Кирәк кадәр кабатларга мөмкин.',statusDrawing:'Язуны дәвам итегез. Яңадан башлау өчен «Сөртү»гә басыгыз.'}
};

const els = {
  langRu:document.getElementById('langRu'),langTt:document.getElementById('langTt'),
  stageNav:document.getElementById('stageNav'),
  lettersTab:document.getElementById('lettersTab'),marksTab:document.getElementById('marksTab'),
  pickerTitle:document.getElementById('pickerTitle'),pickerCount:document.getElementById('pickerCount'),
  itemList:document.getElementById('itemList'),practiceEyebrow:document.getElementById('practiceEyebrow'),
  practiceTitle:document.getElementById('practiceTitle'),practiceHint:document.getElementById('practiceHint'),
  sampleChar:document.getElementById('sampleChar'),board:document.getElementById('board'),
  guide:document.getElementById('guide'),canvas:document.getElementById('inkCanvas'),
  status:document.getElementById('status'),demo:document.getElementById('showDemo'),
  toggleGuide:document.getElementById('toggleGuide'),clear:document.getElementById('clearInk'),
  next:document.getElementById('nextItem')
};
function initialLanguage(){
  const requested=new URLSearchParams(location.search).get('lang');
  if(requested==='ru'||requested==='tt')return requested;
  try{return localStorage.getItem('arabic-copybook-lang')==='tt'?'tt':'ru'}catch{return 'ru'}
}
const state={lang:initialLanguage(),stage:'letters',index:0,showGuide:true,strokes:[],active:null,demoToken:0,animation:null};
const ctx=els.canvas.getContext('2d');
const svgNS='http://www.w3.org/2000/svg';
const activeItem=()=>items[state.stage][state.index];
const t=()=>copy[state.lang];

function renderStatic(){
  const words=t();
  document.documentElement.lang=state.lang;
  document.title=words.title;
  document.querySelector('meta[name="description"]').content=words.description;
  document.getElementById('heroTitle').innerHTML=words.heroTitle;
  document.querySelectorAll('[data-i18n]').forEach(node=>{node.textContent=words[node.dataset.i18n]});
  els.langRu.classList.toggle('active',state.lang==='ru');
  els.langTt.classList.toggle('active',state.lang==='tt');
  els.langRu.setAttribute('aria-pressed',String(state.lang==='ru'));
  els.langTt.setAttribute('aria-pressed',String(state.lang==='tt'));
  document.querySelector('.language-switch').setAttribute('aria-label',state.lang==='ru'?'Язык интерфейса':'Интерфейс теле');
  els.stageNav.setAttribute('aria-label',words.stageNav);
  els.itemList.setAttribute('aria-label',words.itemList);
  els.canvas.setAttribute('aria-label',words.canvasLabel);
}

function svg(tag,attributes={}){
  const el=document.createElementNS(svgNS,tag);
  for(const [key,value] of Object.entries(attributes))el.setAttribute(key,String(value));
  return el;
}
function pathData(points){
  const p=points.map(([x,y])=>[x*100,y*100]);
  if(p.length===1)return `M ${p[0][0]} ${p[0][1]}`;
  if(p.length===2)return `M ${p[0][0]} ${p[0][1]} L ${p[1][0]} ${p[1][1]}`;
  let d=`M ${p[0][0]} ${p[0][1]}`;
  for(let i=1;i<p.length-1;i++){
    const mid=[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];
    d+=` Q ${p[i][0]} ${p[i][1]} ${mid[0]} ${mid[1]}`;
  }
  const last=p[p.length-1];
  return `${d} L ${last[0]} ${last[1]}`;
}
function clearDemo(){
  state.demoToken++;
  if(state.animation)state.animation.cancel();
  state.animation=null;
  els.guide.querySelectorAll('.demo-line,.demo-dot').forEach(node=>node.remove());
}
function drawGuide(){
  clearDemo();
  els.guide.replaceChildren();
  const item=activeItem();
  for(const points of item.strokes){
    els.guide.append(svg('path',{d:pathData(points),class:'trace'}));
    const [x,y]=points[0];
    els.guide.append(svg('circle',{cx:x*100,cy:y*100,r:3.6,class:'start-ring'}));
    els.guide.append(svg('circle',{cx:x*100,cy:y*100,r:1,class:'start-core'}));
  }
  for(const [x,y] of item.dots)els.guide.append(svg('circle',{cx:x*100,cy:y*100,r:2.7,class:'dot'}));
}
function renderChoices(){
  els.itemList.replaceChildren();
  items[state.stage].forEach((item,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='item'+(index===state.index?' active':'');
    button.setAttribute('aria-pressed',String(index===state.index));
    button.setAttribute('aria-label',`${item.name[state.lang]}: ${item.char}`);
    const glyph=document.createElement('span');
    glyph.className='glyph';glyph.lang='ar';glyph.dir='rtl';glyph.textContent=item.char;
    const name=document.createElement('span');
    name.className='item-name';name.textContent=item.name[state.lang];
    button.append(glyph,name);
    button.addEventListener('click',()=>selectItem(index));
    els.itemList.append(button);
  });
  const active=els.itemList.querySelector('.active');
  if(active)els.itemList.scrollLeft=Math.max(0,active.offsetLeft-els.itemList.offsetLeft-12);
}
function render(resetInk=true){
  renderStatic();
  const marks=state.stage==='marks';
  els.lettersTab.classList.toggle('active',!marks);
  els.marksTab.classList.toggle('active',marks);
  els.lettersTab.setAttribute('aria-current',marks?'false':'page');
  els.marksTab.setAttribute('aria-current',marks?'page':'false');
  els.pickerTitle.textContent=marks?t().chooseMark:t().chooseLetter;
  els.pickerCount.textContent=marks?t().markCount:t().letterCount;
  els.practiceEyebrow.textContent=marks?t().markPosition(state.index+1,items[state.stage].length):t().letterPosition(state.index+1,items[state.stage].length);
  const item=activeItem();
  els.practiceTitle.textContent=item.name[state.lang];
  els.practiceHint.textContent=item.hint[state.lang];
  els.sampleChar.textContent=item.char;
  els.sampleChar.setAttribute('aria-label',item.name[state.lang]);
  els.next.textContent=marks?t().nextMark:t().nextLetter;
  els.board.classList.toggle('hide-guide',!state.showGuide);
  els.toggleGuide.textContent=state.showGuide?t().guideOff:t().guideOn;
  els.status.textContent=state.showGuide?t().statusStart:t().statusFree;
  renderChoices();drawGuide();if(resetInk)clearInk(false);else redrawInk();
}
function selectItem(index){state.index=index;render()}
function setStage(stage){if(state.stage===stage)return;state.stage=stage;state.index=0;state.showGuide=true;render()}
function setLanguage(lang){
  if(state.lang===lang)return;
  state.lang=lang;
  try{localStorage.setItem('arabic-copybook-lang',lang)}catch{}
  const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  render(false);
}

function resizeCanvas(){
  const rect=els.canvas.getBoundingClientRect();
  const dpr=window.devicePixelRatio||1;
  els.canvas.width=Math.max(1,Math.round(rect.width*dpr));
  els.canvas.height=Math.max(1,Math.round(rect.height*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);
  redrawInk();
}
function pointFromEvent(event){
  const rect=els.canvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)/rect.width,y:(event.clientY-rect.top)/rect.height};
}
function redrawInk(){
  const rect=els.canvas.getBoundingClientRect();
  ctx.clearRect(0,0,rect.width,rect.height);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=7;ctx.strokeStyle='#126460';ctx.fillStyle='#126460';
  for(const stroke of [...state.strokes,...(state.active?[state.active]:[])]){
    if(!stroke.length)continue;
    ctx.beginPath();
    ctx.moveTo(stroke[0].x*rect.width,stroke[0].y*rect.height);
    if(stroke.length===1){ctx.arc(stroke[0].x*rect.width,stroke[0].y*rect.height,3.5,0,Math.PI*2);ctx.fill();continue}
    for(const pt of stroke.slice(1))ctx.lineTo(pt.x*rect.width,pt.y*rect.height);
    ctx.stroke();
  }
}
function clearInk(updateStatus=true){
  state.strokes=[];state.active=null;clearDemo();redrawInk();
  if(updateStatus)els.status.textContent=t().statusClear;
}
async function showDemo(){
  clearDemo();
  const token=state.demoToken;
  state.showGuide=true;els.board.classList.remove('hide-guide');
  els.toggleGuide.textContent=t().guideOff;
  els.status.textContent=t().statusDemo;
  for(const points of activeItem().strokes){
    if(token!==state.demoToken)return;
    const path=svg('path',{d:pathData(points),class:'demo-line'});
    els.guide.append(path);
    const length=path.getTotalLength();
    path.style.strokeDasharray=String(length);
    path.style.strokeDashoffset=String(length);
    state.animation=path.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration:Math.max(750,length*12),easing:'ease-in-out',fill:'forwards'});
    try{await state.animation.finished}catch{return}
    path.style.strokeDashoffset='0';
  }
  if(token!==state.demoToken)return;
  for(const [x,y] of activeItem().dots)els.guide.append(svg('circle',{cx:x*100,cy:y*100,r:2.7,class:'demo-dot'}));
  els.status.textContent=t().statusDemoDone;
}

els.canvas.addEventListener('pointerdown',event=>{
  clearDemo();
  els.canvas.setPointerCapture(event.pointerId);
  state.active=[pointFromEvent(event)];
  redrawInk();
  els.status.textContent=t().statusDrawing;
});
els.canvas.addEventListener('pointermove',event=>{
  if(!state.active)return;
  const point=pointFromEvent(event);
  const last=state.active[state.active.length-1];
  if(Math.hypot(point.x-last.x,point.y-last.y)>.002){state.active.push(point);redrawInk()}
});
function endStroke(){if(!state.active)return;state.strokes.push(state.active);state.active=null;redrawInk()}
els.canvas.addEventListener('pointerup',endStroke);
els.canvas.addEventListener('pointercancel',endStroke);
els.lettersTab.addEventListener('click',()=>setStage('letters'));
els.marksTab.addEventListener('click',()=>setStage('marks'));
els.langRu.addEventListener('click',()=>setLanguage('ru'));
els.langTt.addEventListener('click',()=>setLanguage('tt'));
els.demo.addEventListener('click',showDemo);
els.toggleGuide.addEventListener('click',()=>{
  clearDemo();state.showGuide=!state.showGuide;
  els.board.classList.toggle('hide-guide',!state.showGuide);
  els.toggleGuide.textContent=state.showGuide?t().guideOff:t().guideOn;
  els.status.textContent=state.showGuide?t().statusTrace:t().statusFree;
});
els.clear.addEventListener('click',()=>clearInk());
els.next.addEventListener('click',()=>selectItem((state.index+1)%items[state.stage].length));
window.addEventListener('resize',resizeCanvas);
render();resizeCanvas();
