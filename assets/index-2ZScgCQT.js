(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var a=[`forest`,`mine`,`meadow`,`river`,`snow`],s=e=>Math.min(a.length,Math.floor(e/5)),u=(e,t)=>a.indexOf(e)<s(t),p={forest:[`wood`,`resin`,`amber`,`berry`],mine:[`stone`,`ore`,`ruby`,`mushroom`],meadow:[`wheat`,`flax`,`honey`,`clover`],river:[`fish`,`reed`,`pearl`,`lotus`],snow:[`ice`,`silver`,`opal`,`frost`]},i={forest:{name:`Янтарная роща`,tool:`Топор`,special:`Куст малины`,sources:[`Старый дуб`,`Золотой дуб`,`Багряный дуб`,`Янтарный дуб`],description:`В тени старых дубов пахнет смолой. На склоне ждёт ремонта лесная тележка.`},mine:{name:`Медный грот`,tool:`Кирка`,special:`Грибница`,sources:[`Гранит`,`Медная жила`,`Азурит`,`Рубиновая жила`],description:`Где-то за стеной журчит вода. Отсюда рельсы ведут к полям на другом склоне.`},meadow:{name:`Золотые нивы`,tool:`Серп`,special:`Клевер`,sources:[`Пшеница`,`Спелая рожь`,`Красное просо`,`Медовый колос`],description:`По холмам бегут волны колосьев, а над ними дремлет старая мельница.`},river:{name:`Тихая заводь`,tool:`Удочка`,special:`Лотос`,sources:[`Плотва`,`Окунь`,`Форель`,`Золотой карп`],description:`У кромки камышей прячутся косяки рыб. За рекой белеет Лунный кряж.`},snow:{name:`Лунный кряж`,tool:`Молот`,special:`Морозный цветок`,sources:[`Горный лёд`,`Серебряная жила`,`Аметист`,`Лунный опал`],description:`Вечный лёд звенит под молотом. На вершине стоит потухший маяк долины.`}};function e(e,t,n,r){return{zone:e,kind:t,name:n,description:r}}var o={wood:e(`forest`,`base`,`Древесина`,`Из ровных дубовых брёвен пилят доски. Обрезки идут на уголь для плавки меди.`),resin:e(`forest`,`secondary`,`Смола`,`Густые капли на коре дуба. Из них варят прочный клей.`),amber:e(`forest`,`rare`,`Янтарь`,`Окаменевшая смола. Внутри иногда виден крошечный листок.`),berry:e(`forest`,`bonus`,`Малина`,`Малиновый куст ненадолго появляется на опушке. Успей собрать ягоды, пока не прилетели птицы.`),stone:e(`mine`,`base`,`Камень`,`Серый гранит из глубин грота. В нём поблёскивают зёрна кварца.`),ore:e(`mine`,`secondary`,`Медная руда`,`Рыжие прожилки в скалах. В горне из них выплавляют медь.`),ruby:e(`mine`,`rare`,`Рубин`,`Очень твёрдый камень. На рубиновых опорах оси крутятся почти без трения.`),mushroom:e(`mine`,`bonus`,`Гриб-светляк`,`Светится даже в корзине. В гроте на миг вырастает целая грибница.`),wheat:e(`meadow`,`base`,`Зерно`,`Лада растирает зёрнышко между пальцами. Хрустит? Можно везти на мельницу.`),flax:e(`meadow`,`secondary`,`Лён`,`Синие цветы среди колосьев. Из гибких стеблей прядут нити для ткани.`),honey:e(`meadow`,`rare`,`Мёд`,`Полевой мёд пахнет луговыми травами. Особенно хорош с тёплым хлебом.`),clover:e(`meadow`,`bonus`,`Четырёхлистник`,`На счастье. Редкий клевер ненадолго показывается у края поля.`),fish:e(`river`,`base`,`Рыба`,`Свежий улов из заводи. Мясо идёт в пироги, а из жира делают масло для ламп.`),reed:e(`river`,`secondary`,`Камыш`,`Длинные стебли у берега. Из них плетут верёвки.`),pearl:e(`river`,`rare`,`Жемчуг`,`Мягкий свет из глубины реки. Любимое украшение лодочников.`),lotus:e(`river`,`bonus`,`Лотос`,`Розовый цветок на тихой воде. Ненадолго распускается в заводи.`),ice:e(`snow`,`base`,`Горный лёд`,`Под тонкой коркой снега спрятан чистейший лёд. Нужен стеклодувам.`),silver:e(`snow`,`secondary`,`Серебро`,`Светлые жилки во льду. Из серебра вытягивают тонкую проволоку.`),opal:e(`snow`,`rare`,`Лунный опал`,`Ночью внутри камня переливается северное сияние. Хранит свет для маяка.`),frost:e(`snow`,`bonus`,`Морозный цветок`,`На кряже из инея вырастают хрупкие лепестки. Скоро их унесёт ветер.`),board:e(`forest`,`made`,`Доска`,`Ровная дубовая доска. И для кузова тележки, и для днища лодки.`),glue:e(`forest`,`made`,`Клей`,`Варится из смолы. Швы выдержат и речную воду, и горный мороз.`),brick:e(`mine`,`made`,`Каменный блок`,`Тёсаный гранит. Блоки плотно ложатся друг на друга.`),ingot:e(`mine`,`made`,`Медный слиток`,`Для плавки нужен жар дубовых углей. Основа шестерён и фонарей.`),gear:e(`mine`,`made`,`Шестерня`,`Медные зубцы, наборная сердцевина. Тихо поворачивается в ладони.`),flour:e(`meadow`,`made`,`Мука`,`Мелкий помол для пирогов. Пахнет орехами и сеном.`),cloth:e(`meadow`,`made`,`Полотно`,`Плотная льняная ткань для крыльев мельницы и парусов.`),rope:e(`river`,`made`,`Верёвка`,`Скрученный камыш в оплётке из льняных лент. Узлы держатся крепко.`),meal:e(`river`,`made`,`Рыбный пирог`,`Золотистая корочка, внутри сочная рыба. Удобно брать в дорогу.`),glass:e(`snow`,`made`,`Стекло`,`Выплавлено из горного кварца и остужено льдом. Прозрачное, как воздух.`),wire:e(`snow`,`made`,`Проволока`,`Тонкая серебряная нить. Ею обвивают оправы и крепят стёкла.`),lantern:e(`snow`,`made`,`Фонарь`,`Стеклянная лампа на рыбьем жире. В медной раме огонёк не гаснет на ветру.`),lens:e(`snow`,`made`,`Линза`,`Выпуклое стекло в серебряной оправе. Собирает рассеянный свет в луч.`),compass:e(`snow`,`made`,`Компас`,`Механизм с увеличительной линзой. Показывает дорогу сквозь снежную пелену.`),beacon:e(`snow`,`made`,`Сердце маяка`,`В центре тёплого янтаря мерцают лунные опалы. Осталось поднять его на башню.`)};function t(e,t,n,r=1){return{step:e,id:t,cost:n,count:r}}var c=[t(1,`board`,{wood:10}),t(2,`glue`,{resin:4}),t(5,`brick`,{stone:14}),t(6,`ingot`,{ore:3,wood:6}),t(8,`gear`,{ingot:2,glue:1}),t(11,`flour`,{wheat:12}),t(12,`cloth`,{flax:3}),t(17,`rope`,{reed:3,cloth:1}),t(18,`meal`,{fish:10,flour:2}),t(23,`wire`,{silver:3}),t(24,`glass`,{stone:9,ice:12}),t(25,`lantern`,{glass:2,wire:1,ingot:1,fish:16}),t(26,`lens`,{glass:6,wire:1}),t(27,`compass`,{lens:1,gear:2,wire:1,ruby:1}),t(29,`beacon`,{amber:8,opal:4,lens:8,compass:4})],l={forest:`Мира`,mine:`Барт`,meadow:`Лада`,river:`Савва`,snow:`Вея`};function n(e,t,n,r,i,a,o,s){return{zone:e,title:t,story:n,cost:r,coins:i,xp:a,client:l[e],...o?{landmark:o}:{},...s?{unlock:s}:{}}}var d=[n(`forest`,`Первые поленья`,`После бури погас маяк. Я отвезу лес к гроту, если поможешь с тележкой. Начнём с поленьев?`,{wood:8},16,15),n(`forest`,`Новый кузов`,`Сквозь дно видно траву! Напили досок из поленьев, я подгоню их по месту.`,{board:4},24,25),n(`forest`,`Скрипучие колёса`,`Колесо треснуло пополам. Склеим обод дубовой смолой и вырежем новые спицы.`,{board:9,glue:6},36,40),n(`forest`,`Первый рейс`,`Барт узнает тележку по янтарной звезде. Янтарь иногда выпадает из дубов. Грузим доски и поленья!`,{board:6,wood:64,amber:1},65,70,`Лесная тележка`,`mine`),n(`mine`,`Под завалом`,`В ту ночь в гроте грохнуло дважды. За завалом уцелели рельсы! Отберём камень и руду.`,{stone:60,ore:5},38,40),n(`mine`,`Опоры для свода`,`Слышишь, как гулко здесь? Поставим каменные опоры. Медью стянем верхушки.`,{brick:15,ore:16},60,55),n(`mine`,`Жар горна`,`Угли уже докрасна раскалились. Засыпай руду! Пока слитки остывают, подлатаем стенки горна.`,{ingot:15,brick:15},75,65),n(`mine`,`Рельсы к свету`,`За поворотом уже пахнет травой. Подложим шпалы под рельсы и стянем стыки медью.`,{board:25,brick:18,ingot:10},85,90),n(`mine`,`Шаг за зубцом`,`Нашёл чертёж подъёмника. Передачу соберём на гранитной плите, чтобы колёса не гуляли.`,{gear:12,brick:24},110,110),n(`mine`,`Навстречу ветру`,`Пара рубинов под ось, новая клеть, и поехали! Наверху передай Ладе, что помню про жернова.`,{gear:22,board:26,brick:40,ruby:2},175,175,`Рельсовый подъёмник`,`meadow`),n(`meadow`,`До первой росы`,`Барт запустил подъёмник? Замечательно! Пока ветряк стоит, срежем спелые колосья и соберём лён.`,{wheat:125,flax:20},75,75),n(`meadow`,`Медовый хлеб`,`Пока выручат ручные жернова. Напечём медового хлеба для всей артели, а из досок собьём лотки.`,{flour:24,honey:2,board:12},95,110),n(`meadow`,`Пробный парус`,`Натянем на раму крепкий лён. А из муки и смолы сварим пропитку, чтобы парус не намокал.`,{cloth:24,flour:20,glue:8},120,130),n(`meadow`,`Каменная пара`,`Барт сдержал слово. Дотешем гранит и подгоним привод. Помол должен стать таким же мелким, как ручной.`,{brick:40,flour:35,gear:14},145,145),n(`meadow`,`Крылья мельницы`,`Ветер у нас озорной. Закрепим края полотна медными скобами, а то унесёт паруса до самой реки.`,{cloth:42,board:45,ingot:18},160,165),n(`meadow`,`Попутный ветер`,`Янтарь на крыльях сверкнёт внизу, у реки. Савва заметит наш знак и откроет тропинку к причалу.`,{gear:24,cloth:48,flour:54,amber:4},250,230,`Ветряная мельница`,`river`),n(`river`,`В камышах`,`Видел, как заблестели крылья! До маяка далеко. Закинь удочку, пока я вытаскиваю лодку на берег.`,{fish:175,reed:30},105,90),n(`river`,`Узелок на память`,`Льняную ленту оберни вокруг камыша. Получится верёвка для сетей. Улов сложим в ящики.`,{rope:22,fish:180,board:16},130,130),n(`river`,`Угощение на пристани`,`Раздадим соседям рыбные пироги. Мёд к чаю, а корзинки подвяжем верёвкой.`,{meal:48,honey:3,rope:22},150,150),n(`river`,`Прочный киль`,`Лодка так и норовит зачерпнуть воды. Проклеим новые доски и стянем борта медными скобами.`,{board:82,rope:48,glue:28,ingot:20},175,170),n(`river`,`Белый парус`,`Лада научила меня шить паруса. Принеси полотно и верёвки. И спрячь пару пирогов для вахты!`,{cloth:54,rope:45,meal:50},200,190),n(`river`,`На север`,`Поставим лебёдку и вплетём жемчуг в канат. Смотрительница Вея узнает нашу лодку даже в тумане.`,{gear:30,rope:55,meal:70,pearl:5},340,300,`Парусная лодка`,`snow`),n(`snow`,`Под снегом`,`С берега я увидела жемчужную нить. Подо льдом сохранилась серебряная жила. Освободим её.`,{ice:320,silver:40},135,120),n(`snow`,`Оживший механизм`,`Ювелиры вытянут проволоку. Мы закрепим ею оси и охладим механизм чистым льдом.`,{wire:30,ice:360,gear:18},170,150),n(`snow`,`Прозрачный свод`,`Кварц из грота и здешний лёд дают чистое стекло. Соберём купол из пластин в серебряной оплётке.`,{glass:70,wire:40,brick:50},190,185),n(`snow`,`Огоньки на тропе`,`Савва вытопит из рыбы масло для ламп. Подвесим их на верёвках между столбами, от берега до башни.`,{lantern:35,rope:18,board:44},220,210),n(`snow`,`Поймать луч`,`Поднимем линзы на верёвках, закрепим серебряной нитью. Захвати пирогов, будем смотреть на звёзды до рассвета.`,{lens:24,wire:44,meal:54,rope:45},245,235),n(`snow`,`Проводники`,`В тумане тропа теряется. Дадим проводникам компасы, сигнальные фонари и канаты с жемчужными метками.`,{compass:16,lantern:18,rope:46,pearl:6},280,265),n(`snow`,`Поворот башни`,`Мира возьмётся за леса, Барт за кладку. Поможешь собрать поворотное кольцо и вставить стёкла?`,{brick:100,board:100,gear:50,glass:120},360,350),n(`snow`,`Свет над долиной`,`Собери сердце маяка из опалов и янтаря. Направим на него свет фонарей, и луч снова дойдёт до рощи.`,{beacon:1,lens:16,lantern:42},900,750,`Маяк долины`)];function f(e){return e===`forest`?0:d.findIndex(t=>t.unlock===e)+1||1/0}function r(e,t,n,r,i,a=f(e)){return{zone:e,title:t,story:n,cost:r,coins:i,xp:Math.round(i*.65),client:d[f(e)].client,from:a}}var m=[[r(`forest`,`Запас на зиму`,`Сложу дрова под навесом. В дождь пригодятся сухие поленья.`,{wood:38},22),r(`forest`,`Смоляные факелы`,`Нужны ветки и смола. Осветим путь до дальней пасеки.`,{wood:25,resin:5},26),r(`mine`,`Сухая дорожка`,`Подсыплю мелкий камень под ноги. Надоело хлюпать сапогами.`,{stone:78},38),r(`mine`,`Дело медника`,`Починим кружки после последнего рейса. Понадобится немного руды.`,{ore:24},55),r(`meadow`,`Для снегирей`,`Оставлю зерно в деревянных кормушках. Зимой полю не хватает песен.`,{wheat:105,wood:24},68),r(`meadow`,`Льняные косы`,`Хочу сплести косички из стеблей для кукол на ярмарку.`,{flax:36},80),r(`river`,`Уха на всех`,`Котелок на огне, жду свежего улова. На ужин успеют все!`,{fish:160},88),r(`river`,`Под навесом`,`Сплетём новую крышу для лодочного сарая. Дубовые стойки у меня есть.`,{reed:45,flax:12},110),r(`snow`,`Ледяное окно`,`Вырежем изо льда окошки для снежных домиков.`,{ice:200},98),r(`snow`,`Памятные монеты`,`Хочу отлить для друзей монетки с силуэтом кряжа. Серебро есть?`,{silver:65},150)],[r(`forest`,`Скворечники`,`Вырежу для скворцов домики с круглыми окошками.`,{board:5},37),r(`forest`,`Лоскутный стол`,`Пустим в дело дубовые обрезки. Маленький стол из сотни кусочков!`,{board:3,glue:3},42,2),r(`mine`,`Каменная лавка`,`Надоело сидеть на ящиках. Вытешу нам скамью из гранита.`,{brick:6},54,5),r(`mine`,`Весёлые часы`,`Соберу кукушке новые часики. Будет объявлять обед в гроте.`,{gear:3,board:4},118,8),r(`meadow`,`Булочная`,`Смелем зерно с вечера, чтобы пекарь выспался перед утренней выпечкой.`,{flour:12},73,11),r(`meadow`,`Льняные сумки`,`Вместо мешков сошьём сумки с длинными ручками.`,{cloth:7},100,12),r(`river`,`Швартовы`,`Гости привезли на плоту яблоки. Поможем им пришвартоваться?`,{rope:6},135,17),r(`river`,`К обеду`,`Рыбаки славно поработали. Угостим их пирогами с хрустящей корочкой.`,{meal:12},147,18),r(`snow`,`Огонь на окне`,`В каждой хижине оставлю по маленькому фонарику.`,{lantern:6},198,25),r(`snow`,`По звёздам`,`Местные ребята просят научить их определять север. Захвати компасы.`,{compass:3},225,27)],[r(`forest`,`Ягодное варенье`,`Нашла бабушкин рецепт. Понадобится малина с куста в роще.`,{berry:2},75),r(`forest`,`Капельки солнца`,`Вставлю янтарь в ручки инструментов. Будет проще отыскать их в траве.`,{amber:2},60),r(`mine`,`Живой свет`,`Оставлю грибы в щелях между камнями. Вдруг приживутся!`,{mushroom:3},110),r(`mine`,`Красный глазок`,`Вставлю красные камни в сигнальные фонари у поворота.`,{ruby:3},90),r(`meadow`,`На счастье`,`Засушу четырёхлистники и разошлю в конвертах друзьям.`,{clover:3},125),r(`meadow`,`Сладкое лето`,`Капелька мёда в чай напомнит о лете даже в горах.`,{honey:4},98),r(`river`,`Лепестки`,`Сделаю розовую краску из речных цветов. Распишем ею вёсла.`,{lotus:4},160),r(`river`,`Речное ожерелье`,`Подберу жемчужины одну к одной и нанижу на нить.`,{pearl:5},115),r(`snow`,`Зимний сад`,`За стеклом на вершине ледяные цветы останутся до весны.`,{frost:4},185),r(`snow`,`Карманное сияние`,`Подарю по маленькому опалу всем, кто зимует на кряже.`,{opal:6},140)]];function h({from:e,...t}){return{...t,cost:{...t.cost}}}function g(e,t){function n(n,r){let i=m[n].filter(t=>t.from<=e&&t.title!==r);return h(i[Math.min(i.length-1,Math.floor(t()*i.length))])}return{next:n,restore(t){return e<2?[]:m.map((r,i)=>{let a=Array.isArray(t)&&t[i]?.title,o=r.find(t=>t.from<=e&&t.title===a);return o?h(o):n(i)})}}}function _(e){return Object.entries(e)}function v(e,t){return _(e).every(([e,n])=>(t[e]??0)>=n)}function y(e,t){return Math.min(..._(e.cost).map(([e,n])=>Math.floor((t[e]??0)/n)))}function b(e,t){let n={...e},r=[];for(let e=c.length-1;e>=0;e--){let{id:i,cost:a,count:o}=c[e],s=(n[i]??0)-(t[i]??0);if(delete n[i],s<=0)continue;let l=Math.ceil(s/o);r.unshift({id:i,batches:l});for(let[e,t]of _(a))n[e]=(n[e]??0)+t*l}for(let[e,r]of _(n)){let i=r-(t[e]??0);i>0?n[e]=i:delete n[e]}return{needs:n,batches:r}}function x(e,t,n=1){for(let[r,i]of _(e))t[r]-=i*n}var S=[{id:`tempo`,name:`Лёгкая рука`,max:5,icon:`gear`,description:`При удержании пауза между ударами короче на 32 мс за ранг.`},{id:`luck`,name:`Меткий глаз`,max:5,icon:`clover`,description:`Повышает шанс двойного удара с добавкой к добыче.`},{id:`yield`,name:`Запасливость`,max:6,icon:`wood`,description:`Шанс получить ещё одну единицу основного ресурса с каждого удара.`},{id:`find`,name:`Чутьё`,max:6,icon:`amber`,description:`Повышает шанс редкой находки. Чаще попадаются и дополнительные материалы.`},{id:`magnet`,name:`Притяжение`,max:4,icon:`compass`,description:`Добыча быстрее летит в рюкзак без наведения.`},{id:`bloom`,name:`Садовник`,max:4,icon:`lotus`,description:`Больше находок с каждого временного растения.`},{id:`finish`,name:`Последний штрих`,max:6,icon:`ruby`,description:`Дополнительная добыча, когда источник исчерпан.`}],C={forest:[8,11,14,18],mine:[13,17,21,26],meadow:[10,13,16,19],river:[12,16,18,23],snow:[16,21,24,30]};function w(e){return 460-e*32}function T(e){return 2200-e*350}function E(e){return(5+e*4)/100}function D(e){return(1+e*.5)/100}function O(e,t){switch(e){case`tempo`:return w(t)+` мс`;case`magnet`:return(T(t)/1e3).toLocaleString(`ru-RU`)+` с`;case`luck`:return Math.round(E(t)*100)+`%`;case`yield`:return t*10+`%`;case`find`:return(D(t)*100).toLocaleString(`ru-RU`)+`%`;case`bloom`:return 1+t+` шт.`;case`finish`:return`+`+t;default:return``}}var k=1+S.reduce((e,t)=>e+t.max,0);function A(e){return 30*(e-1)*e}function j(e){let t=Math.min(k,Math.floor((1+Math.sqrt(1+4*e/30))/2)),n=A(t),r=A(t+1)-n;return{level:t,filled:t===k?r:e-n,total:r}}function ee(e,t){if(t>=8)return null;let[n,r,i,a]=p[e],o=Math.max([0,1,3,10,16,22,25,30][t],f(e)+t-1),s=[0,12,45,115,230,475,820,1650][t],c={[n]:[0,12,48,96,165,250,400,720][t]};return t>1&&(c[r]=[0,0,8,15,25,40,65,110][t]),t>2&&(c[i]=[0,0,0,1,2,4,6,12][t]),t===7&&(c[a]=4),{step:o,coins:s,cost:c}}var M=e=>a.includes(e),te=e=>typeof e==`string`&&Object.hasOwn(o,e);function ne(e,t){let n=t%C[e].length,r=C[e][n];return{cleared:t,variant:n,max:r,hp:r}}function N(e,t=1e12){return typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.min(t,Math.floor(e))):0}function re(e){return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}function ie(e,t){return Object.fromEntries(e.map(e=>[e,t(e)]))}function ae(e){let t=re(e);return t.version===1&&M(t.zone)&&Number.isInteger(t.step)&&t.step===N(t.step,d.length)&&Object.hasOwn(re(t.bag),`wood`)&&Object.hasOwn(re(t.nodes),`forest`)}function oe(e,t=Math.random){let n=function(e,t){let n=ae(e)?re(e):{},r=N(n.step,d.length),i=M(n.zone)&&r>=f(n.zone)?n.zone:`forest`,s=re(n.bag),c=re(n.found),l=re(n.tools),u=re(n.nodes),p=re(n.friends),m=re(n.perks),h=re(n.stats),_=Object.keys(o),v=N(n.xp),y=j(v).level-1,b={};for(let{id:e,max:t}of S)b[e]=N(m[e],Math.min(t,y)),y-=b[e];let x=ie(_,e=>N(s[e])),C=N(h.hits);return{version:1,step:r,zone:i,xp:v,points:y,perks:b,coins:N(n.coins),deliveries:N(n.deliveries),bag:x,found:ie(_,e=>Math.max(x[e],N(c[e]))),tools:ie(a,e=>{let t=N(l[e],8)||1;for(;t>1&&ee(e,t-1).step>r;)t--;return t}),nodes:ie(a,e=>{let t=re(u[e]),n=ne(e,N(t.cleared));return n.hp=N(t.hp,n.max)||n.max,n}),contracts:g(r,t).restore(n.contracts),friends:ie(a,e=>r>=f(e)&&p[e]===!0),stats:{hits:C,crafts:N(h.crafts),crits:N(h.crits,C),precise:N(h.precise,N(h.crits,C)),specials:N(h.specials,C),seconds:typeof h.seconds==`number`&&Number.isFinite(h.seconds)?Math.max(0,Math.min(1e12,h.seconds)):0}}}(e,t);function r(e){return M(e)&&n.step>=f(e)}function i(e){return M(e)?ee(e,n.tools[e]):null}function s(e){return n.tools[e]}function l(){return j(n.xp)}function u(e,t){let r=l().level;n.coins+=e,n.xp+=t,n.points+=l().level-r}function m({id:e,count:t}){!te(e)||!Number.isSafeInteger(t)||t<1||!Number.isSafeInteger(n.found[e]+t)||(n.bag[e]+=t,n.found[e]+=t)}return{s:n,hit:function(e=!1,r=!1){let i=n.zone,a=n.nodes[i],[o,c,l,d]=p[i],f=n.perks;if(n.stats.hits++,e){n.stats.specials++;let e=[{id:d,count:1+f.bloom},{id:c,count:3}],t=5+f.bloom;return u(t,9),{damage:1,crit:!1,broken:!0,shower:!1,drops:e,coins:t,xp:9}}let m=r||t()<E(f.luck);m&&n.stats.crits++,r&&n.stats.precise++;let h=r&&n.stats.precise%3==0,g=s(i)*(m?2:1);a.hp-=g;let _=a.hp<=0,v=a.variant,y=1+Math.floor((n.tools[i]-1)/2)+Number(n.tools[i]===8);m&&y++,t()<f.yield*.1&&y++,_&&(y+=2+v+f.finish),h&&(y+=3+n.tools[i]);let b=[{id:o,count:y}],x=.09+f.find*.03+(v===1?.13:0);(_||t()<x||h)&&b.push({id:c,count:1+Number(_&&v>0)+Number(h)}),(_&&a.cleared%8==7||t()<D(f.find)*(v===3?1.5:1))&&b.push({id:l,count:1});let S=(_?1+v:0)+Number(r),C=1+(_?2:0)+Number(r);return u(S,C),_&&(n.nodes[i]=ne(i,a.cleared+1)),{damage:g,crit:m,broken:_,shower:h,drops:b,coins:S,xp:C}},collect:m,unlocked:r,travel:function(e){return r(e)?(n.zone=e,!0):!1},greet:function(){return!n.friends[n.zone]&&(n.friends[n.zone]=!0,!0)},craft:function(e,t=1){let r=c.find(t=>t.id===e);return!r||r.step>n.step||!Number.isSafeInteger(t)||t<1||t>y(r,n.bag)?!1:(x(r.cost,n.bag,t),m({id:e,count:r.count*t}),n.stats.crafts+=t,u(0,t),!0)},complete:function(e){if(e!==void 0&&(!Number.isInteger(e)||e<0||e>=n.contracts.length))return!1;let r=e===void 0?d[n.step]:n.contracts[e];return!r||!v(r.cost,n.bag)?!1:(x(r.cost,n.bag),u(r.coins,r.xp),e===void 0?(n.step++,n.step===2&&(n.contracts=g(n.step,t).restore([]))):(n.deliveries++,n.contracts[e]=g(n.step,t).next(e,r.title)),!0)},improve:function(e){let t=i(e);return!t||t.step>n.step||t.coins>n.coins||!v(t.cost,n.bag)?!1:(x(t.cost,n.bag),n.coins-=t.coins,n.tools[e]++,!0)},learn:function(e){let t=S.find(t=>t.id===e);return!t||n.points<1||n.perks[e]>=t.max?!1:(n.points--,n.perks[e]++,!0)},toolCost:i,damage:s,level:l,holdDelay:()=>w(n.perks.tempo),magnetDelay:()=>T(n.perks.magnet),critChance:()=>E(n.perks.luck)}}var se=1e3,ce=1001,le=1002,P=1003,ue=1004,de=1005,fe=1006,pe=1007,me=1008,he=1009,ge=1010,_e=1011,ve=1012,ye=1013,be=1014,xe=1015,Se=1016,Ce=1017,we=1018,Te=1020,Ee=35902,et=35899,tt=1021,nt=1022,rt=1023,it=1026,at=1027,ot=1028,st=1029,ct=1030,lt=1031,ut=1033,F=33776,dt=33777,ft=33778,pt=33779,I=35840,mt=35841,L=35842,R=35843,ht=36196,gt=37492,_t=37496,vt=37488,yt=37489,bt=37490,xt=37491,St=37808,Ct=37809,wt=37810,Tt=37811,Et=37812,en=37813,tn=37814,nn=37815,rn=37816,an=37817,on=37818,sn=37819,cn=37820,ln=37821,un=36492,dn=36494,fn=36495,pn=36283,mn=36284,hn=36285,gn=36286,_n=2300,vn=2301,yn=2302,bn=2303,xn=2400,Sn=2401,Cn=2402,wn=3200,Tn=`srgb`,En=`srgb-linear`,er=`linear`,tr=`srgb`,nr=7680,rr=35044,ir=35048,ar=2e3;function or(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sr={};function cr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function lr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=lr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=lr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ur(...e){let t=e.join(` `);t in sr||(sr[t]=!0,z(...e))}var dr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mr=Math.PI/180,hr=180/Math.PI;function gr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pr[e&255]+pr[e>>8&255]+pr[e>>16&255]+pr[e>>24&255]+`-`+pr[t&255]+pr[t>>8&255]+`-`+pr[t>>16&15|64]+pr[t>>24&255]+`-`+pr[n&63|128]+pr[n>>8&255]+`-`+pr[n>>16&255]+pr[n>>24&255]+pr[r&255]+pr[r>>8&255]+pr[r>>16&255]+pr[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function _r(e,t,n){return(1-n)*e+n*t}function vr(e){return 2**Math.floor(Math.log2(e))}function yr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},br=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xr.copy(this).projectOnVector(e),this.sub(xr)}reflect(e){return this.sub(xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xr=new U,Sr=new br,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ur(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cr.makeScale(e,t)),this}rotate(e){return ur(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cr.makeRotation(-e)),this}translate(e,t){return ur(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cr=new W,wr=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:En,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Er(e.r),e.g=Er(e.g),e.b=Er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ei(e.r),e.g=ei(e.g),e.b=ei(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?er:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[En]:{primaries:t,whitePoint:r,transfer:er,toXYZ:wr,fromXYZ:Tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:r,transfer:tr,toXYZ:wr,fromXYZ:Tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),e}();function Er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ei(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ti,ni=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ti===void 0&&(ti=or(`canvas`)),ti.width=e.width,ti.height=e.height;let t=ti.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=or(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Er(t[e]/255)*255):t[e]=Er(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ri=0,ii=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ai(r[t].image)):e.push(ai(r[t]))}else e=ai(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ai(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ni.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var oi=0,si=new U,ci=class e extends fr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ce,i=ce,a=fe,o=me,s=rt,c=he,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=gr(),this.name=``,this.source=new ii(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(si).x}get height(){return this.source.getSize(si).y}get depth(){return this.source.getSize(si).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case se:e.x-=Math.floor(e.x);break;case ce:e.x=e.x<0?0:1;break;case le:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case se:e.y-=Math.floor(e.y);break;case ce:e.y=e.y<0?0:1;break;case le:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null,ci.DEFAULT_MAPPING=300,ci.DEFAULT_ANISOTROPY=1;var li=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ui=class extends fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new li(0,0,e,t),this.scissorTest=!1,this.viewport=new li(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ci({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ii(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},di=class extends ui{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fi=class extends ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pi=class extends ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hi.setFromMatrixColumn(e,0).length(),i=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_i,e,vi)}lookAt(e,t,n){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),yi.crossVectors(n,xi),yi.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),yi.crossVectors(n,xi)),yi.normalize(),bi.crossVectors(xi,yi),r[0]=yi.x,r[4]=bi.x,r[8]=xi.x,r[1]=yi.y,r[5]=bi.y,r[9]=xi.y,r[2]=yi.z,r[6]=bi.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hi.set(r[0],r[1],r[2]).length(),o=hi.set(r[4],r[5],r[6]).length(),s=hi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gi.copy(this);let c=1/a,l=1/o,u=1/s;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=l,gi.elements[5]*=l,gi.elements[6]*=l,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hi=new U,gi=new mi,_i=new U(0,0,0),vi=new U(1,1,1),yi=new U,bi=new U,xi=new U,Si=new mi,Ci=new br,wi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Si.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Si,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ci.setFromEuler(this),this.setFromQuaternion(Ci,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER=`XYZ`;var Ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ei=0,ea=new U,ta=new br,na=new mi,ra=new U,ia=new U,aa=new U,oa=new br,sa=new U(1,0,0),ca=new U(0,1,0),la=new U(0,0,1),ua={type:`added`},da={type:`removed`},fa={type:`childadded`,child:null},pa={type:`childremoved`,child:null},ma=!0,ha=!0,ga=class e extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=gr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new wi,r=new br,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mi},normalMatrix:{value:new W}}),this.matrix=new mi,this.matrixWorld=new mi,this.matrixAutoUpdate=ma,this.matrixWorldAutoUpdate=ha,this.matrixWorldNeedsUpdate=!1,this.layers=new Ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(sa,e)}rotateY(e){return this.rotateOnAxis(ca,e)}rotateZ(e){return this.rotateOnAxis(la,e)}translateOnAxis(e,t){return ea.copy(e).applyQuaternion(this.quaternion),this.position.add(ea.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sa,e)}translateY(e){return this.translateOnAxis(ca,e)}translateZ(e){return this.translateOnAxis(la,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?na.lookAt(ia,ra,this.up):na.lookAt(ra,ia,this.up),this.quaternion.setFromRotationMatrix(na),r&&(na.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(na),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(da),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),na.multiply(e.parent.matrixWorld)),e.applyMatrix4(na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,aa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,oa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ur(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ma}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ur(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ma=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ur(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ur(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ha=e}};ga.DEFAULT_UP=new U(0,1,0);var _a=class extends ga{constructor(){super(),this.isGroup=!0,this.type=`Group`}},va={type:`move`},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _a,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _a,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _a,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(va)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _a;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ba={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xa={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Ca(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ca(i,r,e+1/3),this.g=Ca(i,r,e),this.b=Ca(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=ba[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return G.workingToColorSpace(wa.copy(this),e),Math.round(V(wa.r*255,0,255))*65536+Math.round(V(wa.g*255,0,255))*256+Math.round(V(wa.b*255,0,255))}getHexString(e=Tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(wa.copy(this),t);let n=wa.r,r=wa.g,i=wa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(wa.copy(this),t),e.r=wa.r,e.g=wa.g,e.b=wa.b,e}getStyle(e=Tn){G.workingToColorSpace(wa.copy(this),e);let t=wa.r,n=wa.g,r=wa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xa),this.setHSL(xa.h+e,xa.s+t,xa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xa),e.getHSL(Sa),xa.s===0&&(xa.h=Sa.h),Sa.s===0&&(Sa.h=xa.h);let n=_r(xa.h,Sa.h,t),r=_r(xa.s,Sa.s,t),i=_r(xa.l,Sa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wa=new K;K.NAMES=ba;var Ta=class extends ga{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=new U,eo=new U,to=new U,no=new U,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=new U,lo=new li,uo=new li,fo=new li,po=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ea.subVectors(e,t),r.cross(Ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ea.subVectors(r,t),eo.subVectors(n,t),to.subVectors(e,t);let a=Ea.dot(Ea),o=Ea.dot(eo),s=Ea.dot(to),c=eo.dot(eo),l=eo.dot(to),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,no)!==null&&no.x>=0&&no.y>=0&&no.x+no.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,no)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,no.x),s.addScaledVector(a,no.y),s.addScaledVector(o,no.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return lo.setScalar(0),uo.setScalar(0),fo.setScalar(0),lo.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lo,i.x),a.addScaledVector(uo,i.y),a.addScaledVector(fo,i.z),a}static isFrontFacing(e,t,n,r){return Ea.subVectors(n,t),eo.subVectors(e,t),Ea.cross(eo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ea.subVectors(this.c,this.b),eo.subVectors(this.a,this.b),Ea.cross(eo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ro.subVectors(r,n),io.subVectors(i,n),oo.subVectors(e,n);let s=ro.dot(oo),c=io.dot(oo);if(s<=0&&c<=0)return t.copy(n);so.subVectors(e,r);let l=ro.dot(so),u=io.dot(so);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ro,a);co.subVectors(e,i);let f=ro.dot(co),p=io.dot(co);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(io,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ao.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ao,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ro,a).addScaledVector(io,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mo=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(go.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(go.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=go.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,go):go.fromBufferAttribute(r,t),go.applyMatrix4(e.matrixWorld),this.expandByPoint(go);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,go),go.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wo),To.subVectors(this.max,wo),vo.subVectors(e.a,wo),yo.subVectors(e.b,wo),bo.subVectors(e.c,wo),!ns(ts,vo,yo,bo,To)))return!1;xo.subVectors(yo,vo),So.subVectors(bo,yo),Co.subVectors(vo,bo);let t=[0,-xo.z,xo.y,0,-So.z,So.y,0,-Co.z,Co.y,xo.z,0,-xo.x,So.z,0,-So.x,Co.z,0,-Co.x,-xo.y,xo.x,0,-So.y,So.x,0,-Co.y,Co.x,0];return ns(t,vo,yo,bo,To)?(Eo.crossVectors(xo,So),t=[Eo.x,Eo.y,Eo.z],ns(t,vo,yo,bo,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,go).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(go).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ho[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ho[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ho[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ho[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ho[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ho[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ho[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ho[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ho)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ho=[new U,new U,new U,new U,new U,new U,new U,new U],go=new U,_o=new mo,vo=new U,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=[1,0,0,0,1,0,0,0,1];function ns(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){es.fromArray(e,a);let o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),s=t.dot(es),c=n.dot(es),l=r.dot(es);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rs=new U,is=new H,as=0,os=class extends fr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:as++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rr,this.updateRanges=[],this.gpuType=xe,this.version=0,this._normalizationScale=e===void 0?void 0:yr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ss=class extends os{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cs=class extends os{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ls=class extends os{constructor(e,t,n){super(new Float32Array(e),t,n)}},us=new mo,ds=new U,fs=new U,ps=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?us.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ds,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(fs)),this.expandByPoint(ds.copy(e.center).sub(fs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ms=0,hs=new mi,gs=new ga,_s=new U,vs=new mo,ys=new mo,bs=new U,xs=new U,Ss=new U,Cs=class e extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=gr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cs:ss)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hs.makeRotationFromQuaternion(e),this.applyMatrix4(hs),this}rotateX(e){return hs.makeRotationX(e),this.applyMatrix4(hs),this}rotateY(e){return hs.makeRotationY(e),this.applyMatrix4(hs),this}rotateZ(e){return hs.makeRotationZ(e),this.applyMatrix4(hs),this}translate(e,t,n){return hs.makeTranslation(e,t,n),this.applyMatrix4(hs),this}scale(e,t,n){return hs.makeScale(e,t,n),this.applyMatrix4(hs),this}lookAt(e){return gs.lookAt(e),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ls(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vs.setFromBufferAttribute(n),this.morphTargetsRelative?(xs.addVectors(this.boundingBox.min,vs.min),Ss.addVectors(this.boundingBox.max,vs.max),this.boundingBox.expandByPoint(xs),this.boundingBox.expandByPoint(Ss)):(this.boundingBox.expandByPoint(vs.min),this.boundingBox.expandByPoint(vs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(vs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ys.setFromBufferAttribute(n),this.morphTargetsRelative?(xs.addVectors(vs.min,ys.min),Ss.addVectors(vs.max,ys.max),vs.expandByPoint(xs),vs.expandByPoint(Ss)):(vs.expandByPoint(ys.min),vs.expandByPoint(ys.max))}vs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bs.fromBufferAttribute(a,t),o&&(_s.fromBufferAttribute(e,t),bs.add(_s)),r=Math.max(r,n.distanceToSquared(bs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new os(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new os(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bs.fromBufferAttribute(e,t),bs.normalize(),e.setXYZ(t,bs.x,bs.y,bs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new os(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ws=new U,Ts=new U,Es=new W,ec=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ws.subVectors(n,t).cross(Ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ws),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Es.getNormalMatrix(e),r=this.coplanarPoint(ws).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tc=0,nc=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=gr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ec().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rc=new U,ic=new U,ac=new U,oc=new U,sc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rc.copy(this.origin).addScaledVector(this.direction,t),rc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ic.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(ic);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ac),o=oc.dot(this.direction),s=-oc.dot(ac),c=oc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ic).addScaledVector(ac,d),f}intersectSphere(e,t){if(e.radius<0)return null;rc.subVectors(e.center,this.origin);let n=rc.dot(this.direction),r=rc.dot(rc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cc=class extends nc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lc=new mi,uc=new sc,dc=new ps,fc=new U,pc=new U,mc=new U,hc=new U,gc=new U,_c=new U,vc=new U,yc=new H,bc=new H,xc=new H,Sc=new li,Cc=new li,wc=new U,Tc=new U,Ec=class extends ga{constructor(e=new Cs,t=new cc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sc.fromBufferAttribute(a[e],t),o?Cc.addScaledVector(Sc,r):Cc.addScaledVector(Sc.sub(n),r))}n.add(Cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(i),uc.copy(e.ray).recast(e.near),dc.containsPoint(uc.origin)===!1&&(uc.intersectSphere(dc,fc)===null||uc.origin.distanceToSquared(fc)>(e.far-e.near)**2)||(lc.copy(i).invert(),uc.copy(e.ray).applyMatrix4(lc),(n.boundingBox===null||uc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=el(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=el(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=el(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=el(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function el(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pc),e.getVertexAttribute(`position`,c,mc),e.getVertexAttribute(`position`,l,hc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tc.copy(s),Tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tc);return c<n.near||c>n.far?null:{distance:c,point:Tc.clone(),object:e}}(e,t,n,r,pc,mc,hc,wc);if(u){let t=new U;po.getBarycoord(wc,pc,mc,hc,t),i&&(e.getVertexAttribute(`uv`,s,yc),e.getVertexAttribute(`uv`,c,bc),e.getVertexAttribute(`uv`,l,xc),u.uv=new H().addScaledVector(yc,t.x).addScaledVector(bc,t.y).addScaledVector(xc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yc),e.getVertexAttribute(`uv1`,c,bc),e.getVertexAttribute(`uv1`,l,xc),u.uv1=new H().addScaledVector(yc,t.x).addScaledVector(bc,t.y).addScaledVector(xc,t.z)),o&&(e.getVertexAttribute(`normal`,s,gc),e.getVertexAttribute(`normal`,c,_c),e.getVertexAttribute(`normal`,l,vc),u.normal=new U().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};po.getNormal(pc,mc,hc,n.normal),u.face=n,u.barycoord=t}return u}var tl=class extends ci{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nl=class extends os{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rl=new mi,il=new mi,al=[],ol=new mo,sl=new mi,cl=new Ec,ll=new ps,ul=class extends Ec{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ol.copy(e.boundingBox).applyMatrix4(rl),this.boundingBox.union(ol)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ll.copy(e.boundingSphere).applyMatrix4(rl),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(n),e.ray.intersectsSphere(ll)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rl),il.multiplyMatrices(n,rl),cl.matrixWorld=il,cl.raycast(e,al);for(let e=0,n=al.length;e<n;e++){let n=al[e];n.instanceId=i,n.object=this,t.push(n)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(r*this.count),r,this.count,ot,xe));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dl=new ps,fl=new H(.5,.5),pl=new U,ml=class{constructor(e=new ec,t=new ec,n=new ec,r=new ec,i=new ec,a=new ec){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ar,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dl)}intersectsSprite(e){return dl.center.set(0,0,0),dl.radius=.7071067811865476+fl.distanceTo(e.center),dl.applyMatrix4(e.matrixWorld),this.intersectsSphere(dl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hl=new mi,gl=class e{constructor(){this.coordinateSystem=ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ml),n[e].setFromProjectionMatrix(hl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ml),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_l=class extends nc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new U,yl=new U,bl=new mi,xl=new sc,Sl=new ps,Cl=new U,wl=new U,Tl=class extends ga{constructor(e=new Cs,t=new _l){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vl.fromBufferAttribute(t,e-1),yl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vl.distanceTo(yl);e.setAttribute(`lineDistance`,new ls(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=El(this,e,xl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=El(this,e,xl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=El(this,e,xl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=El(this,e,xl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function El(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vl.fromBufferAttribute(s,i),yl.fromBufferAttribute(s,a),n.distanceSqToSegment(vl,yl,Cl,wl)>r)return;Cl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cl);if(!(c<t.near||c>t.far))return{distance:c,point:wl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var eu=class extends nc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tu=new mi,nu=new sc,ru=new ps,iu=new U,au=class extends ga{constructor(e=new Cs,t=new eu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(r),ru.radius+=i,e.ray.intersectsSphere(ru)===!1)return;tu.copy(r).invert(),nu.copy(e.ray).applyMatrix4(tu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);iu.fromBufferAttribute(l,n),ou(iu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)iu.fromBufferAttribute(l,a),ou(iu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ou(e,t,n,r,i,a,o){let s=nu.distanceSqToPoint(e);if(s<n){let n=new U;nu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var su=class extends ci{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends ci{constructor(e,t,n=be,r,i,a,o=P,s=P,c,l=it,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ii(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=be,n=301,r,i,a=P,o=P,s,c=it){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends Cs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ls(c,3)),this.setAttribute(`normal`,new ls(l,3)),this.setAttribute(`uv`,new ls(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends Cs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ls(p,3)),this.setAttribute(`normal`,new ls(m,3)),this.setAttribute(`uv`,new ls(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pu=class e extends Cs{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ls(s,3)),this.setAttribute(`normal`,new ls(c,3)),this.setAttribute(`uv`,new ls(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function mu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gu(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hu(e){let t={};for(let n=0;n<e.length;n++){let r=mu(e[n]);for(let e in r)t[e]=r[e]}return t}function gu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _u(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var vu={clone:mu,merge:hu},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xu=class extends nc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new li().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Su=class extends xu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cu=class extends nc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends nc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ed=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},td=class extends ed{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xn,endingEnd:xn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sn:i=e,o=2*t-n;break;case Cn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Sn:a=e,s=2*n-t;break;case Cn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},id=class extends ed{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sd(n,t,g,y,r);i[p]=ad(x,o,_,b,m)}return i}};function ad(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function od(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ad(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=od(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tu(t,this.TimeBufferType),this.values=Tu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tu(e.times,Array),values:Tu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eu(e.settings)&&(n.settings={inTangents:Tu(e.settings.inTangents,Array),outTangents:Tu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new id(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _n:t=this.InterpolantFactoryMethodDiscrete;break;case vn:t=this.InterpolantFactoryMethodLinear;break;case yn:t=this.InterpolantFactoryMethodSmooth;break;case bn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _n;case this.InterpolantFactoryMethodLinear:return vn;case this.InterpolantFactoryMethodSmooth:return yn;case this.InterpolantFactoryMethodBezier:return bn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eu(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ud(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cd.prototype.ValueTypeName=``,cd.prototype.TimeBufferType=Float32Array,cd.prototype.ValueBufferType=Float32Array,cd.prototype.DefaultInterpolation=vn;var dd=class extends cd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`bool`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=_n,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`color`;var pd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};pd.prototype.ValueTypeName=`number`;var md=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)br.slerpFlat(i,0,a,c-o,a,c,s);return i}},hd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}};hd.prototype.ValueTypeName=`quaternion`,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends cd{constructor(e,t,n){super(e,t,n)}};gd.prototype.ValueTypeName=`string`,gd.prototype.ValueBufferType=Array,gd.prototype.DefaultInterpolation=_n,gd.prototype.InterpolantFactoryMethodLinear=void 0,gd.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`vector`;var vd=new U,yd=new br,bd=new U,xd=class extends ga{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mi,this.projectionMatrix=new mi,this.projectionMatrixInverse=new mi,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vd,yd,bd),bd.x===1&&bd.y===1&&bd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,yd,bd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vd,yd,bd),bd.x===1&&bd.y===1&&bd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,yd,bd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sd=new U,Cd=new H,wd=new H,Td=class extends xd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sd.x,Sd.y).multiplyScalar(-e/Sd.z),Sd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sd.x,Sd.y).multiplyScalar(-e/Sd.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,wd),t.subVectors(wd,Cd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ed=class extends xd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ef=-90,tf=1,nf=class extends ga{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Td(ef,tf,e,t);r.layers=this.layers,this.add(r);let i=new Td(ef,tf,e,t);i.layers=this.layers,this.add(i);let a=new Td(ef,tf,e,t);a.layers=this.layers,this.add(a);let o=new Td(ef,tf,e,t);o.layers=this.layers,this.add(o);let s=new Td(ef,tf,e,t);s.layers=this.layers,this.add(s);let c=new Td(ef,tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rf=class extends Td{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=[`__proto__`,`constructor`,`prototype`],pf=class{constructor(e,t,n){let r=n||mf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ff.includes(r)||ff.includes(n.objectIndex)||ff.includes(i)||ff.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hf(e,t,n,r){let i=function(e){switch(e){case he:case ge:return{byteLength:1,components:1};case ve:case _e:case Se:return{byteLength:2,components:1};case Ce:case we:return{byteLength:2,components:4};case be:case ye:case xe:return{byteLength:4,components:1};case Ee:case et:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case tt:return e*t;case ot:case st:return e*t/i.components*i.byteLength;case ct:case lt:return e*t*2/i.components*i.byteLength;case nt:return e*t*3/i.components*i.byteLength;case rt:case ut:return e*t*4/i.components*i.byteLength;case F:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mt:case R:return Math.max(e,16)*Math.max(t,8)/4;case I:case L:return Math.max(e,8)*Math.max(t,8)/2;case ht:case gt:case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _t:case bt:case xt:case St:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ct:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ln:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case un:case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mf.Composite=pf,mf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mf.prototype.GetterByBindingType=[mf.prototype._getValue_direct,mf.prototype._getValue_array,mf.prototype._getValue_arrayElement,mf.prototype._getValue_toArray],mf.prototype.SetterByBindingTypeAndVersioning=[[mf.prototype._setValue_direct,mf.prototype._setValue_direct_setNeedsUpdate,mf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_array,mf.prototype._setValue_array_setNeedsUpdate,mf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_arrayElement,mf.prototype._setValue_arrayElement_setNeedsUpdate,mf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_fromArray,mf.prototype._setValue_fromArray_setNeedsUpdate,mf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _f(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},vf=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new du(5,5,5),i=new xu({name:`CubemapFromEquirect`,uniforms:mu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ec(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=fe),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nf(1,10,null),this._boxMesh=new Ec(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bf(e,t,n){return new vf(e,{minFilter:me,generateMipmaps:t,type:Se,colorSpace:En,depthBuffer:n})}function xf(e,t,n){return new xu({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sf(e){return xf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cf(e){return xf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wf=256,Tf=256,Ef=512,ep=class{constructor(e){this._cubeMapGenerator=new yf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vr(6/i),16),wf),o=Math.min(2*a,Tf),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bf(a,!1,!1),n.texture.minFilter=fe);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vr(n),Tf),Ef);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},tp={basic:{uniforms:hu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:hu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:hu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:hu([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:hu([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:hu([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:hu([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:hu([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:hu([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:hu([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:hu([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:hu([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:hu([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};tp.physical={uniforms:hu([tp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var np={r:0,b:0,g:0},rp=new mi,ip=new W;ip.set(-1,0,0,0,1,0,0,0,1);function ap(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(np,_u(e)),n.buffers.color.setClear(np.r,np.g,np.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ec(new du(1,1,1),new xu({name:`BackgroundCubeMaterial`,uniforms:mu(tp.backgroundCube.uniforms),vertexShader:tp.backgroundCube.vertexShader,fragmentShader:tp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ip),l.material.toneMapped=G.getTransfer(i.colorSpace)!==tr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ec(new fu(2,2),new xu({name:`BackgroundMaterial`,uniforms:mu(tp.background.uniforms),vertexShader:tp.background.vertexShader,fragmentShader:tp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==tr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function op(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ec,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var up=256,dp=3,fp=20,pp=256,mp=16,hp=3,gp=new U,_p=new K,vp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_p));let h=new nf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,vr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-dp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=xf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ur(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cs:ss)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function wp(e,t,n){let r=new WeakMap,i=new li;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fi(h,p,m,u);g.type=xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ep={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function em(e,t,n,r,i,a){let o=new di(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cs;u.setAttribute(`position`,new ls([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ls([0,2,0,0,2,0],2));let d=new Su({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ec(u,d),p=new Ed(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new di(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}),c=new di(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=at,l.type=Te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ep[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var tm=new ci,nm=new cu(1,1),rm=new lu(1),im=new fi,am=new pi,om=new su,sm=[],cm=[],lm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function fm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sm[i];if(a===void 0&&(a=new Float32Array(i),sm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hm(e,t){let n=cm[t];n===void 0&&(n=new Int32Array(t),cm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2fv(this.addr,t),mm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pm(n,t))return;e.uniform3fv(this.addr,t),mm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4fv(this.addr,t),mm(n,t)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;dm.set(r),e.uniformMatrix2fv(this.addr,!1,dm),mm(n,r)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;um.set(r),e.uniformMatrix3fv(this.addr,!1,um),mm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;lm.set(r),e.uniformMatrix4fv(this.addr,!1,lm),mm(n,r)}}function Cm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2iv(this.addr,t),mm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3iv(this.addr,t),mm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4iv(this.addr,t),mm(n,t)}}function eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2uiv(this.addr,t),mm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3uiv(this.addr,t),mm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4uiv(this.addr,t),mm(n,t)}}function ih(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm,n.setTexture2D(t||a,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||am,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om,n.setTextureCube(t||a,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||im,i)}function lh(e,t){e.uniform1fv(this.addr,t)}function uh(e,t){let n=fm(t,this.size,2);e.uniform2fv(this.addr,n)}function dh(e,t){let n=fm(t,this.size,3);e.uniform3fv(this.addr,n)}function fh(e,t){let n=fm(t,this.size,4);e.uniform4fv(this.addr,n)}function ph(e,t){let n=fm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mh(e,t){let n=fm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hh(e,t){let n=fm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gh(e,t){e.uniform1iv(this.addr,t)}function _h(e,t){e.uniform2iv(this.addr,t)}function vh(e,t){e.uniform3iv(this.addr,t)}function yh(e,t){e.uniform4iv(this.addr,t)}function bh(e,t){e.uniform1uiv(this.addr,t)}function xh(e,t){e.uniform2uiv(this.addr,t)}function Sh(e,t){e.uniform3uiv(this.addr,t)}function Ch(e,t){e.uniform4uiv(this.addr,t)}function wh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||am,a[e])}function Eh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||im,a[e])}var tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return bm;case 35675:return xm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return eh;case 36294:return th;case 36295:return nh;case 36296:return rh;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return oh;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return ch}}(t.type)}},ng=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lh;case 35664:return uh;case 35665:return dh;case 35666:return fh;case 35674:return ph;case 35675:return mh;case 35676:return hh;case 5124:case 35670:return gh;case 35667:case 35671:return _h;case 35668:case 35672:return vh;case 35669:case 35673:return yh;case 5125:return bh;case 36294:return xh;case 36295:return Sh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return wh;case 35679:case 36299:case 36307:return Th;case 35680:case 36300:case 36308:case 36293:return Eh;case 36289:case 36303:case 36311:case 36292:return eg}}(t.type)}},rg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ig=/(\w+)(\])?(\[|\.)?/g;function ag(e,t){e.seq.push(t),e.map[t.id]=t}function og(e,t,n){let r=e.name,i=r.length;for(ig.lastIndex=0;;){let a=ig.exec(r),o=ig.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ag(n,l===void 0?new tg(s,e,t):new ng(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rg(s),ag(n,e)),n=e}}}var sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);og(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lg=37297,ug=0,dg=new W;function fg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var pg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mg=new U;function hg(e){return e!==``}function gg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yg(e){return e.replace(vg,bg)}function bg(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yg(n)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(e){return e.replace(xg,Cg)}function Cg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Eg={302:`ENVMAP_MODE_REFRACTION`},e_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Tg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(g+=`
`)):(h=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hg).join(`
`),g=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pg[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(dg,G.workingColorSpace,e);let t=`mat3( ${dg.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case er:return[t,`LinearTransferOETF`];case tr:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(mg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mg.x.toFixed(4)}, ${mg.y.toFixed(4)}, ${mg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hg).join(`
`)),o=yg(o),o=gg(o,n),o=_g(o,n),s=yg(s),s=gg(s,n),s=_g(s,n),o=Sg(o),s=Sg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cg(i,i.VERTEX_SHADER,v),x=cg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fg(i,b,`vertex`),n=fg(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n_=0,r_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i_(e),t.set(e,n)),n}},i_=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function a_(e,t,n,r,i,a){let o=new Ti,s=new r_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tp[t];n=vu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s_),r.length>1&&r.sort(t||c_),i.length>1&&i.sort(t||c_)}}}function u_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l_,e.set(t,[i])):n>=r.length?(i=new l_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var f_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m_(e){let t=new d_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new mi,o=new mi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h_(e){let t=new m_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h_(e),t.set(n,[a])):r>=i.length?(a=new h_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],b_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],x_=new mi,S_=new U,C_=new U;function w_(e,t,n){let r=new ml,i=new H,a=new H,o=new li,s=new Cu,c=new wu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:__,fragmentShader:v_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cs;m.setAttribute(`position`,new os(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ec(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new di(i.x,i.y,{format:ct,type:Se,minFilter:fe,magFilter:fe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,xe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=it,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new vf(i.x),d.map.depthTexture=new lu(i.x,be)):(d.map=new di(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,be)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=it,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=fe,d.map.depthTexture.magFilter=fe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S_.setFromMatrixPosition(l.matrixWorld),e.position.copy(S_),C_.copy(e.position),C_.add(y_[t]),e.up.copy(b_[t]),e.lookAt(C_),e.updateMatrixWorld(),n.makeTranslation(-S_.x,-S_.y,-S_.z),x_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new di(i.x,i.y,{format:ct,type:Se}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T_(e,t){let n=new function(){let t=!1,n=new li,r=null,i=new li(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new li().fromArray(ne),ie=new li().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):or(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?er:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===at,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[se]:e.REPEAT,[ce]:e.CLAMP_TO_EDGE,[le]:e.MIRRORED_REPEAT},N={[P]:e.NEAREST,[ue]:e.NEAREST_MIPMAP_NEAREST,[de]:e.NEAREST_MIPMAP_LINEAR,[fe]:e.LINEAR,[pe]:e.LINEAR_MIPMAP_NEAREST,[me]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ur(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=P,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ue:P),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===at,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=we(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function e1(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xu({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ec(new fu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i1=class extends fr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new Td;T.viewport=new li;let E=new Td;E.viewport=new li;let D=[T,E],O=new rf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ya,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ya,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ya,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?at:it,a=_.stencil?Te:be);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:rt,type:he,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:rt,type:he,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,N=new gf;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Td,o.layers.enable(n),o.viewport=new li,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},a1=new mi,o1=new W;o1.set(-1,0,0,0,1,0,0,0,1);function s1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_u(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u1=null,d1=class{constructor(e={}){let{canvas:t=function(){let e=or(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=he}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ut,lt,st]),g=new Set([he,be,ve,Te,Ce,we]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tn;let j=0,ee=0,M=null,te=-1,ne=null,N=new li,re=new li,ie=null,ae=new K(0),oe=0,se=t.width,le=t.height,P=1,ue=null,de=null,pe=new li(0,0,se,le),ge=new li(0,0,se,le),_e=!1,ye=new ml,xe=new gl,Ee=!1,et=!1,tt=new mi,nt=new U,rt=new li,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return M===null?P:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,R,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){ft=new bp(F),ft.init(),nn=new e1(F,ft),pt=new cp(F,ft,e,nn),I=new T_(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),mt=new Cp(F),L=new o_,R=new E_(F,ft,I,L,pt,nn,mt),ht=new yp(T),gt=new _f(F),rn=new op(F,gt),_t=new xp(F,gt,mt,rn),vt=new Tp(F,_t,gt,rn,mt),Et=new wp(F,pt,R),Ct=new lp(L),yt=new a_(T,ht,ft,pt,rn,Ct),bt=new s1(T,L),xt=new u_,St=new g_(ft),Tt=new ap(T,ht,I,vt,p,s),wt=new w_(T,vt,pt),an=new c1(F,mt,pt,I),en=new sp(F,ft,mt),tn=new Sp(F,ft,mt),mt.programs=yt.programs,T.capabilities=pt,T.extensions=ft,T.properties=L,T.renderLists=xt,T.shadowMap=wt,T.state=I,T.info=mt}m!==1009&&(w=new em(m,t.width,t.height,o,r,i));let sn=new i1(T,F);function cn(e){e.preventDefault(),cr(`WebGLRenderer: Context Lost.`),E=!0}function ln(){cr(`WebGLRenderer: Context Restored.`),E=!1;let e=mt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),mt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ee===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&e!==P&&(P=e,this.setSize(se,le,!1))},this.getSize=function(e){return e.set(se,le)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,le=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*P,le*P).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,le=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.viewport(N.copy(pe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),I.scissor(re.copy(ge).multiplyScalar(ot()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){I.setScissorTest(_e=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(Ee===!0&&(et===!0||e!==ne)){let t=e===ne&&r.id===te;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,nt.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(u1===null&&(u1=new tl(l1,16,16,ct,Se),u1.name=`DFG_LUT`,u1.minFilter=fe,u1.magFilter=fe,u1.wrapS=ce,u1.wrapT=ce,u1.generateMipmaps=!1,u1.needsUpdate=!0),u1)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,P,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}sg.upload(F,wn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sg.upload(F,wn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ot()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),et=this.localClippingEnabled,(Ee=Ct.init(this.clippingPlanes,et))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new gf;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,rt.z,s,t)}}else a.visible&&b.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&I.viewport(N.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new di(1,1,{generateMipmaps:!0,type:e?Se:he,minFilter:me,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),at&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=it);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=St.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):ye.setFromProjectionMatrix(tt,ar,t.reversedDepth),et=this.localClippingEnabled,Ee=Ct.init(this.clippingPlanes,et),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(at=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),Ee===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),at&&Tt.render(e),vn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(N),I.scissor(re),I.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(pe).multiplyScalar(P).round(),re.copy(ge).multiplyScalar(P).round(),ie=_e;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(N),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},f1=class{plate=new di(1,1,{depthTexture:new cu(1,1,be)});tone=new di(1,1,{depthBuffer:!1});passCamera=new Ed;passScene=new Ta;xy=new fu(2,2);polish;layer;ratio=1;needsDraw=!0;zoomed=!1;constructor(e,t){this.polish=new xu({vertexShader:e,fragmentShader:t,depthTest:!1,depthWrite:!1,uniforms:{quality:{value:1},beauty:{value:this.plate.texture},geometryDepth:{value:this.plate.depthTexture},px:{value:new H},span:{value:11.6},t:{value:0},edge:{value:new U},cold:{value:0},flash:{value:0},cave:{value:0}}});let n=new Ec(this.xy,this.polish);n.frustumCulled=!1,this.passScene.add(n),this.layer=new Ec(this.xy,new xu({vertexShader:e,fragmentShader:`
        varying vec2 uv0;
        uniform sampler2D albedo, zmap;
        uniform vec2 crop;
        uniform float evening,flash;
        void main(){
          vec2 uv=vec2(uv0.x*crop.x+crop.y,uv0.y);
          vec3 terrain=texture2D(albedo,uv).rgb;
          gl_FragDepth=texture2D(zmap,uv).r;
          gl_FragColor=vec4(terrain*mix(vec3(1.),vec3(.917,.729,.77),evening)+vec3(1.,.79,.44)*flash,1.);
        }
      `,depthTest:!0,depthWrite:!0,depthFunc:1,uniforms:{albedo:{value:this.tone.texture},zmap:{value:this.plate.depthTexture},crop:{value:new H(1,0)},evening:{value:0},flash:{value:0}}})),this.layer.frustumCulled=!1,this.layer.renderOrder=-3e3}fit(e,t,n){let r=Math.ceil(e*(1+n));this.ratio=e/r,this.plate.setSize(r,t),this.tone.setSize(r,t),this.polish.uniforms.px.value.set(1/r,1/t),this.needsDraw=!0}resize(e,t){this.fit(e,t,innerWidth>=960&&innerHeight>=625?.235:0)}prepare(e,t,n,r,i,a,o,s){this.layer.parent||t.add(this.layer);let c=n.right-n.left,l=n.zoom>1,u=this.passCamera;if((l!==this.zoomed||l&&(n.zoom!==u.zoom||n.left!==u.left||n.top!==u.top))&&(this.needsDraw=!0),this.zoomed=l,this.needsDraw){let r=this.passCamera;r.copy(n),l||(r.left=-c*.5,r.right=r.left+c/this.ratio),r.updateProjectionMatrix(),r.updateMatrixWorld(),r.layers.set(2),e.setRenderTarget(this.plate),e.render(t,r),this.polish.uniforms.span.value=(n.top-n.bottom)/n.zoom,this.polish.uniforms.cold.value=o,this.polish.uniforms.cave.value=a,this.polish.uniforms.edge.value=s,r.layers.set(0),e.setRenderTarget(this.tone),e.render(this.passScene,r),this.needsDraw=!1}let d=this.layer.material.uniforms;l?d.crop.value.set(1,0):d.crop.value.set(this.ratio,(n.left/c+.5)*this.ratio),d.evening.value=r,d.flash.value=i}invalidate(){this.needsDraw=!0}dispose(){this.layer.removeFromParent(),this.layer.material.dispose(),this.xy.dispose(),this.polish.dispose(),this.plate.dispose(),this.tone.dispose()}},p1=Math.PI,m1=2*p1,Y=(e,t=0,n=1)=>e<t?t:e>n?n:e,h1=(e,t,n)=>e+(t-e)*n,g1=e=>{let t=Y(e);return t*t*(3-2*t)},_1=(e,t,n)=>g1((n-e)/(t-e));function v1(e,t,n){return Y(e,0,255)<<16|Y(t,0,255)<<8|Y(n,0,255)}function y1(e,t){return v1((e>>16)*t,(e>>8&255)*t,(e&255)*t)}function b1(e,t,n){return v1(h1(e>>16,t>>16,n),h1(e>>8&255,t>>8&255,n),h1(e&255,t&255,n))}function X(e,t,n=0){let r=Math.imul(e,522133279)^Math.imul(t,749416743)^Math.imul(n,0x79826311);return r=Math.imul(r^r>>>16,0x7feb352d),(((r=Math.imul(r^r>>>15,0x846ca68b))^r>>>16)>>>0)/4294967296}function x1(e,t,n=5){let r=Math.floor(e),i=Math.floor(t),a=g1(e-r),o=g1(t-i);return h1(h1(X(r,i,n),X(r+1,i,n),a),h1(X(r,i+1,n),X(r+1,i+1,n),a),o)}function S1(e,t,n=1){return x1(e,t,n)*.54+x1(e*2.35,t*2.35,n+1)*.28+x1(e*5.29,t*5.29,n+2)*.18}var C1=class{seed;constructor(e=3939){this.seed=e}value(){let e=this.seed=this.seed+0x6d2b79f5|0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}between(e,t){return h1(e,t,this.value())}sign(){return this.value()>.5?1:-1}int(e,t){return Math.floor(this.between(e,t+1))}one(e){return e[Math.floor(this.value()*e.length)]}chance(e){return this.value()<e}angle(){return m1*this.value()}shade(e,t=.88,n=1.1){return y1(e,this.between(t,n))}},w1={forest:{sun:[-.92,1,-.16],sky:[.56,.6,.65],key:[.565,.525,.407],fog:[.99,.91,.58],rim:[.11,.135,.045]},mine:{sun:[-.47,1,.28],sky:[.279,.282,.364],key:[.732,.643,.54],fog:[.61,.5,.4],rim:[.075,.055,.04]},meadow:{sun:[-.87,.94,-.44],sky:[.55,.55,.57],key:[.68,.59,.42],fog:[1,.87,.58],rim:[.14,.11,.056]},river:{sun:[-.63,1,-.43],sky:[.47,.56,.58],key:[.71,.64,.53],fog:[.8,.93,.87],rim:[.05,.14,.13]},snow:{sun:[.67,.88,-.54],sky:[.4,.46,.64],key:[.68,.62,.68],fog:[.84,.74,1],rim:[.09,.11,.21]}},T1=`
  attribute vec4 paint;
  varying vec3 vColor;
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vLight;
  varying float vKind;
  uniform mat4 lightVP;
  uniform float t, breeze, pulse, crumble;
  #ifdef HARVEST
    attribute vec2 excavate;
    uniform vec3 mineral;
    uniform float wear, mine, snow;
  #endif
  void main() {
    float tag=paint.a*255.;
    vec4 world=modelMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(modelMatrix)*normal);
    vColor=paint.rgb;
    vKind=tag;
    #ifdef HARVEST
      if(excavate.x>0. && wear>=excavate.x){
        float tone=excavate.y;
        if(mine>.5){
          vColor=tone>.4?mix(mineral,vec3(1.,.94,.81),.62*(tone-.65)):vColor*.32;
          if(tone>.4)vKind=201.;
        }else if(snow>.5){
          float shimmer=1.-smoothstep(.0,.148,wear-excavate.x);
          vColor=mix(vColor,vec3(.85,.985,1.),(.164+.495*shimmer)*tone);
          if(shimmer>.493&&tone>.73)vKind=208.;
        }else{
          vColor=mix(vec3(.158,.068,.025),vec3(1.143,.79,.365),tone);
          if(tone>.58)vKind=195.;
        }
      }
    #endif
    if(tag>.1 && tag<180.){
      float phase=t*1.35+world.x*.78+world.z*.82;
      float push=(.6*sin(phase)+.35*sin(phase*1.9-t*.4+world.y)+.16*sin(t*4.2+world.z*3.1));
      float gust=.22+.65*smoothstep(-.8,1.,sin(t*.72+world.z*.31));
      float motion=push*min(tag,130.)*.0011*gust*breeze;
      world.x+=motion;
      world.z+=motion*.35;
      world.y+=motion*.18;
    }
    if(crumble>.0&&tag>104.5&&tag<170.&&tag-105.<crumble*64.){
      world.y*=.128;
      vColor*=.84;
    }
    vNormal=n;
    vPos=world.xyz;
    vec4 projected=lightVP*vec4(world.xyz+n*.014,1.);
    vLight=projected.xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`,E1=`
  uniform highp sampler2DShadow shade;
  uniform sampler2D groundAO, canopy, grain;
  uniform vec3 sky, sun, key, fog;
  uniform float t, pulse, mine, snow, breeze, shadowSize, collectLight, lightCycle, castsShade;
  uniform vec4 lamps[9];
  varying vec3 vColor, vPos, vNormal, vLight;
  varying float vKind;
  float shadowPCF(vec3 coord,float angle){
    if(castsShade<.5||min(coord.x,coord.y)<.003||max(coord.x,coord.y)>.997)return 1.;
    float offset=.00022+clamp(.65-angle,0.,1.)*.00055;
    vec3 p=vec3(coord.xy,coord.z-offset);
    float rad=mix(2.2,1.15,smoothstep(.15,2.4,vPos.y))/shadowSize;
    float a=texture(shade,p)*2.;
    a+=texture(shade,p+vec3(.75,.31,0.)*rad);
    a+=texture(shade,p+vec3(-.75,-.31,0.)*rad);
    a+=texture(shade,p+vec3(-.31,.75,0.)*rad);
    a+=texture(shade,p+vec3(.31,-.75,0.)*rad);
    return a/6.;
  }
  void main(){
    vec3 p=vPos, n=normalize(vNormal);
    float a=dot(n,sun);
    float up=n.y;
    float foliage=step(.5,vKind)*(1.-step(180.,vKind));
    float diffuse=clamp(a*.91+.22+foliage*.10,0.,1.);
    float visibility=shadowPCF(vLight,a);
    float ao=1.-texture2D(groundAO,p.xz/40.+.5).r*(1.-smoothstep(.0,1.15,p.y));
    float distance2=dot(p.xz,p.xz);
    float dim=1.-.53*mine*smoothstep(4.,72.,distance2);
    float g=.48+.31*sin(.47*p.x-.21*p.z+.19*t)+.21*cos(.35*p.z+.08*t+.17*p.y);
    // A soft broken-up canopy shadow moves across the grass between the larger cast shadows.
    vec2 leafUV=(p.xz+sun.xz*p.y)/12.+vec2(.0048*t,.004*sin(t*.4+p.x));
    float low=1.-smoothstep(1.7,4.1,p.y);
    float dapple=texture2D(canopy,leafUV).r*low*(1.-mine)*(1.-snow);
    float cloud=1.-(1.-mine)*.086*g-dapple*(.12+.78*smoothstep(3.,74.,distance2));
    float cover=1.-(1.-mine)*.23*smoothstep(11.,98.,distance2);
    float grit=texture2D(grain,(p.xz+vec2(.209,1.)*p.y)/8.).r-.48;
    float day=lightCycle*(1.-mine);
    vec3 indirect=sky*(.824+.18*up-.066*n.x)*mix(vec3(1.),vec3(.774,.705,.89),day);
    vec3 light=indirect+key*diffuse*visibility*cloud*mix(vec3(1.),vec3(1.012,.73,.60),day);
    light=light*dim*cover;
    light+=vec3(.075,.049,.025)*max(-up,0.);
    light+=foliage*vec3(.033,.064,.013)*max(0.,-a)*visibility;
    vec3 color=vColor*light*(1.+grit*mix(.19,.42,low));
    // In the mine, warm pools of light have a much greater range.
    for(int i=0;i<9;i++){
      vec4 b=lamps[i];
      if(b.w==0.)break;
      vec3 delta=b.xyz-p;
      float sq=dot(delta,delta);
      float amount=b.w*max(0.,1.-sq/(4.8+mine*18.))*
        (.4+.6*max(0.,dot(n,delta)*inversesqrt(sq+.012)))/(1.+sq*.75);
      color+=amount*(vColor+.085)*vec3(1.,.61,.19)*(1.+day*1.314);
    }
    color*=ao;
    float bounce=(1.-mine)*(1.-snow)*smoothstep(.0,.68,p.y)*(1.-smoothstep(2.6,4.25,p.y));
    color+=vec3(.097,.066,.028)*bounce*(.77+.23*n.z);
    color+=vec3(.048,.039,.051)*(1.-visibility)*(.43+.32*up);
    color+=vec3(.058,.052,.022)*foliage*(1.-mine)*smoothstep(4.,7.8,p.y)*max(0.,-.76*n.x+.34);
    color+=vec3(.032,.025,.014)*max(0.,1.-length(p.xz)/5.);
    if(vKind>248.)color=vColor*(1.+.04*sin(t*4.+p.x));
    else if(vKind>193.)color+=vColor*.46;
    float farFog=1.-smoothstep(-15.,-4.0,p.z);
    color=mix(color,fog,.15*farFog*(1.-mine*.65));
    color+=vColor*(pulse*.44+collectLight*.76)+pulse*vec3(.095,.064,.014)+collectLight*.04;
    gl_FragColor=vec4(color,1.);
  }`,e0=`
  uniform highp sampler2DShadow shade;
  uniform vec3 sky, sun, key;
  uniform float pulse, lightCycle, mine, snow, collectLight, castsShade;
  varying vec3 vColor, vNormal, vLight, vPos;
  varying float vKind;
  void main(){
    float leaf=step(.5,vKind)*(1.-step(180.,vKind));
    float visibility=castsShade>.5?texture(shade,vec3(vLight.xy,vLight.z-.0005)):1.;
    float lambert=clamp(.91*dot(vNormal,sun)+.22+.1*leaf,0.,1.);
    vec3 fill=sky*(.83+.18*vNormal.y-.066*vNormal.x);
    vec3 color=vColor*(fill+key*lambert*visibility);
    color+=vec3(.074,.05,.033)*(1.-leaf)*(1.-snow);
    color+=vec3(.035,.035,.038)*(1.-visibility)*(.36+.24*vNormal.y);
    color*=mix(vec3(1.),vec3(.884,.735,.77),lightCycle);
    if(vKind>248.)color=vColor;
    else if(vKind>193.)color+=vColor*.46;
    color+=vColor*(pulse*.44+collectLight*.76+mine*.075)+pulse*vec3(.095,.064,.014)+collectLight*.04;
    gl_FragColor=vec4(color,1.);
  }
`,t0=`
  varying vec2 uv0;
  uniform sampler2D beauty, geometryDepth;
  uniform vec2 px;
  uniform float t, cave, cold, quality, flash, span;
  uniform vec3 edge;
  vec3 sampleAt(vec2 offset){return texture2D(beauty,uv0+offset).rgb;}
  // Pairs of depth samples on opposite sides remove the linear slope of the ground.
  float crease(vec2 axis, float radius, float origin){
    vec2 d=axis*radius*px/(px.y*span);
    vec2 h=99.9*(origin-vec2(texture2D(geometryDepth,uv0+d).r,texture2D(geometryDepth,uv0-d).r));
    vec2 nearness=h*inversesqrt(vec2(radius*radius)+h*h);
    nearness*=1.-smoothstep(vec2(.20),vec2(1.02),abs(h));
    return clamp((nearness.x+nearness.y-.07)*.85,0.,1.);
  }
  void main(){
    vec2 d=abs(uv0-.5)*2.;
    float border=max(pow(d.y,3.),.76*pow(d.x,3.8));
    float vignette=dot(d*d,vec2(.45,.53));
    vec3 center=sampleAt(vec2(0.));
    vec3 col=center;
    if(quality>.5){
      vec2 r=px*clamp(.0016/px.y,1.15,3.7);
      float aperture=smoothstep(.19,.97,border+.15*vignette);
      r*=.58+1.78*aperture;
      vec3 nearby=sampleAt(r*vec2(.73,.49))+sampleAt(r*vec2(-.73,-.49))
                 +sampleAt(r*vec2(-.49,.73))+sampleAt(r*vec2(.49,-.73));
      if(aperture>.05){
        nearby+=sampleAt(1.42*r*vec2(.76,-.62))+sampleAt(1.42*r*vec2(-.76,.62))
              +sampleAt(1.42*r*vec2(.62,.76))+sampleAt(1.42*r*vec2(-.62,-.76));
        nearby*=.5;
      }
      nearby*=.25;
      col=mix(col,nearby,aperture*.88);
      col+=max(vec3(0.),nearby-.68)*.061;
      float depth=texture2D(geometryDepth,uv0).r;
      float occ=crease(vec2(1.,.0),.058,depth)+crease(vec2(0.,1.),.058,depth);
      occ+=crease(vec2(.71,.71),.097,depth)+crease(vec2(-.71,.71),.097,depth);
      occ+=crease(vec2(.37,.931),.179,depth)+crease(vec2(-.931,.37),.179,depth);
      occ+=crease(vec2(.931,.37),.308,depth)+crease(vec2(-.37,.931),.308,depth);
      col*=1.-min(.47,occ*.076)*(1.-aperture*.42);
    }
    float ray=uv0.x+.42*uv0.y+.01*sin(t*.3);
    float shaft=pow(max(0.,sin(ray*14.2+2.55)),6.)*.56+pow(max(0.,sin(ray*31.+4.)),12.)*.39;
    col+=mix(vec3(1.,.89,.47),vec3(.48,.75,1.),cold)*shaft*pow(uv0.y,2.)*(.105-.06*cave);
    col=mix(col,edge,.24*smoothstep(.24,1.15,vignette));
    col*=1.-vignette*vignette*.27;
    col=(col-vec3(.31))*vec3(1.04,1.027,1.035)+vec3(.315,.309,.307);
    col=mix(col,vec3(dot(col,vec3(.23,.67,.1))),.066);
    col+=vec3(1.,.79,.44)*flash;
    gl_FragColor=vec4(col,1.);
  }
`,n0=`varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,r0={low:1024,auto:2048,high:3072},i0=class e{static N=640;a=new Uint8Array(e.N**2);stamp(t,n,r,i=.34,a=r,o=0){let s=e.N,c=s/40,l=Math.sin(o),u=Math.cos(o),d=Math.max(r,a)*c,f=(t+20)*c,p=(n+20)*c;for(let e=Math.max(0,Math.floor(p-d));e<=Math.min(s-1,p+d);e++)for(let t=Math.max(0,Math.floor(f-d));t<=Math.min(s-1,f+d);t++){let n=(t-f)/c,o=(e-p)/c,d=((n*u-o*l)/r)**2+((o*u+n*l)/a)**2;if(d>1)continue;let m=e*s+t;this.a[m]=Math.min(177,this.a[m]+i*(1-d)**2*(255-this.a[m]))}}texture(){let t=new tl(this.a,e.N,e.N,ot);return t.magFilter=t.minFilter=fe,t.needsUpdate=!0,t}};function a0(e=!1){let t=new Uint8Array(147456),n=(e,t,n)=>{let r=(e+.5)/384*n,i=(t+.5)/384*n,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=s*s*(3-2*s),u=c*c*(3-2*c),d=(e,t)=>X((a+e)%n,(o+t)%n,34+n);return(1-u)*((1-l)*d(0,0)+l*d(1,0))+u*((1-l)*d(0,1)+l*d(1,1))};for(let r=0;r<384;r++)for(let i=0;i<384;i++){let a=e?.41*n(r,i,47)+.4*n(r,i,128)+.19*X(r,i):Y((.46*n(r,i,6)+.28*n(r,i,21)+.16*n(r,i,50)+.1*n(r,i,94)-.439)*4.81);t[r+i*384]=Math.round(255*a)}let r=new tl(t,384,384,ot);return r.wrapS=r.wrapT=se,r.magFilter=e?P:fe,r.minFilter=me,r.generateMipmaps=!0,r.needsUpdate=!0,r}function o0(e){let t=new di(e,e),n=new cu(e,e,be);return n.compareFunction=515,n.minFilter=n.magFilter=fe,t.depthTexture=n,t}var s0=e=>({value:e}),c0=class{gl;light=new Ed(-16,16,16,-16,1,80);depth=new cc({colorWrite:!1});target=o0(2048);beauty=new di(1,1,{samples:2,depthTexture:new cu(1,1,be)});screen=new Ta;screenCam=new Ed(-1,1,1,-1,.1,10);grade=new xu({vertexShader:n0,fragmentShader:t0,depthTest:!1,depthWrite:!1,uniforms:{geometryDepth:s0(this.beauty.depthTexture),span:s0(11.6),beauty:s0(this.beauty.texture),px:s0(new H),edge:s0(new U),t:s0(0),cave:s0(0),cold:s0(0),flash:s0(0),quality:s0(1)}});backdrop;get cached(){return!!this.backdrop}common={t:s0(0),breeze:s0(1),key:s0(new U),sky:s0(new U),sun:s0(new U),canopy:s0(a0()),grain:s0(a0(!0)),lightVP:s0(new mi),mine:s0(0),snow:s0(0),fog:s0(new U),shade:s0(this.target.depthTexture),shadowSize:s0(2048),lightCycle:s0(0),groundAO:s0(new i0().texture()),lamps:s0(Array.from({length:9},()=>new li(0,0,0,0)))};material(e=0,t=1){return new xu({vertexShader:T1,fragmentShader:E1,uniforms:{...this.common,collectLight:s0(e),castsShade:s0(t),pulse:s0(0),crumble:s0(0)}})}world=this.material();hero=this.material();piece=this.material(.34,0);fx=this.material(.16,0);shadowDirty=!0;quality=`auto`;lights=[];constructor(e,t=!1){if(this.gl=e,this.hero.defines.HARVEST=1,this.hero.uniforms.wear=s0(0),this.hero.uniforms.mineral=s0(new U),t)for(let e of[this.hero,this.piece,this.fx])e.fragmentShader=e0;this.screen.add(new Ec(new fu(2,2),this.grade)),this.screenCam.position.z=1}resize(e,t,n){this.quality=n,n===`low`?(this.backdrop??=new f1(n0,t0),this.backdrop.resize(e,t)):this.backdrop&&=(this.backdrop.dispose(),void 0);let r=r0[n];r!==this.target.width&&(this.target.dispose(),this.target=o0(r),this.common.shade.value=this.target.depthTexture,this.common.shadowSize.value=r,this.shadowDirty=!0);let i=n===`low`?0:n===`high`?4:2;i!==this.beauty.samples&&(this.beauty.dispose(),this.beauty.samples=i),this.beauty.setSize(e,t),this.grade.uniforms.px.value.set(1/e,1/t),this.grade.uniforms.quality.value=i}atmosphere(e,t,n){let r=w1[e],i=this.common,a=this.grade.uniforms;i.key.value.fromArray(r.key),i.sky.value.fromArray(r.sky),i.sun.value.fromArray(r.sun).normalize(),i.fog.value.fromArray(r.fog),a.edge.value.fromArray(r.rim),a.cave.value=i.mine.value=Number(e===`mine`),a.cold.value=i.snow.value=Number(e===`snow`),i.groundAO.value.dispose(),i.groundAO.value=t.texture(),this.light.position.copy(i.sun.value).multiplyScalar(36),this.light.lookAt(0,0,0),this.light.updateMatrixWorld(),i.lightVP.value.multiplyMatrices(this.light.projectionMatrix,this.light.matrixWorldInverse),this.backdrop?.invalidate(),this.lights=n.slice(0,i.lamps.value.length),i.lamps.value.forEach((e,t)=>{let r=n[t];r?e.set(...r.p,r.strength):e.setScalar(0)}),this.shadowDirty=!0}draw(e,t,n,r,i,a){let o=this.gl,s=this.common,c=this.grade.uniforms;c.span.value=(t.top-t.bottom)/t.zoom,c.t.value=s.t.value=n,s.breeze.value=r,s.lightCycle.value=a,c.flash.value=i,this.lights.forEach((e,t)=>{s.lamps.value[t].w=e.strength*(1+.04*Math.sin(n*5+t)+.022*Math.sin(n*11.3-t*3))}),this.shadowDirty&&=(e.overrideMaterial=this.depth,this.light.layers.set(1),o.setRenderTarget(this.target),o.render(e,this.light),e.overrideMaterial=null,!1),this.backdrop?(s.lightCycle.value=0,this.backdrop.prepare(o,e,t,a,i,c.cave.value,c.cold.value,c.edge.value),s.lightCycle.value=a,o.setRenderTarget(null),o.render(e,t)):(o.setRenderTarget(this.beauty),o.render(e,t),o.setRenderTarget(null),o.render(this.screen,this.screenCam))}dispose(){this.backdrop?.dispose(),this.target.dispose(),this.beauty.dispose(),this.common.groundAO.value.dispose(),this.common.canopy.value.dispose(),this.common.grain.value.dispose(),[this.depth,this.grade,this.world,this.hero,this.piece,this.fx].forEach(e=>e.dispose()),this.screen.children[0].geometry.dispose()}},l0=new U,u0=new wi(0,0,0,`YXZ`),d0=new br,f0=new U(1,1,1),p0=new mi,m0=new mi,h0=new U,g0=new U,_0=new U(0,1,0),v0=[1,2,2,1,2,0,0,2,0,1,1,0],y0=[-1,-1,1,-1,1,1,-1,1],b0=[0,1,2,3,4,5],x0=[1,1,1,1],S0=class{p;n;c;count=0;frame=new mi;r;constructor(e=517,t=8192){this.r=new C1(e),this.p=new Float32Array(t*12),this.n=new Int8Array(t*12),this.c=new Uint8Array(t*16)}grow(){let e=new Float32Array(this.p.length*2),t=new Int8Array(this.n.length*2),n=new Uint8Array(this.c.length*2);e.set(this.p),t.set(this.n),n.set(this.c),this.p=e,this.n=t,this.c=n}at(e,t,n,r,i,a=1,o=0,s=0){let c=this.frame,l=new mi().compose(l0.set(e,t,n),d0.setFromEuler(u0.set(s,r,o)),f0.setScalar(a));this.frame=l.premultiply(c),i(),this.frame=c}xyz(e=0,t=0,n=0){return l0.set(e,t,n).applyMatrix4(this.frame).toArray()}face(e,t,n,r,i,a,o,s,c,l,u=x0){let d=e.elements;this.count*12===this.p.length&&this.grow();let f=t>>1,p=1-2*(t&1),m=v0[t*2],h=d[f*4]*p,g=d[f*4+1]*p,_=d[f*4+2]*p,v=127/Math.sqrt(h*h+g*g+_*_),y=c>>16,b=c>>8&255,x=c&255,S=this.count*12,C=this.count++*16;for(let e=0;e<4;e++){let t=y0[e*2],c=y0[e*2+1],w=n+(f===0?p:m===0?t:c)*a*.5,T=r+(f===1?p:m===1?t:c)*o*.5,E=i+(f===2?p:m===2?t:c)*s*.5,D=u[e];this.n[S]=h*v,this.p[S++]=d[0]*w+d[4]*T+d[8]*E+d[12],this.n[S]=g*v,this.p[S++]=d[1]*w+d[5]*T+d[9]*E+d[13],this.n[S]=_*v,this.p[S++]=d[2]*w+d[6]*T+d[10]*E+d[14],this.c[C++]=Math.min(255,y*D),this.c[C++]=Math.min(255,b*D),this.c[C++]=Math.min(255,x*D),this.c[C++]=l}}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){let d=this.frame;(s||c||l)&&(p0.makeRotationFromEuler(u0.set(l,s,c)),p0.setPosition(e,t,n),d=m0.multiplyMatrices(d,p0),e=t=n=0);for(let s of b0)this.face(d,s,e,t,n,r,i,a,o,u)}tile(e,t,n,r,i,a,o=0){this.face(this.frame,2,e,t,n,r,0,i,a,o)}leaf(e,t,n,r,i,a,o,s,c=44){p0.makeRotationFromEuler(u0.set(s,a,o)),p0.setPosition(e,t,n);let l=m0.multiplyMatrices(this.frame,p0);this.face(l,2,0,0,0,r*2.85,0,r,i,c),this.face(l,2,0,.002,0,r,0,r*2.91,i,c)}beam(e,t,n,r,i=n,a=0){h0.fromArray(e),g0.fromArray(t).sub(h0);let o=g0.length();if(o<1e-5)return;h0.addScaledVector(g0,.5),p0.makeRotationFromQuaternion(d0.setFromUnitVectors(_0,g0.multiplyScalar(1/o))).setPosition(h0);let s=m0.multiplyMatrices(this.frame,p0);for(let e of b0)this.face(s,e,0,0,0,n,o+.003,i,r,a)}voxels(e,t=0,n=0,r=0,i=.088){let{data:a,tag:o,size:s,plane:c,width:l,x0:u,y0:d,z0:f}=e,p=[1,l,c],m=[1,1,1,1];for(let e=0;e<a.length;e++){let h=a[e];if(!h)continue;let g=(e%l-u)*s+t,_=(Math.floor(e%c/l)-d)*s+n,v=(Math.floor(e/c)-f)*s+r;for(let t=0;t<6;t++){let n=e+(1-2*(t&1))*p[t>>1];if(a[n])continue;let r=p[v0[2*t]],c=p[v0[2*t+1]];for(let e=0;e<4;e++){let t=r*y0[2*e],o=c*y0[2*e+1],s=+!!a[n+t],l=+!!a[n+o];m[e]=1-i*(s&&l?3:s+l+ +!!a[n+t+o])}this.face(this.frame,t,g,_,v,s,s,s,h,o[e],m)}}}finish(e=!1){if(e){let e=0;for(let t=0;t<this.count;t++){let n=t*12;this.n[n+1]*.617+this.n[n+2]*.787<-7.11||(e!==t&&(this.p.copyWithin(e*12,n,n+12),this.n.copyWithin(e*12,n,n+12),this.c.copyWithin(e*16,t*16,t*16+16)),e++)}this.count=e}let t=new Cs,n=this.count,r=(e,r,i,a=!1)=>t.setAttribute(e,new os(r.slice(0,n*4*i),i,a));r(`position`,this.p,3),r(`normal`,this.n,3,!0),r(`paint`,this.c,4,!0);let i=n*4>65535?new Uint32Array(6*n):new Uint16Array(6*n);for(let e=0;e<n;e++){let t=e*6,n=e*4;i[t++]=n,i[t++]=n+1,i[t++]=n+2,i[t++]=n,i[t++]=n+2,i[t]=n+3}return t.setIndex(new os(i,1)),t.computeBoundingSphere(),this.p=new Float32Array,this.n=new Int8Array,this.c=new Uint8Array,t}},C0=class{size;data;tag;width;height;depth;plane;x0;y0;z0;constructor(e,t,n,r=t){this.size=e,this.x0=Math.ceil(t/e/2)+2,this.y0=3,this.z0=Math.ceil(r/e/2)+2,this.width=this.x0*2+1,this.height=Math.ceil(n/e)+6,this.depth=this.z0*2+1,this.plane=this.width*this.height,this.data=new Uint32Array(this.plane*this.depth),this.tag=new Uint8Array(this.data.length)}id(e,t,n){return e+this.x0+(t+this.y0)*this.width+(n+this.z0)*this.plane}cell(e,t,n,r,i=0){if(Math.abs(e)>=this.x0||t<=-this.y0||t>=this.height-this.y0-1||Math.abs(n)>=this.z0)return;let a=this.id(e,t,n);this.data[a]=r,this.tag[a]=i}lobe(e,t,n,r,i,a,o,s=0,c=1){let l=this.size,u=Math.sqrt(c),d=Math.ceil((e-r*u)/l),f=Math.floor((e+r*u)/l),p=Math.ceil((t-i*u)/l),m=Math.floor((t+i*u)/l),h=Math.ceil((n-a*u)/l),g=Math.floor((n+a*u)/l);for(let u=h;u<=g;u++)for(let h=p;h<=m;h++)for(let p=d;p<=f;p++){let d=p*l-e,f=h*l-t,m=u*l-n,g=d*d/(r*r)+f*f/(i*i)+m*m/(a*a);if(g>c)continue;let _=o(p*l,h*l,u*l,g,p,h,u);_&&this.cell(p,h,u,_,s)}}tube(e,t,n,r,i,a=0){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.sqrt(o*o+s*s+c*c),u=Math.ceil(l/(this.size*.65));for(let t=0;t<=u;t++){let l=Y(t/(u||1)),d=n+(r-n)*l;this.lobe(e[0]+o*l,e[1]+s*l,e[2]+c*l,d,d,d,i,a)}}},w0=class{zone;restored;b;ao=new i0;lamps=[];actors=[];constructor(e,t,n){this.zone=e,this.restored=t,this.b=new S0(n,131072)}actor(e,t,n=0,r=1){let i=new S0(this.b.r.int(1,1e6),1024);return this.actors.push({kind:e,p:t,yaw:n,scale:r,phase:this.b.r.angle(),model:i}),i}glow(e=1,t=0xffaa36){this.lamps.push({p:this.b.xyz(),strength:e,color:t})}},T0=[[1194275,4091943,9349686,0xc8cc58],[8213019,0xc77a0e,0xf5b71e,0xffdb46],[8198949,0xc52c18,0xed5123,0xff9434],[8732701,0xc55a17,0xf6890b,0xffc130],[1457975,2645042,6325809,9349941],[1982760,3759652,6657071,0x9aca47],[1721938,2257504,5481072,9689225]];function E0(e,t){let n=Y(t)*2.999;return b1(e[n|0],e[(n|0)+1],n%1)}function ev(e,t=0,n=!0,r=!1){let i=e.r,a=(e,t,n,r,i,a,o)=>{let s=Math.floor(Math.atan2(n+.16,e-.12)*11+Math.floor(t*4)*.085),c=x1(e*6+n*2,t*.88,o>>2);return y1(b1(4530969,0xcb884c,Y((x1(e*3.9,n*4.4,8)*.31+c*.32+X(s,9)*.26+X(i,a,o)*.11-.17)*1.52)),.83+X(i,a>>2,o)*.22+Y(1.7-t)*.074)},o=new C0(r?.121:n?.075:.16,6.6,6.25,5.2),s=(e,t,n,r)=>o.tube(e,t,n,r,a);for(let e=0;e<10;e++){let t=m1*(e+.22)/10+i.between(-.13,.13),n=i.between(1.22,1.98),r=[.77*Math.cos(t+.13),.28,.77*Math.sin(t+.13)],a=[n*Math.cos(t),.018,n*Math.sin(t)];s([.29*Math.cos(t),i.between(.9,1.56),.29*Math.sin(t)],r,.3,.22),s(r,a,.23,.076),s([a[0]*.78,.09,a[2]*.78],[a[0]+Math.cos(t+.8)*.23,.02,a[2]+Math.sin(t+.8)*.25],.12,.038)}s([0,.31,0],[-.04,1.28,-.015],.71,.56),s([-.04,1.28,-.015],[.12,2.52,-.04],.56,.53),s([.12,2.52,-.04],[-.19,3.98,.12],.55,.37),s([-.19,3.98,.12],[.04,5.72,.05],.35,.1);for(let e of[[[-.04,1.52,.04],[-.77,2.41,.2],[-1.63,3.01,.57],[-2.25,4.23,.51]],[[-.53,2.25,.25],[-.87,3.15,.88],[-1.44,4.5,1.16]],[[.04,1.87,.01],[.85,2.73,.45],[1.68,3.05,.74],[2.12,4.42,.84]],[[.25,2.11,-.14],[1.1,2.94,-.66],[1.71,4.75,-1.16]],[[-.1,2.43,-.11],[-1.14,3.41,-.81],[-1.52,4.66,-1.4]],[[0,2.42,.08],[.29,3.46,1.2],[-.19,4.05,1.62]],[[-.08,3.45,-.04],[.65,4.41,-.06],[1.04,5.74,-.08]]])for(let t=1;t<e.length;t++)if(s(e[t-1],e[t],.32-(t-1)*.085,t===e.length-1?.085:.32-t*.085),t>1){let[n,r,a]=e[t-1];s(e[t-1],[n+i.between(-.75,.75),r+.86,a+i.between(-.61,.76)],.14,.056)}if(s([.11,1.07,.23],[.41,1.46,.57],.18,.142),e.voxels(o,0,0,0,.097),n){e.at(.415,1.49,.567,.41,()=>{e.box(0,0,.035,.205,.168,.06,0xc58647),e.box(0,0,.063,.118,.098,.047,0xe3aa5b)},1,0,-.55);for(let t=0;t<76;t++){let t=i.between(-.4,3.4),n=i.between(.25,2.65),r=n<1?.705-n*.138:.555,a=Math.cos(t)*r+.075*(n-1),o=Math.sin(t)*r-.032;e.box(a,n,o,i.between(.035,.075),i.between(.12,.72),.056,i.one([6960412,5123102,9721132,0xa96839,0xbc7942]),-t,.04)}for(let t=0;t<50;t++){let t=i.between(.15,1.48),n=2.95-t*.48+i.between(-.22,.19),r=.64+(1.3-t)*.12;e.box(Math.cos(n)*r,t,Math.sin(n)*r,.094,.058,.123,i.one([6916400,9678125,4810018,9151538]),-n,.24,i.between(-.3,.3),44)}for(let t=0;t<3;t++){let n=.48+t*.043,r=1.24-t*.22,i=.31+t*.014;e.box(n,r,i,.235,.073,.165,0xecc288,.48),e.box(n,r+.052,i,.212,.06,.153,0xdb702d,.48),e.box(n-.034,r+.083,i-.028,.185,.05,.134,0xa6421d,.48)}}let c=T0[t],l=new C0(r?.162:n?.089:.184,8.05,5.72,6.4),u=n?[[-2.64,4.14,.28,.84,.86,.81],[-2.15,4.68,-.65,1.08,.96,.96],[-1.51,4.93,1.37,.96,.89,.82],[-.66,4.89,.38,.76,.76,.84],[.61,5.04,1.06,.87,.94,.79],[1.84,4.54,.91,.93,.74,.72],[2.41,4.18,-.21,.97,.94,.99],[1.97,4.93,-.62,.92,1.14,1.25],[.59,4.64,-1.42,1.33,1.12,1.12],[-.73,4.83,-1.28,1.48,.98,1.25],[-1.73,5.67,-.17,.98,.89,1.07],[-.77,5.58,1.12,.86,.93,.96],[.84,5.77,.82,.87,.72,.98],[1.35,5.82,-.33,.79,.78,.84],[-.18,6.45,-.35,1.27,1.13,1.04],[-.45,6.69,.45,.87,1.14,.94],[.61,6.32,-.64,.9,.91,1.13]]:[[-2.32,4.14,.42,.86,.87,.78],[-2.08,4.58,-.61,1.02,1.13,.97],[-1.23,4.74,1.55,1,.78,.76],[-.54,4.62,.68,.74,.84,.83],[.57,4.82,1.22,.86,.84,.77],[1.68,4.38,.83,.88,.79,.72],[2.28,4.17,-.09,.92,.89,.92],[1.88,4.86,-.77,1.02,1.14,1.25],[.59,4.64,-1.42,1.33,1.12,1.12],[-.73,4.83,-1.28,1.48,.98,1.25],[-1.57,5.58,.06,.98,.98,1.07],[-.65,5.45,1.04,.87,.88,.96],[.84,5.64,.82,.87,.76,.98],[1.43,5.66,-.32,.81,.82,.84],[-.18,6.26,-.35,1.18,1.21,1.19],[-.45,6.58,.45,.87,1.11,.94],[.61,6.37,-.64,.9,.91,1.13]];if(n&&t!==0){for(let e of u)e[0]*=t===1?.958:t===2?1.04:.99,e[1]+=.14*Math.sin(e[0]*1.3+t*3.15)+.04*t,t===3&&(e[2]+=.137*Math.sin(e[1]*3));i.seed+=t*10711}for(let e=0;e<u.length;e++){let[t,r,a,o,s,d]=u[e],f=.2+(r-4)*.124-t*.036+X(e,59)*.174;for(let e=0;e<(n?13:4);e++){let u=m1*e/12+i.between(-.35,.35),p=e===0?n?.88:1:i.between(.23,n?.44:.53),m=t+(e?Math.cos(u)*o*i.between(.53,1.02):0),h=r+(e?i.between(-.66,.84)*s:0)-2.46,g=a+(e?Math.sin(u)*d*i.between(.54,1.04):0),_=s*p;l.lobe(m,h,g,o*p,_,d*p,(e,t,n,i,a,o,s)=>{let l=X(a,o,s),u=X(a>>1,o>>1,s>>1);if(i>.59&&i>.59+u*.46+l*.41)return 0;let d=(t-h)/_*.249+(m-e)/p*.143+(t+2.46-r)*.144,g=f+d+(u-.45)*.19+(l-.52)*.145;return y1(E0(c,g),.92+X(s,a,o)*.158)},44,1.41)}}if(e.voxels(l,0,2.46,0,n?.111:.073),n){for(let t=0;t<(r?1540:4040);t++){let t=i.int(0,u.length-1),[n,a,o,s,l,d]=u[t],f=i.angle(),p=i.between(-.95,1),m=Math.sqrt(1-p*p)*i.between(1.02,1.35),h=n+Math.sin(f)*m*s,g=a+l*p,_=o+Math.cos(f)*m*d,v=.253+(g-4)*.098-h*.058+(n-h)*.18+p*.22+X(t,59)*.206,y=i.int(2,4),b=i.angle();for(let t=0;t<y;t++){let n=(t-(y-1)*.5)*.117,a=E0(c,v+i.between(-.108,.165)),o=i.between(.057,.107)*(r?1.16:1);e.leaf(h+n*Math.cos(b),g+i.between(-.13,.13),_+n*Math.sin(b),o,i.shade(a,.921,1.11),i.between(-.394,.15),i.between(-.26,.34),i.between(.03,.763),44+i.int(2,19))}}if(t===3)for(let t=0;t<44;t++){let[t,n,r,a,,o]=i.one(u),s=i.between(-1.3,1.3);e.box(t+Math.sin(s)*a,n-.44,r+Math.cos(s)*o,.14,.192,.14,0xffce34,.43,.13,0,220)}}}function tv(e,t,n,r,i=!0,a,o=0,s=0){let c=e.r,l=new C0(Math.max(.058,r*.132),3.3*r,2.3*r,3.25*r),u=s||c.one([0xb4a69a,0xa09d91,0xaaa18f,9145221]),d=r*c.between(.63,1.12),f=r*c.between(.7,1.05),p=c.int(20,90);l.lobe(0,.1*r,0,r,d,f,(e,t,n,a,o,s,c)=>{if(t<-.14*r||a>.78+.28*X(o>>1,s>>1,c+p)+.08*X(o,s,c))return 0;let l=X(o,s+p,c),f=y1(u,(.67+.27*t/d)*(.91+.15*X(o>>1,s>>1,c>>1)+l*.16));return i&&t>d*.2&&x1(e/r*3,n/r*3,p)>.57+(.6-t/d)*.22?b1(f,8626485,.32+l*.56):f},0,1.18),e.at(t,o,n,c.angle(),()=>e.voxels(l)),a?.stamp(t,n,r*1.72,.49)}function nv(e,t,n,r,i=4,a=!1,o,s=0){let c=T0[i],l=e.r,u=new C0(Math.max(.059,r/10),r*3.32,r*2.35),d=new C1(l.seed+7129);for(let e=0;e<5;e++){let t=(e-1)*1.571+l.between(-.44,.44),n=(e?.55:0)*Math.cos(t)*r,i=(e?.54:0)*Math.sin(t)*r,a=(e?l.between(.42,.82):l.between(.82,1.08))*r,o=(e?.56:.69)*r;u.lobe(n,.32*o,i,o,a,o,(e,t,n,r,i,o,s)=>{let l=X(i+1,o+52,s);return r>.62+.56*X(i>>1,o,s>>1)+.22*l||t<-.02?0:E0(c,.06+t/a*.57+l*.17-e*.1+X(i,o>>1,s)*.11)},44,1.4)}if(e.at(t,s,n,l.angle(),()=>{e.voxels(u,0,0,0,.084);let t=r>1.3?169:125;for(let n=0;n<t;n++){let t=d.angle(),n=d.between(.15,1.02),i=r*(1.09-.49*n)*d.between(.86,1.19),a=Math.sin(t)*i,o=Math.cos(t)*i,s=E0(c,.057+.59*n+d.between(.02,.23)-.049*a);e.leaf(a,n*r,o,d.between(.05,.13)*Math.sqrt(r),s,-t,.14,.53,44),e.leaf(a+.06,n*r-.071,o+.067,d.between(.056,.118)*Math.sqrt(r),y1(s,.87),-t+.541,-.15,.42,44)}}),o?.stamp(t,n,r*1.65,.53),a)for(let i=0;i<15;i++){let i=l.angle(),a=l.between(.39,.96),o=(1.04-a*.39)*r,c=t+Math.cos(i)*o,u=s+a*r,d=n+Math.sin(i)*o;for(let t=0;t<3;t++)e.box(c+Math.cos(i+1.6)*t*.068,u+(t===1?.06:0),d+Math.sin(i+1.6)*t*.068,.095,.102,.098,l.one([0xe32e31,0xb51b2b,0xf54d3e]),.45,0,0,44)}}var rv=[0xfff8d7,0xfff7dc,0xffbe13,0xffdb31,0xb8a0f4,0xff9623];function iv(e,t,n,r,i,a,o=e.r.angle()){let s=i*.192;e.box(t,n+i*.49,r,s*.58,i,s*.55,6453028,o,0,0,44),e.box(t+.042,n+i*.56,r,s*1.88,s*.5,s,9546280,o,.57,0,44);let c=n+i;e.box(t,c,r,s*3,s*.65,s,a,o,0,.22,53.94),e.box(t,c,r,s,s*.64,s*3,a,o,0,.22,53.94),e.box(t,c+.027,r,s*1.25,s*.82,s*1.25,0xffae12,o,0,.22,53.94)}function av(e,t,n,r,i,a,o=4){let s=e.r;for(let c=0;c<o;c++){let o=s.angle(),l=i*s.between(.14,.28),u=i*s.between(.65,1.35),d=c?s.between(.21,.98):.1;e.box(t+Math.cos(o)*u*d*.57,n+u*.36,r-Math.sin(o)*u*d*.57,l,u,l*.74,s.shade(a,.76,1.15),o,-d,0,46.5)}}function ov(e,t,n,r,i,a=!1){e.at(t,n,r,e.r.angle(),()=>{e.box(0,.14,0,.101,.268,.108,a?0xe0edf7:0xffe6c1),e.box(0,.063,0,.15,.13,.15,0xe5c896),e.box(0,.235,0,.28,.053,.26,0xf2cf94);let t=a?3401454:0xe2411a;for(let n of[0,1,2])e.box(0,.274+n*.042,0,.31-n*.062,.078,.31-n*.045,y1(t,.87+.08*n),0,0,0,a?201:0);e.box(.095,.354,-.065,.047,.045,.054,0xfff5c2),e.box(-.045,.395,.035,.054,.03,.046,0xfff5c2),e.box(-.145,.317,-.035,.052,.044,.061,0xfff5c2)},i,e.r.between(-.27,.27))}function sv(e,t,n,r,i,a=0){let o=e.r;e.at(t,a,n,o.angle(),()=>{e.box(0,.34,0,.08,.68,.085,8540466);for(let t=0;t<5;t++){let n=.27-t*.036,r=.29+t*.14;for(let a=0;a<3;a++){let s=n*(1-a*.21),c=b1(1525564,6002529,t*.1+a*.12);e.box(0,r+a*.059,0,s*1.53,.077,s*1.6,c,t*1.57,0,0,44),e.box(0,r+a*.059,0,s*1.53,.075,s*1.56,o.shade(c),o.between(.39,.95),0,0,44);for(let n=0;n<8;n++){let l=n*p1/4+t*1.3,u=s*.58,d=s*o.between(.78,1.13),f=Math.sin(l)*d,p=Math.cos(l)*d,m=r+.06*a-o.between(.014,.047);e.box(f,m,p,u,.093,u*1.42,o.shade(c),l,0,.3,44),i&&e.box(f,m+.056,p,u*1.1,.04,u*1.44,o.shade(0xe4f6ff),l,0,.3,44)}i&&e.box(0,r+a*.059+.046,0,s*1.56,.052,s*1.66,0xe6f4ff,t*1.57,0,0,44)}}e.box(0,1.01,0,.078,.157,.081,i?0xf9fcff:5473884)},r)}var cv=4867394,lv=6437151,uv=[9327915,9853230,7685153,8800804,0xab6d3e],dv=[0xba7c41,0xa96938,0xc68a4e,0xba7d43,0xac6a32];function fv(e,t,n,r,i=.22,a=1.6,o=0,s=0){e.at(t,n,r,o,()=>{e.box(0,0,0,i*1.72,i*1.72,a,7488292,0,p1/4);for(let t=0;t<8;t++){let n=t*p1/4;e.box(Math.sin(n)*i*.9,Math.cos(n)*i*.9,0,i*.82,i*.3,a+e.r.between(.006,.026),e.r.one(uv),0,-n)}for(let t of[-1,1])for(let n=0;n<4;n++){let r=i*(1.39-n*.35),o=a/2+.011+.006*n,s=[0xe7a75b,0xc48140,0xffcb76,0xb67033][n];e.box(0,0,o*t,r*1.155,r*.666,.021,s),e.box(0,0,o*t,r*.666,r*1.155,.021,s),e.box(0,0,(o+.001)*t,r*.97,r*.97,.021,s)}},1,0,s)}function pv(e,t,n,r,i,a,o,s,c=2){e.box(t,n,r,i,a,o,s);for(let l=0;l<c;l++){let c=e.r.between(.1,.53);i>a&&i>o?e.box(t+e.r.between(-.5+c*.5,.5-c*.5)*i,n+a*e.r.between(-.34,.34),r+o*.5,i*c,.018,.009,y1(s,e.r.between(.54,1.3))):o>a?e.box(t+i*e.r.between(-.36,.36),n+a*.5,r+e.r.between(-.5+c*.5,.5-c*.5)*o,.018,.014,o*c,y1(s,e.r.between(.54,1.3))):e.box(t+i*e.r.between(-.34,.34),n+a*e.r.between(-.5+c*.5,.5-c*.5),r+o*.5,.018,a*c,.013,y1(s,e.r.between(.5,1.33)))}}function mv(e,t,n,r=1,i=0,a=!1){e.at(t,i,n,e.r.angle(),()=>{for(let t=0;t<12;t++){let n=t*m1/12;e.at(Math.sin(n)*.38,.54,Math.cos(n)*.38,n,()=>{let n=e.r.one(uv);pv(e,0,0,.026,.211,.68,.083,n);for(let r of[-1,1])e.box(0,.387*r,-.015,.198,.26,.09,n,0,0,-.17*r),e.box(0,.302*r,.06,.24,.093,.045,e.r.shade(cv)),e.box(0,.482*r,.015,.227,.05,.036,e.r.shade(cv)),t%2==0&&e.box(0,.306*r,.088,.035,.037,.021,0x9a8b76)})}for(let t=-2;t<=2;t++)e.box(t*.139,.987,0,.136,.045,2*Math.sqrt(.34**2-(t*.139)**2),a?4097939:e.r.one(dv))},r)}function hv(e,t,n,r,i=.9,a=0){e.at(t,n,r,a,()=>{e.box(0,.5,0,.97,.96,.96,5846302);for(let t=-2;t<=2;t++)pv(e,t*.18,.985,0,.175,.032,.88,e.r.one(uv));for(let t=0;t<4;t++)e.at(0,0,0,t*p1*.5,()=>{for(let t=0;t<4;t++)pv(e,0,.24+t*.18,.494,.91,.172,.028,e.r.one(uv));for(let t of[-1,1]){pv(e,0,.5+.435*t,.498,1.04,.138,.07,e.r.one(dv)),pv(e,.435*t,.5,.5,.133,.73,.067,e.r.one(dv));for(let n of[.075,.92])e.box(t*.44,n,.545,.04,.04,.019,cv)}e.box(0,.5,.529,.11,1.03,.045,e.r.one(dv),0,.785)})},i)}function gv(e,t,n,r,i=1){let a=e.b;a.at(t,n,r,0,()=>{e.glow(e.zone===`mine`?1.91:e.zone===`snow`?1.12:.535),a.box(0,0,0,.29,.43,.29,0xffca53,0,0,0,255),a.box(0,.018,0,.302,.29,.302,0xffed94,0,0,0,255);for(let e of[-1,1]){a.box(0,e*.241,0,.405,.071,.405,3813160),a.box(0,e*.286,0,.353,.04,.353,9724218);for(let t of[-1,1])a.box(e*.166,0,t*.166,.044,.466,.044,3811868)}a.box(0,.333,0,.297,.073,.297,5454118),a.box(0,.406,0,.144,.097,.142,3616297),a.box(0,.484,0,.052,.177,.045,2959142)},i)}function _v(e,t,n,r=0,i=1,a=0){let o=e.b;o.at(t,a,n,r,()=>{pv(o,0,1.19,0,.204,2.4,.202,0x9a6337,5),o.box(0,.24,0,.28,.46,.28,6767141);for(let e of[.46,1.89,2.33])o.box(0,e,0,.24,.082,.241,cv);pv(o,.286,2.18,0,1.09,.164,.247,9721642),o.box(.74,2.18,0,.092,.183,.265,cv),o.box(.168,1.943,0,.109,.523,.107,7487777,0,-.81),o.box(.596,2.015,0,.048,.329,.057,3748150),gv(e,.596,1.568,0,1.04),o.box(0,2.123,.133,.058,.053,.04,3748913)},i),e.ao.stamp(t,n,.49*i,.45)}function vv(e,t,n,r,i=1,a=0){let o=e.b,s=n[0]-t[0],c=n[1]-t[1],l=-Math.atan2(c,s),u=Math.hypot(s,c)/r;for(let n=0;n<=r;n++){let d=t[0]+n*s/r,f=t[1]+n*c/r;e.ao.stamp(d,f,.42,.45),o.at(d,a,f,l,()=>{let e=o.r.between(1.05,1.23);pv(o,0,e*.5,0,.21,e,.228,o.r.one(uv),4),o.box(0,e-.021,0,.219,.058,.239,o.r.one(dv)),o.box(.043,e+.013,.018,.053,.015,.168,0xa56a37);for(let e of[.32,.81])n!==r&&(pv(o,u*.5/i,e,-.042,u/i,.17,.129,o.r.one(dv)),o.box(u*.36/i,e+.08,-.041,u*.67/i,.026,.11,0xd39852)),o.box(0,e,.121,.046,.048,.02,cv)},i,o.r.between(-.035,.035))}}function yv(e,t,n,r,i,a=!1){e.at(t,n,r,0,()=>{let t=a?cv:7618593;e.box(.021,0,0,.282,.242,.24,6441266),e.box(.16,0,0,.047,.142,.133,cv);for(let n=0;n<12;n++){let r=m1*n/12;e.box(0,Math.cos(r)*.424,Math.sin(r)*.424,.142,.118,.244,e.r.shade(t),0,0,r),e.box(0,Math.cos(r)*.483,Math.sin(r)*.483,.153,.045,.268,e.r.shade(cv),0,0,r),n%2==0&&e.box(0,0,0,.073,.839,.069,t,0,0,r)}},i*2)}function bv(e,t,n,r,i=!1,a=!1,o=0){let s=e.b;s.at(t,o,n,r,()=>{s.box(0,.529,0,1.24,.162,1.63,6371879);for(let e of[-1,1]){for(let t of[0,1,2]){let n=i?6506291:s.r.one(dv);s.box(e*(.578+t*.034),.708+t*.194,0,.105,.18,1.58,n,0,-.18*e),pv(s,0,.709+t*.194,e*.79,1.19+t*.069,.176,.107,n),s.box(e*(.632+t*.034),.705+t*.194,e*.816,.128,.203,.146,cv)}i||s.box(e*.483,.44,1.472,.082,.093,2.172,0xa46c39,0,0,.18);for(let t of[-1,1])(i||t===1)&&yv(s,e*.719,.452,i?t*.574:.026,i?.316:.447,i),s.box(e*.48,.862,t*.876,.109,.74,.075,i?cv:7816229)}if(i)for(let e=0;e<35;e++)s.box(s.r.between(-.41,.41),s.r.between(1.07,1.325),s.r.between(-.57,.57),.309,.27,.347,s.r.one([5789016,4078139,5458504,0xce7532]),s.r.angle(),.3,.12);else if(!a)for(let e=0;e<5;e++)fv(s,(e%3-1)*.433+(e>=3?.22:0),1.37+Math.floor(e/3)*.361,0,.216,1.97)}),e.ao.stamp(t,n,1.56,.45)}function xv(e,t,n){let r=(S1(t*1.6,n*1.25,109)-.5)*.51;if(e===`forest`)return 7.7+.35*n+.64*Math.cos(n*.75)-t+r;if(e===`river`){let e=-.39*n+.56*Math.sin(n*.61);return Math.abs(t-e)-4.5-1.09*Math.cos(n*.45)+r*1.16}return 45}function Sv(e,t,n){let r=(S1(t*1.21,n*1.09,45)-.5)*.75;if(e===`forest`){let e=Math.abs(t+n*.6+2.65*Math.cos(n*.37)+.15),i=n>1.3?7:Math.abs(n+1.49-.051*t);return Math.min(e-.86,t<-1.6?i-.64:5,Math.hypot((t+6)*.68,n+2.7)-1.73)+r}return e===`meadow`?Math.min(Math.abs(t-.42*n+5.25)-.9,Math.abs(n+.38*t-4.9)-.65)+r:e===`river`?Math.abs(t+n*.42+7.13)-.82+r:e===`snow`?Math.abs(t-n*.84+1.19)-.92+r:100}var Cv={forest:[6059051,9608770,0xcbbb55,0xb78a52,0xeccd8a],meadow:[7504171,0xabb031,0xd6c749,0xb87939,0xeac079],river:[6521646,0x98b538,0xbac748,0xd09d55,0xf2d88a],mine:[5391676,8414292,0xaf9270,9860963,6705476],snow:[9680091,0xd2e5f7,0xf5f9ff,0xa9b8cb,0xdad7e7]};function wv(e){let t=e.b,{zone:n}=e,r=Cv[n],i=t.r;for(let e=-56;e<=56;e++)for(let i=-38;i<=38;i++){let a=e*.651,o=i*.651;if(Math.abs(a)<15.8&&o>-16.8&&o<14.56)continue;let s=xv(n,a,o)<.06,c=S1(a*.71,o*.71,48);t.tile(a,s?-.76:-.036,o,.663,.663,s?3432808:y1(b1(r[0],r[1],c),.641+X(e,i)*.15))}let a=.143,o=Math.cos(.517),s=Math.sin(.517);t.at(0,0,0,.517,()=>{for(let e=-175;e<=175;e++)for(let c=-150;c<=150;c++){let l=e*a,u=c*a,d=l*o+u*s,f=-l*s+u*o;if(d<-16.3||d>16.3||f<-17.5||f>15)continue;let p=xv(n,d,f),m=S1(d*.55,f*.55),h=S1(d*.24,f*.24,74),g=X(e,c,7),_=X(e>>1,c>>1,103),v=m*.58+h*.45+(_-.5)*.22,y=v<.48?b1(r[0],r[1],v*2.08):b1(r[1],r[2],Y(v*2-1)),b=Sv(n,d,f),x=Math.min(b,p-.48),S=b1(r[3],r[4],Y(_*.34+m*.52+g*.16)),C=_1(-.34,.4,x+(g-.5)*.33);if(y=b1(S,y,C),n===`meadow`&&Math.max(Math.abs(d*.893-f*.45),Math.abs(f*.893+d*.45))+g*.17<2.6&&(y=b1(7422501,0xb86c32,g*.4+(Math.cos(22*l)*.5+.5)*.48)),p<.04)y=b1(5539713,0xdfb767,_1(-1.6,.07,p)*(.8+.2*g)),t.tile(l,-.75-.018*g,u,a*1.06,a*1.06,y1(y,.82+.33*g)),p>-.26&&t.box(l,-.167,u,a,.225,a,0x9a7744);else if(y=y1(y,.928+g*.143),x<.1&&g<.26&&(y=y1(y,.91+_*.18)),n===`mine`&&_<.08&&(y=b1(y,8814910,g*.43)),t.tile(l,0,u,a*1.004,a*1.004,y),p<.37&&t.box(l,-.12,u,a,.24,a,0xaa7937),i.chance(x>0?.127:.184)){let e=i.between(.025,.109);t.box(l,.007,u,e,i.between(.019,.046),e*i.between(.47,1.81),i.shade(y,.76,1.22))}}})}function Tv(e){let t=e.b,n=t.r,r=e.zone;if(r!==`mine`&&r!==`snow`){for(let e=0;e<3e3;e++){let i=n.between(-12,12),a=n.between(-13.1,8.35);if(xv(r,i,a)<0||Sv(r,i,a)<-.08||Math.hypot(i,a)<1.07||r===`meadow`&&Math.hypot(i,a)<3.17)continue;let o=S1(i*.79,a*.83,24);if(!(o<.35)){if(e<1550)av(t,i,0,a,n.between(.058,.17)*(o+.22)*1.32,n.one([9283113,9680429,0xc3ca41,6586149,8956467,0x9aab27]),n.int(2,5));else{let e=n.one([0xeee248,0xefbf21,0xedd73f,0xede36c,0xf1df58,0xffeca1,0xacc431]);for(let r=0;r<n.int(2,5);r++){let r=n.between(.025,.07);t.box(i+n.between(-.13,.13),.04,a+n.between(-.16,.16),r,.04,r,e,.5)}}}}for(let t=0;t<134;t++){let t=n.between(-12,12),i=n.between(-11,7.8);Sv(r,t,i)<-.12||xv(r,t,i)<.06||Math.hypot(t,i)<(r===`meadow`?3.74:2.84)||Ev(e,t,i,n.one(rv),n.int(2,7))}}}function Ev(e,t,n,r=0xfff9da,i=4){let a=e.b;for(let e=0;e<i;e++){let e=a.r.between(.19,.39),i=t+a.r.between(-.33,.33),o=n+a.r.between(-.33,.33);iv(a,i,0,o,e,r),av(a,i,0,o,e*.66,a.r.one([6325545,8231457,9678639]),3)}e.ao.stamp(t,n,.6,.18)}function ey(e,t,n,r=.74,i=5,a=!0){let o=e.b;tv(o,t,n,r,a,e.ao);for(let s=0;s<i;s++){let i=o.r.angle(),s=o.r.between(.6,1.28)*r;tv(o,t+Math.cos(i)*s,n+Math.sin(i)*s,o.r.between(.09,.46)*r,a,e.ao)}}var ty=`varying vec3 wp;
  void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,ny=`
  varying vec3 wp;
  uniform float t, brook;
  uniform vec4 rings[6];
  float h(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.1029,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    vec2 u=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+1.),u.x),u.y);
  }
  void main(){
    vec2 v=wp.xz;
    vec2 p=floor(v*18.)/18.;
    // Above the pool, water runs over a curved weir. Quantise its surface in the direction of the flow.
    if(wp.y>-.052){
      float drop=smoothstep(.03,1.14,1.073-wp.y);
      float rim=1.-smoothstep(-6.14,-5.27,p.y);
      float x=floor(p.x*19.+.71*drop+.6*sin(wp.y*2.7+t*.932))/19.;
      float travel=floor((p.y-wp.y*.81)*21.)/21.;
      float column=noise(vec2(7.41*x,1.25));
      float streak=noise(vec2(13.13*x,1.56*travel-t*2.35));
      float fast=noise(vec2(8.7*x,4.52*travel-7.9*t));
      float churn=.41*fast+.38*streak+.21*column;
      float crest=1.-smoothstep(.0,.11,abs(wp.y-.937));
      float along=noise(vec2(1.75*x,travel*.96-t*.63));
      vec3 stream=mix(vec3(.073,.272,.314),vec3(.38,.696,.706),.38*column+.47*streak+.15*fast);
      stream+=vec3(.067,.098,.105)*along;
      float froth=mix(.823,.604,crest*.57+drop*.43);
      float white=smoothstep(froth,froth+.124,churn+.082*drop);
      stream=mix(stream,vec3(.89,.99,.973),white*.96);
      stream+=vec3(.24,.26,.23)*crest*streak;
      stream=mix(stream,vec3(.878,.93,.876),smoothstep(.85,1.,drop)*(.157+.76*fast));
      vec2 rip=vec2(p.x*.9,p.y*1.72);
      float r1=noise(rip*3.1+vec2(t*.31,-t*.77));
      float r2=noise(rip*6.2+vec2(-t*.26,-t*.96));
      vec3 upper=mix(vec3(.053,.277,.315),vec3(.319,.663,.699),.48*r1+.21*r2);
      upper+=vec3(.67,.78,.79)*smoothstep(.732,.966,r1*.53+r2*.47);
      float edge=1.-smoothstep(1.315,3.546,abs(x-2.45));
      float upstream=smoothstep(.953,1.06,wp.y);
      gl_FragColor=vec4(mix(stream,upper,upstream*rim)*(.64+.36*edge),1.);
      return;
    }
    float bank=mix(abs(v.x+.39*v.y-.56*sin(v.y*.61))-4.5-1.09*cos(v.y*.45),7.7+.35*v.y+.64*cos(v.y*.75)-v.x,brook);
    float shallow=smoothstep(-3.,.1,bank+noise(p*2.7)*.4);
    vec2 q=vec2(p.x*.9,p.y*1.72);
    float w=noise(q*3.1+vec2(t*.31,-t*.77));
    float surf=noise(q*6.2+vec2(-t*.26,-t*.96));
    float sun=noise(q*.54+vec2(t*.06,-t*.094));
    vec3 water=mix(vec3(.037,.205,.251),vec3(.223,.585,.626),.42*sun+.22*surf+.235*w+shallow*.45);
    float bed=h(floor(vec2(p.x+p.y*.47,p.y-p.x*.47)*6.));
    water+=vec3(.071,.113,.087)*(bed-.46);
    water=mix(water,vec3(.75,.778,.479),shallow*.59*(.43+.44*bed));
    float ripple=smoothstep(.71,.95,.56*w+.44*surf);
    float froth=smoothstep(.748,.977,shallow)*smoothstep(.59,.87,surf);
    water+=vec3(.49,.69,.76)*(ripple*.82+froth*.76);
    water+=vec3(.12,.22,.23)*(1.-smoothstep(.0,.09,abs(.43*w+.57*surf-.57)))*.34;
    for(int i=0;i<6;i++){
      vec4 r=rings[i];
      float dist=length(p-r.xy);
      float crest=1.-smoothstep(.012,.06,abs(dist-r.z));
      water+=vec3(.66,.91,.94)*crest*r.w;
    }
    water+=vec3(.78,.97,1.)*smoothstep(.824,.936,.43*surf+.36*w+.21*sun);
    if(brook<.5){
      float ledge=p.y+5.191-.192*sin(2.7*p.x)+.052*sin(5.2*p.x);
      float falls=(1.-smoothstep(.22,.86,abs(ledge-.11+surf*.16)))*(1.-smoothstep(2.13,2.655,abs(p.x-2.45)));
      float billow=noise(p*vec2(6.11,4.63)-vec2(.21,1.13)*t);
      water=mix(water,vec3(.93,.985,.953),falls*clamp((billow*.52+surf*.48-.21)*1.84,.09,.96));
      float arc=1.-smoothstep(.061,.34,abs(abs(ledge)-.35-.57*fract(t*.53)));
      water+=vec3(.365,.43,.39)*arc*(1.-smoothstep(1.96,2.455,abs(p.x-2.45)))*surf*(1.-fract(t*.53));
    }
    water*=1.-.24*smoothstep(3.,10.,abs(p.x));
    gl_FragColor=vec4(water,.613-.141*shallow+.283*(1.-brook)*smoothstep(4.5,5.14,-p.y));
  }`;function ry(e){let t=[],n=[];for(let r=0;r<=120;r++){let i=r*.5-30,a=-.39*i+.56*Math.sin(i*.61),o=4.5+1.09*Math.cos(i*.45)+.445,s=e?7.7+.35*i+.64*Math.cos(i*.75)-.45:a-o,c=e?38:a+o;if(t.push(s,0,i,c,0,i),r>0){let e=r*2;n.push(e-2,e,e-1,e-1,e,e+1)}}let r=new Cs;return r.setAttribute(`position`,new ls(t,3)),r.setIndex(n),r}var iy=class{lineEnd=new U;linePoints=new os(new Float32Array(33),3).setUsage(ir);line=new Tl(new Cs().setAttribute(`position`,this.linePoints),new _l({color:0xffecd4,opacity:.79,transparent:!0,depthWrite:!1}));cycles=Array.from({length:6},()=>new li(0,0,0,0));next=2;mat=new xu({vertexShader:ty,fragmentShader:ny,transparent:!0,depthWrite:!1,uniforms:{t:{value:0},brook:{value:0},rings:{value:this.cycles}}});chute=new Ec(function(){let e=new Cs,t=[],n=[],r=[[-23,1.067],[-7.16,1.067],[-6.33,1.067],[-6.02,1.059],[-5.889,1.033],[-5.786,.977],[-5.673,.864],[-5.591,.727],[-5.539,.576],[-5.476,.382],[-5.419,.216],[-5.323,.117],[-5.212,-.113]];for(let e=0;e<=86;e++){let i=-1.074+e/86*6.94,a=Math.sin(i*2.7)*.192-.052*Math.sin(5.2*i)+X(e,10)*.128;for(let o=0;o<r.length;o++){let[s,c]=r[o];if(t.push(i,c+X(e,90)*.019,s+(o>0?a:0)),e===86||o===r.length-1)continue;let l=e*r.length+o,u=l+r.length;n.push(l,l+1,u,u,l+1,u+1)}}return e.setAttribute(`position`,new ls(t,3)),e.setIndex(n),e.computeVertexNormals(),e}(),new xu({vertexShader:ty,fragmentShader:ny,uniforms:this.mat.uniforms}));brookMat=new xu({vertexShader:ty,fragmentShader:`
  varying vec3 wp;
  uniform float t;
  uniform sampler2D speck;
  void main(){
    vec2 p=floor(wp.xz*17.)/17.;
    float d=p.x-7.7-.35*p.y-.64*cos(p.y*.75);
    vec2 coords=p*vec2(.015,.028);
    float a=texture2D(speck,coords+vec2(.0016,-.004)*t).r;
    float b=texture2D(speck,coords*2.23+vec2(-.002,-.006)*t).r;
    float c=texture2D(speck,coords*.27+vec2(-.0004,-.0007)*t).r;
    float w=.56*a+.44*b;
    float shallows=1.-smoothstep(.0,2.4,d+.38*b);
    vec3 col=mix(vec3(.03,.24,.304),vec3(.236,.624,.694),.21*c+.44*w);
    col=mix(col,vec3(.45,.659,.585),shallows*(.37+.24*b));
    col+=vec3(.64,.82,.824)*smoothstep(.729,.94,w);
    col+=vec3(.074,.131,.15)*(1.-smoothstep(.0,.08,abs(w-.556)));
    gl_FragColor=vec4(col,.653-.095*shallows);
  }`,transparent:!0,depthWrite:!1,uniforms:{t:this.mat.uniforms.t,speck:{value:function(){let e=new Uint8Array(36864);for(let t=0;t<e.length;t++)e[t]=Math.round(255*X(t%192,Math.floor(t/192),321));let t=new tl(e,192,192,ot);return t.wrapS=t.wrapT=se,t.minFilter=t.magFilter=fe,t.needsUpdate=!0,t}()}}});brook=ry(!0);channel=ry(!1);mesh=new Ec(this.brook,this.mat);constructor(e){this.line.frustumCulled=!1,this.line.renderOrder=2,this.mesh.position.y=-.068,this.mesh.renderOrder=1,e.add(this.mesh,this.chute,this.line)}show(e){this.line.visible=e.zone===`river`,this.chute.visible=e.zone===`river`,this.mesh.geometry=this.chute.visible?this.channel:this.brook,this.mesh.material=this.chute.visible?this.mat:this.brookMat,this.mesh.visible=e.zone===`river`||e.zone===`forest`,this.mat.uniforms.brook.value=+(e.zone===`forest`),this.cycles.forEach(e=>e.setScalar(0))}cast(e,t,n){let r=this.lineEnd.set(-.101,.79,.041);r.multiply(e.scale).applyQuaternion(e.quaternion).add(e.position);let i=.139*Math.max(0,1-t);for(let e=0;e<11;e++){let t=e*.1,a=1-t,o=i*4*t*a;this.linePoints.setXYZ(e,-.81*a+r.x*t+.18*o*Math.sin(n*3.1),2.101*a+r.y*t-o,-1.367*a+r.z*t)}this.linePoints.needsUpdate=!0}ripple(e,t){this.cycles[this.next].set(e,t,.075,.94),this.next=2+(this.next-1)%4}tick(e,t){if(this.mesh.visible){this.mat.uniforms.t.value=e;for(let t=0;t<2;t++){let n=(e*.43+t*.5)%1,r=this.mat.uniforms.brook.value?9.12:0;this.cycles[t].set(r,r?-5.7:0,.51+1.79*n,Math.sin(p1*n)*.52)}for(let e=2;e<6;e++){let n=this.cycles[e];n.z+=t*1.7,n.w=Math.max(0,n.w-t*.72)}}}};function ay(e,t,n,r=.9){let i=e.r;for(let a=0;a<19;a++){let o=t+i.between(-.19,.22),s=n+i.between(-.24,.23),c=r*i.between(.49,1.17),l=i.between(-.31,.31);e.at(o,-.133,s,i.angle(),()=>{let t=i.one([6454050,4481318,9612578,8228644]);e.box(0,c*.341,0,.043,c*.75,.052,t,0,l,0,62.31),e.box(-Math.sin(l)*c*.63,c*.685,0,.047,c*.4,.043,i.shade(t),0,l*1.45,0,73.47),a<6&&e.box(-Math.sin(l)*c*.91,c*.872,0,.084,.307,.083,i.one([9323806,1202e4,0xc17e33]),0,l*1.45,0,79.98)})}}function oy(e,t,n,r=.38,i=!1){let a=e.r.one([0x98b73a,8626235,6847787,6125603]);e.at(t,-.036,n,e.r.angle(),()=>{e.box(0,0,0,.69,.08,.92,a),e.box(0,.01,0,.94,.06,.65,a),e.box(0,.015,0,.51,.053,1.01,a),e.box(.202,.058,.215,.149,.023,.47,2516824,.67),i&&sy(e,0,.04,0,1.25,!1)},r)}function sy(e,t,n,r,i,a){e.at(t,n,r,0,()=>{for(let t=0;t<8;t++){let n=t/8*m1;e.box(Math.sin(n)*.188,.07,Math.cos(n)*.188,.167,.101,.337,a?0xfa6da4:0xfdf6e0,n,0,-.48),e.box(Math.sin(n)*.115,.144,Math.cos(n)*.115,.102,.107,.232,a?0xffbbd0:0xfffff8,n,0,-.89)}e.box(0,.164,0,.175,.113,.17,0xffcb22,.23)},i)}function cy(e,t,n,r=1,i=.35){e.box(0,r*.4,0,i,r*.79,i,t,.12),e.box(0,r*.44,0,i*.9,r*.82,i*.91,t,.89);for(let a=0;a<4;a++){let o=i*(1-a*.177);e.box(0,r*(.8+.053*a),0,o,r*.067,o,a<3?t:n,.33)}e.box(-i*.269,r*.59,i*.506,i*.125,r*.41,i*.077,n,.12),e.box(-i*.254,r*.815,i*.43,i*.107,r*.07,i*.096,n,.21)}function ly(e,t,n){e.box(.017,0,0,.593,.276,.181,t),e.box(.027,.051,0,.359,.278,.154,t),e.box(.05,.009,0,.413,.18,.226,9159886),e.box(.016,-.11,0,.423,.081,.162,0xe5eddd),e.box(-.09,.205,0,.193,.094,.069,n,0,.33),e.box(-.322,.003,0,.153,.132,.107,t);for(let t of[-1,1])e.box(-.436,t*.081,0,.228,.106,.08,n,0,-.55*t),e.box(.105,.001,t*.126,.122,.098,.056,n,0,.26),e.box(.208,.068,t*.114,.095,.086,.055,0xfef5d6),e.box(.216,.076,t*.138,.048,.048,.028,1057583)}var uy=new xu({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){float a=max(1.-length(v-.5)*2.,0.);gl_FragColor=vec4(.051,.038,.019,a*a*.84);}`}),dy=new fu(1,1);function fy(){let e=new Ec(dy,uy);return e.rotation.x=-p1/2,e}var py=class{rig;onPickup;all=[];geo=new Map;r=new C1(1003);constructor(e,t){this.rig=e,this.onPickup=t}get pending(){return this.all.map(e=>e.drop)}launch(e,t,n,r,i=!1,a=!1){let o=this.r,s=this.rig,c=new U(...t),l=[];for(let t of n){let n=t.id===p[e][0]&&a?Math.min(t.count,4):1;for(let e=0;e<n;e++)l.push({id:t.id,count:Math.floor(t.count/n)+ +(e<t.count%n)})}let u=o.angle();l.forEach((t,n)=>{let a=this.geo.get(t.id);a||(a=function(e){let t=new S0(521,512);switch(e){case`wood`:fv(t,0,0,0,.147,.74);for(let e=0;e<5;e++){let n=e/5*m1;t.box(Math.sin(n)*.151,Math.cos(n)*.151,t.r.between(-.15,.18),.041,.033,.315,t.r.one([7419417,9652770,0xbb6d30]),0,-n)}break;case`mushroom`:ov(t,0,-.19,0,1.56,!0);break;case`wheat`:case`flax`:case`reed`:for(let n=0;n<10;n++){let r=m1*n/10;t.at(Math.sin(r)*.071,Math.cos(r)*.081,0,0,()=>{t.box(0,0,0,.063,.06,t.r.between(.595,.82),e===`wheat`?0xe5aa28:9544759),t.box(0,0,.341,.074,.076,.25,e===`wheat`?t.r.one([0xffdb64,0xffcb37,0xfede77]):e===`reed`?9914649:6458367)},1,.03,t.r.between(-.23,.23))}t.box(0,0,-.029,.251,.26,.107,0x9d5423),t.box(0,0,-.029,.26,.26,.043,7680288);break;case`stone`:case`ore`:case`silver`:t.box(0,0,0,.43,.392,.412,8682358,.63,.24,.21);for(let n=0;n<9;n++){let r=n*.738,i=n%2==0;t.box(Math.sin(r)*.18,t.r.between(-.1,.14),Math.cos(r)*.18,.198,.21,.23,e===`stone`||i?t.r.one([9932679,0xb0a9a4,7759713]):e===`ore`?0xff973f:0xf0f0ee,.67,t.r.angle(),.33)}break;case`berry`:for(let e=0;e<8;e++){let n=e*p1/4;t.box(Math.sin(n)*.126,Math.cos(n)*.126,e%2*.132,.195,.181,.196,t.r.one([0xbe1234,0xf53644,0xc71826]),n)}t.box(-.087,.216,0,.31,.09,.158,8627484,.51,-.47);break;case`fish`:ly(t,3767215,0xe58839);break;case`ice`:t.at(0,-.28,0,.17,()=>cy(t,5623022,0xd4fcff,.67,.294));break;case`clover`:for(let e=0;e<4;e++){let n=e*p1*.5;t.box(Math.sin(n)*.159,.04,Math.cos(n)*.159,.23,.112,.23,9163300,n+.78)}break;case`lotus`:case`frost`:sy(t,0,-.077,0,.99,e===`lotus`);break;case`honey`:t.box(0,-.036,0,.39,.383,.38,0xc87528,.7),t.box(0,.154,0,.34,.17,.34,0xffbd30),t.box(0,.233,0,.384,.095,.389,0xffec94);break;default:{let n=e===`resin`?0xff8a0a:e===`ruby`?0xee142d:e===`amber`?0xffaf08:e===`opal`?0xc887ed:0xfffaeb;for(let e=0;e<3;e++)t.box(0,0,0,.316,.375,.31,n,e*.6,.81*e,.3,195);t.box(-.077,.16,.087,.089,.056,.073,0xfffcd3,0,.44,0,255)}}return t.finish()}(t.id),this.geo.set(t.id,a));let d=new Ec(a,s.light.piece),f=fy();d.position.copy(c),s.scene.add(d,f);let m=t.id===p[e][2]||t.id===p[e][3],h=u+m1*n/l.length+o.between(-.21,.21),g=this.landing(e,c,h,i),_=o.sign()*o.between(.65,1.33);this.all.push({mesh:d,shade:f,drop:t,rare:m,life:0,start:c.clone(),dest:g,spin:o.between(3,8)*o.sign(),angle:_,h:o.between(.81,1.76),duration:s.motion?o.between(.42,.64):.22,auto:r/1e3+o.between(.02,.27),grab:-1,origin:new U,radius:m?1.27:1,screen:{x:0,y:0}})})}landing(e,t,n,r){let i=this.r,a=this.rig,o=a.width*.431/a.scale,s=new U,c=-1/0;for(let l=0;l<12;l++){let u=n+l*2.39996,d=e===`mine`||e===`snow`,f=e===`forest`,p=e===`meadow`,m=d?i.between(2.81,3.54):f?i.between(1.62,3.29):i.between(2.018,3.548),h=Math.cos(u)*m,g=Math.sin(u)*m;if(r&&(h=t.x+h*.51,g=t.z+g*.5),p){let e=3.092/Math.max(.83,Math.abs(h*.893-g*.45),Math.abs(g*.893+h*.45));h*=e,g*=e}else d||f?(g=Math.abs(g)*(d?.92:.731)+.12,d&&Math.abs(h)<2.57&&(g=Math.max(g,2.403)),f&&Math.abs(h)<1.17&&(g=Math.max(g,1.617))):g*=.74;h=Y(h,-o,o);let _=a.project(h,.18,g),v=-l*.003;d&&g<1.46&&Math.abs(h)<2.75&&(v-=5),p&&g<-.5&&Math.abs(h)<2.84&&(v-=2.2),Math.abs(h)<1.29&&(f||d)&&(v-=2.8),Math.abs(h)<1.71&&g>2.12&&(v-=1.9),r&&Math.abs(h-t.x)>.01&&(v+=.187),(_.y>a.height*.819||_.y<a.height*.13||_.x<32||_.x>a.width-32)&&(v-=4),g>.545&&g<2.1&&Math.abs(h)>2.72&&Math.abs(h)<3.81&&(v-=.23);for(let e of this.all){if(e.grab>=0)continue;let t=(h-e.dest.x)**2+(.71*(g-e.dest.z))**2;t<1.21&&(v-=2.21*(1-t/1.21))}if(v>c&&(c=v,s.set(h,e===`river`?.113:e===`mine`||e===`snow`?.244:.194,g)),v>-.001)break}return s}catchAt(e,t,n=!1){let r=!1;for(let i of this.all)i.grab>=0||!n&&i.life<.12||(n||Math.hypot(e-i.screen.x,t-i.screen.y)<Math.max(34,this.rig.scale*.54))&&(i.grab=0,i.origin.copy(i.mesh.position),r=!0);return r}flush(){for(let e of this.all)this.rig.scene.remove(e.mesh,e.shade),this.onPickup(e.drop,e.screen,e.rare);this.all.length=0}discard(){for(let e of this.all)this.rig.scene.remove(e.mesh,e.shade);this.all.length=0}update(e,t){let n=this.rig;for(let r=this.all.length-1;r>=0;r--){let i=this.all[r],a=i.mesh.position;i.life+=e;let o=1;if(i.life>i.auto&&i.grab<0&&(i.grab=0,i.origin.copy(a)),i.grab>=0){i.grab+=e;let s=Y(i.grab/(n.motion?.31:.1)),c=n.toWorld(t,7.5);if(a.lerpVectors(i.origin,c,s*s),a.z+=n.motion?Math.sin(s*p1)*2.34:0,a.y+=n.motion?Math.sin(s*p1)*3.24:0,o=1-s**2,n.motion&&(i.mesh.rotation.y+=e*8),s>=1){n.scene.remove(i.mesh,i.shade),this.all.splice(r,1),this.onPickup(i.drop,i.screen,i.rare);continue}}else{let e=Y(i.life/i.duration),t=i.life-i.duration;if(a.lerpVectors(i.start,i.dest,e),a.y+=(n.motion?1:.21)*4*e*(1-e)*i.h,t>0){a.y+=Math.abs(Math.sin(t*15))*Math.exp(-t*7)*(n.motion?.54:0)+.057,a.y+=n.motion?Math.sin(t*4)*.035:0;let e=n.motion?.105*(1-Math.exp(-t*13)):0;a.z+=e*.683,a.x+=Math.sign(a.x)*e}o=Y(e*4,.14,1)*(1+Math.sin(e*p1)*.21),i.mesh.rotation.set(.091+(n.motion?(1-e)*i.spin:0),i.angle+(n.motion?(1-e)*i.spin*.77:0),.1+(n.motion?(1-e)*i.spin*.58:0)),i.screen=n.project(a.x,a.y,a.z)}i.mesh.scale.setScalar(o*i.radius*Y(69/n.scale,.92,1.78)),i.shade.position.set(a.x,.057,a.z),i.shade.scale.set(1.56,.86,1).multiplyScalar(o*Y(1.36-a.y*.46,.3,1.2));let s=n.weather.dots;if(i.rare&&s.add(a.x,a.y+.13,a.z+.22,1.81,0xffce34,.61*o),i.grab>=0||i.rare||i.life>i.duration+.07){let e=(1+Math.sin(i.life*7+i.dest.x*3))*.5;s.add(a.x+.246,a.y+.23,a.z+.149,i.rare?.58:.311,0xffeb89,o*e,!0),s.add(a.x-.225,a.y+.092,a.z+.122,.31,0xffffea,o*(1-e),!0)}}}},my=[9339776,7753801,4347e3,7619414],hy=[0xd9894c,0xf1933b,2342878,0xff3d48];function gy(e,t,n,r,i,a=!1,o=0){let s=e.b,c=s.r,l=a?c.one([8951999,8225959,6651301]):c.one([8414292,7364706,6772826,7759196,6837847]),u=new C0(r/9,3.52*r,i*1.3,3.6*r),d=c.between(-.18,.18),f=c.int(1,1111);u.lobe(0,i*.41,0,r,i*.78,r,(e,t,n,o,s,c,u)=>{let p=X(s>>1,c>>2,u>>1),m=X(s,c,u),h=X(s>>2,f,u>>2),g=X(s,u,f),_=i*(.79+d*e/r+.087*h+.046*g+.044*p);return t>_||t<-.15||o>.893+.14*p+.127*h+.104*m?0:a&&t>_-.17-r*.026?y1(0xe4f6ff,.83+m*.245):p>.699&&h>.5&&g>.65&&t<i*.451?y1(a?0xd4eafa:8746035,.86+m*.24):y1(l,.64+p*.193+h*.189+m*.176+t/i*.082)},0,1.32),s.at(t,o,n,c.between(-.84,.77),()=>s.voxels(u)),e.ao.stamp(t,n,r*1.581,.71)}var _y=[[2976426,3785453,0xa9faff,0xd4fcff],[5926058,9613267,0xe5f4ff,0xfffffd],[5063326,0x9e62d7,0xf2abff,0xe7d6fe],[3963021,3722687,0xaca8ff,0xe6fcff]];function vy(e,t,n,r){let i=e.r,a=_y[t],o=Math.max(9,Math.ceil(n/.088)),s=i.int(1,113);for(let t=0;t<o;t++){let i=t/o,c=r*(i<.8?.94+.05*i:Y((1-i)*5,.064,1)),l=X(s,t,32),u=b1(a[0],a[1],Y(.238+i*.88)),d=b1(a[1],a[2],.371+i*.59),f=n*(t+.5)/o,p=n/o;e.box(0,f,0,c,p+.002,c,y1(u,.956+.092*l)),e.box(0,f,0,c*.935,p+.002,c*.935,y1(d,.88+.12*l),p1/4,0,0,202),i>.39&&e.box(-c*.46,f,c*.507,c*.074,p,.035,a[3],0,0,0,255),l>.83&&e.box(c*.065,f,c*.51,c*.539,p,.03,y1(a[2],.916)),i>.73&&e.box(0,f,c*.512,c*.46,p,.033,b1(a[2],a[3],.612),p1/4,0,0,221)}}var yy=[[0xb88023,0xeeae31,0xffcb53,0xffda73],[0x9d6727,0xbe8f45,0xe9bf66,0xffea99],[0xa15821,0xc8441d,0xf16a2a,0xff9a35],[0xbe8424,0xe6a109,0xffc81d,0xfff794]];function by(e,t,n=!1){let r=e.r,i=yy[t],a=n?16:21;for(let o=0;o<a;o++)for(let s=0;s<a;s++){let c=(o-(a-1)*.5)*4.77/a+r.between(-.049,.049),l=(s-(a-1)*.5)*4.77/a+r.between(-.083,.083),u=x1(c,l,82),d=n?105:105+Math.floor((o/a*.75+(1-s/a)*.15+r.value()*.1)*64),f=(.923+u*.54+r.between(-.19,.17))*(t===1?1.27:1),p=r.between(-.21,.23);e.at(c,0,l,r.angle(),()=>{for(let t=0;t<(n?1:3);t++){let a=t*.174+p,o=r.between(-.059,.083),s=r.between(-.069,.051);e.box(o,f*.42,s,.048,f*.88,.051,r.shade(i[0],.87,1.34),0,t===0?p:a,0,d);for(let t=0;t<(n?1:2);t++){let n=t?1:-1;e.box(o+.11*n-a*.41,f*(.346+t*.16),s,.064,f*.43,.061,r.shade(i[1],.81,1.18),0,-n*.56+a,0,d)}}let t=b1(i[2],i[3],r.value());for(let n=0;n<5;n++){let a=.098-n*.006,o=n%2==0?1:-1,s=n*.068;e.box(-p*(f*.841+s)+o*(n===4?0:.043),f*.825+s,.017*o,a,.143-n*.009,.091,n===4?i[3]:r.shade(t,.86,1.08),.43,p-o*.33,0,d)}e.box(-p*(f*.821+.325),f*.825+.348,0,.027,.175,.038,i[3],0,p,0,d)})}}function xy(e,t,n,r,i,a=0){e.at(t,a,n,r,()=>{for(let t=0;t<8;t++){let n=t/8*m1;e.box(0,.67,0,1.21,.78,1.55,e.r.shade(0xe3aa42),0,n);for(let t of[-1,1])e.box(Math.sin(n)*.69,.67+Math.cos(n)*.69,.511*t,.55,.067,.083,9524521,0,-n)}for(let t=0;t<78;t++){let n=t/78,r=t*.64,i=.655*n;e.box(Math.sin(r)*i,.672+Math.cos(r)*i,.78,.099,.098,.03,t%3==0?0xab6d25:0xd2912d,0,-r)}},i)}function Sy(e,t,n,r){e.at(t,0,n,e.r.between(-.39,.38),()=>{e.box(0,r*.48,0,.061,r,.062,7639077);for(let t of[-1,1])e.box(t*.116,r*(.47+.107*t),0,.368,.096,.166,7903020,0,t*.63);e.at(0,r,0,0,()=>{for(let t=0;t<10;t++){let n=t/10*m1;e.box(Math.sin(n)*.172,Math.cos(n)*.172,0,.095,.152,.073,e.r.one([0xffcf1a,0xffb20a,0xffd631]),0,-n,0,93)}e.box(0,0,0,.245,.245,.104,7879699,0,.07,0,93),e.box(0,0,.058,.191,.188,.021,5846036,0,.664,0,93)},1,0,-.42)})}var Cy={forest:[0xf2bc60,0xe29d4c,8670246,0xcd7d36,0xffdb94,0x9a5c2a],mine:[9538175,6972769,0xaaa79d,0xc78a58,0xffd686],meadow:[0xfec538,0xce7d21,0xffed92,0xffcd3f],river:[5560282,0xa5ecf1,0xbce7ff,0xe6fcff],snow:[9493743,0xecdfff,0xc1b2f3,0xf4ffff]},wy=[0xc0c336,8892463,0xe2bb29,0xeff563],Ty=e=>new K().setRGB((e>>16)/255,(e>>8&255)/255,(e&255)/255),Ey=class{p=new Float32Array(1536);c=new Float32Array(2048);s=new Float32Array(512);g=new Cs;pointCloud=new au(this.g,new xu({vertexShader:`
      attribute float size; attribute vec4 c;
      varying vec4 vColor;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z-=.006;
        gl_PointSize=max(.1,size);
        vColor=c;
      }`,fragmentShader:`
      varying vec4 vColor;
      void main(){
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float r=length(uv);
        float glimmer=max(0.,1.-r);
        float crosshair=pow(max(0.,1.-min(uv.x,uv.y)*11.),3.)*glimmer;
        float a=vColor.a;
        float strength=glimmer*glimmer*(a>1.?.43:.87)+pow(glimmer,8.)+
          (a>1.?crosshair:0.);
        gl_FragColor=vec4(vColor.rgb,strength*(a>1.?a-1.:a));
      }`,blending:2,depthWrite:!1,transparent:!0}));cursor=0;scale=1;constructor(e){this.g.setAttribute(`position`,new os(this.p,3).setUsage(ir)),this.g.setAttribute(`c`,new os(this.c,4).setUsage(ir)),this.g.setAttribute(`size`,new os(this.s,1).setUsage(ir)),this.pointCloud.frustumCulled=!1,this.pointCloud.renderOrder=12,e.add(this.pointCloud)}begin(e){this.scale=e,this.cursor=0}add(e,t,n,r,i,a,o=!1){if(a<.003||this.cursor>=512)return;let s=this.cursor++;this.p[s*3]=e,this.p[s*3+1]=t,this.p[s*3+2]=n,this.s[s]=r*this.scale,this.c[s*4]=(i>>16)/255,this.c[s*4+1]=(i>>8&255)/255,this.c[s*4+2]=(i&255)/255,this.c[s*4+3]=Math.min(1,a)+Number(o)}end(){for(let e of Object.values(this.g.attributes))e.needsUpdate=!0;this.g.setDrawRange(0,this.cursor)}},e2=class{scene;dots;chips=new ul(new du(1,1,1),new xu({vertexShader:`varying vec3 col;
      void main(){
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        col=instanceColor*(.78+dot(n,vec3(-.2,.26,.07)));
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`}),476);insects=[];parts=[];dummy=new ga;rnd=new C1(94022);specks=Array.from({length:170},()=>[this.rnd.between(-12,12),this.rnd.between(.06,6),this.rnd.between(-12,7),this.rnd.between(.5,1.2),this.rnd.angle()]);zone=`forest`;lamps=[];windTime=0;variant=0;constructor(e,t){this.scene=e,this.dots=new Ey(e),this.chips.setColorAt(0,new K(0xffffff)),this.chips.count=0,this.chips.frustumCulled=!1,this.chips.instanceMatrix.setUsage(ir),this.scene.add(this.chips);for(let e of[0xffac20,0xfff0a2,7196150,0xff8024,0xffe6bc]){let n=new S0(3,256);for(let t of[-1,1])n.box(t*.082,.026,0,.136,.022,.123,4994603,0,t*.55,0,192),n.box(t*.074,.034,0,.109,.024,.094,e,0,t*.55,0,200),n.box(t*.052,.018,.092,.073,.023,.081,e,0,t*.36,0,202),n.box(t*.115,.068,-.063,.045,.018,.043,0xffffcd,0,0,0,255);n.box(0,0,.04,.027,.039,.159,4728355);let r=new Ec(n.finish(),t.fx);this.scene.add(r),this.insects.push(r)}}set(e,t){this.zone=e,this.lamps=t,this.parts.length=0}tint(e){this.variant=e}burst(e,t,n,r,i=!1,a=!1){let o=this.rnd;for(let s=0;s<Math.floor(r*15);s++){let r=o.angle(),c=o.between(1.09,4.81),l=o.between(.39,.91),u=o.one(i?wy:Cy[this.zone]);this.parts.push({p:new U(e,t,n),v:new U(Math.sin(r)*c,o.between(1.1,4.7),Math.cos(r)*c),spin:o.between(-12,12),sz:o.between(.033,.098),life:l,left:l,kind:s%4==0||a&&s%3==0?2:0,color:u})}if(this.zone===`forest`&&!i)for(let e=0;e<7*r;e++){let e=o.angle(),t=o.between(.9,2.4),n=o.between(1.29,3.55);this.parts.push({p:new U(Math.sin(e)*t,o.between(3.43,5.75),Math.cos(e)*t),v:new U(.2*Math.sin(e),o.between(-1.85,-.92),o.between(-.29,.43)),spin:o.between(4,10),life:n,left:n,kind:1,sz:o.between(.074,.141),color:this.leafColor()})}this.parts.length>245&&this.parts.splice(0,this.parts.length-245)}golden(e,t,n){let r=this.rnd;for(let i=0;i<34;i++){let a=i/34*p1*2,o=r.between(2.41,6.54),s=r.between(.51,1.21);this.parts.push({p:new U(e,t,n),v:new U(Math.cos(a)*o,r.between(2.8,6.28),Math.sin(a)*o),spin:0,sz:r.between(.15,.43),life:s,left:s,kind:2,color:r.one([0xffae1b,0xffd132,0xffed94,0xfff0a3])})}this.parts.length>245&&this.parts.splice(0,this.parts.length-245)}leafColor(){return this.variant===0?this.rnd.one(wy):this.rnd.one([0xffc42f,0xff891b,this.variant===2?0xb42712:0xffdd3e])}update(e,t,n,r){this.windTime+=e*t;let i=this.windTime,a=this.dummy,o=this.zone,s=this.dots;s.begin(r);let c=0;for(let e of this.lamps){let[t,r,i]=e.p,a=(.88+.055*Math.sin(n*7+t)+.054*Math.sin(n*5+i))*(this.zone===`mine`?.71:this.zone===`snow`?.62:.395);s.add(t,r+.21,i+.28,2.24,e.color??0xffb629,a*.37),s.add(t,r+.21,i+.28,.88,0xffb533,a*.72)}for(let t=this.parts.length-1;t>=0;t--){let r=this.parts[t],i=r.p;if(r.left-=e,r.left<=0){this.parts[t]=this.parts[this.parts.length-1],this.parts.pop();continue}let o=Y(r.left*3.1);i.addScaledVector(r.v,e),r.kind===1?(i.x+=Math.cos(r.spin*n)*e*.76,i.z+=Math.sin(n*3+i.x)*e*.61):r.v.y-=12.5*e,i.y<.058&&(i.y=.058,r.v.multiplyScalar(.52),r.v.y=Math.abs(r.v.y)*.71,r.left=Math.min(r.left,.42)),r.kind===2?s.add(i.x,i.y,i.z,.41,r.color,o,!0):(a.position.copy(i),a.rotation.set(r.spin*r.left,n*3.8,r.spin*r.left*.7),a.scale.set(r.sz*o,r.sz*o*(r.kind===0?.8:.28),r.sz*o*(r.kind===0?1.88:1.26)),a.updateMatrix(),this.chips.setMatrixAt(c,a.matrix),this.chips.setColorAt(c++,Ty(r.color)))}for(let e=0;e<this.specks.length;e++){let[t,n,r,l,u]=this.specks[e],d=i*.51*l+u;if(o===`snow`){let o=8-(i*.84*l+n*1.74)%8;a.position.set(t+Math.sin(d+n),o,r+Math.cos(d+t)),a.rotation.set(d,2*u,d*1.6),a.scale.setScalar((.024+l*.02)*Math.min(o,1)),a.updateMatrix(),this.chips.setMatrixAt(c,a.matrix),this.chips.setColorAt(c++,Ty(0xfffdff)),e%6==0&&s.add(a.position.x,o,a.position.z,.32,0xc9eaff,.32)}else{let f=n*.86+.36*Math.sin(d*1.36),p=t+Math.sin(d)*.67,m=r+.53*Math.cos(d*1.41);if(o===`forest`&&e<21){let t=(u+i*.146*l)%1;a.position.set(p+Math.cos(i*1.94+r)*.42,5.65*(1-t),m),a.rotation.set(d*2.7,d,d*4.9),a.scale.set(.107,.037,.089).multiplyScalar(Math.sin(p1*t)),a.updateMatrix(),this.chips.setMatrixAt(c,a.matrix),this.chips.setColorAt(c++,Ty(wy[e%4]))}else if(o!==`mine`||e%2==0){let t=.43+.42*Math.cos(i*1.69*l+u),n=o===`mine`?0xffd586:e%3==0?0xffe145:0xfff0af;s.add(p,f,m,(e%7==0?.224:.095)*l,n,t),e%9==1&&s.add(p,f,m,.46,n,t*.21)}}}this.chips.count=c,this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0),this.insects.forEach((e,t)=>{if(e.visible=o!==`snow`&&o!==`mine`,!e.visible)return;let n=i*(.46+.085*t)+t*4.47,r=(t%2?1:-1)*(3.51+Math.sin(n)*1.31+t*.39),a=-1.63+Math.cos(.73*n)*3.11+Math.sin(n*1.56);e.position.set(r,1.19+Math.cos(n+1)*.86+.15*Math.sin(n*5),a),e.rotation.set(.52+Math.sin(n*.5)*.24,n*.78,Math.sin(n*2.2)*.34),e.scale.set(.58+Math.sin(i*18.7+t)*.44,1,.91)})}},t2={forest:[[-3.99,.16],[-3.16,-.95],[-4.71,-1.03],[-4.34,.83]],mine:[[-3.67,-.23],[-4.12,-.81],[-4.93,-1.13],[-5.36,-.17]],meadow:[[-4.71,.292],[-3.79,-.938],[-4.82,-.216],[-4.34,1.22]],river:[[0,0]],snow:[[-3.77,-.508],[-4.17,-1.824],[-4.95,-.743],[-3.71,.222]]},n2=class{body=new Ec;shade=fy();wake=new Ec(new pu(.963,1,44),new cc({color:0xb1ebe2,transparent:!0,opacity:.38,depthWrite:!1,side:2}));greeting=0;start=0;zone=`forest`;offset=0;facing=1;excitement=0;constructor(e,t){this.body.material=t.fx,this.wake.rotation.x=-Math.PI/2,e.add(this.body,this.shade,this.wake)}load(e,t){this.zone=e,this.start=t;let n=new S0(5524,256);(function(e,t){let n=0xffefca,r=0xfffdf1,i=0xf5a01d,a=[-1,1];function o(t,n,i,o=.065){for(let s of a)e.box(t,n,s*i,o,o*1.14,.039,2167843),e.box(t+.008,n+.017,s*(i+.023),o*.335,o*.325,.008,r)}if(t===`forest`){let t=0xc45219,r=9319959;for(let[t,n,i,a,o,s]of[[-.263,.187,.269,.18,.222,r],[-.373,.319,.242,.312,.291,0xc45c1a],[-.421,.494,.272,.24,.317,0xe47219],[-.396,.649,.31,.217,.275,0xf6851c],[-.32,.759,.292,.118,.218,0xff9832],[-.209,.713,.139,.166,.201,0xf78e28],[-.154,.66,.095,.114,.169,0xffbc60],[-.405,.787,.165,.074,.144,0xffb345]])e.box(t,n,0,i,a,o,s);for(let t of a)e.box(-.45,.54,t*.145,.111,.237,.044,0xef8124),e.box(-.403,.679,t*.142,.165,.111,.033,0xff9534);e.box(-.077,.226,0,.373,.344,.32,t),e.box(.013,.371,0,.291,.299,.319,0xe26113,0,-.17),e.box(.126,.314,0,.165,.304,.256,n,0,-.23),e.box(.116,.544,0,.349,.251,.348,0xe16a16),e.box(.098,.664,0,.26,.091,.293,0xef8124),e.box(.272,.509,0,.197,.129,.247,n),e.box(.363,.561,0,.082,.056,.082,2694694);for(let n of a)e.box(.057,.723,.112*n,.12,.17,.086,t,0,.16),e.box(.026,.827,.112*n,.091,.068,.064,r),e.box(.119,.731,.112*n,.041,.099,.063,0xffbe70),e.box(-.082,.182,.148*n,.222,.213,.148,0xe47118),e.box(.058,.071,.156*n,.237,.09,.116,9386008),e.box(.181,.354,.151*n,.2,.093,.083,t,0,.27),e.box(.286,.372,.087*n,.084,.085,.081,r);o(.211,.579,.173),e.box(.27,.382,0,.108,.163,.119,0xb77942,0,-.299),e.box(.247,.444,0,.135,.062,.141,6635808,0,-.299),e.box(.225,.494,0,.036,.056,.032,5716513)}else if(t===`mine`){let t=0xb3a99a,n=0xf5938c;e.box(-.097,.198,0,.483,.295,.332,9865344),e.box(-.152,.332,0,.294,.118,.261,t),e.box(-.004,.127,0,.378,.128,.346,0xe5ccab),e.box(.164,.276,0,.308,.231,.352,t),e.box(.284,.245,0,.19,.164,.251,0xd3c0ae),e.box(.368,.218,0,.116,.11,.159,0xffe6c6),e.box(.434,.236,0,.061,.061,.067,n);for(let r of a)e.box(.102,.407,.161*r,.115,.209,.198,9865344),e.box(.111,.501,.16*r,.091,.069,.123,t),e.box(.162,.44,.176*r,.036,.119,.133,0xef918a),e.box(.153,.067,.113*r,.156,.073,.092,n),e.box(-.162,.069,.147*r,.171,.072,.126,n),e.box(.36,.242,.154*r,.017,.017,.184,0xf5e4d7,r*.25);o(.253,.29,.173);for(let t=0;t<14;t++){let n=t/13;e.box(-.311-.283*Math.sin(n*2.15),.139-.094*Math.sin(n*2.728),-.236*n*n,.071-n*.026,.042-n*.015,.056,0xe29887)}}else if(t===`meadow`){for(let t of a)e.box(.046,.117,t*.114,.061,.201,.066,i),e.box(.102,.036,t*.114,.143,.044,.101,0xe58b21);e.box(-.025,.322,0,.498,.354,.38,n),e.box(-.121,.47,0,.342,.146,.304,0xfff2d5),e.box(-.291,.459,0,.194,.117,.26,0xead8b4,0,-.63),e.box(-.398,.517,0,.108,.133,.182,0xfff4db,0,-.63);for(let t of a)e.box(-.068,.357,t*.184,.324,.219,.119,0xe8c98e),e.box(-.055,.401,t*.212,.276,.163,.072,0xffebb2),e.box(-.082,.441,t*.183,.228,.11,.107,r);e.box(.192,.512,0,.221,.329,.301,r),e.box(.219,.631,0,.246,.227,.284,r),e.box(.371,.597,0,.137,.085,.115,i),e.box(.33,.502,0,.094,.143,.088,0xd53313);for(let t=0;t<3;t++)e.box(.137+.074*t,.759,0,.078,t===1?.176:.118,.108,0xe53e11);o(.267,.644,.146,.055)}else if(t===`river`){e.box(-.062,.129,0,.708,.241,.383,0xb8ab94),e.box(-.163,.23,0,.432,.151,.322,8806468),e.box(.177,.159,0,.25,.222,.395,8930599),e.box(.207,.314,0,.213,.112,.23,8205852),e.box(.216,.375,0,.221,.072,.235,n),e.box(.212,.461,0,.233,.148,.24,611654),e.box(.249,.548,0,.283,.226,.286,1276260),e.box(.246,.658,0,.19,.058,.222,2726008),e.box(.435,.513,0,.197,.073,.168,0xffbf22),e.box(.53,.493,0,.041,.052,.109,i),e.box(-.392,.227,0,.211,.123,.193,3746865,0,-.263),e.box(-.452,.271,0,.118,.068,.127,0xf8e8ce);for(let t of a)e.box(-.127,.211,t*.176,.441,.136,.103,0xd5d3b6),e.box(-.217,.27,t*.161,.183,.059,.127,3364508),e.box(-.206,.299,t*.162,.175,.038,.108,6776690);o(.299,.575,.145,.058)}else{let t=0xf4f8ff;e.box(-.11,.232,0,.493,.385,.407,0xd4e6f4),e.box(-.175,.408,0,.292,.132,.332,t),e.box(.105,.314,0,.277,.266,.333,t),e.box(.208,.465,0,.334,.296,.356,r),e.box(.346,.416,0,.179,.149,.245,0xf3eff1),e.box(.448,.438,0,.039,.046,.069,0xaf606b),e.box(-.396,.338,0,.15,.166,.198,r);for(let n of a)e.box(-.117,.181,n*.173,.241,.249,.14,t),e.box(-.046,.057,n*.17,.307,.106,.145,0xdce9f8),e.box(.215,.118,n*.099,.102,.164,.106,0xcbdcee),e.box(.253,.059,n*.095,.156,.093,.123,r),e.at(.139,.58,n*.106,0,()=>{e.box(0,.162,0,.112,.39,.09,t),e.box(.057,.172,0,.024,.262,.064,0xf3a4b0),e.box(0,.385,0,.089,.079,.084,5067105)},1,n===1?.641:.247,.077*n);o(.3,.491,.179,.066)}})(n,e),this.body.geometry.dispose(),this.body.geometry=n.finish(),this.wake.visible=e===`river`,this.greeting=this.excitement=0,this.offset=0,this.facing=1}get position(){return this.body.position}get lift(){return this.zone===`mine`?.211:.363}greet(){this.greeting=1.1}startled(){!this.greeting&&!this.excitement&&Math.random()<.287&&(this.excitement=.45)}update(e,t,n,r){let i=e-this.start,a=this.zone,o=this.body,s=n?Math.sin(i*4.76):0,c,l=.037,u,d=0,f=0,p=0;if(this.greeting=Math.max(0,this.greeting-t),this.excitement=Math.max(0,this.excitement-t),a===`river`){let e=i*.358+2.03,t=Math.min(1.235,r*.118);c=Math.min(2.58,r*.262)+t*Math.cos(e),u=-2.56+.657*Math.sin(e),d=Math.atan2(-.657*Math.cos(e),-t*Math.sin(e)),l=.054+s*.018,f=.028*Math.sin(i*2.68);let n=i*.822%1;this.wake.scale.setScalar(.446+n*.44),this.wake.material.opacity=.35*(1-n*n),this.wake.position.set(c-.12*Math.cos(d),.082,u+.12*Math.sin(d))}else{let e=a===`mine`,o=a===`meadow`,l=t2[a],m=e?4.95:o?6.2:5.7,h=Math.floor(i/m)%l.length,g=i%m,_=l[h],v=l[(h+1)%l.length],y=Y(1+(g-m)/(o?1.54:e?.659:1.034)),b=e?g1(y):Math.floor(y*3)/3+g1(y*3%1)/3,x=g1((12.28-r)/3.18);c=h1(_[0],v[0],b),c=h1(c,-Math.min(3.43,r*.376)+(c+4.32)*.287,x),u=h1(_[1],v[1],b)+x*(a===`snow`?.29:.088);let S=1-(y*3%1*2-1)**2;p=e?.028*Math.abs(Math.sin(y*19)):S*(o?.061:a===`snow`?.226:.141);let C=v[0]>_[0]?1:-1;this.facing=y>0?C:1,f=-(g>.97&&g<2.114?Math.sin((g-.97)*5.5)**4:0)*(o?.886:e?.26:.145)+p*.34;let w=this.facing===1?-.53:-2.6,T=n?1-Math.exp(-t*12):1;this.offset=h1(this.offset,w,T),d=this.offset+.142*Math.sin(i*2.05)+s*.04}n&&(this.greeting?p+=.298*Math.abs(Math.sin(this.greeting*m1/1.1)):this.excitement&&(p+=.13*Math.sin(this.excitement*Math.PI/.45))),o.position.set(c,l+p,u),o.rotation.set(0,d,f,`YXZ`);let m=a===`mine`?1.04:.943;o.scale.set(m,m*(1+.017*s),m),this.shade.position.set(c,.071,u),this.shade.scale.set(1.157,.863,1).multiplyScalar(m*(1-p*.67))}},r2={forest:[[[-7.17,2.08,-2.247],[-4.868,2.08,-3.491],7,.245],[[-4.66,2.216,3.52],[-2.384,1.772,5.384],5,.352,`end`],[[3.055,1.94,4.547],[7.43,2.32,1.04],11,.477,`both`]],mine:[[[-7.692,3.367,-3.361],[-4.082,3.367,-4.827],9,.461],[[-4.082,3.367,-4.827],[3.36,2.247,-3.96],15,.763],[[4.13,3.698,-4.301],[6.457,3.698,-3.232],5,.319],[[3.25,2.05,5.113],[6.085,2.226,2.854],7,.418,`start`]],meadow:[[[1.11,2.02,-7.553],[5.843,2.103,-4.587],11,.434,`both`],[[2.52,1.804,5.12],[7.484,2.273,2.049],11,.49,`both`],[[-8.733,2.051,1.075],[-4.16,2.367,4.418],11,.51,`start`]],river:[[[-6.304,2.185,-.275],[-2.916,1.907,-1.34],7,.39,`end`],[[3.507,1.904,5.932],[6.168,2.33,2.453],9,.41,`start`]],snow:[[[-7.55,3.114,-1.823],[-3.636,2.581,-4.917],9,.43,`end`],[[-3.636,2.581,-4.917],[1.605,2.237,-6.265],11,.442,`end`],[[-7.116,2.025,1.218],[-4.41,2.289,2.352],7,.284,`start`],[[3.47,2.19,3.759],[6.943,2.36,1.62],9,.485,`end`]]},i2={forest:[0xd53221,0xffc42c,6859077,0xffedb5],mine:[0xc84322,4897466,0xed8d1b,1936788],meadow:[0xf18a16,0xcd2e21,0xf5ebbc,0xfabe21],river:[1410980,0xffefc7,0xec562b,6867135],snow:[0xdd3434,0xfcd658,2860706,0xfdeec4]},a2=[0xff9931,0xffcf56,0xff6a38,0xffe691],o2=class{scene;material;current;mesh;lights=[];constructor(e,t){this.scene=e,this.material=t}get visible(){return!!this.mesh}set(e){if(this.current===e||(this.current=e,this.mesh&&(this.mesh.geometry.dispose(),this.mesh.removeFromParent(),this.mesh=void 0,this.lights=[]),!e))return;let t=new S0(1746,2800),n=([e,n,r])=>{t.box(e,n*.5,r,.123,n+.1,.134,8540465),t.box(e,.223,r,.188,.449,.19,5716261),t.box(e,n-.056,r,.144,.071,.151,6504233),t.box(e,n+.064,r,.19,.09,.19,4272940),t.box(e,n+.132,r,.124,.091,.125,0xd18c35),t.box(e,n+.191,r,.066,.052,.061,0xffdb72,0,0,0,255)};for(let[r,i,a,o,s]of r2[e]){(s===`start`||s===`both`)&&n(r),(s===`end`||s===`both`)&&n(i);let c=Math.atan2(r[2]-i[2],i[0]-r[0]),l=Math.min(.323,Math.hypot(r[0]-i[0],r[2]-i[2])/(a+1)*.774),u=r;for(let n=1;n<=a+1;n++){let s=n/(a+1),d=[h1(r[0],i[0],s),h1(r[1],i[1],s)-o*s*(1-s)*4,h1(r[2],i[2],s)];if(t.beam(u,d,.027,8213808),u=d,n>a)break;t.at(...d,c,()=>{if(n%2!=0){let e=a2[(n>>1)%4],r=t.r.between(.167,.248);t.box(0,-r*.5,0,.026,r,.027,0xac6927),t.box(0,-r+.073,0,.137,.04,.133,5781293),t.box(0,-r-.008,0,.161,.14,.161,e,0,0,0,255),t.box(0,-r-.008,0,.148,.209,.144,e,.76,0,0,255),t.box(0,-r-.103,0,.102,.049,.107,0xa54a2b),t.box(0,-r-.138,0,.05,.077,.047,0xed6324,0,0,0,208),this.lights.push({p:t.xyz(0,-r,.081),c:e})}else{let r=i2[e][((n>>1)-1)%4];for(let e=0;e<7;e++)t.box(0,-.044-e*.048,Math.sin(e*.6)*.024,l*(1-e*.129),.054,.031,e===1?0xffdda3:r,0,0,0,3+e*5)}})}}if(e===`river`)for(let[e,n]of[[-2.42,-3.484],[-2.761,-3.04],[2.67,3.47],[3.18,3.129],[2.415,4.244]])t.at(e,-.025,n,t.r.angle(),()=>{t.box(0,0,0,.346,.092,.273,8864549),t.box(0,.134,0,.213,.232,.183,0xff9834,0,0,0,255),t.box(0,.167,0,.223,.126,.19,0xffed85,0,0,0,255),t.box(0,.257,0,.247,.043,.223,0xb63b23),this.lights.push({p:t.xyz(0,.139,.034),c:0xff9a26})});this.mesh=new Ec(t.finish(),this.material),this.scene.add(this.mesh)}update(e,t,n){for(let{p:[r,i,a],c:o}of this.lights){let s=.78+.22*Math.sin(t*2.37+r*1.6-a*3);e.add(r,i+.05,a+.126,1.07,o,(.29+.37*n)*s),e.add(r,i+.03,a+.121,.32,0xffedaa,.68*s)}}},s2=[8957897,0xc0ad34,0xef9574,0xffb120],c2=[5338773,0xe37215,0xc34a35,0xf16a19],l2='(function(){\n/**\n* @license\n* Copyright 2010-2026 Three.js Authors\n* SPDX-License-Identifier: MIT\n*/\nlet se=1001,un=2300,J=`srgb`,co=`srgb-linear`,i=`linear`;function a(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function o(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function s(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let c={};function l(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function u(...e){e=l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function d(...e){e=l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function f(...e){let t=e.join(` `);t in c||(c[t]=!0,u(...e))}var p=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let m=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function h(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(m[e&255]+m[e>>8&255]+m[e>>16&255]+m[e>>24&255]+`-`+m[t&255]+m[t>>8&255]+`-`+m[t>>16&15|64]+m[t>>24&255]+`-`+m[n&63|128]+m[n>>8&255]+`-`+m[n>>16&255]+m[n>>24&255]+m[r&255]+m[r>>8&255]+m[r>>16&255]+m[r>>24&255]).toLowerCase()}function g(e,t,n){return Math.max(t,Math.min(n,e))}function _(e,t){return(e%t+t)%t}function v(e,t,n){return(1-n)*e+n*t}function y(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function b(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=y(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function x(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=y(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var S=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=g(this.x,e.x,t.x),this.y=g(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=g(this.x,e,t),this.y=g(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(g(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(g(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},C=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),d=o(i/2),f=s(n/2),p=s(r/2),m=s(i/2);switch(a){case`XYZ`:this._x=f*l*d+c*p*m,this._y=c*p*d-f*l*m,this._z=c*l*m+f*p*d,this._w=c*l*d-f*p*m;break;case`YXZ`:this._x=f*l*d+c*p*m,this._y=c*p*d-f*l*m,this._z=c*l*m-f*p*d,this._w=c*l*d+f*p*m;break;case`ZXY`:this._x=f*l*d-c*p*m,this._y=c*p*d+f*l*m,this._z=c*l*m+f*p*d,this._w=c*l*d-f*p*m;break;case`ZYX`:this._x=f*l*d-c*p*m,this._y=c*p*d+f*l*m,this._z=c*l*m-f*p*d,this._w=c*l*d+f*p*m;break;case`YZX`:this._x=f*l*d+c*p*m,this._y=c*p*d+f*l*m,this._z=c*l*m-f*p*d,this._w=c*l*d-f*p*m;break;case`XZY`:this._x=f*l*d-c*p*m,this._y=c*p*d-f*l*m,this._z=c*l*m+f*p*d,this._w=c*l*d+f*p*m;break;default:u(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(g(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(E.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(E.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=g(this.x,e.x,t.x),this.y=g(this.y,e.y,t.y),this.z=g(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=g(this.x,e,t),this.y=g(this.y,e,t),this.z=g(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(g(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return T.copy(this).projectOnVector(e),this.sub(T)}reflect(e){return this.sub(T.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(g(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let T=/*@__PURE__*/ new w,E=/*@__PURE__*/ new C;var D=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return f(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(O.makeScale(e,t)),this}rotate(e){return f(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(O.makeRotation(-e)),this}translate(e,t){return f(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(O.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let O=/*@__PURE__*/ new D,ee=/*@__PURE__*/ new D().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),k=/*@__PURE__*/ new D().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),A=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:co,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=j(e.r),e.g=j(e.g),e.b=j(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=M(e.r),e.g=M(e.g),e.b=M(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?i:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[co]:{primaries:t,whitePoint:r,transfer:i,toXYZ:ee,fromXYZ:k,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:J},outputColorSpaceConfig:{drawingBufferColorSpace:J}},[J]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:ee,fromXYZ:k,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:J}}}),e}();function j(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function M(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let N;var te=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{N===void 0&&(N=s(`canvas`)),N.width=e.width,N.height=e.height;let t=N.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=N}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=s(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=j(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(j(t[e]/255)*255):t[e]=j(t[e]);return{data:t,width:e.width,height:e.height}}return u(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let ne=0;var re=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ne++}),this.uuid=h(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ie(r[t].image)):e.push(ie(r[t]))}else e=ie(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ie(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?te.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(u(`Texture: Unable to serialize Texture.`),{})}let ae=0,oe=/*@__PURE__*/ new w;var e=class e extends p{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ae++}),this.uuid=h(),this.name=``,this.source=new re(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new S(0,0),this.repeat=new S(1,1),this.center=new S(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new D,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oe).x}get height(){return this.source.getSize(oe).y}get depth(){return this.source.getSize(oe).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){u(`Texture.setValues(): parameter \'${t}\' has value of undefined.`);continue}let r=this[t];r===void 0?u(`Texture.setValues(): property \'${t}\' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};e.DEFAULT_IMAGE=null,e.DEFAULT_MAPPING=300,e.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=g(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=g(this.x,e.x,t.x),this.y=g(this.y,e.y,t.y),this.z=g(this.z,e.z,t.z),this.w=g(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=g(this.x,e,t),this.y=g(this.y,e,t),this.z=g(this.z,e,t),this.w=g(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(g(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},P=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/le.setFromMatrixColumn(e,0).length(),i=1/le.setFromMatrixColumn(e,1).length(),a=1/le.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ue,e,de)}lookAt(e,t,n){let r=this.elements;return L.subVectors(e,t),L.lengthSq()===0&&(L.z=1),L.normalize(),I.crossVectors(n,L),I.lengthSq()===0&&(Math.abs(n.z)===1?L.x+=1e-4:L.z+=1e-4,L.normalize(),I.crossVectors(n,L)),I.normalize(),et.crossVectors(L,I),r[0]=I.x,r[4]=et.x,r[8]=L.x,r[1]=I.y,r[5]=et.y,r[9]=L.y,r[2]=I.z,r[6]=et.z,r[10]=L.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=le.set(r[0],r[1],r[2]).length(),o=le.set(r[4],r[5],r[6]).length(),s=le.set(r[8],r[9],r[10]).length();i<0&&(a=-a),F.copy(this);let c=1/a,l=1/o,u=1/s;return F.elements[0]*=c,F.elements[1]*=c,F.elements[2]*=c,F.elements[4]*=l,F.elements[5]*=l,F.elements[6]*=l,F.elements[8]*=u,F.elements[9]*=u,F.elements[10]*=u,t.setFromRotationMatrix(F),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let le=/*@__PURE__*/ new w,F=/*@__PURE__*/ new P,ue=/*@__PURE__*/ new w(0,0,0),de=/*@__PURE__*/ new w(1,1,1),I=/*@__PURE__*/ new w,et=/*@__PURE__*/ new w,L=/*@__PURE__*/ new w,tt=/*@__PURE__*/ new P,nt=/*@__PURE__*/ new C;var rt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],d=r[2],f=r[6],p=r[10];switch(t){case`XYZ`:this._y=Math.asin(g(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(f,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-g(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(g(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-g(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(g(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,p));break;case`XZY`:this._z=Math.asin(-g(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,p),this._y=0);break;default:u(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nt.setFromEuler(this),this.setFromQuaternion(nt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rt.DEFAULT_ORDER=`XYZ`;var it=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let at=0,ot=/*@__PURE__*/ new w,st=/*@__PURE__*/ new C,R=/*@__PURE__*/ new P,ct=/*@__PURE__*/ new w,lt=/*@__PURE__*/ new w,ut=/*@__PURE__*/ new w,dt=/*@__PURE__*/ new C,en=/*@__PURE__*/ new w(1,0,0),tn=/*@__PURE__*/ new w(0,1,0),nn=/*@__PURE__*/ new w(0,0,1),rn={type:`added`},an={type:`removed`},on={type:`childadded`,child:null},sn={type:`childremoved`,child:null},cn=!0,ln=!0;var t=class e extends p{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:at++}),this.uuid=h(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new w,n=new rt,r=new C,i=new w(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new P},normalMatrix:{value:new D}}),this.matrix=new P,this.matrixWorld=new P,this.matrixAutoUpdate=cn,this.matrixWorldAutoUpdate=ln,this.matrixWorldNeedsUpdate=!1,this.layers=new it,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return st.setFromAxisAngle(e,t),this.quaternion.multiply(st),this}rotateOnWorldAxis(e,t){return st.setFromAxisAngle(e,t),this.quaternion.premultiply(st),this}rotateX(e){return this.rotateOnAxis(en,e)}rotateY(e){return this.rotateOnAxis(tn,e)}rotateZ(e){return this.rotateOnAxis(nn,e)}translateOnAxis(e,t){return ot.copy(e).applyQuaternion(this.quaternion),this.position.add(ot.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(en,e)}translateY(e){return this.translateOnAxis(tn,e)}translateZ(e){return this.translateOnAxis(nn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(R.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ct.copy(e):ct.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),lt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?R.lookAt(lt,ct,this.up):R.lookAt(ct,lt,this.up),this.quaternion.setFromRotationMatrix(R),r&&(R.extractRotation(r.matrixWorld),st.setFromRotationMatrix(R),this.quaternion.premultiply(st.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?d(`Object3D.add: object can\'t be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null):d(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),R.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),R.multiply(e.parent.matrixWorld)),e.applyMatrix4(R),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lt,e,ut),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lt,dt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return f(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){f(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),cn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return f(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ln}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){f(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ln=e}};t.DEFAULT_UP=/*@__PURE__*/ new w(0,1,0);let dn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},z={h:0,s:0,l:0},er={h:0,s:0,l:0};function tr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var nr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=J){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,A.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=A.workingColorSpace){return this.r=e,this.g=t,this.b=n,A.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=A.workingColorSpace){if(e=_(e,1),t=g(t,0,1),n=g(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tr(i,r,e+1/3),this.g=tr(i,r,e),this.b=tr(i,r,e-1/3)}return A.colorSpaceToWorking(this,r),this}setStyle(e,t=J){function n(t){t!==void 0&&parseFloat(t)<1&&u(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\\w+)\\(([^\\)]*)\\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\\s*([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+))\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:u(`Color: Unknown color model `+e)}}else if(r=/^\\#([A-Fa-f\\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);u(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=J){let n=dn[e.toLowerCase()];return n===void 0?u(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=j(e.r),this.g=j(e.g),this.b=j(e.b),this}copyLinearToSRGB(e){return this.r=M(e.r),this.g=M(e.g),this.b=M(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=J){return A.workingToColorSpace(B.copy(this),e),Math.round(g(B.r*255,0,255))*65536+Math.round(g(B.g*255,0,255))*256+Math.round(g(B.b*255,0,255))}getHexString(e=J){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=A.workingColorSpace){A.workingToColorSpace(B.copy(this),t);let n=B.r,r=B.g,i=B.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=A.workingColorSpace){return A.workingToColorSpace(B.copy(this),t),e.r=B.r,e.g=B.g,e.b=B.b,e}getStyle(e=J){A.workingToColorSpace(B.copy(this),e);let t=B.r,n=B.g,r=B.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(z),this.setHSL(z.h+e,z.s+t,z.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(z),e.getHSL(er),z.s===0&&(z.h=er.h),er.s===0&&(er.h=z.h);let n=v(z.h,er.h,t),r=v(z.s,er.s,t),i=v(z.l,er.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let B=/*@__PURE__*/ new nr;nr.NAMES=dn;var rr=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(H.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(H.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=H.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,H):H.fromBufferAttribute(r,t),H.applyMatrix4(e.matrixWorld),this.expandByPoint(H);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,H),H.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),ei.subVectors(this.max,dr),ar.subVectors(e.a,dr),or.subVectors(e.b,dr),sr.subVectors(e.c,dr),!ii(ri,ar,or,sr,ei)))return!1;cr.subVectors(or,ar),lr.subVectors(sr,or),ur.subVectors(ar,sr);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-ur.z,ur.y,cr.z,0,-cr.x,lr.z,0,-lr.x,ur.z,0,-ur.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-ur.y,ur.x,0];return ii(t,ar,or,sr,ei)?(ti.crossVectors(cr,lr),t=[ti.x,ti.y,ti.z],ii(t,ar,or,sr,ei)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,H).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(H).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(V[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),V[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),V[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),V[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),V[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),V[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),V[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),V[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(V)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let V=[/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w,/*@__PURE__*/ new w],H=/*@__PURE__*/ new w,ir=/*@__PURE__*/ new rr,ar=/*@__PURE__*/ new w,or=/*@__PURE__*/ new w,sr=/*@__PURE__*/ new w,cr=/*@__PURE__*/ new w,lr=/*@__PURE__*/ new w,ur=/*@__PURE__*/ new w,dr=/*@__PURE__*/ new w,ei=/*@__PURE__*/ new w,ti=/*@__PURE__*/ new w,ni=/*@__PURE__*/ new w,ri=[1,0,0,0,1,0,0,0,1];function ii(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ni.fromArray(e,a);let o=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),s=t.dot(ni),c=n.dot(ni),l=r.dot(ni);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let U=/*@__PURE__*/ new w,ai=/*@__PURE__*/ new S,oi=0;var W=class extends p{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e===void 0?void 0:y(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix3(e),this.setXY(t,ai.x,ai.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyMatrix3(e),this.setXYZ(t,U.x,U.y,U.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyMatrix4(e),this.setXYZ(t,U.x,U.y,U.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyNormalMatrix(e),this.setXYZ(t,U.x,U.y,U.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.transformDirection(e),this.setXYZ(t,U.x,U.y,U.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?b(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?x(e,this.array):Math.round(e*t)}},si=class extends W{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ci=class extends W{constructor(e,t,n){super(new Uint32Array(e),t,n)}},li=class extends W{constructor(e,t,n){super(new Float32Array(e),t,n)}};let ui=/*@__PURE__*/ new rr,di=/*@__PURE__*/ new w,ea=/*@__PURE__*/ new w;var ta=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ui.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;di.subVectors(e,this.center);let t=di.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(di,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(di.copy(e.center).add(ea)),this.expandByPoint(di.copy(e.center).sub(ea)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let na=0,G=/*@__PURE__*/ new P,ra=/*@__PURE__*/ new t,ia=/*@__PURE__*/ new w,K=/*@__PURE__*/ new rr,aa=/*@__PURE__*/ new rr,q=/*@__PURE__*/ new w,oa=/*@__PURE__*/ new w,sa=/*@__PURE__*/ new w;var ca=class e extends p{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=h(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(a(e)?ci:si)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new D().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return G.makeRotationFromQuaternion(e),this.applyMatrix4(G),this}rotateX(e){return G.makeRotationX(e),this.applyMatrix4(G),this}rotateY(e){return G.makeRotationY(e),this.applyMatrix4(G),this}rotateZ(e){return G.makeRotationZ(e),this.applyMatrix4(G),this}translate(e,t,n){return G.makeTranslation(e,t,n),this.applyMatrix4(G),this}scale(e,t,n){return G.makeScale(e,t,n),this.applyMatrix4(G),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new li(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&u(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)d(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];K.setFromBufferAttribute(n),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,K.min),sa.addVectors(this.boundingBox.max,K.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(K.min),this.boundingBox.expandByPoint(K.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&d(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)d(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new w,1/0);else if(e){let n=this.boundingSphere.center;if(K.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];aa.setFromBufferAttribute(n),this.morphTargetsRelative?(oa.addVectors(K.min,aa.min),sa.addVectors(K.max,aa.max),K.expandByPoint(oa),K.expandByPoint(sa)):(K.expandByPoint(aa.min),K.expandByPoint(aa.max))}K.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)q.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(q));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)q.fromBufferAttribute(a,t),o&&(ia.fromBufferAttribute(e,t),q.add(ia)),r=Math.max(r,n.distanceToSquared(q))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&d(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){d(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new W(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new w,s[e]=new w;let l=new w,u=new w,f=new w,p=new S,m=new S,h=new S,g=new w,_=new w;function v(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),u.sub(l),f.sub(l),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(u).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(u,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new w,x=new w,C=new w,T=new w;function E(e){C.fromBufferAttribute(r,e),T.copy(C);let t=o[e];b.copy(t),b.sub(C.multiplyScalar(C.dot(t))).normalize(),b.lengthSq()===0&&(Math.abs(T.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(T,b).normalize()),x.crossVectors(T,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&E(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new W(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new w,i=new w,a=new w,o=new w,s=new w,c=new w,l=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)q.fromBufferAttribute(e,t),q.normalize(),e.setXYZ(t,q.x,q.y,q.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new W(a,r,i)}if(this.index===null)return u(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};let la=/*@__PURE__*/ new w,ua=/*@__PURE__*/ new w,da=/*@__PURE__*/ new D;var eo=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=la.subVectors(n,t).cross(ua.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(la),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||da.getNormalMatrix(e),r=this.coplanarPoint(la).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let to=0;var no=class extends p{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=h(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){u(`Material: parameter \'${t}\' has value of undefined.`);continue}let r=this[t];r===void 0?u(`Material: \'${t}\' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new S().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new S().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},n=class e extends ca{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new li(p,3)),this.setAttribute(`normal`,new li(m,3)),this.setAttribute(`uv`,new li(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ro(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(io(i))i.isRenderTargetTexture?(u(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(io(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function io(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ao(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}var oo=`void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}`,so=`void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}`,r=class extends no{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oo,this.fragmentShader=so,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=ao(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new nr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new S().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new w().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ce().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new D().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new P().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};function lo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ts=class extends es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ns=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rs=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},is=class extends es{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ss(n,t,g,y,r);i[p]=as(x,o,_,b,m)}return i}};function as(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function os(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ss(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=as(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=os(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Y=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uo(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new is(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case un:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return u(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return un;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uo(this.settings)&&(cs(this.settings.inTangents,e),cs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uo(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(d(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(d(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){d(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){d(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&o(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){d(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ls(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Y.prototype.ValueTypeName=``,Y.prototype.TimeBufferType=Float32Array,Y.prototype.ValueBufferType=Float32Array,Y.prototype.DefaultInterpolation=2301;var us=class extends Y{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`bool`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=un,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Y{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`color`;var ec=class extends Y{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`number`;var tc=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)C.slerpFlat(i,0,a,c-o,a,c,s);return i}},nc=class extends Y{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};nc.prototype.ValueTypeName=`quaternion`,nc.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Y{constructor(e,t,n){super(e,t,n)}};rc.prototype.ValueTypeName=`string`,rc.prototype.ValueBufferType=Array,rc.prototype.DefaultInterpolation=un,rc.prototype.InterpolantFactoryMethodLinear=void 0,rc.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Y{constructor(e,t,n,r){super(e,t,n,r)}};ic.prototype.ValueTypeName=`vector`;let ac=/* @__PURE__ */ RegExp(`[\\\\[\\\\]\\\\.:\\\\/]`,`g`),oc=/* @__PURE__ */ RegExp(`^((?:[^\\\\[\\\\]\\\\.:\\\\/]+[\\\\/:])*)([^\\\\[\\\\]:\\\\/]+)?(?:\\\\.([^\\\\[\\\\]\\\\.:\\\\/]+)(?:\\\\[(.+)\\\\])?)?\\\\.([^\\\\[\\\\]\\\\.:\\\\/]+)(?:\\\\[(.+)\\\\])?$`),sc=[`material`,`materials`,`bones`,`map`],cc=[`__proto__`,`constructor`,`prototype`];var lc=class{constructor(e,t,n){let r=n||X.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},X=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\\s/g,`_`).replace(ac,``)}static parseTrackName(e){let t=oc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){u(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cc.includes(r)||cc.includes(n.objectIndex)||cc.includes(i)||cc.includes(a)){d(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){d(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){d(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){d(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){d(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){d(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){d(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){d(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){d(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn\'t found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){d(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){d(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){d(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn\'t found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};X.Composite=lc,X.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},X.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},X.prototype.GetterByBindingType=[X.prototype._getValue_direct,X.prototype._getValue_array,X.prototype._getValue_arrayElement,X.prototype._getValue_toArray],X.prototype.SetterByBindingTypeAndVersioning=[[X.prototype._setValue_direct,X.prototype._setValue_direct_setNeedsUpdate,X.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X.prototype._setValue_array,X.prototype._setValue_array_setNeedsUpdate,X.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X.prototype._setValue_arrayElement,X.prototype._setValue_arrayElement_setNeedsUpdate,X.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X.prototype._setValue_fromArray,X.prototype._setValue_fromArray_setNeedsUpdate,X.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?u(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);let uc=Math.PI,dc=2*uc,Z=(e,t=0,n=1)=>e<t?t:e>n?n:e,el=(e,t,n)=>e+(t-e)*n,tl=e=>{let t=Z(e);return t*t*(3-2*t)};function nl(e,t,n){return Z(e,0,255)<<16|Z(t,0,255)<<8|Z(n,0,255)}function Q(e,t){return nl((e>>16)*t,(e>>8&255)*t,(e&255)*t)}function rl(e,t,n){return nl(el(e>>16,t>>16,n),el(e>>8&255,t>>8&255,n),el(e&255,t&255,n))}function $(e,t,n=0){let r=Math.imul(e,522133279)^Math.imul(t,749416743)^Math.imul(n,0x79826311);return r=Math.imul(r^r>>>16,0x7feb352d),(((r=Math.imul(r^r>>>15,0x846ca68b))^r>>>16)>>>0)/4294967296}function il(e,t,n=5){let r=Math.floor(e),i=Math.floor(t),a=tl(e-r),o=tl(t-i);return el(el($(r,i,n),$(r+1,i,n),a),el($(r,i+1,n),$(r+1,i+1,n),a),o)}function al(e,t,n=1){return il(e,t,n)*.54+il(e*2.35,t*2.35,n+1)*.28+il(e*5.29,t*5.29,n+2)*.18}var ol=class{seed;constructor(e=3939){this.seed=e}value(){let e=this.seed=this.seed+0x6d2b79f5|0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}between(e,t){return el(e,t,this.value())}sign(){return this.value()>.5?1:-1}int(e,t){return Math.floor(this.between(e,t+1))}one(e){return e[Math.floor(this.value()*e.length)]}chance(e){return this.value()<e}angle(){return dc*this.value()}shade(e,t=.88,n=1.1){return Q(e,this.between(t,n))}};let sl=new w,cl=new rt(0,0,0,`YXZ`),ll=new C,ul=new w(1,1,1),dl=new P,eu=new P,tu=new w,nu=new w,ru=new w(0,1,0),iu=[1,2,2,1,2,0,0,2,0,1,1,0],au=[-1,-1,1,-1,1,1,-1,1],ou=[0,1,2,3,4,5],su=[1,1,1,1];var cu=class{p;n;c;count=0;frame=new P;r;constructor(e=517,t=8192){this.r=new ol(e),this.p=new Float32Array(t*12),this.n=new Int8Array(t*12),this.c=new Uint8Array(t*16)}grow(){let e=new Float32Array(this.p.length*2),t=new Int8Array(this.n.length*2),n=new Uint8Array(this.c.length*2);e.set(this.p),t.set(this.n),n.set(this.c),this.p=e,this.n=t,this.c=n}at(e,t,n,r,i,a=1,o=0,s=0){let c=this.frame,l=new P().compose(sl.set(e,t,n),ll.setFromEuler(cl.set(s,r,o)),ul.setScalar(a));this.frame=l.premultiply(c),i(),this.frame=c}xyz(e=0,t=0,n=0){return sl.set(e,t,n).applyMatrix4(this.frame).toArray()}face(e,t,n,r,i,a,o,s,c,l,u=su){let d=e.elements;this.count*12===this.p.length&&this.grow();let f=t>>1,p=1-2*(t&1),m=iu[t*2],h=d[f*4]*p,g=d[f*4+1]*p,_=d[f*4+2]*p,v=127/Math.sqrt(h*h+g*g+_*_),y=c>>16,b=c>>8&255,x=c&255,S=this.count*12,C=this.count++*16;for(let e=0;e<4;e++){let t=au[e*2],c=au[e*2+1],w=n+(f===0?p:m===0?t:c)*a*.5,T=r+(f===1?p:m===1?t:c)*o*.5,E=i+(f===2?p:m===2?t:c)*s*.5,D=u[e];this.n[S]=h*v,this.p[S++]=d[0]*w+d[4]*T+d[8]*E+d[12],this.n[S]=g*v,this.p[S++]=d[1]*w+d[5]*T+d[9]*E+d[13],this.n[S]=_*v,this.p[S++]=d[2]*w+d[6]*T+d[10]*E+d[14],this.c[C++]=Math.min(255,y*D),this.c[C++]=Math.min(255,b*D),this.c[C++]=Math.min(255,x*D),this.c[C++]=l}}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){let d=this.frame;(s||c||l)&&(dl.makeRotationFromEuler(cl.set(l,s,c)),dl.setPosition(e,t,n),d=eu.multiplyMatrices(d,dl),e=t=n=0);for(let s of ou)this.face(d,s,e,t,n,r,i,a,o,u)}tile(e,t,n,r,i,a,o=0){this.face(this.frame,2,e,t,n,r,0,i,a,o)}leaf(e,t,n,r,i,a,o,s,c=44){dl.makeRotationFromEuler(cl.set(s,a,o)),dl.setPosition(e,t,n);let l=eu.multiplyMatrices(this.frame,dl);this.face(l,2,0,0,0,r*2.85,0,r,i,c),this.face(l,2,0,.002,0,r,0,r*2.91,i,c)}beam(e,t,n,r,i=n,a=0){tu.fromArray(e),nu.fromArray(t).sub(tu);let o=nu.length();if(o<1e-5)return;tu.addScaledVector(nu,.5),dl.makeRotationFromQuaternion(ll.setFromUnitVectors(ru,nu.multiplyScalar(1/o))).setPosition(tu);let s=eu.multiplyMatrices(this.frame,dl);for(let e of ou)this.face(s,e,0,0,0,n,o+.003,i,r,a)}voxels(e,t=0,n=0,r=0,i=.088){let{data:a,tag:o,size:s,plane:c,width:l,x0:u,y0:d,z0:f}=e,p=[1,l,c],m=[1,1,1,1];for(let e=0;e<a.length;e++){let h=a[e];if(!h)continue;let g=(e%l-u)*s+t,_=(Math.floor(e%c/l)-d)*s+n,v=(Math.floor(e/c)-f)*s+r;for(let t=0;t<6;t++){let n=e+(1-2*(t&1))*p[t>>1];if(a[n])continue;let r=p[iu[2*t]],c=p[iu[2*t+1]];for(let e=0;e<4;e++){let t=r*au[2*e],o=c*au[2*e+1],s=+!!a[n+t],l=+!!a[n+o];m[e]=1-i*(s&&l?3:s+l+ +!!a[n+t+o])}this.face(this.frame,t,g,_,v,s,s,s,h,o[e],m)}}}finish(e=!1){if(e){let e=0;for(let t=0;t<this.count;t++){let n=t*12;this.n[n+1]*.617+this.n[n+2]*.787<-7.11||(e!==t&&(this.p.copyWithin(e*12,n,n+12),this.n.copyWithin(e*12,n,n+12),this.c.copyWithin(e*16,t*16,t*16+16)),e++)}this.count=e}let t=new ca,n=this.count,r=(e,r,i,a=!1)=>t.setAttribute(e,new W(r.slice(0,n*4*i),i,a));r(`position`,this.p,3),r(`normal`,this.n,3,!0),r(`paint`,this.c,4,!0);let i=n*4>65535?new Uint32Array(6*n):new Uint16Array(6*n);for(let e=0;e<n;e++){let t=e*6,n=e*4;i[t++]=n,i[t++]=n+1,i[t++]=n+2,i[t++]=n,i[t++]=n+2,i[t]=n+3}return t.setIndex(new W(i,1)),t.computeBoundingSphere(),this.p=/* @__PURE__ */ new Float32Array,this.n=/* @__PURE__ */ new Int8Array,this.c=/* @__PURE__ */ new Uint8Array,t}},lu=class{size;data;tag;width;height;depth;plane;x0;y0;z0;constructor(e,t,n,r=t){this.size=e,this.x0=Math.ceil(t/e/2)+2,this.y0=3,this.z0=Math.ceil(r/e/2)+2,this.width=this.x0*2+1,this.height=Math.ceil(n/e)+6,this.depth=this.z0*2+1,this.plane=this.width*this.height,this.data=new Uint32Array(this.plane*this.depth),this.tag=new Uint8Array(this.data.length)}id(e,t,n){return e+this.x0+(t+this.y0)*this.width+(n+this.z0)*this.plane}cell(e,t,n,r,i=0){if(Math.abs(e)>=this.x0||t<=-this.y0||t>=this.height-this.y0-1||Math.abs(n)>=this.z0)return;let a=this.id(e,t,n);this.data[a]=r,this.tag[a]=i}lobe(e,t,n,r,i,a,o,s=0,c=1){let l=this.size,u=Math.sqrt(c),d=Math.ceil((e-r*u)/l),f=Math.floor((e+r*u)/l),p=Math.ceil((t-i*u)/l),m=Math.floor((t+i*u)/l),h=Math.ceil((n-a*u)/l),g=Math.floor((n+a*u)/l);for(let u=h;u<=g;u++)for(let h=p;h<=m;h++)for(let p=d;p<=f;p++){let d=p*l-e,f=h*l-t,m=u*l-n,g=d*d/(r*r)+f*f/(i*i)+m*m/(a*a);if(g>c)continue;let _=o(p*l,h*l,u*l,g,p,h,u);_&&this.cell(p,h,u,_,s)}}tube(e,t,n,r,i,a=0){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.sqrt(o*o+s*s+c*c),u=Math.ceil(l/(this.size*.65));for(let t=0;t<=u;t++){let l=Z(t/(u||1)),d=n+(r-n)*l;this.lobe(e[0]+o*l,e[1]+s*l,e[2]+c*l,d,d,d,i,a)}}};let uu=[[1194275,4091943,9349686,0xc8cc58],[8213019,0xc77a0e,0xf5b71e,0xffdb46],[8198949,0xc52c18,0xed5123,0xff9434],[8732701,0xc55a17,0xf6890b,0xffc130],[1457975,2645042,6325809,9349941],[1982760,3759652,6657071,0x9aca47],[1721938,2257504,5481072,9689225]];function du(e,t){let n=Z(t)*2.999;return rl(e[n|0],e[(n|0)+1],n%1)}function ed(e,t=0,n=!0,r=!1){let i=e.r,a=(e,t,n,r,i,a,o)=>{let s=Math.floor(Math.atan2(n+.16,e-.12)*11+Math.floor(t*4)*.085),c=il(e*6+n*2,t*.88,o>>2),l=il(e*3.9,n*4.4,8)*.31+c*.32+$(s,9)*.26+$(i,a,o)*.11;return Q(rl(4530969,0xcb884c,Z((l-.17)*1.52)),.83+$(i,a>>2,o)*.22+Z(1.7-t)*.074)},o=new lu(r?.121:n?.075:.16,6.6,6.25,5.2),s=(e,t,n,r)=>o.tube(e,t,n,r,a);for(let e=0;e<10;e++){let t=dc*(e+.22)/10+i.between(-.13,.13),n=i.between(1.22,1.98),r=[.77*Math.cos(t+.13),.28,.77*Math.sin(t+.13)],a=[n*Math.cos(t),.018,n*Math.sin(t)];s([.29*Math.cos(t),i.between(.9,1.56),.29*Math.sin(t)],r,.3,.22),s(r,a,.23,.076),s([a[0]*.78,.09,a[2]*.78],[a[0]+Math.cos(t+.8)*.23,.02,a[2]+Math.sin(t+.8)*.25],.12,.038)}s([0,.31,0],[-.04,1.28,-.015],.71,.56),s([-.04,1.28,-.015],[.12,2.52,-.04],.56,.53),s([.12,2.52,-.04],[-.19,3.98,.12],.55,.37),s([-.19,3.98,.12],[.04,5.72,.05],.35,.1);for(let e of[[[-.04,1.52,.04],[-.77,2.41,.2],[-1.63,3.01,.57],[-2.25,4.23,.51]],[[-.53,2.25,.25],[-.87,3.15,.88],[-1.44,4.5,1.16]],[[.04,1.87,.01],[.85,2.73,.45],[1.68,3.05,.74],[2.12,4.42,.84]],[[.25,2.11,-.14],[1.1,2.94,-.66],[1.71,4.75,-1.16]],[[-.1,2.43,-.11],[-1.14,3.41,-.81],[-1.52,4.66,-1.4]],[[0,2.42,.08],[.29,3.46,1.2],[-.19,4.05,1.62]],[[-.08,3.45,-.04],[.65,4.41,-.06],[1.04,5.74,-.08]]])for(let t=1;t<e.length;t++)if(s(e[t-1],e[t],.32-(t-1)*.085,t===e.length-1?.085:.32-t*.085),t>1){let[n,r,a]=e[t-1];s(e[t-1],[n+i.between(-.75,.75),r+.86,a+i.between(-.61,.76)],.14,.056)}if(s([.11,1.07,.23],[.41,1.46,.57],.18,.142),e.voxels(o,0,0,0,.097),n){e.at(.415,1.49,.567,.41,()=>{e.box(0,0,.035,.205,.168,.06,0xc58647),e.box(0,0,.063,.118,.098,.047,0xe3aa5b)},1,0,-.55);for(let t=0;t<76;t++){let t=i.between(-.4,3.4),n=i.between(.25,2.65),r=n<1?.705-n*.138:.555,a=Math.cos(t)*r+.075*(n-1),o=Math.sin(t)*r-.032;e.box(a,n,o,i.between(.035,.075),i.between(.12,.72),.056,i.one([6960412,5123102,9721132,0xa96839,0xbc7942]),-t,.04)}for(let t=0;t<50;t++){let t=i.between(.15,1.48),n=2.95-t*.48+i.between(-.22,.19),r=.64+(1.3-t)*.12;e.box(Math.cos(n)*r,t,Math.sin(n)*r,.094,.058,.123,i.one([6916400,9678125,4810018,9151538]),-n,.24,i.between(-.3,.3),44)}for(let t=0;t<3;t++){let n=.48+t*.043,r=1.24-t*.22,i=.31+t*.014;e.box(n,r,i,.235,.073,.165,0xecc288,.48),e.box(n,r+.052,i,.212,.06,.153,0xdb702d,.48),e.box(n-.034,r+.083,i-.028,.185,.05,.134,0xa6421d,.48)}}let c=uu[t],l=new lu(r?.162:n?.089:.184,8.05,5.72,6.4),u=n?[[-2.64,4.14,.28,.84,.86,.81],[-2.15,4.68,-.65,1.08,.96,.96],[-1.51,4.93,1.37,.96,.89,.82],[-.66,4.89,.38,.76,.76,.84],[.61,5.04,1.06,.87,.94,.79],[1.84,4.54,.91,.93,.74,.72],[2.41,4.18,-.21,.97,.94,.99],[1.97,4.93,-.62,.92,1.14,1.25],[.59,4.64,-1.42,1.33,1.12,1.12],[-.73,4.83,-1.28,1.48,.98,1.25],[-1.73,5.67,-.17,.98,.89,1.07],[-.77,5.58,1.12,.86,.93,.96],[.84,5.77,.82,.87,.72,.98],[1.35,5.82,-.33,.79,.78,.84],[-.18,6.45,-.35,1.27,1.13,1.04],[-.45,6.69,.45,.87,1.14,.94],[.61,6.32,-.64,.9,.91,1.13]]:[[-2.32,4.14,.42,.86,.87,.78],[-2.08,4.58,-.61,1.02,1.13,.97],[-1.23,4.74,1.55,1,.78,.76],[-.54,4.62,.68,.74,.84,.83],[.57,4.82,1.22,.86,.84,.77],[1.68,4.38,.83,.88,.79,.72],[2.28,4.17,-.09,.92,.89,.92],[1.88,4.86,-.77,1.02,1.14,1.25],[.59,4.64,-1.42,1.33,1.12,1.12],[-.73,4.83,-1.28,1.48,.98,1.25],[-1.57,5.58,.06,.98,.98,1.07],[-.65,5.45,1.04,.87,.88,.96],[.84,5.64,.82,.87,.76,.98],[1.43,5.66,-.32,.81,.82,.84],[-.18,6.26,-.35,1.18,1.21,1.19],[-.45,6.58,.45,.87,1.11,.94],[.61,6.37,-.64,.9,.91,1.13]];if(n&&t!==0){for(let e of u)e[0]*=t===1?.958:t===2?1.04:.99,e[1]+=.14*Math.sin(e[0]*1.3+t*3.15)+.04*t,t===3&&(e[2]+=.137*Math.sin(e[1]*3));i.seed+=t*10711}for(let e=0;e<u.length;e++){let[t,r,a,o,s,d]=u[e],f=.2+(r-4)*.124-t*.036+$(e,59)*.174;for(let e=0;e<(n?13:4);e++){let u=dc*e/12+i.between(-.35,.35),p=e===0?n?.88:1:i.between(.23,n?.44:.53),m=t+(e?Math.cos(u)*o*i.between(.53,1.02):0),h=r+(e?i.between(-.66,.84)*s:0)-2.46,g=a+(e?Math.sin(u)*d*i.between(.54,1.04):0),_=s*p;l.lobe(m,h,g,o*p,_,d*p,(e,t,n,i,a,o,s)=>{let l=$(a,o,s),u=$(a>>1,o>>1,s>>1);if(i>.59&&i>.59+u*.46+l*.41)return 0;let d=(t-h)/_*.249+(m-e)/p*.143+(t+2.46-r)*.144,g=f+d+(u-.45)*.19+(l-.52)*.145;return Q(du(c,g),.92+$(s,a,o)*.158)},44,1.41)}}if(e.voxels(l,0,2.46,0,n?.111:.073),n){for(let t=0;t<(r?1540:4040);t++){let t=i.int(0,u.length-1),[n,a,o,s,l,d]=u[t],f=i.angle(),p=i.between(-.95,1),m=Math.sqrt(1-p*p)*i.between(1.02,1.35),h=n+Math.sin(f)*m*s,g=a+l*p,_=o+Math.cos(f)*m*d,v=.253+(g-4)*.098-h*.058+(n-h)*.18+p*.22+$(t,59)*.206,y=i.int(2,4),b=i.angle();for(let t=0;t<y;t++){let n=(t-(y-1)*.5)*.117,a=du(c,v+i.between(-.108,.165)),o=i.between(.057,.107)*(r?1.16:1);e.leaf(h+n*Math.cos(b),g+i.between(-.13,.13),_+n*Math.sin(b),o,i.shade(a,.921,1.11),i.between(-.394,.15),i.between(-.26,.34),i.between(.03,.763),44+i.int(2,19))}}if(t===3)for(let t=0;t<44;t++){let[t,n,r,a,,o]=i.one(u),s=i.between(-1.3,1.3);e.box(t+Math.sin(s)*a,n-.44,r+Math.cos(s)*o,.14,.192,.14,0xffce34,.43,.13,0,220)}}}function td(e,t,n,r,i=!0,a,o=0,s=0){let c=e.r,l=new lu(Math.max(.058,r*.132),3.3*r,2.3*r,3.25*r),u=s||c.one([0xb4a69a,0xa09d91,0xaaa18f,9145221]),d=r*c.between(.63,1.12),f=r*c.between(.7,1.05),p=c.int(20,90);l.lobe(0,.1*r,0,r,d,f,(e,t,n,a,o,s,c)=>{if(t<-.14*r||a>.78+.28*$(o>>1,s>>1,c+p)+.08*$(o,s,c))return 0;let l=$(o,s+p,c),f=Q(u,(.67+.27*t/d)*(.91+.15*$(o>>1,s>>1,c>>1)+l*.16));return i&&t>d*.2&&il(e/r*3,n/r*3,p)>.57+(.6-t/d)*.22?rl(f,8626485,.32+l*.56):f},0,1.18),e.at(t,o,n,c.angle(),()=>e.voxels(l)),a?.stamp(t,n,r*1.72,.49)}function nd(e,t,n,r=1,i=.35){e.box(0,r*.4,0,i,r*.79,i,t,.12),e.box(0,r*.44,0,i*.9,r*.82,i*.91,t,.89);for(let a=0;a<4;a++){let o=i*(1-a*.177);e.box(0,r*(.8+.053*a),0,o,r*.067,o,a<3?t:n,.33)}e.box(-i*.269,r*.59,i*.506,i*.125,r*.41,i*.077,n,.12),e.box(-i*.254,r*.815,i*.43,i*.107,r*.07,i*.096,n,.21)}new r({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){float a=max(1.-length(v-.5)*2.,0.);gl_FragColor=vec4(.051,.038,.019,a*a*.84);}`}),new n(1,1);let rd=[9339776,7753801,4347e3,7619414],id=[0xd9894c,0xf1933b,2342878,0xff3d48];function ad(e,t){let n=new lu(.088,5.76,4.47,5.76),r=e.r,i=[[-.24,1.53,-.42,1.61,1.812,1.39],[-1.235,.87,.49,.863,1.334,1.02],[1.223,.68,.14,.961,1.348,1.38],[.293,.72,.975,1.18,1.292,.938],[1.055,1.63,-.664,.63,1.221,.94],[-.443,.216,1.34,.953,.675,.636],[-1.205,.18,-1.03,1.15,.62,.948]];for(let e=0;e<i.length;e++){let[r,a,o,s,c,l]=i[e];n.lobe(r,a,o,s,c,l,(n,i,u,d,f,p,m)=>{let h=(n-r)/s,g=(i-a)/c,_=(u-o)/l;if(i<-.035||d>.86+$(f>>1,p>>1,m>>1)*.172+.21*$(f>>3,m>>3,p>>3)||g>.793+h*.131||h>.76+.12*_||_>.786-.079*g+.11*h)return 0;let v=$(f>>2,m>>2,p+f>>2),y=$(f,p,m),b=il(n*1.07+u*1.23,i*1.96-n*.7,15+t),x=al(n*.74-u*.67+t,i*.78+n*.36,191),S=.68+.28*v+.19*y+.12*$(f>>1,p>>2,m>>1)+.09*i-.12*e/6,C=Q(rd[t],S*(b>.69?.747:1.04));return Math.abs(x-.47)<.027&&v>.41?Q(C,.467):(b>.662+v*.084||Math.abs(x-.46)<.053&&b>.51)&&v>.189&&y>.16?rl(Q(id[t],.654+v*.551),0xffead1,y>.79?.421:0):C},0,1.24)}e.voxels(n,0,0,0,.104);for(let[n,i,a,o]of[[-.61,2.77,.5,.61],[1.28,1.34,1.24,.434],[-1.42,.84,1.41,.365],[.4,.72,1.89,.409],[-1.69,1.65,.53,.27]])for(let s=0;s<5;s++){let s=r.between(.36,1.02)*o;e.at(n+r.between(-.19,.19),i+r.between(-.108,.06),a+r.between(-.066,.03),r.angle(),()=>{nd(e,r.shade(id[t]),0xffefd9,s,s*.671)},1,r.between(-.85,.85),r.between(.24,1.01))}for(let n=0;n<21;n++){let i=dc*n/21,a=r.between(1.69,2.34);td(e,Math.sin(i)*a,Math.cos(i)*a,r.between(.14,.46),!1,void 0,0,rd[t])}}let od=[[0xb88023,0xeeae31,0xffcb53,0xffda73],[0x9d6727,0xbe8f45,0xe9bf66,0xffea99],[0xa15821,0xc8441d,0xf16a2a,0xff9a35],[0xbe8424,0xe6a109,0xffc81d,0xfff794]];function sd(e,t,n=!1){let r=e.r,i=od[t],a=n?16:21;for(let o=0;o<a;o++)for(let s=0;s<a;s++){let c=(o-(a-1)*.5)*4.77/a+r.between(-.049,.049),l=(s-(a-1)*.5)*4.77/a+r.between(-.083,.083),u=il(c,l,82),d=n?105:105+Math.floor((o/a*.75+(1-s/a)*.15+r.value()*.1)*64),f=(.923+u*.54+r.between(-.19,.17))*(t===1?1.27:1),p=r.between(-.21,.23);e.at(c,0,l,r.angle(),()=>{for(let t=0;t<(n?1:3);t++){let a=t*.174+p,o=r.between(-.059,.083),s=r.between(-.069,.051);e.box(o,f*.42,s,.048,f*.88,.051,r.shade(i[0],.87,1.34),0,t===0?p:a,0,d);for(let t=0;t<(n?1:2);t++){let n=t?1:-1;e.box(o+.11*n-a*.41,f*(.346+t*.16),s,.064,f*.43,.061,r.shade(i[1],.81,1.18),0,-n*.56+a,0,d)}}let t=rl(i[2],i[3],r.value());for(let n=0;n<5;n++){let a=.098-n*.006,o=n%2==0?1:-1,s=n*.068;e.box(-p*(f*.841+s)+o*(n===4?0:.043),f*.825+s,.017*o,a,.143-n*.009,.091,n===4?i[3]:r.shade(t,.86,1.08),.43,p-o*.33,0,d)}e.box(-p*(f*.821+.325),f*.825+.348,0,.027,.175,.038,i[3],0,p,0,d)})}}function cd(e,t){let n=[0xe82f16,0xe77717,0xde3839,0xf29604][t];e.at(0,0,0,.381,()=>{e.box(0,.146,0,.24,.251,.238,0xefebe0),e.box(0,.062,0,.264,.14,.263,n),e.box(0,.294,0,.201,.105,.2,n),e.box(0,.443,0,.069,.242,.067,5581853),e.box(0,.582,0,.097,.128,.097,n),e.box(0,.211,0,.262,.064,.26,3420452),e.box(-.066,.332,.092,.057,.055,.064,0xffecc9,0,0,0,255)},1.365,.143)}let ld=[[2976426,3785453,0xa9faff,0xd4fcff],[5926058,9613267,0xe5f4ff,0xfffffd],[5063326,0x9e62d7,0xf2abff,0xe7d6fe],[3963021,3722687,0xaca8ff,0xe6fcff]];function ud(e,t,n,r){let i=e.r,a=ld[t],o=Math.max(9,Math.ceil(n/.088)),s=i.int(1,113);for(let t=0;t<o;t++){let i=t/o,c=r*(i<.8?.94+.05*i:Z((1-i)*5,.064,1)),l=$(s,t,32),u=rl(a[0],a[1],Z(.238+i*.88)),d=rl(a[1],a[2],.371+i*.59),f=n*(t+.5)/o,p=n/o;e.box(0,f,0,c,p+.002,c,Q(u,.956+.092*l)),e.box(0,f,0,c*.935,p+.002,c*.935,Q(d,.88+.12*l),uc/4,0,0,202),i>.39&&e.box(-c*.46,f,c*.507,c*.074,p,.035,a[3],0,0,0,255),l>.83&&e.box(c*.065,f,c*.51,c*.539,p,.03,Q(a[2],.916)),i>.73&&e.box(0,f,c*.512,c*.46,p,.033,rl(a[2],a[3],.612),uc/4,0,0,221)}}function dd(e,t){let n=e.r;for(let t=0;t<32;t++){let r=dc*t/32,i=n.between(1.48,2.1);td(e,Math.cos(r)*i,Math.sin(r)*i,n.between(.31,.622),!1,void 0,.012,n.one([0xb4dcff,8885690,9944531]))}for(let[r,i,a,o,s]of[[-.36,-.63,4.355,1.05,.11],[.88,-.512,3.376,.799,-.37],[-1.11,-.068,2.95,.693,.481],[.083,.511,2.978,.91,-.139],[-.73,.67,2.387,.664,.196],[1.314,.084,2.18,.697,-.534],[.811,.918,1.714,.566,-.231],[-.138,1.313,1.277,.52,.314]])e.at(r,-.097,i,n.between(-.29,.43),()=>ud(e,t,a,o),1,s,-i*.036);for(let r=0;r<22;r++){let i=r/22*dc;e.at(1.52*Math.cos(i),.118,1.51*Math.sin(i),-i,()=>ud(e,t,n.between(.39,1.296),n.between(.14,.364)),1,n.between(-.801,.16))}}let ef=[[[.02,.92],[-.17,1.28],[.14,1.62],[-.04,1.85],[.31,2.02],[.43,2.36],[.81,2.82]],[[.02,.92],[.26,.68],[.14,.36],[.39,.12],[.28,-.29],[.52,-.72],[.41,-1.03]],[[-.17,1.28],[-.44,1.23],[-.66,1.42],[-.91,1.25],[-1.42,1.11],[-1.59,.78],[-1.94,.76]],[[.26,.68],[.67,.88],[.94,.62],[1.13,.77],[1.38,.55],[1.83,.57],[2.09,.19]],[[.14,.36],[-.24,.17],[-.43,.31],[-.77,-.03],[-1.31,-.23],[-1.4,-.54]],[[.14,1.62],[.68,1.67],[.96,1.84],[1.32,1.76]]].flatMap(e=>e.slice(1).map(([t,n],r)=>{let[i,a]=e[r],o=t-i,s=n-a;return{a:i,b:a,dx:o,dy:s,k:1/(o*o+s*s)}}));function tf(e,t){let n=1;for(let r of ef){let i=e-r.a,a=t-r.b,o=Z((r.dx*i+r.dy*a)*r.k),s=i-r.dx*o,c=a-r.dy*o;n=Math.min(n,s*s+c*c)}return Math.sqrt(n)}function nf(e,t){let n=e.getAttribute(`position`).array,r=new Uint8Array(n.length/3*2);if(e.setAttribute(`excavate`,new W(r,2,!0)),t===`forest`||t===`mine`||t===`snow`)for(let e=0,i=0;e<n.length;e+=12,i+=8){let a=(n[e]+n[e+6])*.5,o=(n[e+1]+n[e+7])*.5,s=(n[e+2]+n[e+8])*.5,c,l;if(t===`forest`){if(s<.16||o<.83||o>1.91||Math.abs(a)>.72)continue;let e=$(Math.floor(a*19),Math.floor(o*17),33),t=o-(1.353+.139*a+.034*e);c=.817*(Math.abs(a-.036)/.637)**1.55+Math.abs(t)*2.64+e*.108-.064,l=Math.abs(t)<.048?.065:t>0?.39+.21*e:.67+.31*e}else if(t===`mine`){if(s<-.91||o<.145)continue;let e=o*.787-s*.617,t=Math.hypot(a,e-.92),n=tf(a,e);if(n>.119)continue;let r=$(Math.floor(a*16),Math.floor(o*16),Math.floor(s*16));c=.329*t+Math.max(0,n-.038)*5.39+r*.058,l=n<.046?.694+r*.292:.056+.097*r}else{if(o<.44||Math.abs(a)>2.17)continue;let e=$(Math.floor(o*13),Math.floor(a*5));c=.14+.174*o+.062*Math.sin(a*5.45+s*2.7)+.09*e,l=.341+e*.651}if(!(c>1))for(let e=0;e<8;e+=2)r[i+e]=Math.max(4,Math.round(c*255)),r[i+e+1]=Math.round(l*255)}}function rf({zone:e,variant:t,compact:n}){let r=new cu(1958,e===`river`?512:65536);e===`mine`?r.at(0,0,0,.184,()=>ad(r,t)):e===`meadow`?r.at(0,0,0,.468,()=>sd(r,t)):e===`river`?cd(r,t):e===`snow`?dd(r,t):r.at(0,0,0,-.207,()=>ed(r,t,!0,n));let i=r.finish(n&&e!==`river`);return nf(i,e),i}self.onmessage=({data:e})=>{let t=rf(e),{center:{x:n,y:r,z:i},radius:a}=t.boundingSphere,o={...e,positions:t.getAttribute(`position`).array,normals:t.getAttribute(`normal`).array,paint:t.getAttribute(`paint`).array,excavate:t.getAttribute(`excavate`).array,index:t.getIndex().array,sphere:[n,r,i,a]};self.postMessage(o,{transfer:[o.positions.buffer,o.normals.buffer,o.paint.buffer,o.excavate.buffer,o.index.buffer]})}})();',u2=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,l2],{type:`text/javascript;charset=utf-8`});function d2(e){let t;try{if(!(t=u2&&(self.URL||self.webkitURL).createObjectURL(u2)))throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(l2),{name:e?.name})}}var f2=[[[.02,.92],[-.17,1.28],[.14,1.62],[-.04,1.85],[.31,2.02],[.43,2.36],[.81,2.82]],[[.02,.92],[.26,.68],[.14,.36],[.39,.12],[.28,-.29],[.52,-.72],[.41,-1.03]],[[-.17,1.28],[-.44,1.23],[-.66,1.42],[-.91,1.25],[-1.42,1.11],[-1.59,.78],[-1.94,.76]],[[.26,.68],[.67,.88],[.94,.62],[1.13,.77],[1.38,.55],[1.83,.57],[2.09,.19]],[[.14,.36],[-.24,.17],[-.43,.31],[-.77,-.03],[-1.31,-.23],[-1.4,-.54]],[[.14,1.62],[.68,1.67],[.96,1.84],[1.32,1.76]]].flatMap(e=>e.slice(1).map(([t,n],r)=>{let[i,a]=e[r],o=t-i,s=n-a;return{a:i,b:a,dx:o,dy:s,k:1/(o*o+s*s)}}));function p2(e,t){let n=1;for(let r of f2){let i=e-r.a,a=t-r.b,o=Y((r.dx*i+r.dy*a)*r.k),s=i-r.dx*o,c=a-r.dy*o;n=Math.min(n,s*s+c*c)}return Math.sqrt(n)}function m2({zone:e,variant:t,compact:n}){let r=new S0(1958,e===`river`?512:65536);e===`mine`?r.at(0,0,0,.184,()=>function(e,t){let n=new C0(.088,5.76,4.47,5.76),r=e.r,i=[[-.24,1.53,-.42,1.61,1.812,1.39],[-1.235,.87,.49,.863,1.334,1.02],[1.223,.68,.14,.961,1.348,1.38],[.293,.72,.975,1.18,1.292,.938],[1.055,1.63,-.664,.63,1.221,.94],[-.443,.216,1.34,.953,.675,.636],[-1.205,.18,-1.03,1.15,.62,.948]];for(let e=0;e<i.length;e++){let[r,a,o,s,c,l]=i[e];n.lobe(r,a,o,s,c,l,(n,i,u,d,f,p,m)=>{let h=(n-r)/s,g=(i-a)/c,_=(u-o)/l;if(i<-.035||d>.86+X(f>>1,p>>1,m>>1)*.172+.21*X(f>>3,m>>3,p>>3)||g>.793+h*.131||h>.76+.12*_||_>.786-.079*g+.11*h)return 0;let v=X(f>>2,m>>2,p+f>>2),y=X(f,p,m),b=x1(n*1.07+u*1.23,i*1.96-n*.7,15+t),x=S1(n*.74-u*.67+t,i*.78+n*.36,191),S=.68+.28*v+.19*y+.12*X(f>>1,p>>2,m>>1)+.09*i-.12*e/6,C=y1(my[t],S*(b>.69?.747:1.04));return Math.abs(x-.47)<.027&&v>.41?y1(C,.467):(b>.662+v*.084||Math.abs(x-.46)<.053&&b>.51)&&v>.189&&y>.16?b1(y1(hy[t],.654+v*.551),0xffead1,y>.79?.421:0):C},0,1.24)}e.voxels(n,0,0,0,.104);for(let[n,i,a,o]of[[-.61,2.77,.5,.61],[1.28,1.34,1.24,.434],[-1.42,.84,1.41,.365],[.4,.72,1.89,.409],[-1.69,1.65,.53,.27]])for(let s=0;s<5;s++){let s=r.between(.36,1.02)*o;e.at(n+r.between(-.19,.19),i+r.between(-.108,.06),a+r.between(-.066,.03),r.angle(),()=>{cy(e,r.shade(hy[t]),0xffefd9,s,s*.671)},1,r.between(-.85,.85),r.between(.24,1.01))}for(let n=0;n<21;n++){let i=m1*n/21,a=r.between(1.69,2.34);tv(e,Math.sin(i)*a,Math.cos(i)*a,r.between(.14,.46),!1,void 0,0,my[t])}}(r,t)):e===`meadow`?r.at(0,0,0,.468,()=>by(r,t)):e===`river`?function(e,t){let n=[0xe82f16,0xe77717,0xde3839,0xf29604][t];e.at(0,0,0,.381,()=>{e.box(0,.146,0,.24,.251,.238,0xefebe0),e.box(0,.062,0,.264,.14,.263,n),e.box(0,.294,0,.201,.105,.2,n),e.box(0,.443,0,.069,.242,.067,5581853),e.box(0,.582,0,.097,.128,.097,n),e.box(0,.211,0,.262,.064,.26,3420452),e.box(-.066,.332,.092,.057,.055,.064,0xffecc9,0,0,0,255)},1.365,.143)}(r,t):e===`snow`?function(e,t){let n=e.r;for(let t=0;t<32;t++){let r=m1*t/32,i=n.between(1.48,2.1);tv(e,Math.cos(r)*i,Math.sin(r)*i,n.between(.31,.622),!1,void 0,.012,n.one([0xb4dcff,8885690,9944531]))}for(let[r,i,a,o,s]of[[-.36,-.63,4.355,1.05,.11],[.88,-.512,3.376,.799,-.37],[-1.11,-.068,2.95,.693,.481],[.083,.511,2.978,.91,-.139],[-.73,.67,2.387,.664,.196],[1.314,.084,2.18,.697,-.534],[.811,.918,1.714,.566,-.231],[-.138,1.313,1.277,.52,.314]])e.at(r,-.097,i,n.between(-.29,.43),()=>vy(e,t,a,o),1,s,-i*.036);for(let r=0;r<22;r++){let i=r/22*m1;e.at(1.52*Math.cos(i),.118,1.51*Math.sin(i),-i,()=>vy(e,t,n.between(.39,1.296),n.between(.14,.364)),1,n.between(-.801,.16))}}(r,t):r.at(0,0,0,-.207,()=>ev(r,t,!0,n));let i=r.finish(n&&e!==`river`);return function(e,t){let n=e.getAttribute(`position`).array,r=new Uint8Array(n.length/3*2);if(e.setAttribute(`excavate`,new os(r,2,!0)),t===`forest`||t===`mine`||t===`snow`)for(let e=0,i=0;e<n.length;e+=12,i+=8){let a=(n[e]+n[e+6])*.5,o=(n[e+1]+n[e+7])*.5,s=(n[e+2]+n[e+8])*.5,c,l;if(t===`forest`){if(s<.16||o<.83||o>1.91||Math.abs(a)>.72)continue;let e=X(Math.floor(a*19),Math.floor(o*17),33),t=o-(1.353+.139*a+.034*e);c=.817*(Math.abs(a-.036)/.637)**1.55+Math.abs(t)*2.64+e*.108-.064,l=Math.abs(t)<.048?.065:t>0?.39+.21*e:.67+.31*e}else if(t===`mine`){if(s<-.91||o<.145)continue;let e=o*.787-s*.617,t=Math.hypot(a,e-.92),n=p2(a,e);if(n>.119)continue;let r=X(Math.floor(a*16),Math.floor(o*16),Math.floor(s*16));c=.329*t+Math.max(0,n-.038)*5.39+r*.058,l=n<.046?.694+r*.292:.056+.097*r}else{if(o<.44||Math.abs(a)>2.17)continue;let e=X(Math.floor(o*13),Math.floor(a*5));c=.14+.174*o+.062*Math.sin(a*5.45+s*2.7)+.09*e,l=.341+e*.651}if(!(c>1))for(let e=0;e<8;e+=2)r[i+e]=Math.max(4,Math.round(c*255)),r[i+e+1]=Math.round(l*255)}}(i,e),i}function h2(e){let t=new Cs;t.setAttribute(`position`,new os(e.positions,3)),t.setAttribute(`normal`,new os(e.normals,3,!0)),t.setAttribute(`paint`,new os(e.paint,4,!0)),t.setAttribute(`excavate`,new os(e.excavate,2,!0)),t.setIndex(new os(e.index,1));let[n,r,i,a]=e.sphere;return t.boundingSphere=new ps(new U(n,r,i),a),t}var g2={forest:[1.46,.648,11.6],mine:[1.26,.604,10.8],meadow:[.77,.564,10.9],river:[.16,.518,10.9],snow:[1.48,.61,11]},_2=e=>1+Math.exp(-e*6)*(-Math.cos(e*6)-.4*Math.sin(e*6)),v2={forest:[-6.82,.81,.52,6.18],mine:[5.47,1.98,-4.04,7.27],meadow:[-6.38,2.85,-3.39,8.52],river:[-3.48,1.17,4.12,6.32],snow:[5.386,2.91,-1.388,8.46]},y2=class{canvas;gl;scene=new Ta;camera=new Ed(-1,1,1,-1,.1,100);light;stage;surface;hero=new Ec;models=new Map;special=new Ec;actors=[];tremor=0;wobble=0;wobbleV=0;punch=0;collapse=-1;incoming=-1;depletion=0;planted=-1;hover=0;screenShift=0;origin=.648;anchorY=0;targetOffset=0;parallax=new H;pointer=new H;locations=new U;sculptor;still=0;water;weather;loot;visitor;festival;aim=`empty`;bag={x:0,y:0};time=0;software=!1;economical=!1;heavyTime=0;fastTime=0;quality=`auto`;width=0;height=0;span=11.6;scale=1;motion=!0;flash=0;timeOfDay=0;sightseeing=!1;focusTime=0;celebration=!1;atView=!1;frameView;constructor(e,t){this.canvas=e,this.gl=new d1({canvas:e,alpha:!1,antialias:!1,powerPreference:`high-performance`});let n=this.gl.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`),i=r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER);this.software=/swiftshader|llvmpipe|softpipe|warp|basic render|software rasterizer/i.test(i),this.gl.setClearColor(4610340),this.light=new c0(this.gl,this.software),this.weather=new e2(this.scene,this.light),this.water=new iy(this.scene),this.loot=new py(this,t),this.visitor=new n2(this.scene,this.light),this.festival=new o2(this.scene,this.light.world),this.hero.material=this.light.hero,this.hero.layers.enable(1),this.special.material=this.light.piece,this.special.visible=!1,this.scene.add(this.hero,this.special),this.resize()}get zone(){return this.stage?.zone??`forest`}get plant(){return this.special.visible}get yOffset(){return this.origin}get target(){return this.project(0,g2[this.zone][0],0)}get base(){return this.project(0,0,0)}get crop(){let{x:e,y:t,z:n}=this.special.position;return this.project(e,t+.54,n)}get animal(){let{x:e,y:t,z:n}=this.visitor.position;return this.project(e,t+this.visitor.lift,n)}get ready(){return this.collapse<0}get viewing(){return this.sightseeing}framePhoto(e,t=0,n=0){this.frameView=e?{zoom:e,x:t,y:n}:void 0,this.screenShift=this.targetOffset=0,this.parallax.set(0,0),this.pointer.set(0,0),this.updateCamera()}view(e,t=!1){this.sightseeing!==e&&(this.sightseeing=e,this.focusTime=0,this.celebration=t,this.atView=!1,this.pointer.set(0,0),this.parallax.set(0,0),this.screenShift=0,this.targetOffset=0,this.resize())}isCurrent(e,t){return!!this.stage&&e===this.stage.zone&&t===this.stage.restored}load(e,t,n=!1){this.loot.flush(),this.surface&&(this.scene.remove(this.surface),this.surface.geometry.dispose(),this.actors.forEach(({m:e})=>{e.geometry.dispose(),this.scene.remove(e)}),this.actors=[],this.models.forEach(e=>e.dispose()),this.models.clear());let r=new w0(e,n,610491+a.indexOf(e)*9567);this.stage=r,this.visitor.load(e,this.still),e===`mine`?function(e){let t=e.b,n=t.r;wv(e);for(let t=-7;t<=7;t++){let r=t*1.78,i=n.between(3.21,6.37);gy(e,r,-8.66+n.between(-1.6,.6),n.between(1.45,2.43),i)}for(let t of[-1,1]){for(let r=-5;r<5;r++)gy(e,t*n.between(8.7,10.38),r*1.82,n.between(1.24,2.16),n.between(1.88,4.89));for(let r=0;r<7;r++)gy(e,t*n.between(4.2,9.3),n.between(5.54,8.05),n.between(.91,2.04),n.between(1.31,2.42))}for(let[t,n,r,i]of[[-2.614,-5.873,1.494,3.369],[-1.733,-4.746,1.051,2.03],[-3.158,-4.417,.891,1.356],[2.12,-6.61,1.08,2.082],[6.68,-.46,1.43,2.111],[7.36,.41,1.61,1.68],[4.15,4.778,1.325,1.728]])gy(e,t,n,r,i);(function(e){let t=e.b;t.at(-6.07,0,-4.58,.377,()=>{t.box(0,1.77,-1.76,4.41,3.568,1.19,1446167);for(let e=0;e<3;e++){let n=1.94-.32*e,r=-e*.67;for(let i of[-1,1]){pv(t,n*i,1.755,r,.39,3.51,.413,y1(8867878,1-e*.286),6),t.box(i*n,.471,r,.465,.81,.472,5784370);for(let e of[.851,2.833,3.299])t.box(i*n,e,r,.438,.137,.45,4469547);t.box((n-.387)*i,2.921,r-.029,.247,1.58,.275,7554856,0,-i*.749),t.box(n*i,3.377,r+.243,.08,.08,.093,7432023),t.box(n*i,2.84,r+.238,.07,.07,.078,8022613)}pv(t,0,3.455,r,n*2+.81,.439,.49,9527354,5)}for(let e=-1;e<=1;e++)pv(t,0,3.789,.419*e,5.064,.164,.391,t.r.one(uv),6);t.box(0,3.016,.364,1.259,.469,.082,6767141);for(let e of[-1,1])t.box(0,3.025,.419,.068,.51,.041,0xc1904d,0,e*.879),t.box(e*.147,3.128,.439,.336,.084,.057,0xa49a86,0,-e*.69);gv(e,1.927,2.41,.384,1.085),gv(e,-1.914,2.37,.399,1.08),gv(e,-.69,1.68,-1.134,.58);for(let e=0;e<14;e++){let n=e*.428-1.11;pv(t,0,.097,n,1.93,.137,.211,t.r.one(uv),3);for(let e of[-1,1])t.box(e*.667,.192,n,.114,.092,.127,9402968)}for(let e of[-1,1])t.box(.568*e,.209,1.8,.133,.179,6.191,5393736),t.box(.568*e,.315,1.8,.161,.064,6.194,8747888)}),e.ao.stamp(-6.11,-4.81,3.44,.78),bv(e,-5.27,-2.62,.377,!0,!1,.209)})(e),function(e){let t=e.b;t.at(5.47,0,-4.04,-.43,()=>{t.box(0,.067,.12,3,.143,1.97,3483686);for(let e of[-1,1])pv(t,e*1.276,2.057,0,.254,4.133,.296,7685670,5),t.box(e*1.283,.359,0,.377,.718,.438,6373410),t.box(e*1.279,.754,0,.343,.144,.353,4798259),t.box(e*.987,3.555,0,.157,.844,.174,6305054,0,-e*.788);pv(t,0,4.086,0,3.308,.25,.279,8408363,4);for(let e of[-1,1])t.box(e*.698,2.28,-.091,.028,3.32,.031,2170146);t.box(0,3.872,0,1.86,.24,.373,4999494);for(let e=0;e<15;e++)t.box(-.777+e*.11,3.851,0,.051,.32,.399,7558457);let n=e.actor(`lift`,t.xyz(0,.2,0),-.43);n.box(0,0,0,1.949,.197,1.287,4863281);for(let e of[-1,1])for(let t of[-1,1])n.box(.894*e,.783,.586*t,.086,1.61,.086,4472635),n.box(.476*e,1.607,.581*t,1.02,.087,.085,5589057),n.box(e*.886,.84,0,.094,.084,1.196,0xa47748);n.box(0,1.646,0,1.91,.083,1.223,6504491),e.restored?(hv(n,0,.098,0,.906,.133),gv(e,1.297,2.41,.262,.959)):(t.box(0,1.04,.649,3.08,.183,.148,8279337,0,.376),t.box(0,1.04,.651,3.088,.193,.157,7557420,0,-.335))}),e.ao.stamp(5.46,-4.15,3.09,.68)}(e),_v(e,-4.487,3.17,-.448,1.099),_v(e,3.36,-3.96,2.556,1),_v(e,6.085,2.854,-2.61,1.024),vv(e,[-9.11,2.13],[-5.66,4.84],3),vv(e,[7.8,2.58],[4.71,4.86],3);for(let t=0;t<12;t++){let r=t/12*m1;ey(e,Math.sin(r)*n.between(4.36,5.52),Math.cos(r)*n.between(3.93,5.96),n.between(.18,.664),5,!1)}for(let e=0;e<466;e++){let e=n.between(-9,9),r=n.between(-6,6),i=Math.hypot(e,r);if(i<2.6||i<4.2&&n.chance(.77))continue;let a=n.between(.039,.191);t.box(e,.042,r,a,a*.81,a*1.13,n.one([7425848,7430478,5786168,9863533,8548964]),n.angle(),.16,.33),n.chance(.09)&&av(t,e,0,r,a*1.42,8943921)}for(let[e,r,i]of[[-3.52,-2.915,.72],[7.34,1.364,.841],[-8.37,2.71,1.07],[2.18,-5.69,1.29],[4.293,4.33,1.11]]){for(let a=0;a<5;a++)t.at(e+n.between(-.35,.35),0,r+n.between(-.331,.328),n.angle(),()=>{cy(t,3372439,9633535,n.between(.441,1.228)*i,.266*i)},1,n.between(-.58,.53));for(let i=0;i<3;i++)ov(t,e+n.between(-.67,.67),0,r+.41+n.between(-.15,.26),n.between(.41,.9),!0)}hv(t,-6.908,0,.195,1.132,.407),hv(t,-6.896,1.143,.21,.76,.211),mv(t,-6.235,1.159,.963),hv(t,5.59,0,-1.431,.857,.469);for(let e=0;e<64;e++){let e=n.between(-9,9),r=n.between(-7,6);if(!(Math.hypot(e,r)<3.8))for(let i=0;i<6;i++)av(t,e+n.between(-.4,.4),0,r+n.between(-.38,.38),n.between(.061,.155),n.one([7500571,9670962,8742165]),3)}e.ao.stamp(0,0,3.846,.74)}(r):e===`meadow`?function(e){let t=e.b,n=t.r;wv(e),Tv(e),function(e,t,n){let r=e.b;r.at(t,0,n,.378,()=>{for(let e=0;e<15;e++){let t=1.936-e*.032,n=e<2?0xa38f76:r.r.shade(0xf5dea2,.951,1.03);r.box(0,.134+e*.273,0,t,.281,t,n),r.box(0,.138+e*.273,0,t*.98,.278,t*.98,n,.785)}for(let e=0;e<8;e++){let t=e/8*m1;r.at(Math.sin(t)*1.084,0,Math.cos(t)*1.09,t,()=>{r.box(0,2.046,-.057,.128,3.966,.112,0xa35f34,0,0,-.076);for(let e of[1.73,2.277,3.623,4.047])r.box(0,e,-.06,.953,.117,.148,8868140)})}for(let e=0;e<10;e++){let t=2.303-e*.201;r.box(0,4.072+e*.119,0,t,.173,t,e%3?0xa63514:0xcd5026),r.box(0,4.076+e*.119,0,t*.955,.171,t*.955,0xbe3c1b,.785)}r.box(0,5.384,0,.076,.607,.069,4994854),r.box(.322,5.458,0,.549,.242,.051,0xde2a0a);for(let e=-2;e<=2;e++)pv(r,e*.134,.811,1.242,.127,1.511,.141,r.r.one(uv));r.box(0,1.454,1.296,.814,.101,.136,6503467),r.box(0,.156,1.398,.872,.163,.699,9601897);for(let e of[-1,1])r.box(e*.093,2.734,.977,.117,.325,.216,0xffb929,0,0,0,255),r.box(e*.203,2.73,1.061,.064,.501,.064,7162413);gv(e,-.592,1.252,1.181,.63);let t=e.actor(`sails`,r.xyz(0,3.714,1.686),.378);t.box(0,0,-.421,.298,.292,.841,6632729);for(let n=0;n<4;n++)t.at(0,0,0,0,()=>{t.box(0,1.056,0,.092,2.168,.097,6568480);let r=n===2&&!e.restored?.75:1.55;t.box(.21,.596+r*.5,-.034,.374,r,.061,0xffdda2),t.box(.429,.594+r*.5,0,.048,r,.074,9589028);for(let e=0;e<=r+.015;e+=.254)t.box(.215,.599+e,.026,.467,.043,.061,0xac6428)},1,n*p1*.5);t.box(0,0,.117,.387,.387,.192,0xa05026,0,.661),t.box(0,0,.262,.211,.216,.139,0xe49838)}),e.ao.stamp(t,n,2.91,.56)}(e,-6.84,-3.87),vv(e,[-10.93,2.41],[-3.97,-3.67],6),vv(e,[2.52,5.12],[8.733,1.283],5,.922),vv(e,[1.11,-7.553],[5.843,-4.587],4),function(e,t,n){let r=e.b;r.at(t,0,n,-.377,()=>{pv(r,0,1.156,0,.164,2.38,.162,8738102),r.box(0,1.507,0,2.24,.104,.116,7619361),r.box(0,1.314,0,.669,.759,.459,4547442),r.box(0,1.403,.222,.419,.519,.096,3493990),r.box(.145,1.26,.299,.212,.187,.041,0xc58549);for(let e of[-1,1]){r.box(e*.563,1.493,0,.537,.278,.325,0xb14b27,0,-e*.104),r.box(e*.329,1.492,0,.081,.423,.534,0xc98638,0,e*.09),r.box(e*.614,1.503,0,.048,.282,.346,0xe59a50),r.box(e*.184,1.615,.263,.056,.055,.038,0xffd361);for(let t=0;t<7;t++)r.box(e*.91,r.r.between(1.37,1.535),r.r.between(-.121,.132),r.r.between(.195,.374),.046,.043,r.r.shade(0xf0b73e),0,r.r.between(-.328,.36))}for(let e=0;e<11;e++)r.box(r.r.between(-.307,.306),.892,r.r.between(-.188,.192),.073,r.r.between(.218,.537),.067,r.r.shade(0xe4aa37),0,r.r.between(-.4,.4));r.box(0,1.778,0,.571,.169,.453,0xc3401c),r.box(.581,1.737,-.163,.718,.133,.067,0xd54d1b,0,.087),r.box(0,2.049,0,.588,.536,.544,0xf1ba6d),r.box(0,1.899,.291,.245,.031,.067,5847334);for(let e of[-1,1])r.box(e*.153,2.082,.289,.073,.075,.059,2826270),r.box(e*.198,1.973,.281,.091,.044,.025,0xd97639);r.box(0,1.995,.324,.108,.103,.188,0xe35c1a),function(e,t,n,r){e.at(t,n,r,-.11,()=>{e.box(0,0,0,.989,.077,.969,0xb3772f,p1/4),e.box(0,.01,0,1.019,.094,1.011,0xe7b744),e.box(0,.19,0,.647,.336,.614,0xd19332),e.box(0,.104,0,.688,.102,.665,8864037);for(let t=0;t<5;t++)e.box(e.r.between(-.28,.27),.388,e.r.between(-.26,.26),.226,.064,.125,0xe6a840);e.box(.312,.291,.379,.114,.52,.034,0xe74421,0,-.496)},1,.085)}(r,0,2.31,0)},1,.055),e.ao.stamp(t,n,.582,.34)}(e,-2.945,-4.158),bv(e,-6.22,2.41,.84,!1,!0),mv(t,-6.18,2.397,.873,1.092),mv(t,-7.817,-1.342,.827),_v(e,-4.16,4.418,-.55,1.054),xy(t,4.98,-3.11,.738,1.04),xy(t,6.12,-4.397,.664,1.02),xy(t,5.531,-3.793,.688,.922,1.231),xy(t,3.752,-2.247,.556,.71);for(let[n,r,i]of[[-9.08,-5.24,.998],[9.787,-.941,1.008],[7.81,-7.84,.981],[9.041,7.23,.786],[-9.49,8.61,.91],[-10.541,.232,.923]])t.at(n,0,r,t.r.angle(),()=>ev(t,t.r.one([0,5,4]),!1),i),e.ao.stamp(n,r,2.865,.57);for(let[e,n]of[[1,-10],[5.96,-8.84],[-4.34,-10.65],[10.78,-10.24],[-9.71,-9.6]])t.at(e,0,n,.49,()=>by(t,1,!0));for(let e=0;e<57;e++){let e=n.between(-9.01,8.71),r=n.between(-7.09,6.378);if(!(Math.hypot(e,r)<5.51||r<-.5&&Math.abs(e)<3))for(let i=0;i<3;i++)Sy(t,e+n.between(-.44,.44),r+n.between(-.33,.33),n.between(.671,1.5))}for(let r=0;r<32;r++){let r=n.between(-11,11),i=n.between(-8.98,7.7);Math.abs(r)<6.71&&i>-6.51&&i<5.641||nv(t,r,i,n.between(.67,1.236),n.one([4,5,0]),n.chance(.3),e.ao)}for(let[t,r]of[[5.88,3.99],[6.02,1.991],[-4.712,-2.944],[4.15,-6.124],[-3.87,4.84],[2.99,1.459],[-3.86,.585]])ey(e,t,r,n.between(.251,.67),5),Ev(e,t-.478,r+.185);e.ao.stamp(0,0,3.997,.39)}(r):e===`river`?function(e){let t=e.b,n=t.r;wv(e),Tv(e),function(e){let t=e.b,n=2.356;for(let r of[-1,1]){for(let i=0;i<42;i++){let a=n+r*(t.r.between(2.94,4.52)+i*.031),o=-5.893+t.r.between(-5.94,.496),s=o>-5.973?-.15:.427;tv(t,a,o,t.r.between(.64,1.493),!0,e.ao,s)}nv(t,n+r*4.15,-7.476,1.486,4,!1,e.ao,.712),nv(t,n+r*4.686,-5.241,.984,5,!1,e.ao),ay(t,n+r*3.247,-4.526999999999999,1.239),ay(t,n+r*3.452,-4.359,.867)}for(let[n,r,i,a]of[[-.61,-6.27,.981,.678],[.586,-6.12,.31,.814],[1.336,-6.505,.248,.91],[2.16,-6.235,.19,.769],[.005,-5.61,.626,.295],[.448,-6.42,.563,.834],[1.035,-6.031,.277,.851],[2.888,-5.547,.486,.754],[2.526,-5.464,.23,.541],[2.469,-6.82,.294,.922],[3.214,-5.531,.333,.549],[4.715,-5.686,.381,.834],[5.121,-5.563,.551,.648],[5.387,-5.786,.956,.56],[5.111,-6.462,.858,.887],[2.886,-5.884,.665,.216],[2.637,-5.409,.424,.163],[2.944,-5.461,.361,.327],[2.674,-5.141,.272,.032],[3.145,-5.211,.305,.114],[2.854,-5.277,.372,-.054],[5.046,-5.055,.459,.011],[.195,-5.184,.403,-.011]])tv(t,n,r,i,!0,e.ao,a)}(e),function(e){let t=e.b;t.at(-4.664,.11,-1.813,.482,()=>{for(let e of[-1,1]){t.box(0,.119,e*.781,3.83,.287,.182,6635564);for(let n of[-1,1]){let r=n*1.72,i=e*.871;fv(t,r,.216,i,.174,1.301,0,p1*.5);for(let e=0;e<3;e++)t.box(r,.587+e*.059,i,.344,.043,.346,0xc79758,.25+e*.12)}}for(let e=-6;e<=6;e++){let n=t.r.one(dv);pv(t,e*.299,.321,0,.284,.138,t.r.between(2.05,2.29),n,5);for(let n of[-1,1])t.box(e*.299,.391,.747*n,.045,.02,.051,4339241)}mv(t,.722,.427,.617,.408,!0),t.box(.737,1.042,.454,.049,.52,.056,0xb47d39,.21,-.19),t.box(.756,1.305,.429,.083,.115,.083,0xe93f18),gv(e,-1.378,.781,.571,.806),t.box(-.53,.506,-.565,.568,.252,.342,8410413,-.14),t.box(-.539,.644,-.568,.593,.059,.364,0xb69654,-.14),t.box(-.579,.601,-.362,.086,.093,.051,3620673,-.14),t.box(.182,.446,-.62,.243,.088,.197,7438466,.08)}),e.ao.stamp(-4.48,-1.79,3.5,.58,1.714,.47);let n=[[-3.411,.551,-2.631],[-2.63,1.14,-2.411],[-1.85,1.676,-2.069],[-1.257,1.984,-1.721],[-.81,2.101,-1.367]];for(let e=1;e<n.length;e++)t.beam(n[e-1],n[e],.091-e*.014,e===1?7816738:0xa55821),t.box(...n[e],.093,.079,.087,0xd3c58f,.478);t.box(-2.951,.792,-2.39,.239,.225,.21,4739160,.452,.285),t.box(-2.921,.761,-2.292,.157,.126,.112,0xa27b42,.452,.285)}(e),_v(e,-6.304,-.275,-.438,1.083),_v(e,6.168,2.453,2.62,.92),vv(e,[-10.233,3.135],[-6.532,5.841],4),vv(e,[7.813,2.977],[4.093,5.471],4),hv(t,-7.422,0,1.385,.813,.573),mv(t,-8.302,1.271,.894),fv(t,-5.385,.094,5.07,.148,2.336,.976);for(let[n,r,i]of[[-5.377,-5.621,.817],[-7.137,-4.119,.64],[-6.868,1.923,.815],[6.06,2.828,.71],[5.113,4.27,1.13],[8.46,-4.147,1.102],[7.54,-1.849,.619]])ey(e,n,r,i,7),nv(t,n-.571,r-.581,i*.817,5,!1,e.ao),Ev(e,n-.626,r+.49);for(let[r,i,a]of[[-8.842,-5.197,1.1],[-5.39,-9.244,.841],[10.363,-4.716,.977],[9.641,1.339,.848],[7.373,8.249,.86],[-10.36,6.749,.95]])t.at(r,-.1,i,n.angle(),()=>ev(t,n.one([4,5,0]),!1),a),e.ao.stamp(r,i,3.1,.571);for(let r=0;r<39;r++){let r=n.between(-11,11),i=n.between(-8,7.63);xv(e.zone,r,i)>1.38&&Math.abs(i)>3.491&&nv(t,r,i,n.between(.51,1.212),n.one([4,5,0]),n.chance(.4),e.ao)}for(let t=0;t<10;t++)ly(e.actor(`fish`,[n.between(-.523,.617),-.117,n.between(-3.667,3.941)],n.angle(),n.between(.473,.841)),n.one([1594209,2246485,1525338]),1588038);for(let t=0;t<3;t++)ly(e.actor(`float`,[t*m1/3,0,0],0,t===0?1.31:.921),8235956,4414316);e.restored&&function(e){for(let t=-5;t<=5;t++){let n=1-t*t*.021;pv(e,t*.285,.063,0,.295,.13,1.34*n,e.r.one(dv));for(let r of[-1,1])for(let i=0;i<3;i++){let a=i===2?0xbf7438:i===1?9850151:6304553;e.box(t*.285,.114+i*.108+.004*t*t,r*(.606+i*.052)*n,.347,.12,.112,a,t*.088*r)}}for(let t of[-1,1])e.box(t*1.516,.277,0,.158,.434,.737,7881254),e.box(t*.632,.322,0,.321,.091,1.273,0xc6894a);e.box(.029,.483,.121,2.48,.085,.076,8210468,.416,.08),e.box(-1.266,.38,.699,.525,.096,.261,0xac6835,.417),e.box(.681,.522,-.185,.557,.323,.479,6767915,.141),e.box(.681,.704,-.185,.604,.042,.49,0x99551e,.141),e.box(-.33,1.537,-.041,.089,2.748,.093,7820082),e.box(-.331,2.933,-.042,.125,.11,.13,0xe9ba51),e.beam([-.523,.822,-.141],[1.271,1.073,.028],.066,9197353),e.beam([-.493,2.65,-.049],[1.208,1.013,.051],.04,0xa46e43),e.beam([-1.52,.451,0],[-.33,2.772,-.041],.022,0xe5cc92),e.beam([1.54,.451,0],[-.33,2.78,-.041],.022,0xe5cc92);for(let t=0;t<19;t++){let n=t/19,r=(1-n)*1.58+.031,i=.224*Math.sin(n*p1),a=t===0||t===15?0xb23520:t===1||t===14?0xd95525:e.r.one([0xffefc8,0xffedc1,0xf5dfb1]);if(e.box(-.247+r*.5,.92+t*.088,i,r,.156,.079,a,-.04,.097*(1-n),0,207),t<14){let n=(1-t/14)*.745;e.box(-.443-n*.5,.84+t*.101,i*.75,n,.151,.066,t<2?0xc44029:0xffe6bd,.09,-.095,0,211)}}for(let t=0;t<8;t++)e.box(-.4-t*.076,2.786+.05*Math.sin(t*.88),.03*Math.sin(t*.8),.085,.221-t*.02,.035,t===3?0xffbe38:0xc52c17)}(e.actor(`boat`,[-3.482,-.026,4.12],.277,.912))}(r):e===`snow`?function(e){let t=e.b,n=t.r;wv(e);for(let t=-6;t<=6;t++)gy(e,t*2.091,n.between(-11.56,-8.81),n.between(1.25,2.74),n.between(2.712,5.771),!0);for(let r of[-1,1]){for(let t=0;t<9;t++){let i=t*1.63-8.079;gy(e,r*n.between(8.86,11.38),i,n.between(.94,2.014),n.between(1.011,3.921),!0)}for(let i=0;i<16;i++){let i=n.between(1.241,9.731)*r,a=n.between(-9.162,-6.14);sv(t,i,a,n.between(1.5,4.83),!0),e.ao.stamp(i,a,1.632,.38)}}for(let[n,r,i]of[[-5.06,-3.12,4.91],[-3.4,-5.412,3.78],[-6.43,-1.77,3.58],[-8.671,-3.64,4.78],[-7.35,3.141,4.92],[-8.41,1.01,3.162],[-5.21,6.835,3.88],[7.851,-2.36,3.222],[7.13,3.571,4.34],[6.06,5.13,3.373],[4.662,6.489,2.73],[8.679,7.13,4.72]])sv(t,n,r,i,!0),e.ao.stamp(n,r,i*.499,.426);(function(e,t,n){let r=e.b,i=r.r;r.at(t,0,n,-.514,()=>{for(let e=0;e<22;e++){let t=1.135-.017*e,n=e<3?9669004:e>=8&&e<12?0xbf4324:0xf9dfaa,a=e*.174+.087;for(let e=0;e<12;e++){let o=e*m1/12;r.box(Math.sin(o)*t,a,Math.cos(o)*t,t*.549,.176,.162,i.shade(n,.924,1.063),o),i.chance(.44)&&r.box(Math.sin(o)*(t+.091),a+.035,Math.cos(o)*(t+.091),.166,.036,.027,i.shade(n,.68,.94),o)}}for(let e=-2;e<=2;e++)pv(r,e*.147,.856,1.139,.143,1.572,.189,r.r.one(uv));for(let e of[-1,1]){r.box(e*.432,.903,1.212,.159,1.71,.288,6177843),r.box(0,1.723,1.252,1.143,.164,.292,5650222),r.box(.21,1.035,1.272,.099,.098,.101,0xfab630);for(let t=0;t<4;t++)r.box(0,.274-t*.066,1.461+t*.244,1.224,.139,.283,e===1?8945810:0xc2e7fa)}gv(e,-.654,1.491,1.018,.667);for(let e of[-p1*.5,0,p1*.5])r.at(Math.sin(e)*.987,2.716,Math.cos(e)*.987,e,()=>{r.box(0,0,0,.406,.576,.117,5849911),r.box(0,0,.067,.289,.469,.074,0xffbc41,0,0,0,255),r.box(0,0,.122,.058,.489,.073,7356978),r.box(0,0,.122,.332,.063,.078,7356978)});r.box(0,3.861,0,2.141,.163,2.134,7619897),r.box(0,3.87,0,2.129,.151,2.126,7554104,.785),r.box(0,3.989,0,2.164,.106,2.169,0xd4f7ff);for(let e=0;e<8;e++){let t=e*m1/8;r.box(Math.sin(t)*.756,4.526,Math.cos(t)*.756,.073,1.087,.078,3484201,t),r.box(Math.sin(t)*1.149,4.176,Math.cos(t)*1.149,.049,.46,.046,5456453),r.box(Math.sin(t+p1/8)*1.061,4.375,Math.cos(t+p1/8)*1.061,.958,.053,.061,4930361,t+p1/8)}e.restored?(r.box(0,4.547,0,.891,.89,.837,0xffc12e,p1/4,0,0,255),r.box(0,4.601,0,.897,.797,.883,0xffedab,0,0,0,255),r.at(0,4.55,0,0,()=>e.glow(3.1,0xffd871))):(r.box(0,4.42,0,.741,.74,.744,3228260,.456),r.box(0,4.539,0,.73,.407,.734,6194855,.102));for(let e=0;e<8;e++){let t=1.914-e*.216,n=e===6||e===0?7418412:0xcc3a22;r.box(0,5.08+e*.105,0,t,.114,t,n),r.box(0,5.082+e*.105,0,t*.959,.114,t*.966,n,.785),r.box(-t*.13,5.141+e*.105,0,t*.731,.059,t,0xeaf9ff,.785)}r.box(0,6.015,0,.171,.41,.178,0xe7ae34)}),e.ao.stamp(t,n,2.64,.58)})(e,5.386,-1.388),_v(e,-4.41,2.352,-.626),_v(e,3.47,3.759,2.656),vv(e,[-7.116,1.218],[-3.514,4.023],3),vv(e,[6.943,1.62],[3.772,4.892],4),vv(e,[-3.636,-4.917],[1.605,-6.265],5),hv(t,6.944,0,.293,.918,-.371),mv(t,6.311,.81,.799);for(let r=0;r<108;r++){let i=n.between(-10,10),a=n.between(-7.459,6.983);if(Math.hypot(i,a)<3.184||Math.hypot(i-4.817,a)<1.405)continue;let o=n.between(.123,.826);if(tv(t,i,a,o,!1,e.ao,0,n.one([0xa3bad8,0xc0e7f2,0xdfebf5,0xb3bdd7])),r%3==0)for(let e=0;e<6;e++)av(t,i+n.between(-.468,.448),0,a+o,n.between(.135,.325),n.one([8557243,6524307,0x98b28e]),4);r%5==0&&t.at(i,0,a,-.362,()=>vy(t,2,o+n.between(.113,.59),o*.51))}e.ao.stamp(0,0,3.42,.605)}(r):function(e){let t=e.b,n=t.r;wv(e),Tv(e),function(e,t,n,r){let i=e.b;i.at(t,0,n,r,()=>{for(let e=-6;e<=6;e++)pv(i,e*.219,1.035,-.78,.212,2.09,.104,i.r.one(uv)),pv(i,e*.22,.12,0,.217,.13,1.86,i.r.one(dv));for(let e of[-1,1]){for(let t of[-1,1]){let n=e*1.29,r=t*.72;pv(i,n,1.13,r,.201,2.28,.208,i.r.one(uv),5),i.box(n,.194,r,.257,.338,.261,6112559),i.box(n,.36,r,.27,.078,.277,cv),i.box(n-e*.18,1.96,r,.118,.616,.178,i.r.one(uv),0,e*.73)}for(let t=0;t<5;t++)pv(i,e*1.265,.28+t*.339,0,.119,.315,1.48,i.r.one(uv));i.box(0,2.113,.79*e,3.01,.231,.16,9457963),i.box(e*1.27,2.11,.89,.075,.08,.062,cv)}for(let e of[-1,1])i.at(0,2.91,0,0,()=>{i.box(0,-.098,.721*e,3.49,.117,1.59,6764056);for(let t=0;t<4;t++)for(let n=-5;n<=5;n++){let r=n*.309+(t%2?-.052:.017),a=(.197+t*.365)*e,o=i.r.one([8868650,0xb57736,0xbb8549,0x9a612e,9985586,8474667]);pv(i,r,.055-t*.027,a,.304,i.r.between(.072,.093),i.r.between(.448,.496),o,3),i.box(r,.108-t*.027,a-.121*e,.028,.02,.026,6702122)}for(let t of[-1,1])i.box(t*1.704,-.102,.72*e,.14,.164,1.61,7619108)},1,0,e*.553);i.box(0,3.013,0,3.61,.14,.162,8998955),i.box(0,3.084,0,3.56,.046,.161,0xcf8c48);for(let e=0;e<4;e++)for(let t=0;t<5-Math.floor(e*.5);t++)fv(i,-.94+t*.445+(e%2?.089:0),.384+e*.384,i.r.between(.065,.19),.205,i.r.between(1.46,1.71),i.r.between(-.021,.022));gv(e,1.25,1.614,1.003,.8),mv(i,1.97,.436,1.04),fv(i,-.21,.222,1.362,.22,1.38,1.29),fv(i,-.61,.183,1.842,.178,1.49,1.18),i.box(-1.6,.47,.38,.3,.86,.27,lv,0,-.18)}),e.ao.stamp(t,n,3.31,.75,2.26,r),e.ao.stamp(-4.869999999999999,-3.53,.92,.4)}(e,-6.47,-3.76,.49),vv(e,[-5.58,-4.88],[-2.2,-7.12],3),vv(e,[3.98,3.8],[7.43,1.04],3,.93),vv(e,[-10.6,1.13],[-6.3,4.82],4,1.03),_v(e,-4.66,3.52,-.65,1.04),_v(e,4.87,-4.95,2.59,.97),e.restored?bv(e,-6.82,.52,.89):(hv(t,-7.84,.02,.165,.81,.39),mv(t,-7.03,.403,.861),e.ao.stamp(-7.495,.26,1.177,.39)),t.at(5.43,.41,.88,.57,()=>{fv(t,0,0,0,.49,.79,0,p1/2),t.box(.124,.981,0,.075,.841,.083,0xb67936,.066,-.45),t.box(-.05,.562,0,.398,.21,.091,8094605,.03,-.39),t.box(-.05,.461,0,.421,.095,.086,0xd4d3bd,.03,-.39)}),e.ao.stamp(5.43,.88,1.15,.42);for(let e=0;e<5;e++)fv(t,6.32+e%3*.381,.195+Math.floor(e/3)*.338,1.49-e%3*.22,.178,1.44,.646);for(let e=0;e<30;e++){let e=n.between(4.79,6.18),r=n.between(.05,1.97);t.box(e,.042,r,.065,.037,.157,n.one([0xc37d37,0xf7cb79,0xab621e]),n.angle(),.3)}for(let[t,n,r]of[[-4.42,-.57,.44],[-5.77,2.75,.65],[-8.75,2.09,1.19],[-6.89,-7.54,.99],[-4.22,-9.6,1.32],[3.86,-2.61,.91],[5.81,-2.59,.35],[4.16,4.71,.65],[7.56,2.76,.97],[9.65,1.38,.71],[2.67,-6.44,.68],[2.63,2.25,.25],[-3.13,4.44,.29],[-1.85,-1.62,.26]])ey(e,t,n,r);for(let[n,r,i]of[[-4.26,-6.73,.91],[-6.56,-8.32,1.55],[-8.67,-2.48,1.01],[-8.09,-1.37,.64],[-6.34,3.5,1.04],[-7.66,3.53,.81],[-4.748,5.63,1.1],[4.47,-3.68,.74],[5.22,-3.54,.84],[7.61,-.3,.91],[6.62,3.32,1.09],[5.1,4.29,.94],[1.68,-7.72,.87],[3.37,-7.58,.8],[8.99,1.94,.97],[6.22,-6.37,1.12],[-2.62,-9.85,1.45]])nv(t,n,r,i,t.r.one([4,5,4,0]),t.r.chance(.51),e.ao);for(let r=0;r<24;r++){let i=n.between(-13,12),a=r<12?n.between(-13,-10):n.between(6.6,9.3);xv(e.zone,i,a)>.05&&nv(t,i,a,n.between(.83,1.61),4,n.chance(.3),e.ao)}for(let[r,i,a]of[[-11.6,-6.8,.85],[-8.58,-10.51,.92],[-4.06,-13,.8],[2.87,-11.99,.81],[11.24,-6.27,.69],[-11.87,2.94,1.074],[11.92,2.14,.89],[-9.42,8.8,.87],[8.43,9.31,.91]])t.at(r,-.1,i,n.angle(),()=>ev(t,n.one([4,5,4]),!1),a),e.ao.stamp(r,i,3.58,.53);for(let[n,r]of[[-4.9,.55],[-2.07,.62],[-1.45,1.08],[1.39,.93],[1.97,.78],[.72,-1.53],[3.25,-2.17],[4.74,.56],[5.68,3.225],[-5.55,3.52],[-4.01,-3.53],[5.41,-5.12]])Ev(e,n,r,t.r.one([0xfffaf0,0xfff6ce,0xffd028]),t.r.int(3,6));for(let[n,r,i]of[[-1.24,.671,1.19],[-.985,.878,.82],[1.38,.18,.79],[-4.08,3.05,.84],[-4.19,3.15,.59],[3.3,-1.84,.84],[-6.29,-1.91,.73]])ov(t,n,0,r,i),e.ao.stamp(n,r,.39,.31);e.ao.stamp(0,0,2.72,.51),e.ao.stamp(0,.18,1.207,.42)}(r),(e===`forest`||e===`river`)&&function(e){let t=e.b,n=t.r,r=e.zone===`forest`,i=(e,t)=>r?7.7+.35*e+.64*Math.cos(e*.75):-.39*e+.56*Math.sin(e*.61)+t*(4.5+1.09*Math.cos(e*.45));for(let a=0;a<(r?1:2);a++){let o=a?-1:1;for(let a=0;a<68;a++){let s=n.between(-13,10),c=i(s,o)+n.between(-.13,.91)*o;!r&&c<0&&s>-3&&s<.1||r&&c>11||(a%3==0?ay(t,c,s,n.between(.47,1.15)):tv(t,c,s,n.between(.11,.49),!0,e.ao,-.08))}for(let e=0;e<19;e++){let e=n.between(-11,6),a=i(e,o)-n.between(.41,2.1)*o;if(!(r&&a>10.9||!r&&Math.abs(e)<2.78))for(let r=0;r<5;r++)oy(t,a+n.between(-.43,.44),e+n.between(-.38,.35),n.between(.18,.39),r===0)}}}(r),this.water.show(r),this.weather.set(e,r.lamps),this.light.atmosphere(e,r.ao,r.lamps),this.surface=new Ec(r.b.finish(),this.light.world),this.surface.layers.enable(1),this.surface.layers.enable(2),this.scene.add(this.surface);for(let e of r.actors){let t=new Ec(e.model.finish(),this.light.world);t.position.set(...e.p),t.rotation.y=e.yaw,t.scale.setScalar(e.scale),this.actors.push({a:e,m:t}),this.scene.add(t)}this.collapse=this.incoming=this.planted=-1,this.special.visible=!1,this.depletion=0,this.hero.scale.setScalar(1),this.wobble=this.wobbleV=this.punch=this.tremor=0,this.hero.rotation.set(0,0,0),this.hero.position.setScalar(0),this.source(t),this.resize()}geometry(e){let t=this.models.get(e);if(t)return t;let n=m2({zone:this.zone,variant:e,compact:this.software});return this.models.set(e,n),n}prepare(e){if(!this.models.has(e)){if(this.sculptor===void 0)try{let e=this.sculptor=new d2;e.onmessage=({data:e})=>{e.zone===this.zone&&!this.models.has(e.variant)&&this.models.set(e.variant,h2(e))},e.onerror=t=>{t.preventDefault(),e.terminate(),this.sculptor=null}}catch{this.sculptor=null}if(this.sculptor)this.sculptor.postMessage({zone:this.zone,variant:e,compact:this.software});else{let t=this.stage,n=()=>{this.stage===t&&this.geometry(e)};`requestIdleCallback`in window?window.requestIdleCallback(n,{timeout:1300}):setTimeout(n,350)}}}progress(e){this.depletion=1-e,this.paintDamage(this.incoming>=0?1:this.depletion)}paintDamage(e){let t=this.light.hero.uniforms;t.wear.value=e,t.crumble.value=this.zone===`meadow`?e*.77:0}source(e){let t=hy[e];if(this.light.hero.uniforms.mineral.value.set((t>>16)/255,(t>>8&255)/255,(t&255)/255),this.paintDamage(this.depletion),this.zone===`river`)for(let{a:t,m:n}of this.actors){if(t.kind!==`float`)continue;let r=new S0(73,132);ly(r,s2[e],c2[e]),n.geometry.dispose(),n.geometry=r.finish()}this.weather.tint(e),this.hero.geometry=this.geometry(e),this.light.cached||(this.light.shadowDirty=!0),this.prepare((e+1)%4)}observeFrame(e){return this.quality!==`auto`||this.software||this.economical||this.time<1.6?!1:(this.heavyTime+=Math.min(.1,e),e<.035&&(this.fastTime+=e),!!(this.heavyTime>2.65&&(this.economical=this.fastTime/this.heavyTime<.32,this.heavyTime=this.fastTime=0,this.economical)))}resize(){this.width=this.canvas.clientWidth||innerWidth,this.height=this.canvas.clientHeight||innerHeight;let e=this.quality===`auto`&&(this.software||this.economical)?`low`:this.quality,t=Math.sqrt((this.software?472e3:155e4)/(this.width*this.height)),n=e===`low`?Math.min(1.38,devicePixelRatio,t):e===`high`?Math.min(devicePixelRatio,2.4,Math.sqrt(845e4/this.width/this.height)):Math.min(devicePixelRatio,1.8,2180/this.width,Math.sqrt(42e5/this.width/this.height));this.gl.setPixelRatio(n),this.gl.setSize(this.width,this.height,!1),this.light.resize(this.canvas.width,this.canvas.height,e),this.surface&&(this.light.cached?this.surface.layers.disable(0):this.surface.layers.enable(0)),this.light.cached&&this.parallax.set(0,0);let r=this.width/this.height,i=this.zone,a=i===`forest`?8.41:8.77;if(this.span=Math.max(g2[i][2],a/r),this.origin=h1(i===`forest`?.581:.551,g2[i][1],g1((r-.6)/.45)),i===`forest`){if(r<.91){this.origin=Math.max(this.origin,.604);let e=Math.min(this.height*.21,132);this.span=Math.max(this.span,7.36/(this.origin-e/this.height))}else this.height<565&&(this.origin=.596,this.span=Math.max(12.94,this.span))}if(this.span=Math.min(this.span,Math.max(11.45,30/r),22.4,65/r),this.sightseeing){let[,e,,t]=v2[i];this.span=Y(Math.max(t,5.83/r),5.41,Math.min(14.86,23/r)),this.origin=.459+.787*e/this.span}this.scale=this.height/this.span,this.bag={x:this.width/2-140,y:this.height-55},this.anchorY=this.span*(this.origin-.5),this.updateCamera()}panelWidth(e){this.targetOffset=Math.min(this.width*.22,e*.48)}updateCamera(){let e=this.parallax,t=this.span*.5,n=this.span*.5*this.width/this.height,r=this.camera,i=this.frameView,a=this.anchorY+(i?i.y*2*t:this.light.cached?0:this.tremor*.018*Math.sin(this.time*113)),o=i?i.x*2*n:this.screenShift/this.height*this.span+this.tremor*.021*Math.sin(this.time*92),[s,,c]=v2[this.zone],l=this.sightseeing?s*(this.width>this.height*1.15?.927:1):0,u=this.sightseeing?c:0;r.zoom=i?.zoom??(this.sightseeing&&!this.light.cached&&this.motion?1+.085*g1(this.focusTime/2.95):1),r.position.set(l+e.x*1.03,23.5+e.y*.68,u+30),r.lookAt(l,0,u),r.left=-n+o,r.right=n+o,r.top=t+a,r.bottom=-t+a,r.updateProjectionMatrix(),r.updateMatrixWorld()}project(e,t,n){let r=this.locations.set(e,t,n).project(this.camera);return{x:(1+r.x)*.5*this.width,y:(1-r.y)*.5*this.height}}toWorld(e,t){let n=this.locations.set(2*e.x/this.width-1,1-2*e.y/this.height,0).unproject(this.camera),r=this.camera.getWorldDirection(new U),i=(t-n.z)/r.z;return n.addScaledVector(r,i)}probe(e,t){if(this.special.visible){let n=this.crop;if(Math.hypot(n.x-e,n.y-t)<Math.max(33,this.scale*.92))return`special`}let n=this.animal;if(Math.hypot(n.x-e,n.y-t)<Math.max(22,this.scale*.531))return`visitor`;let r=this.base,i=(e-r.x)/this.scale,a=(r.y-t)/this.scale,o=!1;switch(this.zone){case`forest`:o=(i/3.39)**2+((a-3.93)/2.92)**2<1.035||Math.abs(i)<1.17&&a>=-.44&&a<4||Math.abs(i)<1.67&&a>-.69&&a<.46;break;case`mine`:o=(i/2.54)**2+((a-1.11)/2.45)**2<1.1;break;case`snow`:o=(i/2.78)**2+((a-1.51)/2.94)**2<1.12;break;case`meadow`:o=Math.abs(.89*i+.73*a-.39)<2.78&&Math.abs(.45*i-1.45*a+.64)<3.15;break;case`river`:o=(i/2.71)**2+(a/1.82)**2<1.17}return o?`source`:`empty`}move(e,t){return this.pointer.set(Y((e/this.width-.5)*2,-1,1),Y(t/this.height*2-1,-1,1)),this.aim=this.probe(e,t),this.canvas.classList.toggle(`friendly`,this.aim===`visitor`),this.loot.catchAt(e,t)?`loot`:this.aim}leave(){this.aim=`empty`,this.canvas.classList.remove(`friendly`),this.pointer.set(0,0)}bonus(e,t=-1){if(this.special.visible=e,!e){this.aim===`special`&&(this.aim=`empty`);return}this.planted=0;let n=new S0(4543,1024),r=this.zone;if(r===`forest`)nv(n,0,0,.81,5,!0);else if(r===`mine`)ov(n,.03,0,-.08,2.65,!0),ov(n,.53,0,.21,1.62,!0),ov(n,-.39,0,.28,1.39,!0);else if(r===`river`||r===`snow`)sy(n,0,.12,0,2.29,r===`river`);else{for(let e=0;e<20;e++)av(n,n.r.between(-.45,.45),0,n.r.between(-.41,.4),n.r.between(.19,.48),n.r.one([3238951,5867798,9289005]));for(let e=0;e<4;e++){let t=e*p1/2;n.box(Math.sin(t)*.282,.61,Math.cos(t)*.282,.368,.165,.374,7652620,t+.76,0,-.32),n.box(Math.sin(t)*.369,.69,Math.cos(t)*.369,.29,.092,.23,0xa9d91b,t)}}this.special.geometry.dispose(),this.special.geometry=n.finish();let i=Math.min(r===`meadow`?3.88:3.28,this.width/this.scale*.374),a=r===`forest`?1.22:r===`meadow`?.9:.41,o=this.project(t*i,.54,a),s=this.animal;Math.hypot(o.x-s.x,o.y-s.y)<Math.max(68,this.scale*1.52)&&(t*=-1),this.special.position.set(t*i,0,a)}strike(e,t,n,r,i){let a=this.zone,o=this.base,s=(i.x-o.x)/this.scale,c=(o.y-i.y)/this.scale,l;if(t)l=[this.special.position.x,.57,this.special.position.z];else if(a===`river`)l=[0,.18,.05];else if(a===`meadow`)l=[Y(s,-2.61,2.61),1.25,Y((.92-c)/.617,-2.18,2.24)];else{let e=a===`forest`&&c>2.42,t=Y(s,e?-2.64:a===`forest`?-.52:-1.84,e?2.64:a===`forest`?.52:1.84),n=a===`forest`?e?1.99:.72:Math.max(.4,2.141-.31*t*t-.5*Math.max(0,c-1.42));l=[t,Y((c+.618*n)/.785,.52,e?6.33:a===`forest`?2.51:3.34),n]}this.loot.launch(a,l,e.drops,r,t,e.broken||e.shower),this.motion&&this.weather.burst(...l,e.shower?3.14:e.broken?2.45:e.crit?1.67:1,t,e.crit),e.shower&&this.motion&&this.weather.golden(...l),a===`river`&&this.water.ripple(l[0],l[2]),t?this.bonus(!1):(this.punch=e.crit?1.3:1,this.wobbleV=(Math.random()>.5?1:-1)*.86,e.broken?(this.visitor.startled(),this.incoming=n,this.collapse=0,this.tremor=this.motion?.91:0):e.crit&&(this.tremor=this.motion?.65:0))}animateSource(e){let t=this.time;this.punch=Math.max(0,this.punch-e*6.71);let n=+!!this.motion,r=this.zone,i=Math.min(.034,e);this.wobbleV+=(this.wobble*-342-this.wobbleV*16.5)*i,this.wobble+=this.wobbleV*i,this.tremor=Math.max(0,this.tremor-e*5.61);let a=this.hero;this.hover=h1(this.hover,+(this.aim===`source`),1-Math.exp(-e*12)),this.light.hero.uniforms.pulse.value=this.punch*(this.motion?.5:.115)+this.hover*.095,a.rotation.z=(this.wobble+(r===`forest`?.0023*Math.sin(t*1.55):0))*n;let o=1;if(this.collapse>=0){this.collapse+=e;let t=this.collapse;t<.19?o=this.motion?Math.max(.018,1-g1(t/.195)):1:(this.incoming>=0&&(this.source(this.incoming),this.incoming=-1),o=this.motion?Y(_2((t-.189)*3.76),.018,1.11):1,t>=.438&&(this.collapse=-1,this.light.cached||(this.light.shadowDirty=!0)))}let s=this.punch*n;if(a.scale.set(o*(1+s*.029),Math.max(.003,o*(1-s*.044)),o*(1+s*.025)),r===`river`&&this.water.cast(a,s,this.still),this.special.visible){this.planted+=e;let n=this.motion?_2(this.planted*1.88):1;this.special.scale.setScalar(n*(this.aim===`special`?1.13:1));let[r,i,a]=this.special.position.toArray();this.weather.dots.add(r,i+.48,a+.45,2.8,0xffcb29,.336);for(let e=0;e<5;e++){let n=t*1.83+e*1.256;this.weather.dots.add(r+.89*Math.cos(n),.412+.49*Math.sin(e*3+t*2),a+.59*Math.sin(n),.303,0xffef6a,.92,!0)}}}render(e){if(this.time+=e,this.sightseeing&&(this.focusTime+=e,this.celebration&&!this.atView&&this.focusTime>.41&&this.motion)){let[e,t,n]=v2[this.zone];this.weather.golden(e,t*.63,n+.748),this.atView=!0}let t=+!!this.motion;this.still+=e*t,this.timeOfDay=this.zone===`mine`?0:g1((.5-.5*Math.cos(this.still*m1/297)-.41)/.59)*.91,this.light.cached||this.parallax.lerp(this.motion?this.pointer:new H,1-Math.exp(-e*3.2)),this.screenShift=h1(this.screenShift,this.targetOffset,this.motion?1-Math.exp(-e*11):1),this.updateCamera(),this.water.tick(this.still,e),this.visitor.update(this.still,e,this.motion,this.sightseeing?18:this.width/this.scale),this.weather.update(e,t,this.time,this.gl.getPixelRatio()*this.scale*this.camera.zoom),this.festival.update(this.weather.dots,this.still,this.zone===`mine`?1:this.timeOfDay);let n=this.still;if(this.zone===`river`){this.hero.position.y=.045*Math.sin(n*3.1)-(this.motion?this.punch*.314:0)-this.depletion*.068,this.hero.rotation.y=.36*Math.sin(n*1.8);for(let e=0;e<129;e++){let t=(n*(.82+e%4*.151)+e*1.151)%1,r=2.447+Math.sin(397*e+3.341)*2.302,i=.066+4*t*(1-t)*(.224+.177*Math.cos(21*e)),a=-5.316+t*.635+Math.cos(e*13)*.167+.162*Math.sin(r*2.7);this.weather.dots.add(r,i,a,.101,0xd4f2ff,.79),e%4==0&&this.weather.dots.add(r,i*.74,a-.14,.78,0xbcebed,.17)}}if(this.zone===`snow`){for(let e=0;e<17;e++){let t=e*3.411+n*.631;this.weather.dots.add(Math.sin(t)*1.936,1.874+Math.cos(e*13.2+n)*1.451,Math.cos(t)*1.91,.336,0xe3fbff,.526+.47*Math.sin(e+n*2.39),!0)}if(this.stage.restored){this.weather.dots.add(5.384,4.687,-.761,5.08,0xffd469,.65);for(let e=0;e<61;e++){let t=e*.131,r=n*.912;this.weather.dots.add(5.386+Math.cos(r)*t,4.514+.094*t,-1.388+Math.sin(r)*t,1.19+t*.314,0xffcf67,.084*(1-e/61))}}}for(let{a:e,m:r}of this.actors){if(e.kind===`boat`&&(r.position.y=e.p[1]+.067*Math.sin(n*1.92),r.rotation.z=.045*Math.sin(n*1.49)),e.kind===`fish`){let t=e.p[2]+.814*Math.sin(n*.619+e.phase),i=n*.369+e.phase;r.position.set(e.p[0]+Math.sin(i)*2.65-t*.39,e.p[1]-.157+Math.sin(n*1.67+e.phase)*.023,t),r.rotation.y=Math.atan2(-.525*Math.cos(n*.619+e.phase),Math.cos(i))+.143*Math.cos(n*6+e.phase)}if(e.kind===`float`){let i=n*.606+e.p[0],a=1.633+Math.sin(n+.5*e.phase)*.267+.398*this.punch*t-.712*this.depletion;r.position.set(Math.sin(i)*a,-.31+Math.sin(n*1.57+e.phase)*.034+.093*this.depletion,Math.cos(i)*a),r.rotation.y=i+.137*Math.sin(n*7+e.phase),r.rotation.z=.137*Math.cos(n*2+e.phase)}e.kind===`sails`&&(r.rotation.z=.598-(this.stage.restored?this.still*.44:0)),e.kind===`lift`&&this.stage.restored&&(r.position.y=e.p[1]+(1-Math.cos(this.still*.69))*.802)}this.animateSource(e),this.loot.update(e,this.bag),this.weather.dots.end(),this.flash=Math.max(0,this.flash-e*.42),this.light.draw(this.scene,this.camera,this.still,t,this.flash,this.timeOfDay)}},b2=e=>window.amberAssets?.[e]??`./`+e;function x2(){return{tracked:-1,muted:!1,music:48,ambient:56,sounds:72,quality:`auto`,motion:!matchMedia(`(prefers-reduced-motion: reduce)`).matches,continuous:!1,numbers:!0,showHints:!0,garlands:!0}}var S2=`ambervale/save/v1`,C2=S2+`/backup`;function w2(e){if(!e||e.length>24e4)return null;try{let t=JSON.parse(e);if(!t||t.game!==`Ambervale`||!ae(t.state))return null;let n=oe(t.state).s,r=x2(),i=t.preferences;if(i&&typeof i==`object`){for(let e of[`muted`,`motion`,`continuous`,`numbers`,`showHints`,`garlands`])typeof i[e]==`boolean`&&(r[e]=i[e]);for(let e of[`sounds`,`music`,`ambient`])Number.isFinite(i[e])&&(r[e]=Math.max(0,Math.min(100,i[e])));Number.isInteger(i.tracked)&&i.tracked>=0&&i.tracked<n.contracts.length&&(r.tracked=i.tracked),[`auto`,`low`,`high`].includes(i.quality)&&(r.quality=i.quality)}return{game:`Ambervale`,timestamp:Number(t.timestamp)||0,state:n,preferences:r}}catch{return null}}var T2=class{ok=!0;savedAt=0;recovered=!1;conflict=!1;observed=null;last=``;read(){try{let e=this.observed=localStorage.getItem(S2),t=w2(e),n=t??w2(localStorage.getItem(C2));return this.savedAt=n?.timestamp??0,this.last=t?e:``,this.recovered=!!n&&!t,n}catch{return this.ok=!1,null}}current(){if(this.conflict)return!1;try{if(localStorage.getItem(`ambervale/save/v1`)===this.observed)return!0;this.conflict=!0}catch{}return this.ok=!1,!1}serialize(e,t,n){let r=structuredClone(e.s);for(let e of n)r.bag[e.id]+=e.count,r.found[e.id]+=e.count;return JSON.stringify({game:`Ambervale`,timestamp:Date.now(),state:r,preferences:t})}save(e,t,n){if(!this.current())return!1;try{let r=this.serialize(e,t,n);this.last&&localStorage.setItem(C2,this.last),localStorage.setItem(S2,r),this.observed=this.last=r,this.savedAt=Date.now(),this.ok=!0}catch{this.ok=!1}return this.ok}download(e,t,n){let r=this.serialize(e,t,n),i=document.createElement(`a`);i.href=URL.createObjectURL(new Blob([r],{type:`application/json`})),i.download=`Ambervale-`+new Date().toISOString().slice(0,10)+`-`+e.s.step+`.json`,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}},E2={forest:`wood`,mine:`stone`,meadow:`grass`,river:`water`,snow:`crystal`},e4={forest:1,mine:5,meadow:3,river:4,snow:2},t4=[1,2,3,4,5],n4={pickup:.212,rare:.31,tap:.364,open:.394,craft:.48,quest:.446},r4=class{pref;ctx;master;taps;bg;nature;echo;samples=new Map;soundscape=null;soundtrack;plainBackground;plainVoices=new Map;paused=!0;song=1;queue=[];songTimer=0;lastSample=0;lastDing=-1;lastRare=-2;chain=0;zone=`forest`;request=0;constructor(e){this.pref=e}get active(){return!this.paused&&(this.ctx?this.ctx.state===`running`:this.soundtrack?.paused===!1)}connection(){let e=this.ctx=new AudioContext({latencyHint:`interactive`}),t=(t,n=1)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r},n=e.createDynamicsCompressor();n.threshold.value=-7,n.ratio.value=5,n.knee.value=6,n.attack.value=.004,n.release.value=.22,n.connect(e.destination),this.master=t(n),this.taps=t(this.master),this.bg=t(this.master),this.nature=t(this.master),this.echo=e.createGain();for(let[n,r,i]of[[.096,.222,-.42],[.174,.152,.59],[.307,.087,-.26],[.454,.044,.29]]){let a=e.createDelay(.6),o=e.createBiquadFilter(),s=e.createStereoPanner();a.delayTime.value=n,o.type=`lowpass`,o.frequency.value=2700-n*2830,s.pan.value=i,this.echo.connect(a).connect(o).connect(s).connect(t(this.taps,r))}this.volumes(!0),this.effectSet(this.zone);for(let e of Object.keys(n4))this.load(e)}file(e){let t=`audio/`+e+`.mp3`,n=b2(t);return!this.ctx&&n.startsWith(`blob:`)&&location.protocol===`file:`?`./public/`+t:n}playlist(){this.song=e4[this.zone],this.queue=t4.filter(e=>e!==this.song),this.soundtrack=new Audio;let e=this.soundtrack;e.preload=`auto`,this.ctx?this.ctx.createMediaElementSource(e).connect(this.bg):this.volumes(!0),e.onended=()=>{this.queue.length||(this.queue=[...t4]);let e=e4[this.zone],t=e!==this.song&&this.queue.includes(e)?e:this.queue.find(e=>e!==this.song)??1;this.queue=this.queue.filter(e=>e!==t),this.song=t,window.clearTimeout(this.songTimer),this.songTimer=window.setTimeout(()=>{this.songTimer=0,this.paused||this.playSong(!0)},11300)}}prepare(){if(!(this.ctx||typeof AudioContext>`u`||this.pref.muted))try{this.connection();let e=this.ctx;e?.state===`running`&&e.suspend().then(()=>{if(!this.paused)return e.resume()}).catch(()=>{})}catch{this.disconnect()}}disconnect(){this.ctx?.close().catch(()=>{}),this.ctx=void 0,this.samples.clear()}start(){if(!this.soundtrack)try{!this.ctx&&typeof AudioContext<`u`&&this.connection(),this.playlist()}catch{this.disconnect(),this.playlist()}let e=this.ctx;(e?.state===`suspended`||String(e?.state)===`interrupted`)&&e?.resume().catch(()=>{}),this.paused?(this.paused=!1,this.playSong(),this.environment()):this.soundtrack?.paused&&!this.soundtrack.ended&&!this.songTimer&&this.playSong()}playSong(e=!1){let t=this.soundtrack;t&&!this.songTimer&&((!t.src||e||t.ended)&&(t.src=this.file(`music-`+this.song)),t.play().catch(()=>{}))}suspend(){this.paused=!0,this.soundtrack?.pause(),this.plainBackground?.pause();for(let e of this.plainVoices.keys())e.pause();this.plainVoices.clear(),this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>{})}volumes(e=!1){if(!this.ctx){let e=this.pref,t=+!e.muted;this.soundtrack&&(this.soundtrack.volume=t*e.music*.0071),this.plainBackground&&(this.plainBackground.volume=t*e.ambient*.0038);for(let[n,r]of this.plainVoices)n.volume=Math.min(1,t*r*e.sounds/72);return}let t=this.pref,n=this.ctx.currentTime,r=(t,r)=>{t.gain.cancelScheduledValues(n),e?t.gain.value=r:t.gain.setTargetAtTime(r,n,.039)};r(this.master,+!t.muted),r(this.taps,t.sounds/72),r(this.bg,t.music*.0071),r(this.nature,t.ambient*.0038)}load(e){let t=this.samples.get(e);if(t)return t;let n=b2(`audio/`+e+`.mp3`),r=fetch(n).then(e=>e.arrayBuffer()).then(e=>this.ctx.decodeAudioData(e)).catch(()=>null);return this.samples.set(e,r),r}effectSet(e){let t=E2[e];for(let e=1;e<=4;e++)this.load(t+`-`+e);this.load(`break-`+t),this.load(`grass-1`)}async environment(){if(!this.ctx){if(this.plainBackground?.dataset.zone!==this.zone){this.plainBackground?.pause();let e=this.plainBackground=new Audio(this.file(`amb-`+this.zone));e.loop=!0,e.dataset.zone=this.zone,this.volumes()}this.paused||this.plainBackground.play().catch(()=>{});return}if(this.soundscape?.zone===this.zone)return;let e=++this.request,t=this.zone,n=await this.load(`amb-`+t);if(!n||this.request!==e||this.zone!==t)return;let r=this.ctx,i=r.currentTime,a=this.soundscape;a&&(a.gain.gain.cancelScheduledValues(i),a.gain.gain.setTargetAtTime(0,i,.306),a.voice.stop(i+1.6),this.samples.delete(`amb-`+a.zone));let o=r.createBufferSource(),s=r.createGain();o.buffer=n,o.loop=!0,o.connect(s),s.connect(this.nature),s.gain.value=0,s.gain.setTargetAtTime(1,i,.412),o.start(),this.soundscape={voice:o,gain:s,zone:t}}location(e){this.zone=e,this.ctx&&this.effectSet(e),this.soundtrack&&this.environment()}plainSample(e,t,n){if(this.plainVoices.size>=9||this.paused||this.pref.muted||!this.pref.sounds)return;let r=new Audio(this.file(e));r.volume=Math.min(1,t*this.pref.sounds/72),r.playbackRate=n,this.plainVoices.set(r,t);let i=()=>this.plainVoices.delete(r);r.onended=i,r.play().catch(i)}async sample(e,t,n,r,i=!1){let a=this.ctx;if(this.paused||this.pref.muted)return;if(!a){this.plainSample(e,t,n),i&&window.setTimeout(()=>{this.zone===`mine`&&this.plainSample(e,t*.24,n)},143);return}let o=performance.now(),s=await this.load(e);if(!s||performance.now()-o>470||this.paused)return;let c=a.createBufferSource(),l=a.createGain(),u=a.createStereoPanner();c.buffer=s,c.playbackRate.value=n,u.pan.value=Math.min(.76,Math.max(-.76,r)),l.gain.value=t,c.connect(l).connect(u).connect(this.taps),i&&u.connect(this.echo),c.start()}hit(e,t,n){let r=n?`grass`:E2[this.zone],i=(this.lastSample+1+Math.floor(Math.random()*3))%4;this.lastSample=i;let a=e&&!n?`break-`+r:r+`-`+(n?1:i+1),o=(e?.606:.56)*(t?1.13:1)*(this.zone===`mine`?1.09:1);this.sample(a,o,(.959+Math.random()*.082)*(t?1.06:1),Math.random()*.2-.1,this.zone===`mine`)}cue(e,t=0){if(this.paused)return;let n=this.ctx?.currentTime??performance.now()/1e3,r=1;if(e===`pickup`){let e=n-this.lastDing;if(e<.071)return;this.lastDing=n,this.chain=e<.395?Math.min(this.chain+1,5):0,r=.953+this.chain*.046+Math.random()*.039}if(this.ctx&&(e===`rare`||e===`quest`)){if(e===`rare`&&n-this.lastRare<.68)return;this.lastRare=n,this.bg.gain.cancelScheduledValues(n),this.bg.gain.setTargetAtTime(this.pref.music*.0035,n,.038),this.bg.gain.setTargetAtTime(this.pref.music*.0071,n+1.4,.51)}(e===`tap`||e===`craft`)&&(r=.973+Math.random()*.073),this.sample(e,n4[e],r,t)}},i4={ChevronRight:[[`path`,{d:`m9 18 6-6-6-6`}]],ChevronDown:[[`path`,{d:`m6 9 6 6 6-6`}]],ChevronLeft:[[`path`,{d:`m15 18-6-6 6-6`}]],Camera:[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`}],[`circle`,{cx:`12`,cy:`13`,r:`3`}]],Settings:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],Check:[[`path`,{d:`M20 6 9 17l-5-5`}]],X:[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Menu:[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],CircleHelp:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`}],[`path`,{d:`M12 17h.01`}]],Volume2:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],VolumeX:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],LockKeyhole:[[`circle`,{cx:`12`,cy:`16`,r:`1`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`}]],Minus:[[`path`,{d:`M5 12h14`}]],Plus:[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],ArrowRight:[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],ArrowUp:[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],ArrowLeft:[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],ArrowUpRight:[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],Sparkles:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],MapPin:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`}],[`circle`,{cx:`12`,cy:`10`,r:`3`}]],RotateCcw:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],Download:[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],Upload:[[`path`,{d:`M12 3v12`}],[`path`,{d:`m17 8-5-5-5 5`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}]],Expand:[[`path`,{d:`m15 15 6 6`}],[`path`,{d:`m15 9 6-6`}],[`path`,{d:`M21 16v5h-5`}],[`path`,{d:`M21 8V3h-5`}],[`path`,{d:`M3 16v5h5`}],[`path`,{d:`m3 21 6-6`}],[`path`,{d:`M3 8V3h5`}],[`path`,{d:`M9 9 3 3`}]],Shrink:[[`path`,{d:`m15 15 6 6m-6-6v4.8m0-4.8h4.8`}],[`path`,{d:`M9 19.8V15m0 0H4.2M9 15l-6 6`}],[`path`,{d:`M15 4.2V9m0 0h4.8M15 9l6-6`}],[`path`,{d:`M9 4.2V9m0 0H4.2M9 9 3 3`}]],MousePointer2:[[`path`,{d:`M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z`}]],Hand:[[`path`,{d:`M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2`}],[`path`,{d:`M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2`}],[`path`,{d:`M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8`}],[`path`,{d:`M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`}]],Zap:[[`path`,{d:`M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z`}]],History:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}],[`path`,{d:`M12 7v5l4 2`}]],BookOpen:[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],Info:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],Flag:[[`path`,{d:`M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`}]],MoveRight:[[`path`,{d:`m18 8 4 4-4 4`}],[`path`,{d:`M2 12h20`}]],Star:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`}]],Trophy:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`}],[`path`,{d:`M4 22h16`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`}]],CheckCheck:[[`path`,{d:`M18 6 7 17l-5-5`}],[`path`,{d:`m22 10-7.5 7.5L13 16`}]],Keyboard:[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],Mouse:[[`rect`,{x:`5`,y:`2`,width:`14`,height:`20`,rx:`7`}],[`path`,{d:`M12 6v4`}]],Sun:[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],Leaf:[[`path`,{d:`M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20`}],[`path`,{d:`M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13`}]],Clock:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],Eye:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],CircleCheck:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16 9-5.5 5.5L8 12`}]],Hammer:[[`path`,{d:`m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9`}],[`path`,{d:`m18 15 4-4`}],[`path`,{d:`m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5`}]],Bell:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]],ArrowDown:[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]],Search:[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]]},Z=(e,t=20)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i4[e].map(([e,t])=>`<`+e+` `+Object.entries(t).map(([e,t])=>e+`="`+t+`"`).join(` `)+` />`).join(``)}</svg>`,a4={forest:`mira`,mine:`bart`,meadow:`lada`,river:`savva`,snow:`veya`},o4={forest:`Плотница`,mine:`Шахтёр`,meadow:`Хозяйка мельницы`,river:`Лодочник`,snow:`Смотрительница`},s4={forest:`axe`,mine:`pick`,meadow:`sickle`,river:`rod`,snow:`hammer`},c4=(e,t)=>s4[e]+(t>=7?`-3`:t>=4?`-2`:``),l4={forest:{icon:`squirrel`,name:`Рыжая белка`},mine:{icon:`mouse`,name:`Полевая мышь`},meadow:{icon:`hen`,name:`Хохлатка`},river:{icon:`duck`,name:`Кряква`},snow:{icon:`hare`,name:`Заяц-беляк`}},u4={bag:`Рюкзак`,tools:`Инструменты`,craft:`Ремесло`,perks:`Навыки`,orders:`Заказы`,map:`Карта долины`,config:`Настройки`,end:`Маяк зажжён`,guide:`Как играть`,confirm:`Новая игра`,restore:`Загрузить игру`,milestone:`Путь открыт`,award:`Успехи`},d4=[`bag`,`tools`,`craft`,`perks`,`orders`],Q=(e,t=``)=>`<img class="art ${t}" alt="" draggable="false" src="${b2(`art/`+e+`.webp`)}">`,f4=new Intl.NumberFormat(`ru-RU`),p4=e=>f4.format(Math.floor(e)),m4=e=>e<1e4?p4(e):e<1e6?f4.format(Math.floor(e/100)/10)+`к`:f4.format(Math.floor(e/1e5)/10)+`м`,h4=(e,t,n,r=``)=>`<button type="button" class="${n}" data-do="${e}"${r?` aria-label="`+r+`" data-tip="`+r+`"`:``}>${t}</button>`,g4=(e,t,n=!0,r=`solid`,i=``)=>`<button type="button" class="action ${r}" data-do="${e}" ${n?``:`disabled`}${i?` aria-label="`+i+`"`:``}>${t}</button>`,_4=e=>Object.entries(e),v4=(e,t)=>Math.round(Math.min(1,e/Math.max(1,t))*100)+`%`,y4=(e,t)=>t>=0?e.s.contracts[t]:d[e.s.step];function b4(e,t){if(v(t,e.s.bag))return!1;let n=b(t,e.s.bag);return!_4(n.needs).length&&n.batches.length>0&&n.batches.every(t=>c.find(e=>t.id===e.id).step<=e.s.step)}function x4(e){return a.filter(t=>{let n=e.toolCost(t);return n&&e.unlocked(t)&&e.s.step>=n.step&&e.s.coins>=n.coins&&v(n.cost,e.s.bag)})}function S4(e){return d.findIndex(t=>t.zone===e&&!!t.landmark)+1}function C4(e,t){return t>=S4(e)}function w4(e,t,n,r){return e%10==1&&e%100!=11?t:e%10>=2&&e%10<=4&&(e%100<10||e%100>20)?n:r}var T4=e=>{let t=Math.floor(e/60);return(t>=60?Math.floor(t/60)+` ч `:``)+t%60+` мин`},E4=[`B`,`T`,`C`,`K`,`J`],e3={forest:[`rotate(24deg) scale(1.09)`,`translate(-51%,-22%) rotate(-38deg) scale(.958)`,`rotate(9deg) scale(1.04)`,246],mine:[`translate(8%,-14%) rotate(31deg)`,`translate(-53%,-17%) rotate(-44deg)`,`translate(-9%,-13%) rotate(4deg)`,255],meadow:[`translate(7%,-3%) rotate(23deg)`,`translate(-64%,6%) rotate(-57deg)`,`translate(-19%,13%) rotate(-24deg)`,219],river:[`translate(-22%,8%) rotate(-22deg)`,`translate(4%,-24%) rotate(32deg)`,`translate(1%,6%) rotate(-7deg)`,281],snow:[`translate(12%,-24%) rotate(18deg)`,`translate(-48%,-15%) rotate(-33deg)`,`translate(-11%,-16%) rotate(13deg)`,267]},t3=`
  <div id="hud">
    <div id="top-left">
      <button id="place" type="button" data-do="map" class="plaque" data-tip="Карта долины · M">
        <span class="place-art"></span>
        <span class="location-meta"><span class="place-name"></span>
          <span class="level-line"><span id="level"></span><span class="gauge xp"><i></i></span></span>
        </span>
        ${Z(`ChevronDown`,17)}
      </button>
    </div>
    <div id="top-right">
      <button id="supplies" type="button" data-do="bag" class="plaque"></button>
      ${h4(`mute`,Z(`Volume2`,21),`square plaque mute`,`Выключить звук`)}
      ${h4(`config`,Z(`Settings`,23),`square plaque config`,`Настройки · Esc`)}
    </div>
    <button id="task" type="button" data-do="task" class="plaque"></button>
    <div id="vitals" aria-hidden="true">
      <div class="vital-caption"><b></b><span></span></div>
      <div class="gauge hp"><i></i></div>
      <div id="tutorial"></div>
      <div id="spark-row" hidden><i></i><i></i><i></i></div>
    </div>
    <div id="prompt" aria-hidden="true"><div class="aim"><i></i><i></i><i></i><i></i></div><div class="swing"></div></div>
    <div id="bonus" hidden><span></span><i></i></div>
    <div id="precision" hidden>${Z(`Sparkles`,22)}</div>
    <nav id="dock" aria-label="Меню игры" class="plaque">
      ${d4.map((e,t)=>`<button type="button" id="nav-${e}" data-do="${e}" class="dock-tab" data-tip="${u4[e]} · ${E4[t]}" aria-pressed="false">${Q(e)}<span>${u4[e]}</span><i hidden></i></button>`).join(``)}
    </nav>
    <button type="button" id="travel" class="plaque" data-do="map" data-tip="Перейти в другую локацию · M">${Q(`map`)}<span>Карта</span><i hidden></i></button>
    <div id="harvest-list"></div>
    <button id="sticky" data-do="stop" type="button" class="plaque" hidden><i></i>Остановить</button>
  </div>
  <div id="shade"></div>
  <div id="landmark" hidden><small></small><h2></h2>
    <button id="leave-view" type="button" class="plaque"><span></span>${Z(`ChevronRight`,18)}</button>
  </div>
  <section id="panel" role="dialog" aria-label="Меню" hidden></section>
  <div id="touch-fx" aria-hidden="true"></div>
  <div id="craft-fx" aria-hidden="true"></div>
  <aside id="toast" aria-live="polite"></aside>
  <div id="tooltip" role="tooltip" hidden></div>
  <div class="screen-fade" aria-hidden="true"></div>
  <input id="import" type="file" accept=".json,application/json" hidden>
`,$=e=>document.querySelector(e),n3=(e,t)=>{e.textContent!==t&&(e.textContent=t)},r3=(e,t)=>{e.dataset.content!==t&&(e.innerHTML=t,e.dataset.content=t)};function i3(e,t=`bump`,n=380){e.getAnimations().forEach(e=>{e.id===t&&e.cancel()}),e.animate([{scale:`1`},{scale:`1.135`,offset:.27},{scale:`1`}],{duration:n,easing:`ease-out`,id:t})}var a3=class{sim;w;pref;lastStroke;cachedZone;manualSave(e){let t=$(`#top-right .config`);t.classList.toggle(`manual`,e);let n=e?`Настройки · Скачайте прогресс вручную`:`Настройки · Esc`;t.dataset.tip=n,t.setAttribute(`aria-label`,n)}equipped=``;schedule=0;icons=new Map;panel;bar;prompt;fx;bonus;precision;tip;vitals;notices;cursor={x:0,y:0};vitalsTop=0;auto=!1;sparkCount=-1;showingHint=!1;dockY=0;current;targetEl;plantText=``;constructor(e,t,n){this.sim=e,this.w=t,this.pref=n,$(`#ui`).innerHTML=t3,this.panel=$(`#panel`),this.notices=$(`#toast`),this.panel.addEventListener(`scroll`,()=>this.syncScroll(),!0),new ResizeObserver(()=>this.syncScroll()).observe(this.panel),this.bar=$(`.hp i`),this.prompt=$(`#prompt`),this.fx=$(`#touch-fx`),this.bonus=$(`#bonus`),this.precision=$(`#precision`),this.vitals=$(`#vitals`),new ResizeObserver(()=>this.layoutVitals()).observe(this.vitals),this.tip=$(`#tooltip`);let r=$(`#ui`);r.addEventListener(`pointerover`,e=>{if(e.pointerType!==`mouse`)return;let t=e.target.closest(`[data-tip]`);t&&t!==this.targetEl&&(this.hideTip(),this.targetEl=t,this.schedule=window.setTimeout(()=>{if(!t.isConnected)return;n3(this.tip,t.dataset.tip),this.tip.hidden=!1;let e=t.getBoundingClientRect();this.tip.style.left=Math.max(9,Math.min(innerWidth-this.tip.offsetWidth-9,e.x+e.width/2-this.tip.offsetWidth/2))+`px`,this.tip.style.top=(e.y>90?e.y-this.tip.offsetHeight-9:e.bottom+9)+`px`},480))}),r.addEventListener(`pointerout`,e=>{e.relatedTarget instanceof Node&&this.targetEl?.contains(e.relatedTarget)||this.hideTip()}),document.addEventListener(`pointerdown`,()=>this.hideTip()),this.update()}hideTip(){window.clearTimeout(this.schedule),this.tip.hidden=!0,this.targetEl=void 0}resetMessages(){this.hideTip(),this.icons.forEach(e=>clearTimeout(e.timer)),this.icons.clear(),$(`#toast`).replaceChildren(),$(`#harvest-list`).replaceChildren(),this.fx.replaceChildren()}get wide(){return innerWidth>=960&&innerHeight>=625}get isBook(){return!!this.current&&d4.includes(this.current)}get blocked(){return!!this.current&&(!this.isBook||!this.wide)}update(e=-1){let t=this.sim,n=t.s,r=n.zone,a=n.nodes[r],s=t.level(),c=this.pref;document.documentElement.classList.toggle(`still`,!c.motion),r!==this.cachedZone&&(document.body.dataset.place=r,this.cachedZone=r,r3($(`.place-art`),Q(r)),n3($(`.place-name`),i[r].name),r3($(`#supplies`),[p[r][0],p[r][1],`coin`].map(e=>`<span class="stock" data-tip="${e===`coin`?`Монеты`:o[e].name}">${Q(e)}<b id="num-${e}"></b></span>`).join(``)),$(`#world`).setAttribute(`aria-keyshortcuts`,`Space E Q F V`));let l=c4(r,n.tools[r]);this.equipped!==l&&(this.equipped=l,r3($(`.swing`),Q(l)));let u=$(`.mute`);r3(u,Z(c.muted?`VolumeX`:`Volume2`,21)),u.dataset.tip=c.muted?`Включить звук`:`Выключить звук`,u.setAttribute(`aria-label`,u.dataset.tip);for(let e of[p[r][0],p[r][1],`coin`]){let t=$(`#num-`+e),r=m4(e===`coin`?n.coins:n.bag[e]);t.textContent!==r&&t.textContent&&c.motion&&i3(t.parentElement),n3(t,r)}let[f,m]=p[r];$(`#supplies`).setAttribute(`aria-label`,`Рюкзак. `+o[f].name+` `+p4(n.bag[f])+`, `+o[m].name+` `+p4(n.bag[m])+`, монеты `+p4(n.coins)),$(`#world`).setAttribute(`aria-label`,i[r].name+`. `+i[r].sources[a.variant]+`. Прочность `+a.hp+` из `+a.max+`. Пробел для добычи, E для сбора.`),n3($(`#level`),`Ур. `+s.level),$(`.xp i`).style.width=v4(s.filled,s.total),$(`.level-line`).dataset.tip=s.level===k?`Высший уровень`:p4(s.filled)+` / `+p4(s.total)+` опыта`;let h=y4(t,e),g=!1;if(h){let e=v(h.cost,n.bag),i=b4(t,h.cost);g=e||i;let a=_4(h.cost),[s,c]=a.find(([e,t])=>t>n.bag[e])??a[0],l=n.bag[s],u=_4(b(h.cost,n.bag).needs);if(!g&&u.length){let[e,t]=u.find(([e])=>o[e].zone===r)??u[0];s=e,l=n.bag[s],c=l+t}let d=e?Z(`Check`,17)+` Заказ готов`:i?Z(`Hammer`,16)+` Можно изготовить`:Q(s)+`<span>`+o[s].name+`</span><strong>`+m4(Math.min(l,c))+` / `+m4(c)+`</strong>`;r3($(`#task`),`<span class="bust">${Q(a4[h.zone])}</span><span class="todo"><span class="objective">${h.title}</span><span class="need">${d}</span></span>${Z(`ChevronRight`,18)}`),$(`#task`).classList.toggle(`ready`,g)}else r3($(`#task`),`<span class="bust">${Q(`tower`)}</span><span class="todo"><span class="objective">Маяк зажжён</span><span class="need">Заказы жителей</span></span>${Z(`ChevronRight`,17)}`),$(`#task`).classList.remove(`ready`);if(n3($(`.vital-caption b`),i[r].sources[a.variant]),n3($(`.vital-caption span`),a.hp+` / `+a.max),this.bar.dataset.max!==String(a.max)&&(this.bar.dataset.max=String(a.max),this.bar.parentElement.style.setProperty(`--segment`,100/a.max+`%`)),this.bar.style.width=100*a.hp/a.max+`%`,n.stats.precise!==this.sparkCount){this.sparkCount=n.stats.precise;let e=$(`#spark-row`),t=e.hidden;e.hidden=!this.sparkCount,t!==e.hidden&&this.layoutVitals();let r=this.sparkCount%3;Array.from(e.children).forEach((e,t)=>e.classList.toggle(`on`,t<r)),this.sparkCount>0&&this.pref.motion&&i3(e,`precision`)}let _=c.showHints&&n.stats.hits<2;n3($(`#tutorial`),_?`Нажмите или удерживайте`:``),this.showingHint!==_&&(this.showingHint=_,this.layoutVitals());let y=(e,t,n)=>{let r=$(`#nav-`+e+` i`);r.hidden=!t,r.classList.toggle(`badge`,!!n),n3(r,n?String(n):``)};y(`orders`,g||n.contracts.some(e=>v(e.cost,n.bag))),y(`tools`,x4(t).length>0),y(`perks`,n.points>0,n.points),y(`craft`,!!h&&b4(t,h.cost)),$(`#travel i`).hidden=!(h&&t.unlocked(h.zone)&&n.zone!==h.zone&&d[n.step-1]?.unlock===h.zone)}setPage(e){this.hideTip(),$(`#craft-fx`).replaceChildren(),this.current===e||!e||this.wide&&d4.includes(e)||$(`#toast`).replaceChildren(),e||this.floatNotices(),this.current=e,document.body.classList.toggle(`panel-open`,!!e),document.body.classList.toggle(`book-open`,this.isBook),document.body.classList.toggle(`blocked`,this.blocked),this.panel.hidden=!e,e&&(this.panel.setAttribute(`aria-label`,u4[e]),this.panel.dataset.page=e,this.panel.className=this.isBook?`ledger`:`dialog `+e);for(let t of d4)$(`#nav-`+t).setAttribute(`aria-pressed`,String(e===t));this.resize()}landmark(e,t=!1){document.body.classList.toggle(`viewing`,!!e),$(`#landmark`).hidden=!e,e&&(n3($(`#landmark small`),t?i[this.w.zone].name:`Работа завершена`),n3($(`#landmark h2`),e),n3($(`#leave-view span`),t?`К карте`:`Дальше`),$(`#leave-view`).focus({preventScroll:!0}))}resize(){document.body.classList.toggle(`blocked`,this.blocked),this.panel.setAttribute(`aria-modal`,String(this.blocked)),$(`#hud`).inert=this.blocked,this.w.canvas.inert=this.blocked,this.placeNotices(),this.w.panelWidth(this.isBook&&this.wide?this.panel.offsetWidth+24:0);let e=$(`#nav-bag img`).getBoundingClientRect();this.w.bag={x:e.left+e.width/2,y:e.top+e.height/2},this.dockY=$(`#dock`).getBoundingClientRect().top,this.layoutVitals()}floatNotices(){this.notices.parentElement!==$(`#ui`)&&$(`#ui`).append(this.notices)}placeNotices(){let e=this.panel.querySelector(`header .close`);if(!this.blocked||!e)this.floatNotices();else{for(;this.notices.childElementCount>1;)this.notices.firstElementChild.remove();e.before(this.notices)}this.syncScroll()}syncScroll(){let e=this.panel.querySelector(`.scroll`),t=this.panel.querySelector(`.more-content`);if(!e||!t)return;let n=e.scrollHeight-e.clientHeight-e.scrollTop>7;e.classList.toggle(`continues`,n),!n&&t===document.activeElement&&e.focus({preventScroll:!0}),t.hidden=!n,n&&(t.style.top=e.offsetTop+e.clientHeight-25+`px`)}layoutVitals(){let e=this.w,t=e.height*[.762,.755,.776,.726,.763][a.indexOf(e.zone)],n=e.height<625?10:17,r=this.dockY-n-this.vitals.offsetHeight-(this.auto?38:0)-(this.sparkCount>0?13:0);this.vitalsTop=Math.max(e.height*.53,Math.min(t,r)),this.vitals.style.top=this.vitalsTop+`px`}tipAt(e){this.cursor=e}setAuto(e){e!==this.auto&&(this.auto=e,$(`#sticky`).hidden=!e,this.layoutVitals())}position(e,t){e.style.transform=`translate3d(`+t.x+`px,`+t.y+`px,0)`}ingredients(e=`.require .art`){if(!this.pref.motion)return[];let t=this.panel.querySelector(`.scroll`)?.getBoundingClientRect();return Array.from(this.panel.querySelectorAll(e)).map(e=>{let t=e.getBoundingClientRect();return{x:t.x+t.width*.5,y:t.y+t.height*.5,src:e.src,el:e}}).filter(e=>t&&e.y>=t.top&&e.y<=t.bottom)}assemble(e,t){if(!this.pref.motion)return;let n=this.ingredients(e),r=$(`#craft-fx`);if(!n.length)return;function i(e,t,n,i=0){r.append(e);let a=e.animate(t,{duration:n,delay:i,fill:`both`,easing:`ease-out`});a.onfinish=()=>e.remove()}r.replaceChildren(),t.slice(0,7).forEach(({src:e,x:t,y:r},a)=>{let o=n[a%n.length],s=new Image;s.src=e,s.className=`art`,s.style.left=t-17+`px`,s.style.top=r-17+`px`;let c=o.x-t,l=o.y-r,u=a%2?-1:1;i(s,[{transform:`scale(.72)`,opacity:0},{transform:`translate(`+(c*.39+34*u)+`px,`+(l*.48-24)+`px) scale(1.05) rotate(`+17*u+`deg)`,opacity:1,offset:.49},{transform:`translate(`+c+`px,`+l+`px) scale(.43)`,opacity:0}],303,a*24)}),n.forEach(({x:e,y:n,el:r},a)=>{let o=(t.length?203:0)+a*28;r.animate([{scale:`1`},{scale:`.84`,rotate:`-6deg`},{scale:`1.22`,rotate:`7deg`,filter:`brightness(1.22)`},{scale:`1`}],{duration:409,delay:o,easing:`ease-out`});for(let t=0;t<6;t++){let r=(t/6+.095)*2*Math.PI,a=22+Math.random()*18,s=document.createElement(`i`);s.style.left=e-4+`px`,s.style.top=n-4+`px`,i(s,[{opacity:0,transform:`scale(.45)`},{opacity:1,offset:.185},{opacity:0,transform:`translate(`+Math.sin(r)*a+`px,`+Math.cos(r)*a+`px) rotate(71deg) scale(1.18)`}],434,o+41+t*16)}})}sync(e,t,n=!1){let r=this.w,a=this.sim.s,o=r.aim===`source`||r.aim===`special`;this.lastStroke&&(this.current||performance.now()>=this.lastStroke.until)&&(this.lastStroke=void 0),this.prompt.hidden=this.blocked||!r.ready&&!this.lastStroke||!(o||n||this.lastStroke||a.stats.hits===0&&this.pref.showHints),this.prompt.classList.toggle(`automatic`,!o&&(n||!!this.lastStroke));let s=o?this.cursor:this.lastStroke?.p??r.target,c=Math.min(84,Math.max(46,r.height*.0715));this.prompt.classList.toggle(`left`,s.x+1.93*c>r.width||!!t&&t.x>s.x&&t.x-s.x<c*1.95&&Math.abs(t.y-s.y)<c*.83),this.position(this.prompt,s),this.prompt.classList.toggle(`mini`,r.aim===`special`),r.canvas.classList.toggle(`striking`,!this.prompt.hidden&&o);let l=r.base;if(this.vitals.style.left=l.x+`px`,this.vitals.classList.toggle(`swap`,!r.ready),this.bonus.hidden=!r.plant,r.plant){let t=r.crop;this.position(this.bonus,{x:Math.min(r.width-74,Math.max(74,t.x)),y:t.y-Math.max(r.scale*.87,39)});let n=i[r.zone].special;this.plantText!==n&&(n3(this.bonus.querySelector(`span`),n),this.plantText=n),this.bonus.style.setProperty(`--remaining`,e*100+`%`)}this.precision.hidden=!t,t&&this.position(this.precision,t)}blow(e,t,n,r,i=!1){if(this.pref.motion){if(t){let[t,n,r,i]=e3[this.w.zone],a=$(`.swing`);this.lastStroke={p:e,until:performance.now()+i*.79},a.getAnimations().forEach(e=>e.cancel()),a.animate([{transform:t},{transform:n,offset:.226},{transform:r,offset:.711},{transform:`none`}],{duration:i,easing:`ease-out`})}let r=document.createElement(`i`);r.className=`hit-ring`+(n?` golden`:``),r.style.left=e.x+`px`,r.style.top=e.y+`px`,this.fx.append(r),window.setTimeout(()=>r.remove(),420)}if(i){let t=document.createElement(`span`);t.className=`cache-burst`,t.textContent=`Золотая россыпь!`,t.style.left=Math.min(innerWidth-98,Math.max(98,e.x))+`px`,t.style.top=Math.max(138,e.y-47)+`px`,this.fx.append(t),window.setTimeout(()=>t.remove(),1230)}if(!this.pref.numbers||!t)return;let a=document.createElement(`strong`);a.className=`damage`+(n?` crit`:``),a.innerHTML=(n?Z(`Zap`,22):``)+`−`+t+(r?`<small>`+Q(`coin`)+` +1</small>`:``),a.style.left=e.x-26-Math.random()*23+`px`,a.style.top=e.y-17+`px`,this.fx.append(a),setTimeout(()=>a.remove(),831)}greet(e,t){let n=l4[this.sim.s.zone];t&&this.toast(n.name,n.icon,`Новая встреча`);let r=document.createElement(`span`);r.className=`hearts`,r.innerHTML=`<i>♥</i><i>♥</i><i>♥</i>`,r.style.left=e.x+`px`,r.style.top=e.y-36+`px`,this.fx.append(r),setTimeout(()=>r.remove(),1350)}pickup(e,t,n){if(n&&this.pref.motion){let e=document.createElement(`i`);e.className=`hit-ring golden`,e.style.left=t.x+`px`,e.style.top=t.y+`px`,this.fx.append(e),window.setTimeout(()=>e.remove(),390)}n&&this.toast(o[e.id].name+`  +`+e.count,e.id,o[e.id].kind===`rare`?`Редкая находка`:`Собрано`),this.pref.motion&&i3($(`#nav-bag img`),`grab`,232);let r=$(`#harvest-list`),i=this.icons.get(e.id);if(!i){let t=document.createElement(`div`);t.className=`gain`+(n?` special`:``),t.innerHTML=Q(e.id)+`<span>`+o[e.id].name+`</span><b></b>`,r.append(t),i={node:t,count:0,timer:0},this.icons.set(e.id,i)}i.count+=e.count,n3(i.node.querySelector(`b`),`+`+p4(i.count)),this.pref.motion&&i3(i.node.querySelector(`b`),`jump`,220),clearTimeout(i.timer),i.timer=window.setTimeout(()=>{i.node.classList.add(`vanish`),setTimeout(()=>i.node.remove(),280),this.icons.delete(e.id)},1750)}toast(e,t,n=``){let r=$(`#toast`),i=document.createElement(`div`);i.className=`notice plaque`,i.innerHTML=Q(t)+`<span>`+(n?`<small>`+n+`</small>`:``)+`<b>`+e+`</b></span>`,r.append(i);let a=this.blocked||innerWidth<=730||innerHeight<480?1:2;for(;r.childElementCount>a;)r.firstElementChild.remove();let o=this.blocked?1970:2670;window.setTimeout(()=>i.classList.add(`vanish`),o),window.setTimeout(()=>i.remove(),o+295)}transition(e,t){let n=$(`.screen-fade`);t?(n.dataset.place=t,n.innerHTML=`<div class="waypoint">${Q(t)}</div><b>${i[t].name}</b>`):(delete n.dataset.place,n.replaceChildren()),n.classList.add(`veil`),setTimeout(()=>{e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove(`veil`)))},this.pref.motion?204:12)}},o3=(e,t,n,r=``)=>`<button type="button" aria-label="`+t+`" title="`+t+`" data-photo="`+e+`">`+Z(n,19)+r+`</button>`,s3=2.75,c3=`<div class="photo-controls"><div class="photo-note" role="status"></div><div class="plaque">`+o3(`out`,`Отдалить`,`Minus`)+`<button data-photo="reset" type="button" aria-label="Сбросить масштаб" title="Сбросить масштаб">100%</button>`+o3(`in`,`Приблизить`,`Plus`)+o3(`capture`,`Скачать снимок в PNG`,`Camera`,` Снимок`)+o3(`exit`,`Вернуться в игру`,`X`)+`</div></div>`,l3=class{world;cue;root=document.createElement(`section`);panel=document.getElementById(`ui`);note;points=new Map;zoom=1;x=0;y=0;fade=0;pending=!1;taking=!1;constructor(e,t){this.world=e,this.cue=t;let n=this.root;n.hidden=!0,n.id=`photo`,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-label`,`Фоторежим`),n.tabIndex=-1,n.innerHTML=c3,this.note=n.querySelector(`.photo-note`),document.body.append(n),n.addEventListener(`pointerdown`,e=>{this.reveal(),e.button!==0||e.target.closest(`.photo-controls`)||(e.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(e.pointerId),this.points.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.classList.add(`grabbing`))}),n.addEventListener(`pointermove`,e=>{if(this.reveal(),!this.points.has(e.pointerId))return;let t=this.center();this.points.set(e.pointerId,{x:e.clientX,y:e.clientY});let n=this.center();t.span>3&&n.span>3&&this.scale(this.zoom*n.span/t.span,t),this.drag(n.x-t.x,n.y-t.y)});let r=e=>{this.points.delete(e.pointerId),this.points.size||n.classList.remove(`grabbing`)};n.addEventListener(`lostpointercapture`,r),n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r),n.addEventListener(`wheel`,e=>{e.preventDefault(),this.reveal(),this.scale(this.zoom*Math.exp(Y(-e.deltaY*(e.deltaMode?.04:.00143),-.27,.27)),{x:e.clientX,y:e.clientY})},{passive:!1}),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-photo]`)?.dataset.photo;t&&(this.reveal(),t===`exit`?this.hide():t===`capture`?this.request():this.scale(t===`reset`?1:this.zoom+(t===`in`?.25:-.25)))}),window.addEventListener(`blur`,()=>{this.points.clear(),n.classList.remove(`grabbing`)})}get active(){return!this.root.hidden}el(e){return this.root.querySelector(`[data-photo="`+e+`"]`)}show(){this.panel.inert=this.world.canvas.inert=!0,this.root.hidden=!1,document.body.classList.add(`framing`),this.world.leave(),this.scale(1),this.reveal(4400),this.root.focus({preventScroll:!0}),this.cue()}hide(){window.clearTimeout(this.fade),this.root.hidden=!0,this.points.clear(),this.root.classList.remove(`grabbing`),this.world.framePhoto(),this.panel.inert=this.world.canvas.inert=!1,document.body.classList.remove(`framing`),this.world.canvas.focus({preventScroll:!0}),this.cue()}reveal(e=2850){this.root.classList.remove(`quiet`),window.clearTimeout(this.fade),this.fade=window.setTimeout(()=>this.root.classList.add(`quiet`),e)}center(){let[e,t]=this.points.values();return t?{x:(e.x+t.x)*.5,y:(e.y+t.y)*.5,span:Math.hypot(e.x-t.x,e.y-t.y)}:{...e,span:0}}drag(e,t){let n=.5-.5/this.zoom;this.x=Y(this.x-e/(this.zoom*this.world.width),-n,n),this.y=Y(this.y+t/(this.zoom*this.world.height),-n,n),this.world.framePhoto(this.zoom,this.x,this.y)}scale(e,t){let n=Y(e,1,s3);if(t){let e=1/this.zoom-1/n;this.x+=e*(t.x/this.world.width-.5),this.y+=e*(.5-t.y/this.world.height)}this.zoom=n,this.drag(0,0),this.root.classList.toggle(`zoomed`,n>1),this.el(`in`).disabled=n>=s3,this.el(`out`).disabled=n<=1,this.el(`reset`).textContent=Math.round(n*100)+`%`,this.note.textContent=n>1?`Перетащите кадр, чтобы осмотреться`:matchMedia(`(pointer:coarse)`).matches?`Разведите пальцы или нажмите «+»`:`Приближайте колёсиком или кнопкой «+»`}request(){this.taking||(this.pending=!0)}afterDraw(){if(!this.pending)return;this.pending=!1,this.taking=!0;let e=`Ambervale-`+this.world.zone+`-`+new Date().toISOString().slice(0,19).replaceAll(`:`,`-`)+`.png`,t=t=>{if(this.taking=!1,t){let n=document.createElement(`a`),r=URL.createObjectURL(t);n.href=r,n.download=e,n.click(),window.setTimeout(()=>URL.revokeObjectURL(r),4e3)}this.active&&(this.cue(),this.note.textContent=t?`Снимок готов · PNG`:`Не удалось сохранить снимок`,this.reveal())};try{this.world.canvas.toBlob(t,`image/png`)}catch{t(null)}}key(e){let t=e.code;this.reveal(),t===`Tab`||e.metaKey||e.ctrlKey||e.altKey||(e.target===this.root||t!==`Space`&&t!==`Enter`)&&(e.preventDefault(),(t===`Escape`||t===`KeyH`)&&!e.repeat?this.hide():t===`Equal`||t===`NumpadAdd`?this.scale(this.zoom+.25):t===`Minus`||t===`NumpadSubtract`?this.scale(this.zoom-.25):t===`Digit0`?this.scale(1):!e.repeat&&(t===`Enter`||t===`KeyP`)?this.request():t.startsWith(`Arrow`)&&this.drag(t===`ArrowLeft`?54:t===`ArrowRight`?-54:0,t===`ArrowUp`?54:t===`ArrowDown`?-54:0))}},u3=``,d3=``,f3=function(){if(!document.querySelector(`link[rel=manifest]`)||!window.isSecureContext)return`hidden`;try{return!navigator.serviceWorker||!window.caches?`hidden`:(u3=new URL(`./ambervale-sw.js`,document.baseURI).href,d3=new URL(`./`,document.baseURI).href,navigator.serviceWorker.controller?.scriptURL===u3?`ready`:`available`)}catch{return`hidden`}}();async function p3(e){if(f3===`available`||f3===`failed`){f3=`loading`,e();try{let e=navigator.serviceWorker,t=await e.getRegistration(d3);if(t){let e=t.active??t.waiting??t.installing;if(e&&e.scriptURL!==u3)throw Error(`Another app is installed here`)}let n=await e.register(u3,{scope:d3,updateViaCache:`none`}),r=n.active??n.installing??n.waiting;if(!r)throw Error(`Install failed`);await new Promise((e,t)=>{let n=window.setTimeout(()=>i(!1),18e4);function i(i){window.clearTimeout(n),r?.removeEventListener(`statechange`,a),i?e():t(Error(`Could not cache files`))}function a(){r?.state===`activated`&&i(!0),r?.state===`redundant`&&i(!1)}r.addEventListener(`statechange`,a),a()}),f3=`ready`}catch{f3=`failed`}e()}}var m3={base:`Сырьё`,secondary:`Материал`,rare:`Редкая находка`,bonus:`Особая находка`,made:`Изделие`},h3=[`С собой`,`Сырьё`,`Изделия`,`Находки`],g3=(e,t=``)=>`<img alt="" class="panorama-strip ${t}" src="${b2(`art/chapter-`+e+`.webp`)}" draggable="false">`,_3=(e,t)=>{let n=f(e),r=S4(e),i=Math.max(0,Math.min(r-n,t-n)),o=d[r-1].landmark;return`<div class="chapter">${g3(e)}<div>
    <small>Глава ${a.indexOf(e)+1} · ${i} из ${r-n}</small>
    <b>${o}</b>
    <span class="grade chapter-grade">${Array.from({length:r-n},(e,t)=>`<i class="`+(t<i?`filled`:``)+`"></i>`).join(``)}</span>
  </div></div>`},v3=Object.keys(o),y3=e=>c.find(t=>t.id===e),b3=(e,t,n,r=!0)=>`<button data-do="${e}" class="choice${n?` on`:``}" aria-pressed="${n}" ${r?``:`disabled`}>${t}</button>`,x3=(e,t=``)=>`<div class="rule"><span>${e}</span>${t?`<small>`+t+`</small>`:``}</div>`,S3=e=>`<b>`+p4(e)+`</b>`,C3=e=>Z(`LockKeyhole`,15)+` После заказа № `+e;function w3(e){let t=e.s;return[{art:`fieldbook`,title:`Друзья долины`,desc:`Познакомьтесь со зверьком в каждой локации`,v:a.filter(e=>t.friends[e]).length,n:a.length},{art:`forest`,title:`Четыре кроны`,desc:`Срубите все виды дуба`,v:t.nodes.forest.cleared,n:4},{art:`berry`,title:`Вовремя`,desc:`Соберите временные источники`,v:t.stats.specials,n:20},{art:`ruby`,title:`Редкая коллекция`,desc:`Найдите все пять редких ресурсов`,v:a.filter(e=>t.found[p[e][2]]>0).length,n:5},{art:`craft`,title:`Золотые руки`,desc:`Изготовьте все изделия`,v:c.filter(e=>t.found[e.id]>0).length,n:c.length},{art:`coin`,title:`Золотая россыпь`,desc:`Попадите по 30 золотым искрам`,v:t.stats.precise,n:30},{art:`tower`,title:`Хранитель долины`,desc:`Завершите путь к маяку`,v:t.step,n:d.length},{art:`orders`,title:`Друг соседей`,desc:`Выполните просьбы жителей`,v:t.deliveries,n:25},{art:`bag`,title:`Ничего не упустить`,desc:`Откройте весь каталог предметов`,v:v3.filter(e=>t.found[e]>0).length,n:v3.length},{art:`tools`,title:`Мастер на все руки`,desc:`Доведите пять инструментов до высшего ранга`,v:a.filter(e=>t.tools[e]===8).length,n:5},{art:`perks`,title:`Век живи, век учись`,desc:`Развейте все навыки`,v:Object.values(t.perks).reduce((e,t)=>e+t,0),n:k-1}]}var T3=class{sim;hud;pref;saves;page;selected=`wood`;filter=0;recipe=`board`;returnTo;batches=1;tool=`forest`;order=-1;get pinned(){return this.pref.tracked}set pinned(e){this.pref.tracked=e}cursorZone;justUnlocked;finishedZone;importedStep=0;lastMarkup=``;opener;showAllRecipes=!1;constructor(e,t,n,r){this.sim=e,this.hud=t,this.pref=n,this.saves=r}get hasPage(){return!!this.page}get wide(){return this.hud.wide}get modal(){return this.hud.blocked}get isBook(){return this.hud.isBook}get job(){return y4(this.sim,this.order)}get bill(){return b(this.job?.cost??{},this.sim.s.bag)}costButton(e,t,n=!1){let r=this.sim.s.bag[e],a=r>=t;return h4(`material:`+e,`${Q(e)}<span>${o[e].name}<small>${o[e].kind===`made`?`Ремесло`:i[o[e].zone].name}</small></span><strong>${m4(r)}<em> / ${m4(t)}</em></strong>${Z(a?`CircleCheck`:`ChevronRight`,18)}`,`require`+(a?` met`:``)+(n?` full`:``))}cost(e,t=1){return`<div class="costs">`+_4(e).map(([e,n])=>this.costButton(e,n*t)).join(``)+`</div>`}pick(e){let t=this.sim.s,n=t.bag[e],r=o[e],i=!(r.kind===`made`?y3(e).step<=t.step:this.sim.unlocked(r.zone))&&!t.found[e];return h4(`select:`+e,`${Q(e)}${i?Z(`LockKeyhole`,14):n?`<b>`+m4(n)+`</b>`:t.found[e]?`<b>0</b>`:r.kind===`rare`||r.kind===`bonus`?`<i>?</i>`:`<b>0</b>`}`,`slot `+r.kind+(this.selected===e?` chosen`:``)+(i?` sealed`:!n&&t.found[e]?` ghost`:``),r.name+` · `+p4(n))}bag(){let e=this.sim.s,t=p[e.zone],n=v3.filter(n=>{switch(this.filter){case 1:return[`base`,`secondary`].includes(o[n].kind);case 2:return o[n].kind===`made`;case 3:return[`rare`,`bonus`].includes(o[n].kind);default:return t.includes(n)||e.found[n]>0}}),r=n.filter(e=>!t.includes(e)),a=(e,t=``)=>`<div class="slots `+t+`">`+e.map(e=>this.pick(e)).join(``)+`</div>`;n.includes(this.selected)||(this.selected=n[0]);let s=this.selected,c=o[s],l=y3(s),u=l?l.step<=e.step:this.sim.unlocked(c.zone),d=v3.filter(t=>e.found[t]).length,m=8-e.nodes[c.zone].cleared%8,h=g4(l?`recipe:`+s:`go:`+c.zone,(l?`К рецепту`:i[c.zone].name)+` `+Z(`ArrowRight`,17),!0,`line small`);return`
    <div class="split tally"><span>Найдено <b>${d} / ${v3.length}</b></span>${h4(`award`,Z(`Trophy`,17)+` Успехи`,`link`)}</div>
    <div class="choices">${h3.map((e,t)=>b3(`filter:`+t,e,this.filter===t)).join(``)}</div>
    ${this.filter?a(n):`
      <div class="chapter bag-scene">${g3(e.zone)}<div><small>Можно добыть здесь</small><b>${i[e.zone].name}</b></div></div>
      ${a(t,`nearby`)}
      ${r.length?x3(`Другие запасы`)+a(r):``}
    `}
    <div class="paper item-info bag-detail">
      ${Q(s,`large`)}<div><small>${m3[c.kind]}</small><h3>${c.name}</h3>
      <p>${c.description}</p></div>
      ${u&&c.kind===`rare`?`<p class="find-note">Редкость может выпасть при любом ударе. Каждый восьмой источник даёт её наверняка. До гарантированной находки ещё `+m+` `+w4(m,`источник`,`источника`,`источников`)+`.</p>`:``}
      <div class="split"><span class="owned">В наличии <b>${p4(e.bag[s])}</b></span>
      ${u?h:`<span class="locked">`+C3(l?.step??f(c.zone))+`</span>`}</div>
    </div>
    ${!this.filter&&!r.length?`<p class="aside">Вкладки «Сырьё», «Изделия» и «Находки» подскажут, где найти остальные предметы.</p>`:``}`}instruments(){let e=this.sim,t=e.s,n=this.tool,r=t.tools[n],o=e.toolCost(n),s=x4(e),c=t.zone===n,l=e=>1+Math.floor((e-1)/2)+Number(e===8),u=(e,t=0)=>o&&t!==e?` `+Z(`ArrowRight`,15)+` <strong>`+e+`</strong>`:``,d=e.unlocked(n),p=f(n);return`<div class="tool-tray">${a.map(r=>h4(`tool:`+r,Q(c4(r,t.tools[r]))+(e.unlocked(r)?`<b>`+t.tools[r]+`</b>`:Z(`LockKeyhole`,15))+(s.includes(r)?`<i></i>`:``),`slot`+(r===n?` chosen`:``)+(e.unlocked(r)?``:` sealed`),i[r].tool+` · `+i[r].name)).join(``)}</div>
    <div class="item-info paper tool-info">${Q(c4(n,r),`large`)}
      <div><small>${c?r>=7?`Золотая серия`:r>=4?`Малахитовая серия`:`В руках`:i[n].name}</small><h3>${i[n].tool}</h3>
      <b class="grade-label">Ранг ${r} из 8</b><div class="grade">${Array.from({length:8},(e,t)=>`<i class="`+(t<r?`filled`:``)+`"></i>`).join(``)}</div></div>
      <div class="attrs"><div>Сила удара<span>${r}${u(r+1)}</span></div><div>Добыча за удар<span>${l(r)}${u(l(r+1),l(r))}</span></div></div>
    </div>
    ${d?o?`
      ${x3([3,6].includes(r)?`Новый облик и ранг`:`Новый ранг`,Q(`coin`)+p4(t.coins))}
      ${this.cost(o.cost)}
      <div class="split money ${o.coins>t.coins?`short`:``}">${Q(`coin`)} Монеты <b>${p4(t.coins)} / ${p4(o.coins)}</b></div>
      ${o.step>t.step?`<div class="locked aside">`+C3(o.step)+`</div>`:g4(`upgrade:`+n,([3,6].includes(r)?Q(c4(n,r+1),`preview-tool`):Z(`ArrowUp`,18))+` Улучшить до ранга `+(r+1),s.includes(n))}
      `:`<div class="finish-note">`+Z(`Trophy`,18)+` Высший ранг</div>`:`<p class="locked aside">${C3(p)}</p>`}
      <p class="aside">В каждой локации подходящий инструмент выбирается сам.</p>`}crafting(){let e=this.sim,t=e.s,n=y3(this.recipe)??c[0],r=n.id,i=n.step<=t.step,a=i?y(n,t.bag):0,s=c.filter(e=>e.step<=t.step),l=c[s.length],u=this.showAllRecipes||c.indexOf(n)>=Math.ceil((s.length+1)/5)*5,d=u||!l?c:c.slice(0,Math.min(15,Math.ceil((s.length+1)/5)*5)),f=this.returnTo===`orders`?this.job:y4(e,this.pinned),p=f?b(f.cost,t.bag).batches.find(e=>e.id===r)?.batches:0,m=this.batches=Math.min(Math.max(1,this.batches),Math.max(1,a));return`
    <div class="split tally"><span>Рецепты <b>${s.length} / ${c.length}</b></span>
      ${s.length<10?h4(`catalogue`,Z(u?`ChevronLeft`:`BookOpen`,16)+(u?` Свернуть каталог`:` Все рецепты`),`link`):h4(`task`,Z(`Flag`,15)+` К заказу`,`link`)}</div>
    <div class="slots recipes">${d.map(e=>{let r=e.step<=t.step;return h4(`recipe:`+e.id,Q(e.id)+(r?(t.bag[e.id]?`<b>`+m4(t.bag[e.id])+`</b>`:``)+(y(e,t.bag)?`<em></em>`:``):Z(`LockKeyhole`,13)),`slot`+(e.id===n.id?` chosen`:``)+(r?``:` sealed`),o[e.id].name)}).join(``)}</div>
    <div class="result split">${Q(r)}<div><small>В рюкзаке ${p4(t.bag[r])}</small><h3>${o[r].name}</h3></div>${p?h4(`amount:need`,`Для заказа ×`+p,`link batch`):``}</div>
    ${i?`${this.cost(n.cost,m)}
    <div class="quantity">
      ${g4(`amount:minus`,Z(`Minus`,17),m>1,`line mini`,`Уменьшить количество партий`)}
      <b aria-label="Количество партий · ${p4(m)}">${p4(m)}</b>
      ${g4(`amount:plus`,Z(`Plus`,17),m<a,`line mini`,`Увеличить количество партий`)}
      ${g4(`amount:1`,`×1`,m!==1,`line mini`)}
      ${g4(`amount:5`,`×5`,a>=5&&m!==5,`line mini`)}
      ${g4(`amount:max`,`Макс.`,a>0&&m!==a,`line mini`)}
    </div>
    ${g4(`make`,Z(`Hammer`,19)+` Изготовить ×`+p4(m*n.count),m<=a)}
    ${a?``:`<p class="aside">Выберите недостающий материал, чтобы перейти к нему.</p>`}`:`<p class="aside">`+o[r].description+`</p>`+x3(`Материалы`)+this.cost(n.cost)+`<div class="locked aside">`+C3(n.step)+`</div>`+g4(`task`,`К текущему заказу `+Z(`ArrowRight`,17),!0,`line`)}`}skills(){let e=this.sim,t=e.s,n=e.level();return`<div class="paper skill-level">
      ${Q(`xp`)}
      <div><h3>Уровень ${n.level}</h3><div class="meter"><i style="width:${v4(n.filled,n.total)}"></i></div></div>
      <b>${n.level===k?`Максимум`:p4(n.filled)+` / `+p4(n.total)}</b>
    </div>
    ${x3(`Очки навыков`,String(t.points))}
    <div class="perks">${S.map(e=>{let n=t.perks[e.id],r=n>=e.max;return`<div class="perk">
        ${Q(e.icon)}
        <div><h4>${e.name}<small>${n} / ${e.max}</small></h4>
        <p>${e.description}</p>
        <span class="delta">${O(e.id,n)}${r?``:Z(`ArrowRight`,15)+`<b>`+O(e.id,n+1)+`</b>`}</span>
        </div>
        <button data-do="skill:${e.id}" class="round green" ${r||!t.points?`disabled`:``} aria-label="Улучшить навык «${e.name}»">${Z(r?`Check`:`Plus`,20)}</button>
      </div>`}).join(``)}</div>
    <p class="aside">За каждый уровень даётся одно очко. Навыки действуют во всей долине.</p>`}journal(){let e=this.sim,t=e.s,n=this.job,r=this.order>=0,a=t.contracts.length>0,s=`<div class="choices order-filter">${b3(`order:main`,`К маяку · `+t.step+`/`+d.length,!r)}${b3(`order:0`,`Жители`+(a?` · `+t.contracts.length:` после № 2`),r,a)}</div>`;if(!n)return s+`<div class="conclusion">${Q(`tower`)}<h3>Маяк зажжён</h3><p>Долина снова видит свет. Жители оставили новые просьбы, а в рюкзаке ещё найдётся место для редкостей.</p>${g4(`order:0`,`К жителям `+Z(`ChevronRight`,16))}${g4(`award`,`Мои успехи`,!0,`line`)}</div>`;let c=v(n.cost,t.bag),l=b4(e,n.cost),u=this.bill,f=n.unlock,p=_4(u.needs),m=p.find(([e])=>o[e].zone===t.zone)??p[0],h=m?o[m[0]].zone:t.zone;return s+(r?`<div class="requests">${t.contracts.map((e,n)=>`<button type="button" class="${this.order===n?`on`:``}" data-do="order:${n}">${Q(a4[e.zone])}<span>${e.title}</span>${v(e.cost,t.bag)?Z(`Check`,14):``}</button>`).join(``)}</div>`:``)+`<div class="order-note">
    ${r?``:_3(n.zone,t.step)}
    <div class="sender">${Q(a4[n.zone])}<div><small>${n.client} · ${o4[n.zone]}</small><h3>${n.title}</h3></div>
      ${!r&&this.pinned===-1?``:h4(this.pinned===this.order?`unpin`:`pin`,Z(`Flag`,18),`pin`+(this.pinned===this.order?` flagged`:``),this.pinned===this.order?`Вернуться к основному заказу`:`Отслеживать на экране`)}
    </div>
    <p class="letter">${n.story}</p>
    </div><div class="order-needs">
    ${x3(`Для заказа`)}
    ${this.cost(n.cost)}
    ${!c&&u.batches.length?`<div class="prep">
      ${p.length?`<b>Осталось добыть</b><div class="mini-items">${p.map(([e,t])=>h4(`go:`+o[e].zone,Q(e)+p4(t),`material-pin`,o[e].name+` · `+i[o[e].zone].name)).join(``)}</div>`:`<b>В мастерской</b><div class="mini-items">${u.batches.map(e=>h4(`recipe:`+e.id,Q(e.id)+p4(e.batches),`material-pin`,o[e.id].name)).join(``)}</div>`}
      </div>`:``}
    ${x3(`Награда`)}
    <div class="reward">${Q(`coin`)}<b>+${p4(n.coins)}</b>${Q(`xp`)}<b>+${p4(n.xp)}</b> опыта</div>
    ${f?`<div class="news">`+Q(f)+`Откроется локация «`+i[f].name+`»</div>`:``}
    ${r?this.garlands():``}
    </div><!--action-->
    ${c?g4(`deliver`,Z(`Check`,18)+` `+(n.landmark&&!f?`Зажечь маяк`:`Выполнить заказ`)):l?g4(`prepare`,Z(`Hammer`,18)+` Изготовить всё для заказа`):g4(`go:`+h,(h===t.zone?`Продолжить добычу`:i[h].name)+` `+Z(`ArrowRight`,18),!0,`route`)}`}prepare(){if(this.page)return;let e=this.hud.panel;e.inert=!0,e.className=`ledger`,e.hidden=!1,this.render(!0,`orders`),requestAnimationFrame(()=>{e.inert&&(e.hidden=!0,e.inert=!1,e.className=``,e.replaceChildren(),this.lastMarkup=``)})}render(e=!1,t=this.page){if(!t)return;let n=this.hud.panel,r=n.querySelector(`.scroll`)?.scrollTop??0,i=document.activeElement,a=n.contains(i)?i?.dataset.do:void 0,o=t===`bag`?this.bag():t===`tools`?this.instruments():t===`craft`?this.crafting():t===`perks`?this.skills():t===`orders`?this.journal():this.other(t),s=`<header>${t===`guide`||t===`confirm`||t===`restore`?h4(`config`,Z(`ArrowLeft`),`back`,`Назад`):t===`award`?h4(`bag`,Z(`ArrowLeft`),`back`,`Рюкзак`):t===`craft`&&this.returnTo?h4(`return`,Z(`ArrowLeft`),`back`,u4[this.returnTo]):``}${t===`config`||t===`guide`||t===`restore`||t===`confirm`?Z(t===`guide`?`CircleHelp`:`Settings`,25):Q(t===`award`?`gift`:t===`end`?`tower`:t===`milestone`?this.justUnlocked??`map`:t)}<h2 id="panel-title">${u4[t]}</h2>${h4(`close`,Z(`X`,20),`close`,`Закрыть · Esc`)}</header>`,[c,l]=o.split(`<!--action-->`),u=`<button class="more-content" data-do="down" type="button" aria-label="Прокрутить ниже" hidden>`+Z(`ChevronDown`,16)+`</button>`,d=s+`<div class="scroll" tabindex="-1">`+c+`</div>`+u+(l?`<footer>`+l+`</footer>`:``);if(!e&&this.lastMarkup===d)return;this.lastMarkup=d,this.hud.floatNotices(),n.innerHTML=d;let f=n.querySelector(`.scroll`);e||(f.scrollTop=r),this.hud.placeNotices(),a&&Array.from(n.querySelectorAll(`[data-do]`)).find(e=>e.dataset.do===a)?.focus({preventScroll:!0})}show(e){this.hud.panel.inert=!1;let t=this.page;e!==`craft`&&(this.returnTo=void 0),!t&&e&&(this.opener=document.activeElement),this.page=e,this.hud.setPage(e),e?(this.render(!0),this.pref.motion&&e!==t&&this.hud.panel.animate([{opacity:.3,translate:this.isBook&&this.wide?`28px 0`:`0 14px`},{opacity:1,translate:`none`}],{duration:192,easing:`ease-out`}),this.modal&&this.hud.panel.querySelector(`.scroll`)?.focus({preventScroll:!0})):(this.lastMarkup=``,this.hud.panel.innerHTML=``,this.opener?.isConnected&&this.opener.focus({preventScroll:!0})),this.hud.update(this.pinned)}garlands(){let e=this.sim.s.deliveries,t=s(e),n=a[t];return`<div class="garlands">${Q(`lantern`)}<div><b>Праздничные огни</b>
      <small>${n?i[n].name+` · `+e+` / `+(t+1)*5+` просьб`:`Украшены все пять локаций`}</small>
      </div>${t?`<button type="button" class="toggle" role="switch" aria-label="Показывать праздничные огни" aria-checked="${this.pref.garlands}" data-do="toggle:garlands"><i></i></button>`:``}</div>`}travel(){let e=this.sim,t=e.s,n=this.cursorZone??t.zone,r=i[n],s=e.unlocked(n),c=[[15,72],[27,29],[51,55],[72,81],[85,23]],l=C4(n,t.step),m=d[S4(n)-1].landmark,h=a.map((r,a)=>{let[o,s]=c[a],l=e.unlocked(r),u=r===t.zone;return`<button data-do="dest:${r}" style="left:${o}%;top:${s}%" class="pin-place${l?``:` shut`}${r===n?` chosen`:``}${u?` live`:``}">
        ${u?Z(`MapPin`,17):l?Z(`ChevronRight`,16):Z(`LockKeyhole`,15)}${Q(r)}<span>${i[r].name}</span></button>`}).join(``),g=d[f(n)-1],_=s?g4(`go:`+n,(t.zone===n?`Вернуться`:`Перейти`)+Z(`ArrowRight`,17)):g4(`story`,`К заказам `+Z(`ArrowRight`,16),!0,`line`);return`
    <div class="map-art"><div class="map-paper"><img alt="" class="panorama" width="1672" height="941" src="${b2(`art/valley.webp`)}">
      ${a.map((e,t)=>`<button aria-label="${i[e].name}" tabindex="-1" type="button" class="map-hotspot${n===e?` current`:``}" data-do="region:${e}" style="left:${c[t][0]}%;top:${c[t][1]-12}%"></button>`).join(``)}
    </div>${h}</div>
    <div class="map-info">${Q(n)}
    <div><h3>${r.name}</h3>
      ${l?h4(`view:`+n,Z(`Eye`,16)+m,`link inspect`,`Осмотреть · `+m):`<p>`+(s?r.description:`Откроется после заказа № `+f(n)+` «`+g.title+`».`)+`</p>`}
      <div class="map-items">${p[n].map(e=>`<span data-tip="`+o[e].name+`">`+Q(e)+`</span>`).join(``)}
      ${s&&u(n,t.deliveries)&&this.pref.garlands?`<span class="festive" data-tip="Праздничные огни">`+Q(`lantern`)+`</span>`:``}</div>
    </div>${_}</div>`}offline(){if(f3===`hidden`)return``;let e=f3===`loading`,t=f3===`ready`,n=t?`Игра доступна без сети`:e?`Сохраняем файлы…`:f3===`failed`?`Повторить загрузку`:`Сохранить для игры без сети`,r=f3===`failed`?`<p class="aside">Не удалось сохранить файлы. Проверьте соединение и свободное место в браузере.</p>`:``;return x3(`Без интернета`,t?`Готово`:`около 18 МБ`)+r+g4(`offline`,Z(t?`Check`:`Download`,16)+` `+n,!e&&!t,`line`)}settings(){let e=this.pref,t=(t,n)=>`<label class="volume"><span>${n}</span><input aria-label="${n}" type="range" min="0" max="100" step="1" value="${e[t]}" data-range="${t}" style="--volume:${e[t]}%"><output>${e[t]}%</output></label>`,n=(t,n,r=``)=>`<button class="toggle" role="switch" aria-checked="${e[t]}" data-do="toggle:${t}"><span>${n}${r?`<small>`+r+`</small>`:``}</span><i></i></button>`,r=new Date(this.saves.savedAt).toLocaleTimeString(`ru-RU`,{hour:`2-digit`,minute:`2-digit`});return`<div class="split setting-pair">${h4(`guide`,Z(`CircleHelp`,19)+` Как играть`,`link`)}${document.fullscreenEnabled?h4(`screen`,Z(document.fullscreenElement?`Shrink`:`Expand`,18)+(document.fullscreenElement?` Свернуть`:` Во весь экран`),`link`):``}</div>
      ${x3(`Звук`,h4(`mute`,Z(e.muted?`VolumeX`:`Volume2`,17)+(e.muted?` Включить`:` Отключить`),`link`))}
      <div class="sliders">${t(`music`,`Музыка`)}${t(`ambient`,`Окружение`)}${t(`sounds`,`Эффекты`)}</div>
      ${x3(`Игра`,h4(`photo`,Z(`Camera`,17)+` Фоторежим`,`link`))}
      ${n(`continuous`,`Непрерывная добыча`,`Один клик запускает добычу, второй останавливает`)}
      ${n(`motion`,`Анимации и покачивание`)}
      ${n(`numbers`,`Числа урона`)}
      ${n(`showHints`,`Подсказки`)}
      ${s(this.sim.s.deliveries)?n(`garlands`,`Праздничные огни`):``}
      <div class="split quality"><span>Качество</span><div class="choices">${[`low`,`auto`,`high`].map((t,n)=>b3(`quality:`+t,[`Низкое`,`Авто`,`Высокое`][n],e.quality===t)).join(``)}</div></div>
      ${x3(`Сохранение`,this.saves.ok?`Сохранено в `+r:this.saves.conflict?`Только вручную`:`Хранилище недоступно`)}
      ${this.saves.ok?``:this.saves.conflict?`<p class="aside">В другой вкладке сохранение изменилось. Здесь автосохранение остановлено. Скачайте эту копию перед выходом. Чтобы открыть последнюю запись, обновите страницу.</p>`:`<p class="aside">Перед выходом скачайте прогресс. Когда вернётесь, загрузите этот файл.</p>`}
      <div class="pair">${g4(`export`,Z(`Download`,16)+` Скачать`,!0,`line`)}${g4(`import`,Z(`Upload`,16)+` Загрузить`,!0,`line`)}</div>
      ${h4(`confirm`,Z(`RotateCcw`,15)+` Начать заново`,`link caution`)}${this.offline()}`}awards(){let e=this.sim,t=e.s,n=w3(e);return`<div class="stats">
      <div><b>${T4(t.stats.seconds)}</b><span>В долине</span></div>
      <div><b>${p4(t.stats.hits)}</b><span>Удары</span></div>
      <div><b>${p4(t.stats.precise)}</b><span>Точные</span></div>
      <div><b>${p4(t.stats.crafts)}</b><span>Изделия</span></div>
    </div>
    ${x3(`Альбом встреч`,a.filter(e=>t.friends[e]).length+` / `+a.length)}
    <div class="slots friends">${a.map(n=>h4(e.unlocked(n)?`go:`+n:`dest:`+n,Q(l4[n].icon)+(t.friends[n]?``:e.unlocked(n)?`<i>?</i>`:Z(`LockKeyhole`,13)),`slot`+(t.friends[n]?` met`:` shy`),(t.friends[n]?l4[n].name+` · `:``)+i[n].name)).join(``)}</div>
    ${a.every(e=>t.friends[e])?``:`<p class="aside">Нажмите на зверька в его локации, чтобы добавить портрет в альбом.</p>`}
    ${x3(`Достижения`,n.filter(e=>e.v>=e.n).length+` / `+n.length)}
    <div class="perks">${n.map(e=>`<div class="perk trophy ${e.v>=e.n?`done`:``}">${Q(e.art)}
      <div><h4>${e.title}</h4><p>${e.desc}</p></div><b>${e.v>=e.n?Z(`Trophy`,21):p4(e.v)+`/`+e.n}</b></div>`).join(``)}</div>
    ${t.step===d.length?g4(`end`,`Снова увидеть финал`):``}`}guide(){return`<div class="guide-list">`+[[`axe`,`Добыча`,`Нажимайте на источник или удерживайте кнопку мыши, палец или пробел. Попадание по золотой искре удваивает силу удара и приносит монету.`],[`coin`,`Золотая россыпь`,`Каждая третья искра приносит горсть дополнительного сырья. Пропущенные искры не сбрасывают счёт.`],[`wood`,`Сбор`,`Проведите курсором по добыче или коснитесь её. Через пару секунд оставшиеся предметы сами полетят в рюкзак.`],[`amber`,`Сюрпризы`,`Редкая находка может выпасть при любом ударе. Каждый восьмой источник даёт её наверняка. Особые растения появляются ненадолго и отдают добычу за один удар.`],[`squirrel`,`Встречи`,`Нажмите на зверька, чтобы погладить его. Портрет останется в альбоме встреч. Ищите его в разделе «Успехи» в рюкзаке.`],[`orders`,`Путь к маяку`,`Нажмите на портрет жителя, чтобы увидеть его заказ. Выполняйте задания на вкладке «К маяку», чтобы попасть в новые места. Побочные просьбы не ограничены по времени.`],[`lantern`,`Праздничные огни`,`За каждые пять просьб на вкладке «Жители» соседи украсят ещё одну локацию. Огни можно включать и выключать в настройках.`],[`craft`,`Мастерская`,`Выберите материал в заказе, чтобы узнать рецепт. Когда всё сырьё собрано, можно сразу изготовить всю партию для заказа.`],[`perks`,`Развитие`,`Улучшайте инструменты за материалы и монеты. Опыт даёт уровни и очки навыков. В рюкзаке можно посмотреть все свои достижения.`]].map(([e,t,n])=>`<div>${Q(e)}<div><h4>${t}</h4><p>${n}</p></div></div>`).join(``)+`</div>`+x3(`Клавиши`)+`<dl class="keys">`+[[`Пробел`,`Добыча`],[`E`,`Собрать с земли`],[`Q`,`Ударить по искре`],[`F`,`Собрать растение`],[`V`,`Погладить зверька`],[`1–5`,`Перейти в локацию`],[`B · T · C · K · J`,`Вкладки меню`],[`M`,`Карта`],[`H`,`Фоторежим`],[`F1`,`Как играть`],[`Esc`,`Назад или настройки`]].map(([e,t])=>`<dt>`+e+`</dt><dd>`+t+`</dd>`).join(``)+`</dl>`}other(e){let t=this.sim.s;if(e===`map`)return this.travel();if(e===`config`)return this.settings();if(e===`award`)return this.awards();if(e===`guide`)return this.guide();if(e===`confirm`||e===`restore`){let t=e===`confirm`;return`<div class="conclusion">${Q(t?`bag`:`orders`)}<h3>${t?`Начать сначала?`:`Заменить текущую игру?`}</h3>
        <p>${t?`Все предметы, улучшения и заказы будут сброшены.`:`В файле выполнено заказов по сюжету — `+this.importedStep+` из `+d.length+`. Текущий прогресс заменится данными из файла.`}</p>
        ${this.saves.ok?``:`<p>Автосохранение недоступно. Изменения останутся в этой вкладке до её закрытия. Скачайте файл, чтобы продолжить позже.</p>`}
        ${g4(`export`,Z(`Download`,17)+` Скачать текущую игру`,!0,`line`)}
        ${g4(t?`reset`:`accept`,t?`Сбросить прогресс`:`Загрузить сохранение`,!0,t?`red`:`solid`)}${g4(`config`,`Отмена`,!0,`plain`)}</div>`}let n=this.justUnlocked;if(e===`milestone`&&n){let e=this.finishedZone??t.zone;return`<div class="conclusion">
        ${g3(e)}
        <small>Работа завершена · ${d[S4(e)-1].landmark}</small>
        <h3>${i[n].name}</h3>
        <p>${i[n].description}</p>
        <div class="map-items">${p[n].map(e=>`<div data-tip="`+o[e].name+`">`+Q(e)+`</div>`).join(``)}</div>
        ${g4(`go:`+n,`В путь `+Z(`ArrowRight`,17))}${g4(`close`,`Остаться здесь`,!0,`plain`)}</div>`}return e===`end`?`<div class="conclusion epilogue">
        ${g3(`snow`)}<h3>Свет над долиной</h3>
        <p>Сперва на свет ответила лодка Саввы. Затем в окне мельницы замерцела свеча. У грота Барт поднял фонарь, а в роще Мира разожгла костёр.</p>
        <p>От вершины до старого дуба снова видна дорога домой.</p>
        <div class="stats"><div>${S3(t.step)}<span>Заказы</span></div><div>${S3(this.sim.level().level)}<span>Уровень</span></div><div>${S3(v3.filter(e=>t.found[e]).length)}<span>Находки</span></div></div>
        <p class="aside">В долине остались просьбы жителей, редкие находки и достижения.</p>
        ${g4(`close`,`Продолжить игру`)}${g4(`award`,`Мои успехи`,!0,`line`)}
      </div>`:``}},E3={KeyB:`bag`,KeyI:`bag`,KeyT:`tools`,KeyC:`craft`,KeyK:`perks`,KeyJ:`orders`,KeyM:`map`},e6=.084,t6=(e,t)=>e+(t-e)*Math.random(),n6=class{saves=new T2;sim;world;hud;photo;audio;pref;book;last=0;elapsed=0;started=!1;busy=!1;viewLeft=0;finishView;finger=null;pointer=null;hold=!1;auto=!1;pauseFrame=!1;plantDue=14;plantSeconds=0;plantLife=11;markLife=0;markOffset={x:0,y:0};cooldown=0;nextHit=0;aimAfter=4;petDelay=0;changedAt=0;dirty=!1;lastSave=0;warned=!1;incoming;pointerOnPanel=!1;bookDirty=!1;doneFlags=[];lastLevel=1;hintCollect=!0;hintGold=!0;hintTool=!0;achievementsWait=0;cachedReady=!1;constructor(e){let t=this.saves.read();this.pref=t?.preferences??x2(),this.sim=oe(t?.state),this.audio=new r4(this.pref),this.world=new y2(e,(e,t,n)=>this.accept(e,t,n)),this.world.motion=this.pref.motion,this.world.quality=this.pref.quality,this.loadZone(),this.hud=new a3(this.sim,this.world,this.pref),this.photo=new l3(this.world,()=>this.audio.cue(`open`)),this.book=new T3(this.sim,this.hud,this.pref,this.saves),this.hud.resize(),this.hud.update(this.book.pinned),this.readMilestones(),this.saves.ok?this.saves.recovered&&this.hud.toast(`Загружена резервная копия`,`orders`):this.warnStorage(),this.bind(),this.audio.prepare(),this.last=performance.now(),this.frame(this.last)}readMilestones(){this.lastLevel=this.sim.level().level;let e=this.sim.s;this.hintCollect=e.stats.hits<3,this.hintGold=e.stats.hits<16,this.hintTool=e.tools.forest===1,this.doneFlags=w3(this.sim).map(e=>e.v>=e.n)}get s(){return this.sim.s}get node(){return this.s.nodes[this.s.zone]}get goal(){return y4(this.sim,this.book.pinned)}get playing(){return!this.photo.active&&!this.busy&&!this.book.modal&&!this.pauseFrame&&!document.hidden}get mark(){if(this.markLife<=0||!this.world.ready||!this.playing)return null;let e=this.world.target,t=this.world.scale;return{x:e.x+this.markOffset.x*t,y:e.y+this.markOffset.y*t}}loadZone(){let e=this.s.zone,t=this.world;this.audio.location(e),t.load(e,this.node.variant,C4(e,this.s.step)),this.showDecorations(),t.progress(this.node.hp/this.node.max),this.plantDue=this.s.stats.hits<3?14:t6(8,19),this.plantSeconds=this.markLife=0,this.aimAfter=Math.floor(t6(4,7))}showDecorations(){let e=this.s;this.world.festival.set(this.pref.garlands&&u(e.zone,e.deliveries)?e.zone:void 0)}stop(){this.finger=null,this.auto=this.hold=!1,this.hud.setAuto(!1)}startAudio=()=>{this.started=!0,this.audio.start()};bind(){let e=(e,t)=>window.addEventListener(e,t),t=this.world.canvas;e(`pointerdown`,this.startAudio),e(`keydown`,this.startAudio),t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`pointermove`,e=>{this.playing&&e.isPrimary&&(this.pointer={x:e.clientX,y:e.clientY},this.hud.tipAt(this.pointer),this.world.move(e.clientX,e.clientY))}),t.addEventListener(`pointerleave`,()=>{this.world.leave(),this.finger!==null&&this.stop()}),t.addEventListener(`pointerdown`,e=>{if(!e.isPrimary||e.button!==0||!this.playing)return;e.preventDefault(),this.startAudio(),t.focus({preventScroll:!0});let n=this.pointer={x:e.clientX,y:e.clientY};this.hud.tipAt(n);let r=this.world.move(n.x,n.y);if(r===`special`)this.hit(!0,n);else if(r===`visitor`)this.greet();else if(this.isOnMark(n)){if(this.hit(!1,n),this.auto)return;this.finger=e.pointerId,this.heldStart();try{t.setPointerCapture(e.pointerId)}catch{}}else if(r!==`loot`){if(r!==`source`)this.book.isBook?this.close():this.auto&&this.stop();else if(this.pref.continuous&&this.auto)this.stop();else{this.hit(!1,n),this.finger=e.pointerId,this.heldStart();try{t.setPointerCapture(e.pointerId)}catch{}}}}),e(`pointerup`,e=>{this.finger===e.pointerId&&(this.finger=null,this.auto||(this.hold=!1)),e.pointerType===`touch`&&this.world.leave(),this.pointerOnPanel&&(this.pointerOnPanel=!1,this.bookDirty&&setTimeout(()=>this.syncBook(),32))}),e(`pointercancel`,()=>{this.pointerOnPanel=!1,this.stop(),this.world.leave()}),e(`keydown`,this.keyDown),e(`keyup`,e=>{e.code===`Space`&&!this.auto&&this.finger===null&&(this.hold=!1)}),e(`blur`,()=>{this.stop(),this.world.leave(),this.persist()}),e(`pagehide`,()=>{this.persist(),this.audio.suspend()}),e(`pageshow`,()=>{this.saves.current()||this.warnStorage(),this.started&&!document.hidden&&this.audio.start()}),e(`storage`,e=>{e.key!==`ambervale/save/v1`&&e.key!==null||this.saves.current()||this.warnStorage()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.stop(),this.persist(),this.audio.suspend(),this.world.leave()):(this.last=performance.now(),this.started&&this.audio.start())}),e(`resize`,()=>{this.world.resize(),this.hud.resize()}),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.stop(),this.persist(),this.pauseFrame=!0,this.hud.toast(`Восстанавливаем графику…`,`tools`)}),t.addEventListener(`webglcontextrestored`,()=>{this.world.light.shadowDirty=!0,this.pauseFrame=!1,this.world.resize(),this.hud.resize()});let n=document.getElementById(`ui`);document.getElementById(`leave-view`).addEventListener(`click`,()=>this.finishView?.()),n.addEventListener(`pointerdown`,e=>{this.pointerOnPanel=this.hud.panel.contains(e.target),this.world.leave()}),n.addEventListener(`click`,e=>{let n=e.target;if(n.id===`shade`){!this.busy&&this.book.page!==`milestone`&&this.book.page!==`end`&&this.close();return}let r=n.closest(`[data-do]`);!r||r.disabled||this.busy||(this.startAudio(),this.command(r.dataset.do),e.detail>0&&!this.book.hasPage&&!this.busy&&t.focus({preventScroll:!0}))}),n.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.range;n&&(this.pref[n]=Number(t.value),this.audio.volumes(),t.style.setProperty(`--volume`,t.value+`%`),t.nextElementSibling.textContent=t.value+`%`,this.markDirty())}),n.addEventListener(`change`,e=>{let t=e.target;t.dataset.range===`sounds`&&this.audio.cue(`tap`),t.id===`import`&&this.loadFile(t)}),document.addEventListener(`fullscreenchange`,()=>{this.book.page===`config`&&this.book.render()})}keyDown=e=>{if(this.photo.active){this.photo.key(e);return}if(this.finishView&&e.code===`Escape`){e.preventDefault(),this.finishView();return}if(e.metaKey||e.ctrlKey||e.altKey||this.busy)return;let t=e.code,n=e.target;if(t===`Tab`&&this.book.modal){this.hud.syncScroll();let t=Array.from(this.hud.panel.querySelectorAll(`button:not(:disabled):not([hidden]):not([tabindex="-1"]),input`));if(!t.length)return;if(!this.hud.panel.contains(document.activeElement)){t[e.shiftKey?t.length-1:0].focus(),e.preventDefault();return}e.shiftKey&&(document.activeElement===t[0]||document.activeElement?.classList.contains(`scroll`))?(t[t.length-1].focus(),e.preventDefault()):!e.shiftKey&&document.activeElement===t[t.length-1]&&(t[0].focus(),e.preventDefault())}else if(t===`Escape`&&!e.repeat)e.preventDefault(),this.book.returnTo?this.open(this.book.returnTo):this.book.hasPage?this.close():this.hold?this.stop():this.open(`config`);else if(!(t===`Space`&&n.closest(`button,input,select`))&&n.tagName!==`INPUT`&&(t===`Space`&&e.preventDefault(),!e.repeat)){if(t===`KeyH`&&(!this.book.hasPage||this.book.page===`config`))e.preventDefault(),this.command(`photo`);else if(t===`F1`)e.preventDefault(),this.open(`guide`);else if(!this.book.modal||this.book.isBook||this.book.page===`map`){if(E3[t])e.preventDefault(),this.command(E3[t]),this.book.isBook&&!this.book.modal&&this.hud.panel.querySelector(`.scroll`)?.focus({preventScroll:!0});else if(/^Digit[1-5]$/.test(t)){let e=a[Number(t.slice(-1))-1];this.sim.unlocked(e)?this.travel(e):(this.book.cursorZone=e,this.open(`map`))}else if(this.playing){if(t===`Space`){if(this.auto){this.stop();return}this.hit(!1,this.world.target),this.heldStart()}t===`KeyE`&&this.world.loot.catchAt(0,0,!0),t===`KeyF`&&this.world.plant&&this.hit(!0,this.world.crop),t===`KeyQ`&&this.mark&&this.hit(!1,this.mark),t===`KeyV`&&this.greet()}}}};greet(){if(this.petDelay>this.elapsed)return;this.petDelay=this.elapsed+.93;let e=this.sim.greet();this.world.visitor.greet(),this.hud.greet(this.world.animal,e),this.audio.cue(e?`rare`:`open`),e&&(this.markDirty(),this.persist())}heldStart(){this.hold=!0,this.auto=this.pref.continuous,this.hud.setAuto(this.auto),this.nextHit=this.sim.holdDelay()/1e3}isOnMark(e){let t=this.mark;return!!t&&Math.hypot(e.x-t.x,e.y-t.y)<Math.max(28,this.world.scale*.41)}hit(e,t,n=!1){if(!this.playing||e&&!this.world.plant)return;let r=!n&&!e&&this.isOnMark(t);if(!e&&(!this.world.ready||this.cooldown>0&&!r))return;e||(this.cooldown=e6);let i=this.sim.hit(e,r),a=this.world;if(a.strike(i,e,this.node.variant,this.sim.magnetDelay(),t),this.audio.hit(i.broken,i.crit,e),this.hud.blow(t,e?0:i.damage,i.crit,r,i.shower),i.shower&&(this.audio.cue(`rare`),this.pref.motion&&(this.world.flash=.093)),e)this.plantSeconds=0,this.plantDue=t6(16,26);else{if(r&&(this.markLife=0,this.aimAfter=5,this.s.stats.precise===1&&this.pref.showHints&&this.hud.toast(`Соберите три искры`,`xp`,`Больше добычи за точность`)),this.hintCollect&&!this.book.hasPage&&this.pref.showHints&&this.s.stats.hits===1&&(this.hintCollect=!1,this.hud.toast(matchMedia(`(pointer:coarse)`).matches?`Коснитесь добычи`:`Наведите курсор на добычу`,`bag`,`Автосбор через пару секунд`)),this.markLife<=0&&--this.aimAfter<=0&&!i.broken){let e=this.s.zone===`forest`?.61:1.04;this.markOffset={x:e*t6(.52,1.35)*(Math.random()>.5?1:-1),y:t6(-.51,.39)},this.markLife=2.94,this.aimAfter=Math.floor(t6(4,8)),this.pref.showHints&&this.hintGold&&(this.hintGold=!1,this.hud.toast(`Ударьте по золотой искре`,`coin`,`Двойной урон и монета`))}i.broken&&(this.markLife=0,this.aimAfter=Math.min(this.aimAfter,3))}a.progress(this.node.hp/this.node.max),this.refresh(!1)}accept(e,t,n){this.sim.collect(e),this.hud.pickup(e,t,n),this.audio.cue(n?`rare`:`pickup`,Math.min(.4,Math.max(-.4,(t.x/innerWidth-.5)*.8))),this.refresh(!0)}refresh(e=!0){let t=this.sim.level().level;if(t>this.lastLevel){let e=t-this.lastLevel;this.lastLevel=t,this.hud.toast(`+`+e+` `+w4(e,`очко`,`очка`,`очков`)+` навыков`,`xp`,`Уровень `+t),this.audio.cue(`rare`)}this.hud.update(this.book.pinned);let n=this.goal,r=!!n&&(v(n.cost,this.s.bag)||b4(this.sim,n.cost));r&&!this.cachedReady&&!this.book.hasPage&&(this.s.step===0&&this.pref.showHints&&this.hud.toast(`Отдайте поленья Мире`,`orders`,`Заказ готов`),this.audio.cue(`open`)),this.hintTool&&this.pref.showHints&&this.s.step===1&&!this.book.hasPage&&this.s.bag.wood>=12&&(this.hintTool=!1,this.hud.toast(`Улучшите топор`,`axe`,`Теперь хватит древесины`)),this.cachedReady=r,e&&this.book.isBook&&(this.bookDirty=!0),this.markDirty()}syncBook(){this.bookDirty&&!this.pointerOnPanel&&(this.bookDirty=!1,this.book.isBook&&this.book.render())}markDirty(){this.dirty=!0}warnStorage(){this.warned||(this.warned=!0,this.hud.manualSave(!0),(this.book.page===`config`||this.book.page===`restore`||this.book.page===`confirm`)&&this.book.render(),this.hud.toast(`Скачайте прогресс в настройках`,`orders`,this.saves.conflict?`Сохранение изменилось в другой вкладке`:`Автосохранение недоступно`))}persist(){(this.dirty||!this.saves.savedAt)&&(this.saves.save(this.sim,this.pref,this.world.loot.pending)?this.warned&&(this.warned=!1,this.hud.manualSave(!1)):this.warnStorage(),this.lastSave=this.elapsed,this.dirty=!1)}frame=e=>{let t=Math.min(.09,Math.max(0,(e-this.last)*.001));if(this.last=e,!this.pauseFrame&&!document.hidden){if(this.elapsed+=t,this.viewLeft>0&&(this.viewLeft-=t)<=0&&this.finishView?.(),this.playing){if(this.started&&(this.s.stats.seconds+=t),this.cooldown-=t,this.markLife=Math.max(0,this.markLife-t),this.hold&&(this.nextHit-=t,this.nextHit<=0&&this.world.ready)){let e=this.pointer&&this.world.aim===`source`&&this.finger!==null?this.pointer:this.world.target;this.hit(!1,e,!0),this.nextHit=Math.max(0,this.nextHit+this.sim.holdDelay()/1e3)}this.book.hasPage||(this.world.plant?(this.plantSeconds-=t,this.plantSeconds<=0&&(this.world.bonus(!1),this.plantDue=t6(13,23))):(this.plantDue-=t)<=0&&(this.plantSeconds=this.plantLife,this.world.bonus(!0,Math.random()>.5?1:-1),this.audio.cue(`open`)))}if(this.world.observeFrame(t)&&(this.world.resize(),this.hud.resize()),this.world.render(t),this.photo.afterDraw(),this.hud.sync(this.plantSeconds/this.plantLife,this.mark,this.hold),this.bookDirty&&this.elapsed>this.changedAt&&(this.syncBook(),this.changedAt=this.elapsed+.152),this.dirty&&this.elapsed-this.lastSave>.84&&this.persist(),this.elapsed>=this.achievementsWait){this.achievementsWait=this.elapsed+1.6;let e=w3(this.sim);for(let t=0;t<e.length;t++)!this.doneFlags[t]&&e[t].v>=e[t].n&&(this.doneFlags[t]=!0,!this.busy&&this.book.page!==`end`&&this.hud.toast(e[t].title,e[t].art,`Достижение`))}}requestAnimationFrame(this.frame)};open(e){this.stop(),this.world.leave(),e===`config`&&this.persist(),this.audio.cue(`open`),this.book.show(e)}close(){this.audio.cue(`tap`),this.book.show(),this.world.canvas.focus({preventScroll:!0}),this.persist()}travel(e){this.sim.unlocked(e)&&(this.s.zone===e?this.close():(this.busy=!0,this.stop(),this.world.loot.flush(),this.audio.cue(`open`),this.hud.transition(()=>{this.book.show(),this.world.leave(),this.sim.travel(e),this.loadZone(),this.hud.resize(),this.refresh(),this.busy=!1,this.world.canvas.focus({preventScroll:!0}),this.persist()},e)))}showLandmark(e,t){let n=t===`map`;C4(e,this.s.step)&&(this.busy=!0,this.stop(),this.world.loot.flush(),this.hud.transition(()=>{this.book.show(),this.sim.travel(e),this.world.leave(),this.world.isCurrent(e,!0)||this.loadZone(),this.world.view(!0,!n),this.hud.resize(),this.refresh(),this.persist(),this.hud.landmark(d[S4(e)-1].landmark,n),this.world.flash=this.pref.motion&&!n?.218:0,this.viewLeft=n?0:this.pref.motion?t===`end`?3.72:2.37:1.55,this.finishView=()=>{this.finishView=void 0,this.viewLeft=0,this.hud.transition(()=>{this.world.view(!1),this.hud.landmark(),this.hud.resize(),this.busy=!1,t===`end`&&this.audio.cue(`quest`),this.open(t)})}},e===this.s.zone?void 0:e))}deliver(){let e=this.book,t=this.sim,n=e.job;if(!n)return;let r=e.order<0;if(!t.complete(r?void 0:e.order))return;if(this.cachedReady=!1,this.audio.cue(`quest`),this.world.flash=this.pref.motion?.162:0,(r||e.order===e.pinned)&&(e.pinned=-1),this.hud.toast(`+`+p4(n.coins)+` монет  ·  +`+p4(n.xp)+` опыта`,`coin`,`Заказ выполнен`),this.refresh(),this.persist(),!r){let t=s(this.s.deliveries);if(t>s(this.s.deliveries-1)){let e=a[t-1];this.showDecorations(),this.hud.toast(i[e].name,`lantern`,`Праздничные огни`),this.pref.garlands&&e===this.s.zone&&this.pref.motion&&this.world.weather.golden(0,3.8,2.4)}e.render(!0);return}let l=n.unlock;if(n.landmark)e.justUnlocked=l,e.finishedZone=n.zone,this.showLandmark(n.zone,l?`milestone`:`end`);else{let e=c.find(e=>e.step===t.s.step);e&&this.hud.toast(o[e.id].name,e.id,`Новый рецепт`),this.book.order=-1,this.book.render(!0),this.hud.update(-1)}}finishCraft(e,t,n){this.audio.cue(`craft`);let r=this.book.page===`orders`;this.hud.toast(r?`Всё для заказа готово`:o[t].name+`  +`+p4(e),t,r?`Изготовлено · `+p4(e):`Мастерская`),this.refresh(),this.book.render(),this.hud.assemble(r?`.require.met .art`:`.result .art`,n),this.persist()}craftBill(){let e=this.sim,t=this.book;if(!t.job||!b4(e,t.job.cost))return;let n=t.bill.batches,r=this.hud.ingredients(`.prep .material-pin .art`),i=0;for(let t of n)e.craft(t.id,t.batches)&&(i+=t.batches);this.finishCraft(i,n[n.length-1].id,r)}craft(){let e=this.book,t=e.recipe,n=e.batches,r=this.hud.ingredients();this.sim.craft(t,n)&&(e.batches=1,this.finishCraft(n,t,r))}async loadFile(e){let t=e.files?.[0];if(e.value=``,t)try{let e=t.size<24e4&&w2(await t.text());if(!e)throw Error(`format`);this.incoming=e,this.book.importedStep=e.state.step,this.open(`restore`)}catch{this.hud.toast(`Выберите файл этой игры в формате JSON`,`orders`,`Не удалось загрузить`)}}replace(e){let t=oe(e?.state),n=e?.preferences??{...this.pref,tracked:-1},r=!this.saves.ok,i=this.saves.save(t,n,[]);i?this.warned&&(this.warned=!1,this.hud.manualSave(!1)):this.warnStorage(),!i&&!r?(this.book.render(!0),this.hud.toast(`Прогресс пока не изменён`,`orders`,`Автосохранение недоступно`)):(this.busy=!0,this.stop(),this.world.loot.discard(),this.dirty=!1,this.hud.transition(()=>{this.book.show(),this.hud.resetMessages(),Object.assign(this.sim.s,t.s),Object.assign(this.pref,n),this.book=new T3(this.sim,this.hud,this.pref,this.saves),this.world.motion=this.pref.motion,this.world.quality=this.pref.quality,this.world.leave(),this.world.flash=0,this.audio.volumes(),this.loadZone(),this.readMilestones(),this.hud.resize(),this.hud.update(this.book.pinned),this.incoming=void 0,this.cooldown=0,this.cachedReady=this.bookDirty=this.busy=!1,this.world.canvas.focus({preventScroll:!0}),i?e&&this.hud.toast(`Прогресс загружен`,`orders`):this.hud.toast(`Скачайте прогресс перед выходом`,`orders`,e?`Загружено в эту вкладку`:`Игра в этой вкладке`)}))}tab(e){let t=this.book;t.page===e?this.close():(e===`tools`&&(t.tool=this.s.zone),e===`bag`&&(t.selected=p[this.s.zone][0],t.filter=0),e===`orders`&&(t.order=this.s.step===d.length&&t.pinned<0?0:t.pinned),e===`craft`&&(t.recipe=(this.goal&&b(this.goal.cost,this.s.bag).batches[0]?.id)??c.find(e=>e.step<=this.s.step&&y(e,this.s.bag)>0)?.id??t.recipe,t.batches=1),this.open(e))}command(e){let[t,n]=e.split(`:`),r=this.sim,a=this.book,s=this.pref,l=n,u=n,f=e=>e===a.page;if(d4.includes(t))this.tab(t);else if(t===`close`)this.close();else if(t===`offline`)p3(()=>{this.book.page===`config`&&this.book.render()});else if(t===`photo`)this.stop(),this.world.loot.flush(),this.book.show(),this.persist(),this.photo.show();else if(t===`down`){let e=this.hud.panel.querySelector(`.scroll`);e.scrollBy({top:e.clientHeight*.73,behavior:s.motion?`smooth`:`instant`})}else if(t===`return`&&a.returnTo)this.open(a.returnTo);else if(t===`stop`)this.stop(),this.world.canvas.focus({preventScroll:!0});else if(t===`map`){if(f(`map`)){this.close();return}a.cursorZone=this.s.zone,this.open(`map`)}else if([`config`,`guide`,`confirm`,`award`,`end`].includes(t))this.open(t);else{if(t===`dest`||t===`region`){if(!f(`map`)){a.cursorZone=l,this.open(`map`);return}if(r.unlocked(l)&&a.cursorZone===l){this.travel(l);return}a.cursorZone=l}if(t===`go`)this.travel(l);else if(t===`view`)this.showLandmark(l,`map`);else if(t===`task`||t===`story`){if(a.order=t===`story`?-1:this.s.step===d.length&&a.pinned===-1?0:a.pinned,f(`orders`)){a.render(!0);return}this.open(`orders`)}else if(t===`filter`&&(a.filter=Number(n)),t===`select`&&(a.selected=u),t===`material`){let e=o[u];e.kind===`made`?((a.page===`orders`||a.page===`bag`||a.page===`tools`)&&(a.returnTo=a.page),a.recipe=u,a.batches=1,this.open(`craft`)):r.unlocked(e.zone)?this.travel(e.zone):(a.cursorZone=e.zone,this.open(`map`))}else if(t===`tool`&&(a.tool=l),t===`upgrade`){if(!r.improve(l))return;let e=this.hud.ingredients();this.audio.cue(`craft`),this.hud.toast(i[l].tool+` · ранг `+this.s.tools[l],c4(l,this.s.tools[l]),`Инструмент улучшен`),this.refresh(),a.render(),this.hud.assemble(`.tool-info .large`,e),this.persist()}else if(t===`skill`){let e=S.find(e=>e.id===n);if(!e||!r.learn(n))return;this.audio.cue(`rare`),this.hud.toast(e.name+` · `+this.s.perks[n],e.icon,`Навык улучшен`),this.refresh(),a.render(),this.hud.assemble(`.perk:has([data-do="skill:`+n+`"]) .art`,[]),this.persist()}else if(t===`catalogue`&&(a.showAllRecipes=!a.showAllRecipes,!a.showAllRecipes&&c.find(e=>e.id===a.recipe).step>this.s.step&&(a.recipe=c.find(e=>e.step>this.s.step)?.id??a.recipe)),t===`recipe`&&((a.page===`orders`||a.page===`bag`||a.page===`tools`)&&(a.returnTo=a.page),a.recipe=u,a.batches=1,!f(`craft`)))this.open(`craft`);else{if(t===`amount`){let e=c.find(e=>e.id===a.recipe),t=a.returnTo===`orders`?a.job:this.goal,r=t&&b(t.cost,this.s.bag).batches.find(e=>e.id===a.recipe),i=n===`plus`?a.batches+1:n===`minus`?a.batches-1:n===`need`?r?.batches??1:n===`max`?y(e,this.s.bag):Number(n);a.batches=Math.max(1,i)}if(t===`make`)this.craft();else if(t===`order`&&(a.order=n===`main`?-1:Number(n)),(t===`pin`||t===`unpin`)&&(a.pinned=t===`pin`?a.order:-1,this.markDirty(),this.hud.toast(a.pinned<0?`Путь к маяку`:a.job.title,`orders`,`Текущая цель`),this.hud.update(a.pinned)),t===`deliver`)this.deliver();else if(t===`prepare`)this.craftBill();else{if(t===`mute`&&(s.muted=!s.muted,this.audio.volumes(),this.hud.update(a.pinned),this.markDirty()),t===`toggle`){let e=n;s[e]=!s[e],this.world.motion=s.motion,e===`garlands`&&this.showDecorations(),this.hud.update(a.pinned),this.markDirty()}t===`quality`&&(s.quality=n,this.world.quality=s.quality,this.world.resize(),this.hud.resize(),this.markDirty()),t===`screen`&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>this.hud.toast(`Полный экран недоступен`,`map`)),t===`export`&&this.saves.download(this.sim,s,this.world.loot.pending),t===`import`&&document.getElementById(`import`).click(),t===`accept`&&this.incoming?this.replace(this.incoming):t===`reset`?this.replace(null):(this.audio.cue(`tap`),a.render(),t===`select`&&this.hud.panel.querySelector(`.item-info`)&&this.hud.panel.querySelector(`.item-info`)?.scrollIntoView({block:`nearest`,behavior:s.motion?`smooth`:`instant`}))}}}}},r6=document.querySelector(`canvas`),i6=document.getElementById(`boot`);try{let e=new n6(r6);requestAnimationFrame(()=>{e.book.prepare(),requestAnimationFrame(()=>{i6.style.opacity=`0`,window.setTimeout(()=>i6.remove(),280)})})}catch(e){i6.remove(),console.error(e);let t=document.getElementById(`ui`);t.innerHTML=`<div class="launch-error" role="alert"><h2>Янтарная долина</h2><p>`+(r6.getContext(`webgl2`)?`Не удалось запустить игру. Повторите попытку в новой вкладке или в другом браузере.`:`Для игры нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера и перезагрузите страницу.`)+`</p><button type="button" class="action solid">Повторить</button></div>`,t.querySelector(`button`).addEventListener(`click`,()=>location.reload())}