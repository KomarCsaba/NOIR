import { words as w, type Copy, type Lang } from '../../i18n/text';
export type MenuCategory = 0 | 1 | 2 | 3 | 4;
export interface Dish {
  id: string;
  name: Copy;
  description: Copy;
  category: MenuCategory;
  price: number;
  diet: string;
  allergens: string[];
  photo: number;
  seasonal: boolean;
}
export const categories = [
  w('Előételek', 'Starters'),
  w('Főételek', 'Mains'),
  w('Desszertek', 'Desserts'),
  w('Kísérők', 'Sides'),
  w('Alkoholmentes italok', 'Soft drinks'),
];
export const allergens: Record<string, Copy> = {
  celery: w('Zeller', 'Celery'),
  mustard: w('Mustár', 'Mustard'),
  fish: w('Hal', 'Fish'),
  milk: w('Tej', 'Milk'),
  gluten: w('Glutén', 'Gluten'),
  nuts: w('Diófélék', 'Tree nuts'),
};
export const dishes: Dish[] = [
  {
    id: 'rose',
    name: w('Zellerrózsa', 'Celeriac rose'),
    description: w(
      'Papírvékony zellerszirmok, hidegen préselt kaporolaj.',
      'Paper-thin celeriac petals finished with cold dill oil.',
    ),
    category: 0,
    price: 4900,
    diet: 'V',
    allergens: ['celery'],
    photo: 1,
    seasonal: true,
  },
  {
    id: 'beet',
    name: w('Cékla és meggy', 'Beet and sour cherry'),
    description: w(
      'Sóban sült cékla, meggylé és torma.',
      'Salt-baked beet, sour cherry juice and horseradish.',
    ),
    category: 0,
    price: 4500,
    diet: 'V',
    allergens: [],
    photo: 6,
    seasonal: true,
  },
  {
    id: 'broth',
    name: w('Erdei gombatea', 'Woodland mushroom broth'),
    description: w(
      'Szárított vargánya tiszta leve, pirított laskagomba.',
      'A clear porcini infusion poured over seared oyster mushrooms.',
    ),
    category: 0,
    price: 4200,
    diet: 'V',
    allergens: [],
    photo: 7,
    seasonal: true,
  },
  {
    id: 'leek',
    name: w('Parázspóré', 'Ember leek'),
    description: w(
      'Füstös póréhagyma, almaecet és mustármag.',
      'Charred leek dressed with cider vinegar and mustard seed.',
    ),
    category: 0,
    price: 4400,
    diet: 'V',
    allergens: ['mustard'],
    photo: 21,
    seasonal: true,
  },
  {
    id: 'trout',
    name: w('Pisztráng és édeskömény', 'Trout with fennel'),
    description: w(
      'Ropogós bőrű pisztráng, vajmártás és édeskömény.',
      'Crisp-skinned trout with fennel and a warm butter sauce.',
    ),
    category: 1,
    price: 8900,
    diet: '',
    allergens: ['fish', 'milk'],
    photo: 8,
    seasonal: true,
  },
  {
    id: 'duck',
    name: w('Kacsamell és salotta', 'Duck and shallot'),
    description: w(
      'Rózsaszínre sült kacsamell, sötét pecsenyelé, édes hagyma.',
      'Blushing duck breast with dark roasting juices and soft shallot.',
    ),
    category: 1,
    price: 9900,
    diet: '',
    allergens: [],
    photo: 9,
    seasonal: true,
  },
  {
    id: 'pumpkin',
    name: w('Sütőtök és zsálya', 'Pumpkin and sage'),
    description: w(
      'Sötétre sült tökszeletek, tökmagkrém és zsálya.',
      'Burnished pumpkin wedges with seed cream and sage.',
    ),
    category: 1,
    price: 6900,
    diet: 'V',
    allergens: [],
    photo: 22,
    seasonal: true,
  },
  {
    id: 'barley',
    name: w('Árpa és kakukkfű', 'Barley and thyme'),
    description: w(
      'Gombalében főtt árpagyöngy, friss kakukkfű.',
      'Pearl barley simmered in mushroom stock with fresh thyme.',
    ),
    category: 1,
    price: 6500,
    diet: 'V',
    allergens: ['gluten'],
    photo: 0,
    seasonal: true,
  },
  {
    id: 'pear',
    name: w('Körte fehér teában', 'White tea pear'),
    description: w(
      'Teában párolt körte, vaníliás tejszín és vajas morzsa.',
      'Tea-poached pear, vanilla cream and butter crumble.',
    ),
    category: 2,
    price: 3900,
    diet: 'O',
    allergens: ['milk', 'gluten'],
    photo: 10,
    seasonal: true,
  },
  {
    id: 'plum',
    name: w('Szilva és dió', 'Plum and walnut'),
    description: w(
      'Sült szilva, diómorzsa és könnyű zabkrém.',
      'Roasted plum with walnut crumb and oat cream.',
    ),
    category: 2,
    price: 3800,
    diet: 'V',
    allergens: ['nuts', 'gluten'],
    photo: 24,
    seasonal: true,
  },
  {
    id: 'cocoa',
    name: w('Kakaó és só', 'Cocoa and salt'),
    description: w(
      'Étcsokoládé-lapok, kakaóbabtöret és tengeri só.',
      'Dark chocolate shards with crushed cacao nibs and sea salt.',
    ),
    category: 2,
    price: 3700,
    diet: 'V',
    allergens: [],
    photo: 25,
    seasonal: true,
  },
  {
    id: 'apple',
    name: w('Alma és rozmaring', 'Apple and rosemary'),
    description: w(
      'Almagranita rozmaringos sziruppal.',
      'Shaved apple ice with rosemary syrup.',
    ),
    category: 2,
    price: 3200,
    diet: 'V',
    allergens: [],
    photo: 0,
    seasonal: true,
  },
  {
    id: 'bread',
    name: w('Kovászos kenyér', 'House sourdough'),
    description: w(
      'Vastag héjú búzakenyér köpült vajjal.',
      'Crusty wheat sourdough served with churned butter.',
    ),
    category: 3,
    price: 1900,
    diet: 'O',
    allergens: ['gluten', 'milk'],
    photo: 0,
    seasonal: false,
  },
  {
    id: 'nuts',
    name: w('Pirított dió', 'Toasted walnuts'),
    description: w(
      'Melegen tálalt dió, kakukkfű és füstölt só.',
      'Warm walnuts tossed with thyme and smoked salt.',
    ),
    category: 3,
    price: 1700,
    diet: 'V',
    allergens: ['nuts'],
    photo: 23,
    seasonal: false,
  },
  {
    id: 'pickle',
    name: w('Téli savanyúság', 'Winter pickles'),
    description: w(
      'Almaecetben pihentetett retek és vörös káposzta.',
      'Radish and red cabbage steeped in cider vinegar.',
    ),
    category: 3,
    price: 1800,
    diet: 'V',
    allergens: [],
    photo: 0,
    seasonal: false,
  },
  {
    id: 'tea',
    name: w('Kamilla és birs', 'Chamomile and quince'),
    description: w(
      'Meleg kamillaforrázat friss birslével.',
      'Warm chamomile infusion lifted with quince juice.',
    ),
    category: 4,
    price: 1900,
    diet: 'V',
    allergens: [],
    photo: 14,
    seasonal: false,
  },
  {
    id: 'cordial',
    name: w('Alma és verbéna', 'Apple and verbena'),
    description: w(
      'Szűrt almalé, citromverbéna és szódavíz.',
      'Clear apple cordial, lemon verbena and soda.',
    ),
    category: 4,
    price: 2400,
    diet: 'V',
    allergens: [],
    photo: 15,
    seasonal: false,
  },
  {
    id: 'blacktea',
    name: w('Fekete tea és ribizli', 'Black tea and currant'),
    description: w(
      'Hidegen áztatott tea feketeribizlivel.',
      'Cold-steeped black tea with blackcurrant juice.',
    ),
    category: 4,
    price: 2300,
    diet: 'V',
    allergens: [],
    photo: 0,
    seasonal: false,
  },
];
export interface TastingMenu {
  id: string;
  name: string;
  description: Copy;
  courses: string[];
  price: number;
  duration: number;
  photo: number;
}
export const menus: TastingMenu[] = [
  {
    id: 'signature',
    name: 'NOIR Signature',
    description: w(
      'Hét fogás, a zeller első roppanásától a kakaó sötét lecsengéséig. A középpontban a parázs és a serpenyő melege áll.',
      'Seven courses move from the first snap of celeriac to the dark finish of cocoa. Ember heat and the searing pan shape the middle of the evening.',
    ),
    courses: ['rose', 'broth', 'leek', 'trout', 'duck', 'pear', 'cocoa'],
    price: 34900,
    duration: 150,
    photo: 1,
  },
  {
    id: 'seasonal',
    name: 'Seasonal Journey',
    description: w(
      'A téli kamra öt tételben. Földes gyökerek és lassan sült zöldségek mellé savanykás gyümölcsöt választottunk.',
      'Our winter pantry in five courses. Tart fruit meets earthy roots and slow-roasted vegetables before a quiet finish of pear.',
    ),
    courses: ['beet', 'broth', 'pumpkin', 'duck', 'pear'],
    price: 27900,
    duration: 120,
    photo: 6,
  },
  {
    id: 'botanical',
    name: 'Botanical',
    description: w(
      'Hat növényi fogás. A gomba mélysége, a dió melege és a szilva savassága adja az este ívét.',
      'Six plant-led courses follow the depth of mushrooms, the warmth of toasted walnut and the bright acidity of plum.',
    ),
    courses: ['rose', 'beet', 'leek', 'barley', 'plum', 'apple'],
    price: 28900,
    duration: 135,
    photo: 21,
  },
];
export interface Pairing {
  id: string;
  name: Copy;
  price: number;
}
export const pairings: Pairing[] = [
  { id: 'none', name: w('Párosítás nélkül', 'No pairing'), price: 0 },
  { id: 'wine', name: w('Borpárosítás', 'Wine pairing'), price: 12900 },
  { id: 'botanical', name: w('Botanikai párosítás', 'Botanical pairing'), price: 7900 },
];
export function filterDishes(category: number, diet: string, excluded: string) {
  return dishes.filter(
    (d) =>
      (category < 0 || d.category === category) &&
      (!diet || d.diet === diet || (diet === 'O' && d.diet === 'V')) &&
      !d.allergens.includes(excluded),
  );
}
export function menuName(id: string, lang: Lang) {
  return menus.find((m) => m.id === id)?.name || w('À la carte', 'À la carte')[lang];
}
