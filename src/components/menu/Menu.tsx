import { useState } from 'react';
import { categories, allergens, filterDishes } from '../../content/menu/catalog';
import { money, words as w, type Lang } from '../../i18n/text';
export default function Menu({ lang }: { lang: Lang }) {
  const [category, setCategory] = useState(-1),
    [diet, setDiet] = useState(''),
    [excluded, setExcluded] = useState('');
  const all = w('Mind', 'All')[lang],
    results = filterDishes(category, diet, excluded);
  return (
    <section>
      <div className="pills">
        {[all, ...categories.map((c) => c[lang])].map((c, i) => (
          <button key={c} aria-pressed={i - 1 === category} onClick={() => setCategory(i - 1)}>
            {c}
          </button>
        ))}
      </div>
      <div className="controls">
        <label>
          {w('Étrend', 'Diet')[lang]}
          <select
            aria-label={w('Étrend', 'Diet')[lang]}
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
          >
            <option value="">{all}</option>
            <option value="O">{w('Vegetáriánus', 'Vegetarian')[lang]}</option>
            <option value="V">{w('Vegán', 'Vegan')[lang]}</option>
          </select>
        </label>
        <label>
          {w('Jelölt allergén kizárása', 'Exclude listed allergen')[lang]}
          <select
            aria-label={w('Jelölt allergén kizárása', 'Exclude listed allergen')[lang]}
            value={excluded}
            onChange={(e) => setExcluded(e.target.value)}
          >
            <option value="">{w('Nincs szűrés', 'No filter')[lang]}</option>
            {Object.entries(allergens).map(([k, v]) => (
              <option key={k} value={k}>
                {v[lang]}
              </option>
            ))}
          </select>
        </label>
        <button
          onClick={() => {
            setCategory(-1);
            setDiet('');
            setExcluded('');
          }}
        >
          {w('Alaphelyzet', 'Reset')[lang]}
        </button>
      </div>
      <p className="muted">
        {
          w(
            'A jelölések mintarecepteken alapulnak. Valódi étteremben az összetevőkről és a keresztszennyeződésről egyeztess a személyzettel.',
            'Labels reflect fictional recipes. In a restaurant, discuss ingredients and cross-contact with the staff.',
          )[lang]
        }
      </p>
      <p role="status">
        {!results.length &&
          w(
            'Nincs megfelelő fogás. Módosítsd a szűrőket. ',
            'No matching dishes. Adjust the filters. ',
          )[lang]}
        {results.length} {w('találat', 'results')[lang]}
      </p>
      {categories.map(
        (c, i) =>
          results.some((d) => d.category === i) && (
            <section key={i}>
              <h2>{c[lang]}</h2>
              {results
                .filter((d) => d.category === i)
                .map((d) => (
                  <details key={d.id}>
                    <summary>
                      <span>{d.name[lang]}</span>
                      <small>{money(d.price, lang)} ＋</small>
                    </summary>
                    <p>{d.description[lang]}</p>
                    <p>
                      {[
                        d.seasonal ? w('Szezonális', 'Seasonal')[lang] : '',
                        d.diet === 'V'
                          ? w('Vegán', 'Vegan')[lang]
                          : d.diet === 'O'
                            ? w('Vegetáriánus', 'Vegetarian')[lang]
                            : '',
                        ...d.allergens.map((a) => allergens[a][lang]),
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </details>
                ))}
            </section>
          ),
      )}
    </section>
  );
}
