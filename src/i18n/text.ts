export type Lang = 'hu' | 'en';
export type Copy = Record<Lang, string>;
export const words = (hu: string, en: string): Copy => ({ hu, en });
export const money = (value: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'hu' ? 'hu-HU' : 'en-GB', {
    style: 'currency',
    currency: 'HUF',
    maximumFractionDigits: 0,
  }).format(value);
export const locale = (lang: Lang) => (lang === 'hu' ? 'hu-HU' : 'en-GB');
export const paths = {
  '': words('Kezdőlap', 'Home'),
  experience: words('Az élmény', 'Experience'),
  menu: words('Étlap', 'Menu'),
  chef: words('A séf', 'The chef'),
  'private-dining': words('Privát esték', 'Private dining'),
  contact: words('Kapcsolat', 'Contact'),
  reservations: words('Asztalfoglalás', 'Reservations'),
  'tasting-menu': words('Degusztációs menük', 'Tasting menus'),
  wine: words('Italpárosítások', 'Pairings'),
  gallery: words('Galéria', 'Gallery'),
  journal: words('Napló', 'Journal'),
};
export const notice = words(
  'A NOIR egy fiktív fine dining étterem webfejlesztési koncepciója. Az ételek, árak, személyek, nyitvatartási adatok és foglalási lehetőségek demonstrációs célokat szolgálnak.',
  'NOIR is a fictional fine dining restaurant created as a web development concept. Dishes, prices, people, opening hours and reservations are for demonstration purposes.',
);
export const demo = words(
  'Helyi demonstráció. Kérjük, kizárólag kitalált adatokat használj.',
  'Local demonstration. Please use fictional information only.',
);
