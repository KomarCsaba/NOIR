import { useEffect, useRef, useState } from 'react';
import { menus, pairings, menuName } from '../../content/menu/catalog';
import { initial, slots, estimate, blank, contactSchema } from '../../lib/booking';
import { demo, money, locale, words as w, type Lang } from '../../i18n/text';
import Calendar from './Calendar';
import ContactFields from '../forms/ContactFields';
const stage = {
  guests: 0,
  date: 1,
  time: 2,
  menu: 3,
  preferences: 4,
  contact: 5,
  review: 6,
  complete: 7,
} as const;
const steps = [
  w('Vendégek', 'Guests'),
  w('Dátum', 'Date'),
  w('Időpont', 'Time'),
  w('Menü', 'Menu'),
  w('Kívánságok', 'Preferences'),
  w('Mintaadatok', 'Sample details'),
  w('Összesítés', 'Review'),
];
const prefs = [
  w('Különleges alkalom', 'Special occasion'),
  w('Csendesebb asztal', 'Quiet table'),
];
export default function Booking({ lang }: { lang: Lang }) {
  const [step, setStep] = useState<number>(stage.guests);
  const [selection, setSelection] = useState({ ...initial });
  const [contact, setContact] = useState({ ...blank });
  const [checked, setChecked] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('menu');
    if (menus.some((m) => m.id === id)) setSelection((v) => ({ ...v, menu: id! }));
  }, []);
  useEffect(() => {
    if (step) heading.current?.focus({ preventScroll: true });
  }, [step]);
  const available = slots(selection.date, selection.guests, selection.menu);
  // Hosszabb menü választásakor a korábbi kezdés már túlnyúlhat a zárórán.
  const changeMenu = (menu: string) => {
    const valid = slots(selection.date, selection.guests, menu).some(
      (slot) => slot.time === selection.time,
    );
    setSelection({ ...selection, menu, time: valid ? selection.time : '' });
    if (!valid) setStep(stage.time);
  };
  const next = () => {
    if (step === stage.contact && !contactSchema.safeParse(contact).success) {
      setChecked(true);
      return;
    }
    if (step === stage.review) {
      if (!available.some((t) => t.time === selection.time)) {
        setSelection({ ...selection, time: '' });
        setStep(stage.time);
        return;
      }
      // A visszaigazoláshoz már nincs szükség a vendég mintaadataira.
      setContact({ ...blank });
      setSelection({ ...initial });
      setChecked(false);
    }
    setStep(step + 1);
  };
  return (
    <div className="panel">
      <p className="muted">
        {demo[lang]}{' '}
        {w('Az elérhetőség szimulált.', 'Availability is simulated.')[lang]}
      </p>
      {step === stage.complete ? (
        <>
          <h2 ref={heading} tabIndex={-1}>
            {
              w(
                'A foglalási demonstráció sikeres. Valódi asztalfoglalás nem történt.',
                'Booking demonstration complete. No table has been reserved.',
              )[lang]
            }
          </h2>
          <button onClick={() => setStep(stage.guests)}>
            {w('Újrakezdés', 'Start again')[lang]}
          </button>
        </>
      ) : (
        <>
          <p className="eyebrow">{step + 1} / 7</p>
          <h2 ref={heading} tabIndex={-1} key={step}>
            {steps[step][lang]}
          </h2>
          {step === stage.guests && (
            <>
              <div className="pills">
                {Array.from({ length: 8 }, (_, i) => (
                  <button
                    key={i}
                    aria-pressed={selection.guests === i + 1}
                    onClick={() => setSelection({ ...selection, guests: i + 1, time: '' })}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <a href={'/' + lang + '/private-dining/'}>
                {
                  w(
                    'Nyolcnál több vendég? Privát esték →',
                    'More than eight guests? Private dining →',
                  )[lang]
                }
              </a>
            </>
          )}
          {step === stage.date && (
            <Calendar
              lang={lang}
              date={selection.date}
              select={(date) => setSelection({ ...selection, date, time: '' })}
            />
          )}
          {step === stage.time && (
            <>
              <div className="pills">
                {available.map((t) => (
                  <button
                    key={t.time}
                    aria-pressed={selection.time === t.time}
                    onClick={() => setSelection({ ...selection, time: t.time })}
                  >
                    {t.time}
                  </button>
                ))}
              </div>
              {!available.length && (
                <p>
                  {
                    w(
                      'Erre a napra nincs szabad időpont. Válassz másik dátumot.',
                      'No times remain on this date. Please choose another day.',
                    )[lang]
                  }
                </p>
              )}
            </>
          )}
          {step === stage.menu && (
            <>
              <label>
                {steps[3][lang]}
                <select
                  aria-label={steps[3][lang]}
                  value={selection.menu}
                  onChange={(e) => changeMenu(e.target.value)}
                >
                  {['carte', ...menus.map((m) => m.id)].map((id) => (
                    <option key={id} value={id}>
                      {menuName(id, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {w('Italpárosítás', 'Pairing')[lang]}
                <select
                  aria-label={w('Italpárosítás', 'Pairing')[lang]}
                  value={selection.pairing}
                  onChange={(e) => setSelection({ ...selection, pairing: e.target.value })}
                >
                  {pairings.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[lang]}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          {step === stage.preferences && (
            <>
              {prefs.map((p, i) => (
                <label className="check" key={i}>
                  <input
                    type="checkbox"
                    checked={selection.preferences.includes(String(i))}
                    onChange={(e) =>
                      setSelection({
                        ...selection,
                        preferences: e.target.checked
                          ? [...selection.preferences, String(i)]
                          : selection.preferences.filter((x) => x !== String(i)),
                      })
                    }
                  />
                  {p[lang]}
                </label>
              ))}
            </>
          )}
          {step === stage.contact && (
            <ContactFields lang={lang} value={contact} change={setContact} checked={checked} />
          )}
          {step === stage.review && (
            <>
              <dl>
                {[
                  String(selection.guests),
                  new Date(selection.date + 'T12:00Z').toLocaleDateString(locale(lang), {
                    dateStyle: 'long',
                    timeZone: 'UTC',
                  }),
                  selection.time,
                  menuName(selection.menu, lang) +
                    ' · ' +
                    pairings.find((p) => p.id === selection.pairing)!.name[lang],
                  selection.preferences.map((x) => prefs[Number(x)][lang]).join(', ') || '—',
                  contact.name,
                ].map((v, i) => (
                  <div key={i}>
                    <dt>{steps[i][lang]}</dt>
                    <dd>
                      {v}{' '}
                      <button
                        aria-label={
                          w('Szerkesztés', 'Edit')[lang] + ' ' + steps[i][lang]
                        }
                        onClick={() => setStep(i)}
                      >
                        ↗
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              <p>
                {w('Becsült végösszeg', 'Estimated total')[lang]}{' '}
                <strong>{money(estimate(selection), lang)}</strong>
              </p>
              {selection.menu === 'carte' && (
                <small>
                  {
                    w('Három mintafogás alapján.', 'Based on three sample courses.')[
                      lang
                    ]
                  }
                </small>
              )}
            </>
          )}
          <div className="controls step-actions">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)}>{w('Vissza', 'Back')[lang]}</button>
            )}
            <button
              className="button"
              disabled={
                (step === stage.date && !selection.date) ||
                (step === stage.time && !available.some((t) => t.time === selection.time))
              }
              onClick={next}
            >
              {
                (step === stage.review
                  ? w('Demonstráció lezárása', 'Finish demonstration')
                  : w('Tovább', 'Continue'))[lang]
              }{' '}
              →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
