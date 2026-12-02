// Start at the right tip, follow the body on the rule, and finish at the left tip.
const baStroke = [[.78,.32],[.80,.47],[.77,.59],[.60,.61],[.42,.61],[.25,.58],[.20,.45],[.22,.32]];
const nunStroke = [[.70,.58],[.70,.42],[.71,.58],[.61,.72],[.45,.73],[.31,.62],[.30,.45]];
const items = {
  letters: [
    {char:'ا',name:{ru:'Алиф',tt:'Әлиф'},hint:{ru:'Ведите линию сверху вниз.',tt:'Сызыкны өстән аска таба сызыгыз.'},strokes:[[[.50,.225],[.50,.32],[.50,.42],[.50,.51],[.50,.60]]],dots:[]},
    {char:'ب',name:{ru:'Ба',tt:'Бә'},hint:{ru:'Начните справа. Точка находится под буквой.',tt:'Уң яктан башлагыз. Нокта хәрефнең астында урнаша.'},strokes:[baStroke],dots:[[.50,.70]]},
    {char:'ت',name:{ru:'Та',tt:'Тә'},hint:{ru:'Начните справа. Две точки находятся над буквой.',tt:'Уң яктан башлагыз. Ике нокта хәрефнең өстендә урнаша.'},strokes:[[[.78,.45],[.75,.59],[.60,.63],[.42,.63],[.25,.59],[.22,.46]]],dots:[[.55,.33],[.45,.33]]},
    {char:'د',name:{ru:'Даль',tt:'Дәл'},hint:{ru:'Ведите линию от верхней части влево.',tt:'Өске өлештән сулга таба сызыгыз.'},strokes:[[[.60,.34],[.55,.45],[.59,.55],[.49,.63],[.35,.62]]],dots:[]},
    {char:'ر',name:{ru:'Ра',tt:'Ра'},hint:{ru:'Проведите плавную дугу ниже строки.',tt:'Сызык астына таба йомшак дуга сызыгыз.'},strokes:[[[.58,.42],[.59,.55],[.53,.68],[.41,.76],[.29,.77]]],dots:[]},
    {char:'ن',name:{ru:'Нун',tt:'Нун'},hint:{ru:'Посмотрите на форму буквы в книге.',tt:'Китаптагы хәреф формасын карагыз.'},strokes:[nunStroke],dots:[[.50,.26]]},
    {char:'و',name:{ru:'Вау',tt:'Вау'},hint:{ru:'Сначала петля, затем хвост вниз.',tt:'Башта боҗра, аннары аска таба койрык сызыгыз.'},strokes:[[[.52,.48],[.44,.42],[.51,.33],[.60,.41],[.58,.56],[.48,.69],[.34,.75]]],dots:[]}
  ],
  forms: [
    {char:'ن',name:{ru:'Отдельно',tt:'Аерым'},hint:{ru:'Сначала рассмотрите форму отдельной буквы.',tt:'Башта аерым хәреф формасын карагыз.'},textGuide:'ن'},
    {char:'نـ',name:{ru:'В начале',tt:'Башында'},hint:{ru:'Та же буква в начале соединения.',tt:'Шул ук хәреф тоташу башында.'},textGuide:'نـ'},
    {char:'ـنـ',name:{ru:'В середине',tt:'Уртасында'},hint:{ru:'Та же буква между соседними буквами.',tt:'Шул ук хәреф башка хәрефләр арасында.'},textGuide:'ـنـ'},
    {char:'ـن',name:{ru:'В конце',tt:'Ахырында'},hint:{ru:'Та же буква в конце соединения.',tt:'Шул ук хәреф тоташу ахырында.'},textGuide:'ـن'},
    {char:'ننن',name:{ru:'Соединение',tt:'Тоташтыру'},hint:{ru:'Посмотрите, как три формы одной буквы соединяются в строке.',tt:'Бер үк хәрефнең өч формасы юлда ничек тоташуын карагыз.'},textGuide:'ننن'}
  ],
  marks: [
    {char:'نَ',name:{ru:'Фатха',tt:'Фәтхә'},hint:{ru:'Напишите «Нун» и поставьте фатху сверху.',tt:'«Нун» хәрефен языгыз һәм өстенә фәтхә куегыз.'},strokes:[nunStroke,[[.43,.19],[.58,.16]]],dots:[[.50,.26]]},
    {char:'نِ',name:{ru:'Касра',tt:'Кәсрә'},hint:{ru:'Напишите «Нун» и поставьте касру снизу.',tt:'«Нун» хәрефен языгыз һәм астына кәсрә куегыз.'},strokes:[nunStroke,[[.42,.83],[.57,.80]]],dots:[[.50,.26]]},
    {char:'نُ',name:{ru:'Дамма',tt:'Даммә'},hint:{ru:'Напишите «Нун» и поставьте дамму сверху.',tt:'«Нун» хәрефен языгыз һәм өстенә даммә куегыз.'},strokes:[nunStroke,[[.49,.16],[.45,.10],[.52,.09],[.57,.14],[.51,.19]]],dots:[[.50,.26]]}
  ],
  joinedMarks: [
    {char:'نَنَنَ',name:{ru:'С фатхой',tt:'Фәтхә белән'},hint:{ru:'Соедините одну и ту же букву три раза, затем добавьте огласовки.',tt:'Бер үк хәрефне өч тапкыр тоташтырыгыз, аннары хәрәкәләрне өстәгез.'},textGuide:'نَنَنَ'},
    {char:'نِنِنِ',name:{ru:'С касрой',tt:'Кәсрә белән'},hint:{ru:'Следите, где заканчивается одна форма и начинается следующая.',tt:'Бер форма кайда тәмамланып, икенчесе кайда башлануын карагыз.'},textGuide:'نِنِنِ'},
    {char:'نُنُنُ',name:{ru:'С даммой',tt:'Даммә белән'},hint:{ru:'Сравните буквы и положение огласовок.',tt:'Хәрефләрне һәм хәрәкәләрнең урынын чагыштырыгыз.'},textGuide:'نُنُنُ'}
  ],
  words: [
    {char:'أَنْ',name:{ru:'Слово 1',tt:'Сүз 1'},hint:{ru:'Напишите короткое слово по образцу из книги.',tt:'Китаптагы үрнәк буенча кыска сүзне языгыз.'},textGuide:'أَنْ'},
    {char:'إِنْ',name:{ru:'Слово 2',tt:'Сүз 2'},hint:{ru:'Сравните расположение огласовок и сукуна.',tt:'Хәрәкәләр белән сүкүннең урынын чагыштырыгыз.'},textGuide:'إِنْ'},
    {char:'أَيْنَ',name:{ru:'Слово 3',tt:'Сүз 3'},hint:{ru:'Напишите буквы по порядку, затем добавьте знаки.',tt:'Хәрефләрне тәртип белән языгыз, аннары билгеләрне өстәгез.'},textGuide:'أَيْنَ'}
  ]
};

