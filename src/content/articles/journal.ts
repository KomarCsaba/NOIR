import { words as w, type Copy } from '../../i18n/text';
export interface JournalArticle {
  slug: string;
  title: Copy;
  category: Copy;
  photo: number;
  date: string;
  paragraphs: Copy[];
}
export const articles: JournalArticle[] = [
  {
    slug: 'winter-pantry',
    title: w('Tél a kamrában', 'Winter in the pantry'),
    category: w('Alapanyag', 'Ingredients'),
    photo: 4,
    date: '2026-11-22',
    paragraphs: [
      w(
        'A téli menü első próbájára egyetlen láda zeller érkezik. A héját vastagon vágjuk le, a közepéből hajszálvékony lapokat szeletelünk. Az első kérdés az, mennyit hagyjunk meg a gumó roppanásából.',
        'One crate of celeriac arrives for the first winter menu trial. We cut away the skin generously, then shave the heart into sheets. The first question is how much of the root’s snap to keep.',
      ),
      w(
        'A kisebb darabokat megsütjük. Mélyebb ízük mellé elég egy csepp zöld olaj. A tányér szélén üres hely marad, így a vendég a kanállal maga szedhet össze egy szirmot és egy kevés olajat.',
        'The smaller pieces go into the oven. Their deeper flavour needs only a drop of green oil. We leave room at the edge of the plate so the guest can gather a petal and a little oil in one spoon.',
      ),
      w(
        'Két tányért viszünk ki a pulthoz. Az egyiken a szirmok szorosan egymásra simulnak, a másikon lazán nyílnak szét. Az elsőt nehéz megbontani anélkül, hogy az egész rózsa elmozdulna. A másodikból egyetlen szirom is felvehető. Ezt a változatot tartjuk meg, bár a konyhában készült fényképen az első mutatott jobban.',
        'We carry two plates to the pass. On one, the petals overlap tightly. On the other they fall open. It is hard to take a piece from the first without moving the whole rose. A single petal lifts easily from the second. We keep that version, even though the first looked handsomer in the kitchen photograph.',
      ),
      w(
        'A próba végén ott marad a deszkán egy marék szabálytalan szelet. Alaplevet készítünk belőlük, majd másnap ebben melegítjük át a sült darabokat. A kamrajegyzetbe a felhasználás sorrendje is bekerül. Amikor új láda érkezik, a szakács ebből tudja, mit tegyen félre már az első vágásnál.',
        'A handful of uneven slices remains on the board. We make a stock with them and warm the roasted pieces in it the following day. The pantry notebook records the order of use. When another crate arrives, the cook opening it knows exactly what to set aside with the first cut.',
      ),
    ],
  },
  {
    slug: 'seven-courses',
    title: w('Hét fogás ritmusa', 'The rhythm of seven courses'),
    category: w('Menütervezés', 'Menu design'),
    photo: 3,
    date: '2026-11-18',
    paragraphs: [
      w(
        'A próbavacsorán két széket húzunk a konyhapulthoz. A menüt ugyanabban a sorrendben kóstoljuk, ahogy később kiadnánk. Egy remek gombatea is eltűnhet, ha túl súlyos falat előzi meg.',
        'At a trial dinner we pull two chairs up to the pass. Courses arrive in the order we intend to serve them. Even a beautifully clear mushroom broth can disappear behind a rich first bite.',
      ),
      w(
        'A jegyzetlapra az is felkerül, mikor tettük le először a kanalat. Ebből döntünk az adagokról és a szünetekről. Néha egyetlen elhagyott köret ad helyet a következő fogásnak.',
        'We note the moment we first put down the spoon. That small pause informs portions and intervals. Sometimes removing a garnish is enough to give the following course room.',
      ),
      w(
        'A negyedik fogásnál megállítjuk a sort. A pisztráng bőre elkészül, de a két kóstoló még az előző tányér fölött beszélget. Ha most várunk, a bőr puhul. A következő próbán ezért később kerül a hal a serpenyőbe. Egy menüsor leírásába ilyen apróság ritkán fér bele, a szervizlapra viszont felírjuk.',
        'At the fourth course we call a halt. The trout skin is ready, but our two tasters are still talking over the previous plate. If the fish waits now, the skin will soften. On the next run we put it in the pan later. That detail rarely finds its way onto a printed menu, but it earns a line on our service sheet.',
      ),
      w(
        'Az este végén külön megkérjük a két kóstolót, idézzen fel egy átmenetet. Egyiküknek a kacsa után érkező langyos körte maradt meg, másikuknak egy szünet a gombatea után. Másnap ugyanazt a szünetet újra kipróbáljuk. A végleges sorrendet csak akkor írjuk le, amikor egy teljes asztal tempójában is működik.',
        'At the end we ask each taster to recall a transition. One remembers the warm pear after the duck. The other remembers a pause after the broth. The next day we try that pause again. We write down the final sequence only after it works at the pace of a whole table.',
      ),
    ],
  },
  {
    slug: 'crumb-and-cream',
    title: w('Morzsa és krém', 'Crumb and cream'),
    category: w('Cukrászat', 'Pastry'),
    photo: 24,
    date: '2026-11-14',
    paragraphs: [
      w(
        'Luca két tányéron próbálja ki a szilvát. Az egyiken a diómorzsa a gyümölcs alatt van, a másikon csak az utolsó pillanatban szórja mellé. Öt perccel később egészen mást ad a két kanál.',
        'Luca sets out two plates of plum. On one, walnut crumb sits beneath the fruit. On the other it is scattered alongside at the last moment. Five minutes later the two spoonfuls feel quite different.',
      ),
      w(
        'A végső változaton a zabkrém az egyik oldalra kerül, a dió a másikra. A vendég az első falathoz több gyümölcsöt vehet, a másodikhoz több morzsát. A kompozíció választási lehetőséget ad.',
        'In the final version oat cream sits on one side, walnut on the other. A guest can take more fruit in the first bite and more crumb in the next. The composition leaves a choice.',
      ),
      w(
        'A harmadik próbára Luca kis tálban külön hozza ki a morzsát. A vendég szerepét most a pult túlsó oldalán álló szakács kapja. Egy nagy kanállal mindet a szilvára szórja. A dió elnyomja a gyümölcsöt. A következő tányérra Luca már csak két keskeny csíkot húz a morzsából a krém mellé.',
        'For the third trial Luca brings out the crumb in a separate bowl. A cook on the other side of the pass plays the guest. He tips a generous spoonful over the plum, and the walnut takes over. On the next plate Luca lays just two narrow lines of crumb beside the cream.',
      ),
      w(
        'A végső próbát az étkezőben tartjuk. A kisebb desszertkanállal kényelmesen felvehető egy fél szilvagerezd, a krém és néhány szem dió. A konyhai jegyzetbe a kanál mérete is bekerül. Amikor az asztalt megterítjük, ugyanaz a mozdulat legyen lehetséges, amelyre a tányért terveztük.',
        'We hold the last tasting in the dining room. With the smaller dessert spoon it is comfortable to pick up half a wedge of plum, some cream and a few crumbs. The size of that spoon goes into the kitchen notes. When the table is laid, the guest should be able to make the gesture the plate was designed for.',
      ),
    ],
  },
  {
    slug: 'botanical-glass',
    title: w('Egy másik pohár', 'Another kind of glass'),
    category: w('Párosítás', 'Pairing'),
    photo: 14,
    date: '2026-11-10',
    paragraphs: [
      w(
        'A körte mellé először hideg almalevet töltöttünk. A gyümölcs édessége megismétlődött a pohárban. A következő próbán egyszerű kamillateát tettünk mellé, és a desszert hirtelen hosszabbnak érződött.',
        'We first poured cold apple juice beside the pear. The sweetness of the fruit simply repeated itself in the glass. At the next tasting we set down plain chamomile tea, and the dessert seemed to last longer.',
      ),
      w(
        'A végső italban a birs ad egy kevés fanyarságot. Kisebb csészét választunk, hogy az utolsó korty is langyos legyen. A párosítást együtt kóstoljuk, a desszertes kanál és a pohár között rövid szünettel.',
        'Quince brings a little tartness to the final drink. A smaller cup keeps the last sip warm. We taste the pairing together, leaving a short pause between the dessert spoon and the glass.',
      ),
      w(
        'Három kis csészét teszünk egymás mellé. Az elsőbe csak tea kerül, a másodikba egy kanál birslé is, a harmadikba kettő. Külön mindhármat szívesen innánk. Egy falat körte után azonban a harmadik ital elfedi a vaníliát. A középső csészét hagyjuk a tányér mellett, és megvárjuk, amíg a desszert elfogy.',
        'We set three small cups side by side. The first holds tea alone, the second includes a spoonful of quince juice, the third takes two. We would happily drink all three on their own. After a bite of pear, though, the third hides the vanilla. We leave the middle cup beside the plate until the dessert is finished.',
      ),
      w(
        'Az utolsó kortyra más arányok jutnak, mint az elsőre. A tányéron alig marad gyümölcs, a morzsa viszont még érezhető. Ekkor döntjük el, mennyit töltsünk egy adagba. A szervizlapon a recept mellett ott áll a csésze és a töltési szint is, hogy a párosítás az utolsó asztalnál is ugyanúgy érjen véget.',
        'The last sip meets a different mouthful from the first. There is hardly any fruit left on the plate, yet the crumble is still present. This is when we decide how much tea to pour. Beside the recipe the service sheet records the cup and the fill level, so the pairing ends the same way at the last table.',
      ),
    ],
  },
];

export function readingMinutes(article: JournalArticle, lang: keyof Copy) {
  const wordCount = article.paragraphs
    .map((p) => p[lang])
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 180));
}
