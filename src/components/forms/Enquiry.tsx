import { useEffect, useRef, useState } from 'react';
import { blank, budapestDay, contactSchema } from '../../lib/booking';
import { demo, words as w, type Lang } from '../../i18n/text';
import ContactFields from './ContactFields';
import { menus } from '../../content/menu/catalog';
export default function Enquiry({ lang, event = false }: { lang: Lang; event?: boolean }) {
  const [step, go] = useState(0),
    [details, set] = useState({ ...blank }),
    [checked, check] = useState(false),
    [done, finish] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  const form = useRef<HTMLFormElement>(null);
  if (done)
    return (
      <div className="panel" role="status">
        <h2>{w('A bemutató lezárult.', 'Demonstration complete.')[lang]}</h2>
        <p>
          {
            w(
              'Az adatokat töröltük. Üzenetet nem küldtünk.',
              'The details have been cleared. No message was sent.',
            )[lang]
          }
        </p>
        <button onClick={() => finish(false)}>{w('Újrakezdés', 'Start again')[lang]}</button>
      </div>
    );
  return (
    <form
      ref={form}
      className="panel"
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        if (event && !step) {
          go(1);
          return;
        }
        check(true);
        if (!contactSchema.safeParse(details).success) return;
        set({ ...blank });
        check(false);
        go(0);
        finish(true);
      }}
    >
      <p>{demo[lang]}</p>
      {event && <p className="eyebrow">{step + 1} / 2</p>}
      {event && (
        <fieldset hidden={step !== 0} disabled={step !== 0}>
          <legend>{w('Az esemény', 'Your event')[lang]}</legend>
          <label>
            {w('Alkalom', 'Occasion')[lang]}
            <select>
              {[
                w('Privát vacsora', 'Private dinner'),
                w('Üzleti vacsora', 'Business dinner'),
                w('Évforduló', 'Anniversary'),
                w('Ünnepség', 'Celebration'),
              ].map((v) => (
                <option key={v.en}>{v[lang]}</option>
              ))}
            </select>
          </label>
          <label>
            {w('Vendégek száma', 'Party size')[lang]}
            <input type="number" defaultValue="8" min="2" max="36" required />
          </label>
          <label>
            {w('Dátum', 'Date')[lang]}
            <input type="date" min={budapestDay()} required />
          </label>
          <label>
            {w('Keret (Ft/fő)', 'Budget (HUF per guest)')[lang]}
            <input type="number" min="1" defaultValue="35000" required />
          </label>
          <label>
            {w('Menü', 'Menu')[lang]}
            <select>
              {menus.map((m) => (
                <option key={m.id}>{m.name}</option>
              ))}
            </select>
          </label>
        </fieldset>
      )}
      {(!event || step === 1) && (
        <>
          <ContactFields lang={lang} value={details} change={set} checked={checked} />
          {!event && (
            <label>
              {w('Mintaüzenet', 'Sample message')[lang]}
              <textarea required maxLength={500} />
            </label>
          )}
        </>
      )}
      <div className="controls">
        {event && step === 1 && (
          <button type="button" onClick={() => go(0)}>
            {w('Vissza', 'Back')[lang]}
          </button>
        )}
        <button type="submit" disabled={!ready} className="button">
          {
            (event && !step
              ? w('Tovább', 'Continue')
              : w('Demonstráció lezárása', 'Finish demonstration'))[lang]
          }{' '}
          →
        </button>
      </div>
    </form>
  );
}