// The order follows the 29 letters in «Азбука Корана».
const letterOrder = [
  ['ا','Алиф','Әлиф'],['ء','Хамза','Хәмзә'],['و','Вау','Вау'],
  ['ي','Йа','Йә'],['ن','Нун','Нун'],['م','Мим','Мим'],
  ['ل','Лям','Ләм'],['ر','Ра','Ра'],['ز','За','Зә'],
  ['ب','Ба','Бә'],['ت','Та','Тә'],['ث','Са','Сә'],
  ['ف','Фа','Фә'],['د','Даль','Дәл'],['ذ','Заль','Зәл'],
  ['ك','Каф ك','Кәф ك'],['ق','Каф ق','Каф ق'],
  ['ه','Ха ه','Һә ه'],['ح','Ха ح','Хә ح'],['خ','Хо','Ха'],
  ['ج','Джим','Җим'],['ع','Айн','Айн'],['غ','Гайн','Гәйн'],
  ['س','Син','Син'],['ش','Шин','Шин'],['ط','То','Та'],
  ['ظ','Зо','За'],['ص','Сад','Сад'],['ض','Дад','Дад']
];
// Simplified writing routes for the isolated letter. The printed letter above
// remains the visual authority; these routes show the hand's broad direction.
const dalRoute=[[[.60,.34],[.55,.45],[.59,.55],[.49,.63],[.35,.62]]];
const raRoute=[[[.58,.42],[.59,.55],[.53,.68],[.41,.76],[.29,.77]]];
const haRoute=[[[.40,.38],[.53,.35],[.69,.37]],[[.69,.37],[.56,.44],[.43,.52],[.39,.63],[.47,.75],[.60,.75]]];
const aynRoute=[[[.56,.34],[.44,.35],[.40,.43],[.48,.48],[.59,.49],[.50,.54],[.42,.64],[.45,.72],[.57,.75]]];
const sinRoute=[[[.79,.49],[.76,.59],[.70,.58],[.68,.46],[.65,.58],[.58,.57],[.56,.45],[.53,.58],[.46,.59],[.38,.55],[.31,.59],[.30,.70],[.40,.76],[.54,.75]]];
const sadRoute=[[[.76,.48],[.75,.38],[.66,.34],[.57,.40],[.58,.52],[.72,.54],[.56,.56],[.39,.54],[.30,.58],[.29,.69],[.39,.76],[.54,.75]]];
const extraRoutes={
  'ء':{strokes:[[[.80,.24],[.61,.20],[.43,.25],[.28,.40],[.34,.54],[.55,.58],[.68,.55],[.52,.65],[.30,.71],[.25,.79],[.46,.75],[.65,.73],[.82,.73]]],dots:[]},
  'ي':{strokes:[baStroke],dots:[[.55,.74],[.44,.77]]},
  'م':{strokes:[[[.60,.43],[.55,.34],[.45,.36],[.41,.45],[.50,.53],[.61,.51],[.62,.43]],[[.56,.54],[.51,.66],[.39,.73],[.28,.71]]],dots:[]},
  'ل':{strokes:[[[.61,.23],[.61,.39],[.60,.56],[.51,.63],[.37,.64],[.28,.58],[.27,.47]]],dots:[]},
  'ز':{strokes:raRoute,dots:[[.55,.27]]},
  'ث':{strokes:[baStroke],dots:[[.43,.31],[.56,.31],[.50,.23]]},
  'ف':{strokes:[[[.60,.42],[.56,.35],[.49,.35],[.45,.42],[.49,.49],[.57,.49],[.61,.43]],[[.66,.50],[.67,.59],[.56,.63],[.41,.62],[.28,.57]]],dots:[[.54,.25]]},
  'ذ':{strokes:dalRoute,dots:[[.49,.22]]},
  'ك':{strokes:[[[.69,.22],[.69,.42],[.60,.53],[.42,.61],[.28,.60]],[[.51,.42],[.60,.46],[.51,.49]]],dots:[]},
  'ق':{strokes:[[[.62,.41],[.58,.34],[.51,.34],[.47,.42],[.51,.49],[.60,.49],[.63,.42]],[[.68,.51],[.69,.64],[.59,.73],[.43,.75],[.30,.68],[.30,.55]]],dots:[[.53,.22],[.63,.23]]},
  'ه':{strokes:[[[.61,.43],[.56,.34],[.45,.35],[.40,.45],[.46,.53],[.58,.52],[.64,.45]],[[.58,.54],[.52,.64],[.40,.65],[.33,.58]]],dots:[]},
  'ح':{strokes:haRoute,dots:[]},
  'خ':{strokes:haRoute,dots:[[.52,.24]]},
  'ج':{strokes:haRoute,dots:[[.48,.69]]},
  'ع':{strokes:aynRoute,dots:[]},
  'غ':{strokes:aynRoute,dots:[[.53,.24]]},
  'س':{strokes:sinRoute,dots:[]},
  'ش':{strokes:sinRoute,dots:[[.45,.28],[.56,.27],[.51,.20]]},
  'ط':{strokes:[[[.69,.54],[.64,.46],[.50,.43],[.38,.50],[.32,.58],[.46,.62],[.65,.60]],[[.62,.23],[.62,.39],[.62,.54]]],dots:[]},
  'ظ':{strokes:[[[.69,.54],[.64,.46],[.50,.43],[.38,.50],[.32,.58],[.46,.62],[.65,.60]],[[.62,.23],[.62,.39],[.62,.54]]],dots:[[.52,.29]]},
  'ص':{strokes:sadRoute,dots:[]},
  'ض':{strokes:sadRoute,dots:[[.64,.25]]}
};
const pilotLetters = new Map(items.letters.map(item=>[item.char,item]));
items.letters = letterOrder.map(([char,ru,tt])=>{
  const pilot=pilotLetters.get(char)||{};
  const route=extraRoutes[char]||{};
  return {...route,...pilot,char,name:{ru,tt},
    hint:pilot.hint||(char==='ء'
      ?{ru:'Напишите только хамзу, без алифа: она стоит на линии.',tt:'Әлифсез хәмзәне генә языгыз: ул сызык өстендә тора.'}
      :{ru:'Посмотрите на образец и напишите букву на линии.',tt:'Үрнәккә карап, хәрефне сызык өстенә языгыз.'}),
    textGuide:pilot.strokes||route.strokes?undefined:char,measure:undefined};
});
const alifStroke=[[[.50,.225],[.50,.32],[.50,.42],[.50,.51],[.50,.60]]];
const alifMarks=[
  {char:'اَ',name:{ru:'Фатха',tt:'Фәтхә'},hint:{ru:'Напишите алиф и добавьте фатху сверху красным цветом.',tt:'Әлифне языгыз һәм өстенә фәтхәне кызыл төстә куегыз.'},strokes:[...alifStroke,[[.43,.17],[.57,.14]]],dots:[]},
  {char:'اِ',name:{ru:'Касра',tt:'Кәсрә'},hint:{ru:'Напишите алиф и добавьте касру снизу красным цветом.',tt:'Әлифне языгыз һәм астына кәсрәне кызыл төстә куегыз.'},strokes:[...alifStroke,[[.43,.72],[.57,.69]]],dots:[]},
  {char:'اُ',name:{ru:'Дамма',tt:'Даммә'},hint:{ru:'Напишите алиф и добавьте дамму сверху красным цветом.',tt:'Әлифне языгыз һәм өстенә даммәне кызыл төстә куегыз.'},strokes:[...alifStroke,[[.49,.15],[.45,.10],[.52,.09],[.57,.14],[.51,.19]]],dots:[]}
];

