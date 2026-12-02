import { words as w, type Copy } from '../i18n/text';
export interface TeamMember {
  name: string;
  role: Copy;
  description: Copy;
  photo: number;
}
export const team: TeamMember[] = [
  {
    name: 'Varga Lénárd',
    role: w('Vezető séf', 'Head chef'),
    description: w(
      'Lénárd egyetlen alapanyaggal kezd. A zellert először nyersen, majd sütve kóstolja, és csak ezután dönti el, milyen formában találkozzon vele a vendég.',
      'Lénárd starts with one ingredient. He tastes celeriac raw, then roasted, before deciding how a guest should first encounter it.',
    ),
    photo: 26,
  },
  {
    name: 'Barta Luca',
    role: w('Cukrászséf', 'Pastry chef'),
    description: w(
      'Luca a vacsora utolsó falatját tervezi meg először. A sült szilva mellé éppen annyi diómorzsát ad, hogy két harapás között is változzon a textúra.',
      'Luca plans the final bite first. Beside roasted plum she places just enough walnut crumb to change the texture between two spoonfuls.',
    ),
    photo: 27,
  },
  {
    name: 'Szalai Soma',
    role: w('Étteremvezető', 'Dining room manager'),
    description: w(
      'Soma az asztal ritmusát figyeli. A következő fogás akkor indul, amikor a beszélgetésnek is jutott egy kis tér.',
      'Soma reads the pace of a table. The next course leaves the kitchen once conversation has had a little room.',
    ),
    photo: 28,
  },
];
export interface DiningSpace {
  name: string;
  capacity: string;
  description: Copy;
  photo: number;
}
export const spaces: DiningSpace[] = [
  {
    name: 'The Private Room',
    capacity: '6–12',
    description: w(
      'Egyetlen tölgyfa asztal, csukható ajtó és közösen választott menüsor.',
      'One oak table behind closed doors, with a menu chosen together.',
    ),
    photo: 11,
  },
  {
    name: 'Chef’s Table',
    capacity: '2–6',
    description: w(
      'Hely a pult mellett, közvetlen kilátással az esti tálalásra.',
      'Counter seats overlooking the last moments of plating.',
    ),
    photo: 12,
  },
  {
    name: 'Exclusive Restaurant Hire',
    capacity: '13–36',
    description: w(
      'A teljes étkező egy társaságé, a fogadástól az utolsó desszertig.',
      'The whole dining room belongs to one party, from arrival to dessert.',
    ),
    photo: 29,
  },
];
export const evening = [
  [
    w('Megérkezés', 'Arrival'),
    w(
      'Az utca zaja az ajtóban marad. Lenabrosz, egy égő gyertya és egy üres pohár vár az asztalon.',
      'Street noise falls away at the door. Linen, a single candle and an empty glass wait at the table.',
    ),
    2,
  ],
  [
    w('Az első falat', 'First bite'),
    w(
      'Vékony zellerszirmok közé egy csepp kaporolaj kerül. Az első fogás hűvös és roppanós.',
      'A drop of dill oil sits between thin celeriac petals. The first bite is cool and crisp.',
    ),
    1,
  ],
  [
    w('A szezon közepe', 'At the heart of the season'),
    w(
      'A gombatea mélye után következik a tűz. Az édesre sült hagymát a serpenyőben maradt szafttal fejezzük be.',
      'After the depth of mushroom broth comes fire. Sweet roasted onion is finished in the juices left in the pan.',
    ),
    9,
  ],
  [
    w('Kétféle pohár', 'Two glasses'),
    w(
      'Alma és verbéna vagy egy korty száraz fehér. A pohárban visszatér a tányér savassága.',
      'Apple and verbena, or a sip of dry white. The glass echoes the acidity on the plate.',
    ),
    15,
  ],
  [
    w('A desszert', 'Dessert'),
    w(
      'A meleg körte mellett hűvös vaníliakrém. Az utolsó kanálra is hagyunk a roppanós morzsából.',
      'Warm pear rests beside cool vanilla cream. A little crisp crumble is saved for the final spoonful.',
    ),
    10,
  ],
  [
    w('Még egy perc', 'One more minute'),
    w(
      'A tányérokat elvisszük, a fény marad. Az este egy csésze kamillával zárul.',
      'The plates leave and the light stays. The evening closes over a cup of chamomile.',
    ),
    19,
  ],
] as const;
export interface Beverage {
  name: Copy;
  note: Copy;
  photo: number;
}
export const beverages: Beverage[] = [
  {
    name: w('Tokaj · száraz fehér', 'Tokaj · dry white'),
    note: w(
      'A korty almás karakterét a zeller frissességéhez választjuk.',
      'An apple-like note meets the freshness of the celeriac.',
    ),
    photo: 13,
  },
  {
    name: w('Loire · könnyű vörös', 'Loire · light red'),
    note: w(
      'A piros bogyós gyümölcs és a sült kacsa mellé adott salotta összecseng.',
      'Red fruit picks up the sweetness of the shallot beside the duck.',
    ),
    photo: 18,
  },
  {
    name: w('Kamilla és birs', 'Chamomile and quince'),
    note: w(
      'A virágos tea melegen érkezik a körtéhez, a birs fanyarsága rövidre zárja az édes ízt.',
      'Warm floral tea accompanies the pear. A tart edge of quince shortens the sweet finish.',
    ),
    photo: 14,
  },
  {
    name: w('Alma és verbéna', 'Apple and verbena'),
    note: w(
      'A hűtött, könnyedén szénsavas kordiált a sült tök mellé töltjük.',
      'Chilled, lightly sparkling cordial is poured alongside the roasted pumpkin.',
    ),
    photo: 15,
  },
  {
    name: w('Fermentált ribizli', 'Fermented currant'),
    note: w(
      'Alkoholmentes mintapárosítás. Fanyar ribizli és hideg fekete tea a gombatea mellé.',
      'An alcohol-free pairing concept. Tart currant and cold black tea accompany the mushroom broth.',
    ),
    photo: 16,
  },
];
