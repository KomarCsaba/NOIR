import { words as w, type Copy } from '../i18n/text';
export interface GalleryImage {
  id: number;
  alt: Copy;
  category: number;
}
export const photoGroups = [
  w('Gasztronómia', 'Cuisine'),
  w('Enteriőr', 'Interior'),
  w('Konyha', 'Kitchen'),
  w('Alapanyagok', 'Ingredients'),
  w('Részletek', 'Details'),
];
export const photos: GalleryImage[] = [
  { id: 1, alt: w('Zellerrózsa kaporolajjal', 'Celeriac rose with dill oil'), category: 0 },
  { id: 2, alt: w('Az esti étkező', 'Dining room at dusk'), category: 1 },
  { id: 3, alt: w('Tálalás a pultnál', 'Plating at the counter'), category: 2 },
  { id: 4, alt: w('Friss zellergumó', 'Fresh celeriac'), category: 3 },
  { id: 5, alt: w('Kaporolaj', 'Dill oil'), category: 4 },
  { id: 6, alt: w('Cékla és meggy', 'Beet and cherry'), category: 0 },
  { id: 7, alt: w('Gombatea', 'Mushroom broth'), category: 0 },
  { id: 8, alt: w('Sült pisztráng', 'Seared trout'), category: 0 },
  { id: 9, alt: w('Kacsamell salottával', 'Duck with shallot'), category: 0 },
  { id: 10, alt: w('Teában párolt körte', 'Tea-poached pear'), category: 0 },
  { id: 11, alt: w('Privát étkező', 'Private dining room'), category: 1 },
  { id: 12, alt: w('Séfasztal', 'Chef’s counter'), category: 1 },
  { id: 13, alt: w('Fehérbor', 'White wine'), category: 4 },
  { id: 14, alt: w('Kamillatea', 'Chamomile tea'), category: 4 },
  { id: 15, alt: w('Almakordiál', 'Apple cordial'), category: 4 },
  { id: 16, alt: w('Kézzel formált kerámia', 'Hand-thrown ceramic'), category: 4 },
  { id: 17, alt: w('Tésztakészítés', 'Making pastry'), category: 2 },
  { id: 18, alt: w('Lenabrosz', 'Linen tablecloth'), category: 4 },
  { id: 19, alt: w('Gyertyafény', 'Candlelight'), category: 4 },
  { id: 20, alt: w('Nyitott konyha', 'Open kitchen'), category: 2 },
  { id: 21, alt: w('Póréhagyma', 'Leeks'), category: 3 },
  { id: 22, alt: w('Sült sütőtök', 'Roasted pumpkin'), category: 0 },
  { id: 23, alt: w('Dió', 'Walnuts'), category: 3 },
  { id: 24, alt: w('Sült szilva', 'Roasted plum'), category: 0 },
  { id: 25, alt: w('Csokoládélapok', 'Chocolate shards'), category: 0 },
  { id: 26, alt: w('Varga Lénárd a tálalópultnál', 'Lénárd Varga at the pass'), category: 2 },
  { id: 27, alt: w('Barta Luca tésztát formáz', 'Luca Barta shaping pastry'), category: 2 },
  {
    id: 28,
    alt: w('Szalai Soma az étkezőben', 'Soma Szalai in the dining room'),
    category: 1,
  },
  {
    id: 29,
    alt: w('Boltíves étkező gyertyafényben', 'Arched dining room in candlelight'),
    category: 1,
  },
];