const curriculumByLetter=new Map(curriculum.map(entry=>[entry.char,entry]));
const localName=(ru,tt)=>({ru,tt});
const stageContent=new Map();
for(const letter of items.letters){
  const entry=curriculumByLetter.get(letter.char);
  if(!entry)throw new Error(`Missing curriculum for ${letter.char}`);
  const ch=letter.char;
  let forms;
  if(entry.hamza){
    forms=[
      ['ء','Отдельный знак','Аерым билге','Хамза отдельно.','Хәмзә аерым.'],
      ['أ','Над алифом','Әлиф өстендә','Хамза над алифом.','Хәмзә әлиф өстендә.'],
      ['إ','Под алифом','Әлиф астында','Хамза под алифом.','Хәмзә әлиф астында.'],
      ['ؤ','На вау','Вау өстендә','Хамза на вау.','Хәмзә вау өстендә.'],
      ['ئ','На йа','Йә өстендә','Хамза на йа.','Хәмзә йә өстендә.']
    ];
  }else if(entry.joins){
    forms=[
      [ch,'Отдельно','Аерым','Напишите букву отдельно.','Хәрефне аерым языгыз.'],
      [`${ch}ـ`,'В начале','Башында','Посмотрите на начальную форму и соединение влево.','Баштагы форманы һәм сулга тоташуны карагыз.'],
      [`ـ${ch}ـ`,'В середине','Уртасында','Сравните соединение с обеих сторон.','Ике якка тоташуны чагыштырыгыз.'],
      [`ـ${ch}`,'В конце','Ахырында','Напишите конечную форму после предыдущей буквы.','Алдагы хәрефтән соң ахыргы форманы языгыз.']
    ];
  }else{
    forms=[
      [ch,'Отдельно','Аерым','Напишите букву отдельно.','Хәрефне аерым языгыз.'],
      [ch,'В начале','Башында','Здесь форма такая же, как у отдельной буквы.','Монда форма аерым хәрефнеке кебек үк.'],
      [`ـ${ch}`,'В середине','Уртасында','После предыдущей буквы есть соединение; перед следующей — разрыв.','Алдагы хәрефтән тоташа, киләсе хәреф алдыннан өзелә.'],
      [`ـ${ch}`,'В конце','Ахырында','Соедините с предыдущей буквой и завершите слово.','Алдагы хәрефкә тоташтырып, сүзне тәмамлагыз.']
    ];
  }
  const marks=(entry.hamza?['أَ','إِ','أُ']:[`${ch}َ`,`${ch}ِ`,`${ch}ُ`]).map((value,i)=>({
    char:value,name:[localName('Фатха','Фәтхә'),localName('Касра','Кәсрә'),localName('Дамма','Даммә')][i],
    hint:localName(['Поставьте фатху над буквой красным цветом.','Поставьте касру под буквой красным цветом.','Поставьте дамму над буквой красным цветом.'][i],['Хәреф өстенә фәтхәне кызыл төстә куегыз.','Хәреф астына кәсрәне кызыл төстә куегыз.','Хәреф өстенә даммәне кызыл төстә куегыз.'][i]),
    textGuide:value,
    ...(ch==='ا'?alifMarks[i]:ch==='ن'?items.marks[i]:{})
  }));
  const joined=entry.hamza?['أَنَ','إِنِ','أُمُ']:[`${ch}َ${ch}َ${ch}َ`,`${ch}ِ${ch}ِ${ch}ِ`,`${ch}ُ${ch}ُ${ch}ُ`];
  stageContent.set(ch,{
    forms:forms.map(([value,ru,tt,hintRu,hintTt])=>({char:value,name:localName(ru,tt),hint:localName(hintRu,hintTt),textGuide:value})),
    marks,
    joinedMarks:joined.map((value,i)=>({char:value,name:localName(['С фатхой','С касрой','С даммой'][i],['Фәтхә белән','Кәсрә белән','Даммә белән'][i]),hint:entry.joins||entry.hamza?localName('Напишите буквы по порядку, затем добавьте красные огласовки.','Хәрефләрне тәртип белән языгыз, аннары кызыл хәрәкәләрне өстәгез.'):localName('Эта буква не соединяется со следующей. Оставляйте между буквами разрыв.','Бу хәреф киләсе хәрефкә тоташмый. Хәрефләр арасын ачык калдырыгыз.'),textGuide:value})),
    words:entry.words.map((value,i)=>({char:value,name:localName(`Слово ${i+1}`,`Сүз ${i+1}`),hint:localName('Обведите слово пальцем на доске.','Сүзне тактада бармак белән кабатлап языгыз.'),textGuide:value}))
  });
}
const copy={
  ru:{title:'Арабские прописи · Тренажёр арабского письма',description:'Арабские прописи — интерактивный тренажёр письма пальцем и стилусом.',heroKicker:'Интерактивный тренажёр арабского письма',heroTitle:'Арабские<br>прописи',heroDesc:'Посмотрите движение буквы и повторите его пальцем или стилусом. Можно тренироваться столько раз, сколько нужно.',pilotBadge:'Пробный образец',stageNav:'Разделы тренажёра',lettersTab:'Буквы',marksTab:'Огласовки',startHere:'Начните здесь',chooseLetter:'Выберите букву',chooseMark:'Выберите огласовку',letterCount:'7 букв',markCount:'3 огласовки',itemList:'Выбор для письма',letterPosition:(n,total)=>`Буква ${n} из ${total}`,markPosition:(n,total)=>`Огласовка ${n} из ${total}`,boardLabel:'Пишите здесь',canvasLabel:'Поле для письма пальцем или стилусом',demoButton:'Показать движение',guideOff:'Без подсказки',guideOn:'Показать подсказку',clearButton:'Стереть',nextLetter:'Следующая буква',nextMark:'Следующая огласовка',tipTitle:'Учимся постепенно',tipText:'Сначала обведите букву по образцу. Затем скройте подсказку и напишите её самостоятельно. Огласовки можно потренировать отдельно.',footer:'Арабские прописи · Образец для обсуждения',statusStart:'Золотая точка показывает, где начать.',statusFree:'Напишите самостоятельно, ориентируясь на образец сверху.',statusTrace:'Следуйте по точкам.',statusClear:'Поле чистое. Попробуйте написать ещё раз.',statusDemo:'Смотрите направление движения, затем повторите пальцем.',statusDemoDone:'Теперь попробуйте сами. Писать можно сколько угодно раз.',statusDrawing:'Продолжайте движение. Если хотите начать снова, нажмите «Стереть».'},
  tt:{title:'Гарәпчә язу · Гарәп хәрефләрен язу тренажёры',description:'Гарәпчә язу — бармак яки стилус белән язу өчен интерактив тренажёр.',heroKicker:'Гарәп хәрефләрен язу тренажёры',heroTitle:'Гарәпчә<br>язу',heroDesc:'Хәрефнең ничек язылганын карагыз һәм бармак яки стилус белән кабатлагыз. Кирәк кадәр күнегергә мөмкин.',pilotBadge:'Сынау үрнәге',stageNav:'Тренажёр бүлекләре',lettersTab:'Хәрефләр',marksTab:'Хәрәкәләр',startHere:'Моннан башлагыз',chooseLetter:'Хәрефне сайлагыз',chooseMark:'Хәрәкәне сайлагыз',letterCount:'7 хәреф',markCount:'3 хәрәкә',itemList:'Язу өчен сайлау',letterPosition:(n,total)=>`Хәреф ${n} / ${total}`,markPosition:(n,total)=>`Хәрәкә ${n} / ${total}`,boardLabel:'Монда языгыз',canvasLabel:'Бармак яки стилус белән язу кыры',demoButton:'Язуны күрсәтү',guideOff:'Үрнәксез',guideOn:'Үрнәкне күрсәтү',clearButton:'Сөртү',nextLetter:'Киләсе хәреф',nextMark:'Киләсе хәрәкә',tipTitle:'Адымлап өйрәнәбез',tipText:'Башта хәрефне үрнәк буенча языгыз. Аннары үрнәкне яшереп, мөстәкыйль язып карагыз. Хәрәкәләрне аерым күнектерергә мөмкин.',footer:'Гарәпчә язу · Фикер алышу өчен үрнәк',statusStart:'Алтынсу нокта кайдан башларга икәнен күрсәтә.',statusFree:'Өстәге үрнәккә карап, мөстәкыйль язып карагыз.',statusTrace:'Нокталар буенча языгыз.',statusClear:'Язу кыры чистартылды. Тагын бер кат язып карагыз.',statusDemo:'Язу юнәлешен карагыз, аннары бармак белән кабатлагыз.',statusDemoDone:'Хәзер үзегез язып карагыз. Кирәк кадәр кабатларга мөмкин.',statusDrawing:'Язуны дәвам итегез. Яңадан башлау өчен «Сөртү»гә басыгыз.'}
};
Object.assign(copy.ru,{
  heroDesc:'Выберите букву и напишите её пальцем на светлой доске. Затем переходите к следующим упражнениям.',
  stageNav:'Пять этапов обучения',stage1:'Буква',stage2:'Формы буквы',stage3:'Огласовки',stage4:'Соединяем',stage5:'Слова',
  stage2:'Форма буквы',stage4:'Соединение',letterCount:'29 букв',backToLetters:'← Все буквы',
  stagePending:'Образцы для этого этапа добавим по книге. Пока откройте этап «Буква» и потренируйтесь писать её на доске.',
  stageTitles:{letters:'Выберите букву',forms:'Одна буква в четырёх формах',marks:'Добавьте огласовку',joinedMarks:'Соедините с огласовками',words:'Напишите слова'},
  stageCounts:{letters:'7 букв',forms:'4 формы + соединение',marks:'3 огласовки',joinedMarks:'3 образца',words:'3 слова'},
  statusText:'Посмотрите на образец и напишите его пальцем на линии.',
  tipText:'Посмотрите на образец, напишите букву пальцем на доске, затем сотрите и повторите без подсказки.',
  sourceNote:'Образцы буквы «Нун»: «Азбука Корана», упражнения 1–2, стр. 15. Слова — стр. 18.'
});
Object.assign(copy.tt,{
  heroDesc:'Хәрефне сайлап, аны якты тактага бармак белән языгыз. Аннары киләсе күнегүләргә күчегез.',
  stageNav:'Өйрәнүнең биш этабы',stage1:'Хәреф',stage2:'Хәреф формалары',stage3:'Хәрәкәләр',stage4:'Тоташтыру',stage5:'Сүзләр',
  stage2:'Хәреф формасы',letterCount:'29 хәреф',backToLetters:'← Барлык хәрефләр',
  stagePending:'Бу этапның үрнәкләрен китап буенча өстәрбез. Әлегә «Хәреф» этабын ачып, аны тактада язып карагыз.',
  stageTitles:{letters:'Хәрефне сайлагыз',forms:'Бер хәрефнең дүрт формасы',marks:'Хәрәкә өстәгез',joinedMarks:'Хәрәкәләр белән тоташтырыгыз',words:'Сүзләр языгыз'},
  stageCounts:{letters:'7 хәреф',forms:'4 форма + тоташтыру',marks:'3 хәрәкә',joinedMarks:'3 үрнәк',words:'3 сүз'},
  statusText:'Үрнәккә карап, аны сызык өстенә бармак белән языгыз.',
  tipText:'Үрнәккә карагыз, хәрефне тактага бармак белән языгыз, аннары сөртеп үрнәксез кабатлагыз.',
  sourceNote:'«Нун» хәрефе үрнәкләре: «Коръән әлифбасы», 1–2 нче күнегүләр, 15 нче бит. Сүзләр — 18 нче бит.'
});
copy.ru.demoPending='Показать образец';
copy.tt.demoPending='Үрнәкне күрсәтү';
Object.assign(copy.ru,{guideOn:'С образцом',guideOff:'Без образца'});
Object.assign(copy.tt,{guideOn:'Үрнәк белән',guideOff:'Үрнәксез'});
Object.assign(copy.ru,{howWritten:'Показать, как пишется',statusDemo:'Посмотрите, как появляется правильная форма буквы.',statusDemoDone:'Теперь напишите эту форму сами.'});
Object.assign(copy.tt,{howWritten:'Ничек язылганын күрсәтү',statusDemo:'Хәрефнең дөрес формасы ничек барлыкка килүен карагыз.',statusDemoDone:'Хәзер бу форманы үзегез языгыз.'});
Object.assign(copy.ru,{inkColorLabel:'Цвет письма',inkBase:'Буква',inkMark:'Огласовка'});
Object.assign(copy.tt,{inkColorLabel:'Язу төсе',inkBase:'Хәреф',inkMark:'Хәрәкә'});
Object.assign(copy.ru,{
  coverLine:'От первой буквы до коротких слов — пишите пальцем в удобном для вас темпе.',
  openIntro:'Как пользоваться тренажёром',introKicker:'Перед первой буквой',introTitle:'Как заниматься',
  introLead:'В каждой букве пять этапов. Открывайте их по порядку и пишите пальцем на белой доске.',
  introStep1:'Буква — рассмотрите её и напишите отдельно.',
  introStep2:'Форма буквы — посмотрите её место в слове. Некоторые буквы не соединяются со следующей.',
  introStep3:'Огласовки — поставьте знаки над буквой или под ней.',
  introStep4:'Соединение — потренируйтесь писать буквы вместе.',
  introStep5:'Слова — напишите три слова на линиях, глядя на образцы справа.',
  boardIntroTitle:'Как пользоваться доской',
  boardIntroText:'Пишите пальцем на белом поле. Если вам удобнее проводить тонкие линии, можно использовать стилус. «Стереть» очищает доску, а кнопка «С образцом / Без образца» показывает её состояние.',
  openAlphabet:'Перейти к буквам',backToIntro:'← Введение',
  alphabetTitle:'29 букв',alphabetDesc:'Выберите букву из списка и откройте её упражнения.',
  heroActions:{cover:'Начать',intro:'К 29 буквам',alphabet:'Выбрать букву',letter:'К пяти этапам'}
});
Object.assign(copy.tt,{
  coverLine:'Беренче хәрефтән кыска сүзләргә кадәр — үзегезгә уңайлы темпта бармак белән языгыз.',
  openIntro:'Тренажёр белән ничек эшләргә',introKicker:'Беренче хәреф алдыннан',introTitle:'Ничек күнегергә',
  introLead:'Һәр хәрефтә биш этап бар. Аларны тәртип белән ачып, ак тактада бармак белән языгыз.',
  introStep1:'Хәреф — аны карагыз һәм аерым языгыз.',
  introStep2:'Хәреф формасы — сүздәге урынын карагыз. Кайбер хәрефләр киләсе хәрефкә тоташмый.',
  introStep3:'Хәрәкәләр — билгеләрне хәрефнең өстенә яки астына куегыз.',
  introStep4:'Тоташтыру — хәрефләрне бергә язып күнегегез.',
  introStep5:'Сүзләр — уң яктагы үрнәкләргә карап, өч сүзне сызыкларга языгыз.',
  boardIntroTitle:'Такта белән ничек эшләргә',
  boardIntroText:'Ак кырга бармак белән языгыз. Нечкәрәк сызыклар өчен стилус кулланырга мөмкин. «Сөртү» тактаны чистарта, «Үрнәк белән / Үрнәксез» төймәсе үрнәкнең хәлен күрсәтә.',
  openAlphabet:'Хәрефләргә күчү',backToIntro:'← Кереш',
  alphabetTitle:'29 хәреф',alphabetDesc:'Исемлектән хәрефне сайлап, аның күнегүләрен ачыгыз.',
  heroActions:{cover:'Башлау',intro:'29 хәрефкә күчү',alphabet:'Хәрефне сайлау',letter:'Биш этапка күчү'}
});
copy.ru.footer='Арабские прописи · По материалам «Азбуки Корана»';
copy.tt.footer='Гарәпчә язу · «Коръән әлифбасы» материаллары буенча';
copy.ru.coverBookNote='Интерактивный тренажёр к книге «Азбука Корана»';
copy.tt.coverBookNote='«Коръән әлифбасы» китабы өчен интерактив тренажёр';

