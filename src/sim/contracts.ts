import { type Costs, type Order, type Zone } from './contract.ts'
import { firstStep, orders } from './catalog.ts'

type Request = Order & { from: number }
function request(
  zone: Zone,
  title: string,
  story: string,
  cost: Costs,
  coins: number,
  from = firstStep(zone),
): Request {
  return {
    zone,
    title,
    story,
    cost,
    coins,
    xp: Math.round(coins * 0.65),
    client: orders[firstStep(zone)].client,
    from,
  }
}

// Each board slot has a different purpose: local materials, workshop output and unusual finds.
// Offers never time out. They change independently and only after a successful delivery.
const requests = [
  [
    request(
      'forest',
      'Запас на зиму',
      'Сложу дрова под навесом. В дождь пригодятся сухие поленья.',
      { wood: 38 },
      22,
    ),
    request(
      'forest',
      'Смоляные факелы',
      'Нужны ветки и смола. Осветим путь до дальней пасеки.',
      { wood: 25, resin: 5 },
      26,
    ),
    request(
      'mine',
      'Сухая дорожка',
      'Подсыплю мелкий камень под ноги. Надоело хлюпать сапогами.',
      { stone: 78 },
      38,
    ),
    request(
      'mine',
      'Дело медника',
      'Починим кружки после последнего рейса. Понадобится немного руды.',
      { ore: 24 },
      55,
    ),
    request(
      'meadow',
      'Для снегирей',
      'Оставлю зерно в деревянных кормушках. Зимой полю не хватает песен.',
      { wheat: 105, wood: 24 },
      68,
    ),
    request('meadow', 'Льняные косы', 'Хочу сплести косички из стеблей для кукол на ярмарку.', { flax: 36 }, 80),
    request('river', 'Уха на всех', 'Котелок на огне, жду свежего улова. На ужин успеют все!', { fish: 160 }, 88),
    request(
      'river',
      'Под навесом',
      'Сплетём новую крышу для лодочного сарая. Дубовые стойки у меня есть.',
      { reed: 45, flax: 12 },
      110,
    ),
    request('snow', 'Ледяное окно', 'Вырежем изо льда окошки для снежных домиков.', { ice: 200 }, 98),
    request(
      'snow',
      'Памятные монеты',
      'Хочу отлить для друзей монетки с силуэтом кряжа. Серебро есть?',
      { silver: 65 },
      150,
    ),
  ],
  [
    request('forest', 'Скворечники', 'Вырежу для скворцов домики с круглыми окошками.', { board: 5 }, 37),
    request(
      'forest',
      'Лоскутный стол',
      'Пустим в дело дубовые обрезки. Маленький стол из сотни кусочков!',
      { board: 3, glue: 3 },
      42,
      2,
    ),
    request(
      'mine',
      'Каменная лавка',
      'Надоело сидеть на ящиках. Вытешу нам скамью из гранита.',
      { brick: 6 },
      54,
      5,
    ),
    request(
      'mine',
      'Весёлые часы',
      'Соберу кукушке новые часики. Будет объявлять обед в гроте.',
      { gear: 3, board: 4 },
      118,
      8,
    ),
    request(
      'meadow',
      'Булочная',
      'Смелем зерно с вечера, чтобы пекарь выспался перед утренней выпечкой.',
      { flour: 12 },
      73,
      11,
    ),
    request('meadow', 'Льняные сумки', 'Вместо мешков сошьём сумки с длинными ручками.', { cloth: 7 }, 100, 12),
    request(
      'river',
      'Швартовы',
      'Гости привезли на плоту яблоки. Поможем им пришвартоваться?',
      { rope: 6 },
      135,
      17,
    ),
    request(
      'river',
      'К обеду',
      'Рыбаки славно поработали. Угостим их пирогами с хрустящей корочкой.',
      { meal: 12 },
      147,
      18,
    ),
    request('snow', 'Огонь на окне', 'В каждой хижине оставлю по маленькому фонарику.', { lantern: 6 }, 198, 25),
    request(
      'snow',
      'По звёздам',
      'Местные ребята просят научить их определять север. Захвати компасы.',
      { compass: 3 },
      225,
      27,
    ),
  ],
  [
    request(
      'forest',
      'Ягодное варенье',
      'Нашла бабушкин рецепт. Понадобится малина с куста в роще.',
      { berry: 2 },
      75,
    ),
    request(
      'forest',
      'Капельки солнца',
      'Вставлю янтарь в ручки инструментов. Будет проще отыскать их в траве.',
      { amber: 2 },
      60,
    ),
    request('mine', 'Живой свет', 'Оставлю грибы в щелях между камнями. Вдруг приживутся!', { mushroom: 3 }, 110),
    request('mine', 'Красный глазок', 'Вставлю красные камни в сигнальные фонари у поворота.', { ruby: 3 }, 90),
    request('meadow', 'На счастье', 'Засушу четырёхлистники и разошлю в конвертах друзьям.', { clover: 3 }, 125),
    request('meadow', 'Сладкое лето', 'Капелька мёда в чай напомнит о лете даже в горах.', { honey: 4 }, 98),
    request('river', 'Лепестки', 'Сделаю розовую краску из речных цветов. Распишем ею вёсла.', { lotus: 4 }, 160),
    request('river', 'Речное ожерелье', 'Подберу жемчужины одну к одной и нанижу на нить.', { pearl: 5 }, 115),
    request('snow', 'Зимний сад', 'За стеклом на вершине ледяные цветы останутся до весны.', { frost: 4 }, 185),
    request('snow', 'Карманное сияние', 'Подарю по маленькому опалу всем, кто зимует на кряже.', { opal: 6 }, 140),
  ],
]

function issue({ from: _from, ...order }: Request): Order {
  return { ...order, cost: { ...order.cost } }
}

export function offers(step: number, random: () => number) {
  function next(slot: number, previous?: string): Order {
    const pool = requests[slot].filter((r) => r.from <= step && r.title !== previous)
    return issue(pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))])
  }

  return {
    next,
    restore(saved: unknown): Order[] {
      if (step < 2) return []
      return requests.map((pool, slot) => {
        // Only accept a known offer available at this stage. All values and strings
        // come from our catalog, even when the save was imported from a file.
        const title = Array.isArray(saved) && saved[slot]?.title
        const match = pool.find((r) => r.from <= step && r.title === title)
        return match ? issue(match) : next(slot)
      })
    },
  }
}
