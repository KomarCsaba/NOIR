# NOIR · Contemporary Dining

![A NOIR magyar főoldala asztali nézetben](docs/portfolio/desktop.jpg)

[Teljes főoldal](docs/portfolio/home-full.jpg) · [Mobil](docs/portfolio/mobile.jpg) · [Az élmény](docs/portfolio/experience.jpg) · [Étlap](docs/portfolio/menu.jpg) · [Degusztáció](docs/portfolio/tasting.jpg) · [Naptár](docs/portfolio/calendar.jpg) · [Összesítés](docs/portfolio/summary.jpg) · [Privát rendezvények](docs/portfolio/events.jpg)

A NOIR egy fiktív budapesti étterem kétnyelvű frontend-portfólióprojektje. A főoldal zellerrózsájától a hétlépéses foglalási bemutatóig ugyanaz a téli menü vezeti végig a látogatót.

## Helyi indítás

Node.js 24 LTS és npm szükséges.

```sh
npm ci
npm run dev
```

A fejlesztői szerver alapértelmezett címe `http://localhost:4321/hu/`. Az angol változat az `/en/` útvonalon nyílik meg. A nyelvváltó a megnyitott cikken és az aloldalakon is megőrzi az útvonalat.

## Arculat és felépítés

A háttér meleg fekete, a felületeket visszafogott pezsgőszín és törtfehér tipográfia tagolja. A címsorokat a Cormorant Garamond, a kezelőfelületet a DM Sans adja. Mindkét betűcsalád helyben töltődik be a Fontsource csomagokból. A nagy nyitókép után váltakozó kép–szöveg kompozíciók következnek. Mobilon a nyitókép kivágása, a felirat helye, az étlapszűrők és a galéria oszlopszáma is változik.

Az Astro statikus HTML-oldalakat készít. A közös navigáció, a tartalmi oldalak és a lábléc JavaScript nélkül olvasható. A React-szigetek az étlapszűrőt, a naptárat, a foglalást, az ajánlatkérést, a kapcsolati űrlapot és a galériát kezelik. A foglalási felület az oldal megnyitásakor, a galéria és az ajánlatkérés a láthatóvá váláskor hidratálódik. A GSAP és a ScrollTrigger a főoldalon és az élményoldalon jelenik meg. A mozgáscsökkentési beállítás kikapcsolja az átmeneteket.

| Hely | Tartalom |
| --- | --- |
| `src/pages`, `src/layouts` | Statikus útvonalak, közös keret, metaadatok |
| `src/content/menu/catalog.ts` | Fogások, kategóriák, allergének, menük, árak, párosítások |
| `src/content/stories.ts` | Csapat, rendezvényterek, az este állomásai és italok |
| `src/content/articles`, `src/content/photos.ts` | Napló és képgaléria |
| `src/lib/booking.ts` | Időpontképzés, árazás, validáció |
| `src/components` | Interaktív szigetek, animáció és statikus szakaszok |
| `src/i18n`, `src/styles` | Nyelvek, formázók és arculat |

## Tartalomszerkesztés

Új ételhez vegyél fel egy `Dish` elemet a katalógusba. Adj neki egyedi, tartós azonosítót, magyar és angol nevet, összetevőket bemutató leírást, pozitív HUF-árat, kategóriát, étrendi jelölést és a mintareceptből következő allergénkulcsokat. A `V` vegán, az `O` vegetáriánus jelölés. A vegetáriánus szűrő mindkét csoportot megjeleníti.

A degusztációs menü `courses` listájába a fogások azonosítói kerülnek tálalási sorrendben. A menü ára és időtartama a `TastingMenu` rekordban módosítható. Ugyanezt olvassa a bemutatóoldal és a foglalás. A napló új eleméhez egyedi slug, dátum, kép és két nyelvű bekezdések szükségesek. Az új oldalakat a statikus útvonalépítő hozza létre. A `words(hu, en)` függvénnyel képzett szövegek mindkét nyelvet megkövetelik.

## A foglalási bemutató

A vendég 1–8 főre foglalhat a mai naptól a 90. napig, mindkét határnapot beleértve. A nyílbillentyűk nappal vagy héttel léptetnek, a Home és End az adott hét elérhető szélső napjára ugrik, a Page Up és Page Down hónapot vált. Az Enter vagy a Szóköz választja ki a fókuszban lévő dátumot. Az italpárosítás a menüválasztás lépésében szerkeszthető. A naptár budapesti helyi nap szerint tiltja a múltat, a vasárnapot és a hétfőt. A szimulátor a nyitvatartáson belül félórás kezdéseket vizsgál. A dátum és az idősáv meghatározza a mintaasztal méretét. Egy kezdés akkor választható, ha a társaság elfér, az időpont még jövőbeli, és a menü befejezhető zárásig. A vendégszám és dátum módosítása törli a korábbi időpontot. Ha a később kiválasztott menü túl hosszú, a felület visszalép az időpontválasztásra.

A `?menu=botanical` és a többi érvényes menüazonosító előválasztást ad. Az összeg személyenként a menü és az italpárosítás ára. Az à la carte becslés a zellerrózsa, a pisztráng és a körte aktuális árából készül. A kapacitás minden látogató számára önálló szimuláció.

A Zod a kapcsolattartási mezőket helyileg ellenőrzi. Az űrlapok mintaadatokkal kipróbálhatók. A lezárás törli a komponensben tárolt adatokat. A folyamat nem hoz létre foglalást, fizetést vagy üzenetet.

## Képek

A 30 helyi WebP-kép ehhez a koncepcióhoz generált eredeti látványanyag. A séfek és vendéglátók fiktív alakok. A képek portfólióbeli bemutatásra készültek, valós éttermet vagy személyt nem dokumentálnak. Külső stockfotó vagy fotós nevéhez kötött mű nem szerepel. A galéria külön, 360 képpont széles előnézetet használ. Megnyitáskor a nagyobb, eredeti WebP töltődik be, és a képnézegető megtartja a natív felbontás felső határát. Az Astro képfeldolgozása a nyitóképhez különböző szélességeket készít. A kilenc portfóliókép a production buildet megnyitó Chromium képernyőmentése.

## Ellenőrzés

```sh
npm run check
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

A unit tesztek az étlapszűrést, a katalógus hivatkozásait, az árakat, a zárvatartást, a kapacitást és a validációt vizsgálják. A Playwright tesztek magyar és angol útvonalakon járják végig az étlapot, galériát, mobilmenüt, rendezvényűrlapot és a módosított foglalást. Az axe-core vizsgálat négy fő nézetet ellenőriz. A teszt közben készülnek a `docs/portfolio` képei. Az automatizált vizsgálat mellett az akadálymentesség további manuális értékelést igényel.

## Telepítés

Importáld a GitHub-tárolót Vercelbe vagy Netlifyba, válaszd az Astro keretrendszert, a Node.js 24-et, az `npm run build` parancsot és a `dist` kimeneti mappát. A `SITE_URL` értéke legyen a végleges HTTPS-cím, így a canonical, hreflang, Open Graph és sitemap linkek erre a domainre mutatnak. A példa-domain kizárólag helyi fejlesztéshez való. Az indexelés alapértelmezetten tiltott. A `PUBLIC_INDEX=true` beállítás új build után engedélyezi. A telepítéshez adatbázis, API-kulcs és levelezőszolgáltatás nem szükséges.