const els = {
  langRu:document.getElementById('langRu'),langTt:document.getElementById('langTt'),
  heroAction:document.getElementById('heroAction'),
  coverView:document.getElementById('coverView'),introView:document.getElementById('introView'),
  alphabetView:document.getElementById('alphabetView'),letterView:document.getElementById('letterView'),
  openAlphabet:document.getElementById('openAlphabet'),
  backToIntro:document.getElementById('backToIntro'),
  backToLetters:document.getElementById('backToLetters'),stageNotice:document.getElementById('stageNotice'),
  practice:document.querySelector('.practice'),
  stageNav:document.getElementById('stageNav'),
  stageButtons:[...document.querySelectorAll('[data-stage]')],
  pickerTitle:document.getElementById('pickerTitle'),pickerCount:document.getElementById('pickerCount'),
  itemList:document.getElementById('itemList'),exerciseChoices:document.getElementById('exerciseChoices'),
  practiceTitle:document.getElementById('practiceTitle'),practiceHint:document.getElementById('practiceHint'),
  sampleChar:document.getElementById('sampleChar'),board:document.getElementById('board'),
  textGuide:document.getElementById('textGuide'),
  guide:document.getElementById('guide'),canvas:document.getElementById('inkCanvas'),
  status:document.getElementById('status'),demo:document.getElementById('showDemo'),bookRef:document.getElementById('bookRef'),
  toggleGuide:document.getElementById('toggleGuide'),clear:document.getElementById('clearInk'),
  inkColors:document.getElementById('inkColors'),inkButtons:[...document.querySelectorAll('[data-ink]')]
};
function initialLanguage(){
  const requested=new URLSearchParams(location.search).get('lang');
  if(requested==='ru'||requested==='tt')return requested;
  try{return localStorage.getItem('arabic-copybook-lang')==='tt'?'tt':'ru'}catch{return 'ru'}
}
const state={lang:initialLanguage(),view:'cover',letterIndex:0,stage:'letters',index:0,showGuide:true,inkColor:'base',strokes:[],active:null,demoToken:0,animation:null,demoFrame:0,demoResolve:null};
const ctx=els.canvas.getContext('2d');
const svgNS='http://www.w3.org/2000/svg';
const activeLetter=()=>items.letters[state.letterIndex];
const activeStageItems=()=>state.stage==='letters'?items.letters:stageContent.get(activeLetter().char)[state.stage];
const activeItem=()=>state.stage==='letters'?activeLetter():activeStageItems()[state.index];
const t=()=>copy[state.lang];
function syncGuideButton(){
  els.toggleGuide.textContent=state.showGuide?t().guideOn:t().guideOff;
  els.toggleGuide.setAttribute('aria-pressed',String(state.showGuide));
}

function renderStatic(){
  const words=t();
  document.documentElement.lang=state.lang;
  document.title=words.title;
  document.querySelector('meta[name="description"]').content=words.description;
  const heroTitle=document.getElementById('heroTitle');
  if(state.view==='cover')heroTitle.innerHTML=words.heroTitle;
  else if(state.view==='intro')heroTitle.textContent=words.introTitle;
  else if(state.view==='alphabet')heroTitle.textContent=words.alphabetTitle;
  else heroTitle.textContent=activeLetter().name[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(node=>{node.textContent=words[node.dataset.i18n]});
  document.querySelector('.app-shell').classList.toggle('cover-page',state.view==='cover');
  document.querySelector('footer').textContent=state.view==='cover'?words.coverBookNote:words.footer;
  const heroKicker=document.querySelector('.hero-kicker');
  heroKicker.textContent=words.heroKicker;
  heroKicker.hidden=state.view==='letter';
  const heroDesc=document.querySelector('.hero-desc');
  heroDesc.textContent=state.view==='cover'?words.heroDesc:state.view==='intro'?words.introLead:state.view==='alphabet'?words.alphabetDesc:activeLetter().hint[state.lang];
  heroDesc.hidden=state.view==='letter';
  const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent=state.view==='cover'||state.view==='intro'?'→':'↓';
  els.heroAction.replaceChildren(document.createTextNode(words.heroActions[state.view]+' '),arrow);
  const isLetter=state.view==='letter';
  document.querySelector('.hero').classList.toggle('letter-hero',isLetter);
  els.heroAction.hidden=isLetter;
  els.stageNav.hidden=!isLetter;
  els.backToLetters.hidden=!isLetter;
  document.querySelector('.pilot-badge').hidden=true;
  els.backToLetters.textContent=words.backToLetters;
  els.langRu.classList.toggle('active',state.lang==='ru');
  els.langTt.classList.toggle('active',state.lang==='tt');
  els.langRu.setAttribute('aria-pressed',String(state.lang==='ru'));
  els.langTt.setAttribute('aria-pressed',String(state.lang==='tt'));
  document.querySelector('.language-switch').setAttribute('aria-label',state.lang==='ru'?'Язык интерфейса':'Интерфейс теле');
  els.stageNav.setAttribute('aria-label',words.stageNav);
  els.inkColors.setAttribute('aria-label',words.inkColorLabel);
  els.itemList.setAttribute('aria-label',words.itemList);
  els.canvas.setAttribute('aria-label',words.canvasLabel);
}

function svg(tag,attributes={}){
  const el=document.createElementNS(svgNS,tag);
  for(const [key,value] of Object.entries(attributes))el.setAttribute(key,String(value));
  return el;
}
function boardPoint([x,y]){
  const rect=els.guide.getBoundingClientRect();
  const scale=224;
  return [rect.width/2+(x-.5)*scale,rect.height*.6+(y-.6)*scale];
}
function pathData(points,pointFor=boardPoint){
  const p=points.map(pointFor);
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
  if(state.demoFrame)cancelAnimationFrame(state.demoFrame);
  state.demoFrame=0;
  if(state.demoResolve)state.demoResolve();
  state.demoResolve=null;
  els.guide.querySelectorAll('.demo-line,.demo-dot,.demo-pointer,.demo-mask-root,.demo-copy,.demo-path').forEach(node=>node.remove());
  els.textGuide.querySelectorAll('.demo-canvas').forEach(node=>node.remove());
}
function drawGuide(){
  clearDemo();
  els.guide.replaceChildren();
  const rect=els.guide.getBoundingClientRect();
  els.guide.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
}
// Each isolated letter was checked against its first writing row in the book.
// A zero keeps the letter's unshifted relationship to the rule.
// Connected forms retain their original placement.
const isolatedLineShift={
  'ا':.13,'ء':.13,'و':.04,'ي':.04,'ن':.145,'م':0,'ل':.13,'ر':0,'ز':0,
  'ب':.15,'ت':.15,'ث':.15,'ف':.15,'د':.16,'ذ':.16,'ك':.15,
  'ق':.04,'ه':.14,'ح':0,'خ':0,'ج':0,'ع':0,'غ':0,'س':0,'ش':0,
  'ط':.15,'ظ':.15,'ص':0,'ض':0
};
// The phone and desktop must agree on the *visible* body of the printed letter.
// Arabic font baselines include a large invisible ascender/descender area, and
// dots must not be mistaken for the writing body when locating the rule.
const isolatedRuleFraction={
  'ا':0,'ء':0,'و':.65,'ي':.6,'ن':.7,'م':.65,'ل':.4,'ر':.7,'ز':.7,
  'ب':0,'ت':0,'ث':0,'ف':.25,'د':.25,'ذ':.25,'ك':.3,
  'ق':.55,'ه':.1,'ح':.65,'خ':.65,'ج':.65,'ع':.65,'غ':.65,
  'س':.65,'ش':.65,'ط':.15,'ظ':.15,'ص':.6,'ض':.6
};
function visibleInk(glyph,width,height){
  const canvas=document.createElement('canvas');
  canvas.width=Math.ceil(width);canvas.height=Math.ceil(height);
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.fillStyle='#000';
  ctx.font=`${glyph.style.fontSize} ${getComputedStyle(glyph).fontFamily}`;
  ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.direction='rtl';
  ctx.fillText(glyph.textContent,width/2,Number(glyph.getAttribute('y')));
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const bands=[];
  let band=null;
  for(let y=0;y<canvas.height;y++){
    let row=[];
    for(let x=0;x<canvas.width;x++)if(data[(y*canvas.width+x)*4+3]>40)row.push([x,y]);
    if(!row.length){band=null;continue}
    if(!band){band={left:canvas.width,right:0,top:y,bottom:y,pixels:[]};bands.push(band)}
    band.bottom=y;
    for(const [x,py] of row){band.left=Math.min(band.left,x);band.right=Math.max(band.right,x);band.pixels.push([x,py])}
  }
  bands.sort((a,b)=>b.pixels.length-a.pixels.length);
  return {canvas,body:bands[0],other:bands.slice(1)};
}
// The 29 isolated-letter routes follow the writing directions shown in the
// book. Connected forms keep their existing, separate presentation.
const bookCheckedMotion=new Set(letterOrder.map(([char])=>char));
function fitGuide(){
  if(state.view!=='letter'||state.stage==='words')return;
  const glyph=els.textGuide.querySelector('.glyph-model');
  if(!glyph)return;
  const guideSvg=els.textGuide.querySelector('.glyph-svg');
  const rect=guideSvg.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  guideSvg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);
  glyph.setAttribute('x',rect.width/2);
  const lineShift=state.stage==='letters'?isolatedLineShift[activeLetter().char]:0;
  if(lineShift===undefined)throw new Error('Isolated letter has no line placement');
  const standaloneHamza=state.stage==='letters'&&activeLetter().char==='ء';
  let low=1,high=300;
  if(standaloneHamza){
    // Naskh reports a tall invisible box for ء; size it from the board instead.
    low=Math.min(220,rect.width*.8,rect.height*.74);
  }else{
    for(let i=0;i<15;i++){
      const size=(low+high)/2;
      glyph.style.fontSize=`${size}px`;
      glyph.setAttribute('y',rect.height*.61+size*lineShift);
      const box=glyph.getBBox();
      if(box.x>=14&&box.x+box.width<=rect.width-14&&box.y>=44&&box.y+box.height<=rect.height-18)low=size;
      else high=size;
    }
  }
  glyph.style.fontSize=`${low}px`;
  glyph.setAttribute('y',rect.height*.61+low*lineShift);
  if(state.stage==='letters'){
    const ink=visibleInk(glyph,rect.width,rect.height);
    if(ink.body){
      const fraction=isolatedRuleFraction[activeLetter().char];
      const bodyRule=ink.body.bottom-(ink.body.bottom-ink.body.top)*fraction;
      // Ба's lower contour must touch the guide rule on high-density phones.
      const ruleTouchOffset=activeLetter().char==='ب'?1:0;
      glyph.setAttribute('y',Number(glyph.getAttribute('y'))+rect.height*.61-bodyRule+ruleTouchOffset);
    }
    const finalInk=visibleInk(glyph,rect.width,rect.height);
    const preview=finalInk.canvas;
    preview.className='glyph-ink-canvas';
    const ctx=preview.getContext('2d');
    ctx.globalCompositeOperation='source-in';
    ctx.fillStyle=getComputedStyle(els.textGuide).color;
    ctx.fillRect(0,0,preview.width,preview.height);
    els.textGuide.querySelector('.glyph-ink-canvas')?.remove();
    els.textGuide.append(preview);
  }
}
function renderChoices(){
  els.itemList.replaceChildren();
  items.letters.forEach((item,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='item';
    const shownChar=item.char;
    button.setAttribute('aria-label',`${item.name[state.lang]}: ${shownChar}`);
    const number=document.createElement('span');
    number.className='item-number';number.textContent=String(index+1).padStart(2,'0');
    const glyph=document.createElement('span');
    glyph.className='glyph';glyph.lang='ar';glyph.dir='rtl';glyph.textContent=shownChar;
    const name=document.createElement('span');
    name.className='item-name';name.textContent=item.name[state.lang];
    const arrow=document.createElement('span');
    arrow.className='item-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='›';
    button.append(number,glyph,name,arrow);
    button.addEventListener('click',()=>openLetter(index));
    els.itemList.append(button);
  });
}
function renderExerciseChoices(){
  const show=['forms','marks','joinedMarks'].includes(state.stage);
  els.exerciseChoices.hidden=!show;
  els.exerciseChoices.replaceChildren();
  if(!show)return;
  els.exerciseChoices.setAttribute('aria-label',state.lang==='ru'?'Выберите форму или огласовку':'Форманы яки хәрәкәне сайлагыз');
  activeStageItems().forEach((item,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='exercise-choice'+(index===state.index?' active':'');
    button.textContent=item.name[state.lang];
    button.setAttribute('aria-pressed',String(index===state.index));
    button.addEventListener('click',()=>selectItem(index));
    els.exerciseChoices.append(button);
  });
}
function render(resetInk=true){
  renderStatic();
  els.coverView.hidden=state.view!=='cover';
  els.introView.hidden=state.view!=='intro';
  els.alphabetView.hidden=state.view!=='alphabet';
  els.letterView.hidden=state.view!=='letter';
  if(state.view==='alphabet'){
    els.pickerTitle.textContent=t().chooseLetter;
    els.pickerCount.textContent=t().letterCount;
    renderChoices();
    clearDemo();
    return;
  }
  if(state.view!=='letter'){clearDemo();return}
  els.stageButtons.forEach(button=>{
    const active=button.dataset.stage===state.stage;
    button.classList.toggle('active',active);
    button.setAttribute('aria-current',active?'page':'false');
  });
  els.stageNotice.hidden=true;
  els.practice.hidden=false;
  renderExerciseChoices();
  const item=activeItem();
  const displayedChar=item.char;
  const wordStage=state.stage==='words';
  els.practiceTitle.textContent=wordStage?(state.lang==='ru'?'Три слова':'Өч сүз'):state.stage==='letters'?item.name[state.lang]:state.stage==='forms'?t().stage2:state.stage==='marks'?t().stage3:t().stage4;
  els.practiceHint.textContent=wordStage?(state.lang==='ru'?'Смотрите на слова справа и пишите их на трёх линиях.':'Уң яктагы сүзләргә карап, аларны өч сызыкка языгыз.'):item.hint[state.lang];
  const entry=curriculumByLetter.get(activeLetter().char);
  els.bookRef.textContent=wordStage?(state.lang==='ru'?'Слова из «Азбуки Корана».':'«Коръән әлифбасы»ннан сүзләр.'):(state.lang==='ru'?`«Азбука Корана», с. ${entry.pages}.`:`«Коръән әлифбасы», ${entry.pages} нче битләр.`);
  els.sampleChar.hidden=wordStage;
  if(!wordStage){els.sampleChar.textContent=displayedChar;els.sampleChar.setAttribute('aria-label',item.name[state.lang]);}
  els.textGuide.classList.toggle('word-list',wordStage);
  if(wordStage){
    els.textGuide.replaceChildren(...activeStageItems().map(word=>{
      const row=document.createElement('div');
      row.className='word-row';
      const model=document.createElement('span');
      const length=[...word.char.replace(/[\u064B-\u065F\u0670\u0640]/g,'')].length;
      model.className='word-model '+(length<=3?'word-short':length>=6?'word-long':'word-medium');
      model.textContent=word.char;
      const line=document.createElement('span');
      line.className='word-write-line';
      row.append(model,line);
      return row;
    }));
  }else{
    const guideSvg=svg('svg',{class:'glyph-svg','aria-hidden':'true'});
    const glyph=svg('text',{class:'glyph-model',lang:'ar',direction:'rtl','text-anchor':'middle'});
    glyph.textContent=displayedChar;
    guideSvg.append(glyph);
    els.textGuide.replaceChildren(guideSvg);
  }
  els.board.classList.toggle('stage-word',wordStage||state.stage==='joinedMarks');
  els.board.classList.toggle('stage-words',wordStage);
  els.board.classList.toggle('isolated-letter',state.stage==='letters');
  els.sampleChar.classList.toggle('sample-long',state.stage==='joinedMarks');
  els.demo.hidden=wordStage;
  els.demo.disabled=false;
  els.demo.querySelector('[data-i18n="demoButton"]').textContent=t().howWritten;
  els.demo.title='';
  els.inkColors.hidden=!['marks','joinedMarks','words'].includes(state.stage);
  els.inkButtons.forEach(button=>{const active=button.dataset.ink===state.inkColor;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
  els.board.classList.toggle('hide-guide',!state.showGuide);
  syncGuideButton();
  els.status.textContent=wordStage?(state.lang==='ru'?'Пишите каждое слово на свободной линии.':'Һәр сүзне буш сызыкка языгыз.'):(state.showGuide?t().statusText:t().statusFree);
  drawGuide();fitGuide();if(resetInk)clearInk(false);else redrawInk();
}
function openLetter(index){state.letterIndex=index;state.view='letter';state.stage='letters';state.index=index;state.showGuide=true;state.inkColor='base';render();resizeCanvas();window.scrollTo({top:0,behavior:'smooth'})}
function selectItem(index){state.index=index;state.inkColor='base';state.showGuide=true;render()}
function setStage(stage){if(state.stage===stage)return;state.stage=stage;state.index=stage==='letters'?state.letterIndex:0;state.showGuide=true;state.inkColor='base';render();if(!els.practice.hidden)resizeCanvas()}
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
  redrawInk();drawGuide();fitGuide();
}
function pointFromEvent(event){
  const rect=els.canvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)/rect.width,y:(event.clientY-rect.top)/rect.height};
}
function redrawInk(){
  const rect=els.canvas.getBoundingClientRect();
  ctx.clearRect(0,0,rect.width,rect.height);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=7;
  for(const stroke of [...state.strokes,...(state.active?[state.active]:[])]){
    const points=stroke.points;
    if(!points.length)continue;
    ctx.strokeStyle=stroke.color==='mark'?'#ce3e3e':'#126460';
    ctx.fillStyle=ctx.strokeStyle;
    ctx.beginPath();
    ctx.moveTo(points[0].x*rect.width,points[0].y*rect.height);
    if(points.length===1){ctx.arc(points[0].x*rect.width,points[0].y*rect.height,3.5,0,Math.PI*2);ctx.fill();continue}
    for(const pt of points.slice(1))ctx.lineTo(pt.x*rect.width,pt.y*rect.height);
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
  if(state.stage==='letters'){
    await document.fonts.load('100px "Noto Naskh Arabic"');
    if(token!==state.demoToken)return;
    fitGuide();
  }
  state.showGuide=true;els.board.classList.remove('hide-guide');
  syncGuideButton();
  els.status.textContent=t().statusDemo;
  const item=activeItem();
  if(state.stage==='letters'&&bookCheckedMotion.has(activeLetter().char)&&item.strokes?.length){
    const model=els.textGuide.querySelector('.glyph-model');
    const rect=els.textGuide.querySelector('.glyph-svg').getBoundingClientRect();
    const guideRect=els.guide.getBoundingClientRect();
    const arrowOffsetX=rect.left-guideRect.left,arrowOffsetY=rect.top-guideRect.top;
    const ink=visibleInk(model,rect.width,rect.height);
    if(!ink.body)return;
    if(activeLetter().char==='ء'){
      const all=[ink.body,...ink.other];
      ink.body={left:Math.min(...all.map(part=>part.left)),right:Math.max(...all.map(part=>part.right)),top:Math.min(...all.map(part=>part.top)),bottom:Math.max(...all.map(part=>part.bottom)),pixels:all.flatMap(part=>part.pixels)};
      ink.other=[];
    }
    const routePoints=item.strokes.flat();
    const routeBounds={
      left:Math.min(...routePoints.map(p=>p[0])),right:Math.max(...routePoints.map(p=>p[0])),
      top:Math.min(...routePoints.map(p=>p[1])),bottom:Math.max(...routePoints.map(p=>p[1]))
    };
    const pointFor=([x,y])=>[
      ink.body.left+(x-routeBounds.left)/(routeBounds.right-routeBounds.left||1)*(ink.body.right-ink.body.left),
      ink.body.top+(y-routeBounds.top)/(routeBounds.bottom-routeBounds.top||1)*(ink.body.bottom-ink.body.top)
    ];
    const redCanvas=document.createElement('canvas');
    redCanvas.className='demo-canvas';
    redCanvas.width=ink.canvas.width;redCanvas.height=ink.canvas.height;
    els.textGuide.append(redCanvas);
    const redContext=redCanvas.getContext('2d');
    const source=ink.canvas.getContext('2d').getImageData(0,0,ink.canvas.width,ink.canvas.height).data;
    const frame=redContext.createImageData(redCanvas.width,redCanvas.height);
    const pointer=svg('g',{class:'demo-pointer'});
    pointer.append(
      svg('path',{class:'demo-arrow-shaft',d:'M -18 -2.7 L -5 -2.7 L -5 2.7 L -18 2.7 Z'}),
      svg('path',{class:'demo-arrow-tip',d:'M -7 -7 L 3 0 L -7 7 Z'})
    );
    els.guide.append(pointer);
    const paths=item.strokes.map(stroke=>svg('path',{class:'demo-path',d:pathData(stroke,pointFor)}));
    paths.forEach(path=>els.guide.append(path));
    const samples=[];const lengths=[];
    let totalLength=0;
    for(const path of paths){
      const length=path.getTotalLength();
      lengths.push(length);
      for(let distance=0;distance<=length;distance+=2){
        const p=path.getPointAtLength(distance);samples.push([p.x,p.y,totalLength+distance]);
      }
      const end=path.getPointAtLength(length);samples.push([end.x,end.y,totalLength+length]);
      totalLength+=length;
    }
    const reveal=[];
    for(const [x,y] of ink.body.pixels){
      let nearest=Infinity,at=0;
      for(const [px,py,distanceAlong] of samples){
        const distance=(x-px)**2+(y-py)**2;
        if(distance<nearest){nearest=distance;at=distanceAlong}
      }
      const index=(y*redCanvas.width+x)*4;
      reveal.push({index,at:at/totalLength,alpha:source[index+3]});
    }
    for(const mark of ink.other){
      for(const [x,y] of mark.pixels){
        const index=(y*redCanvas.width+x)*4;
        reveal.push({index,at:.9+.1*(y-mark.top)/(mark.bottom-mark.top||1),alpha:source[index+3]});
      }
    }
    const duration=Math.max(1500,Math.min(4800,totalLength*11));
    await new Promise(resolve=>{
      state.demoResolve=resolve;
      let start;
      const step=time=>{
        if(token!==state.demoToken){state.demoResolve=null;resolve();return}
        if(start===undefined)start=time;
        const progress=Math.min(1,(time-start)/duration);
        const distance=totalLength*progress;
        let strokeIndex=0,within=distance;
        while(strokeIndex<lengths.length-1&&within>lengths[strokeIndex])within-=lengths[strokeIndex++];
        const path=paths[strokeIndex],length=lengths[strokeIndex];
        const here=path.getPointAtLength(Math.min(length,within));
        const before=path.getPointAtLength(Math.max(0,within-1));
        const after=path.getPointAtLength(Math.min(length,within+1));
        const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
        let tipX=here.x,tipY=here.y,nearest=Infinity;
        for(const [x,y] of ink.body.pixels){
          const distance=(x-here.x)**2+(y-here.y)**2;
          if(distance<nearest){nearest=distance;tipX=x;tipY=y}
        }
        pointer.setAttribute('transform',`translate(${tipX+arrowOffsetX} ${tipY+arrowOffsetY}) rotate(${angle})`);
        for(const pixel of reveal)if(pixel.at<=progress){
          frame.data[pixel.index]=185;frame.data[pixel.index+1]=64;
          frame.data[pixel.index+2]=85;frame.data[pixel.index+3]=pixel.alpha;
        }
        redContext.putImageData(frame,0,0);
        if(progress<1)state.demoFrame=requestAnimationFrame(step);
        else{state.demoFrame=0;state.demoResolve=null;resolve()}
      };
      state.demoFrame=requestAnimationFrame(step);
    });
    if(token!==state.demoToken)return;
    pointer.remove();
    paths.forEach(path=>path.remove());
    els.status.textContent=t().statusDemoDone;
    return;
  }
  const glyph=els.textGuide.querySelector('.glyph-model');
  if(!glyph)return;
  state.animation=glyph.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],{duration:1300,easing:'ease-in-out'});
  try{await state.animation.finished}catch{return}
  if(token!==state.demoToken)return;
  els.status.textContent=t().statusDemoDone;
}

els.canvas.addEventListener('pointerdown',event=>{
  event.preventDefault();
  clearDemo();
  els.canvas.setPointerCapture(event.pointerId);
  state.active={points:[pointFromEvent(event)],color:state.inkColor};
  redrawInk();
  els.status.textContent=t().statusDrawing;
});
els.canvas.addEventListener('pointermove',event=>{
  if(!state.active)return;
  event.preventDefault();
  const point=pointFromEvent(event);
  const points=state.active.points;
  const last=points[points.length-1];
  if(Math.hypot(point.x-last.x,point.y-last.y)>.002){points.push(point);redrawInk()}
});
function endStroke(){if(!state.active)return;state.strokes.push(state.active);state.active=null;redrawInk()}
els.canvas.addEventListener('pointerup',endStroke);
els.canvas.addEventListener('pointercancel',endStroke);
els.canvas.addEventListener('lostpointercapture',endStroke);
els.board.addEventListener('touchmove',event=>event.preventDefault(),{passive:false});
els.stageButtons.forEach(button=>button.addEventListener('click',()=>setStage(button.dataset.stage)));
function goTo(view){state.view=view;render();window.scrollTo({top:0,behavior:'smooth'})}
els.heroAction.addEventListener('click',()=>{
  if(state.view==='cover')goTo('intro');
  else if(state.view==='intro')goTo('alphabet');
  else (state.view==='alphabet'?els.pickerTitle:els.stageNav).scrollIntoView({behavior:'smooth',block:'start'});
});
els.openAlphabet.addEventListener('click',()=>goTo('alphabet'));
els.backToIntro.addEventListener('click',()=>goTo('intro'));
els.backToLetters.addEventListener('click',()=>goTo('alphabet'));
els.langRu.addEventListener('click',()=>setLanguage('ru'));
els.langTt.addEventListener('click',()=>setLanguage('tt'));
els.demo.addEventListener('click',showDemo);
els.toggleGuide.addEventListener('click',()=>{
  clearDemo();state.showGuide=!state.showGuide;
  els.board.classList.toggle('hide-guide',!state.showGuide);
  syncGuideButton();
  els.status.textContent=state.stage==='words'?(state.lang==='ru'?'Пишите каждое слово на свободной линии.':'Һәр сүзне буш сызыкка языгыз.'):(state.showGuide?t().statusText:t().statusFree);
});
els.clear.addEventListener('click',()=>clearInk());
els.inkButtons.forEach(button=>button.addEventListener('click',()=>{
  state.inkColor=button.dataset.ink;
  els.inkButtons.forEach(option=>{const active=option===button;option.classList.toggle('active',active);option.setAttribute('aria-pressed',String(active))});
}));
window.addEventListener('resize',resizeCanvas);
render();resizeCanvas();
document.fonts.load('100px "Noto Naskh Arabic"').then(()=>{if(state.view==='letter')fitGuide()});
