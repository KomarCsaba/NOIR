import { words as w, type Lang } from '../../i18n/text';
import { sample, contactSchema } from '../../lib/booking';
export type Contact = typeof sample;
type Props = { lang: Lang; value: Contact; change: (v: Contact) => void; checked: boolean };
export default function ContactFields({ lang, value, change, checked }: Props) {
  const result = contactSchema.safeParse(value);
  const labels = {
    name: w('Név', 'Name'),
    email: w('E-mail', 'Email'),
    phone: w('Telefon', 'Phone'),
  };
  return (
    <>
      <button type="button" onClick={() => change({ ...sample })}>
        {w('Mintaadatok kitöltése', 'Use sample details')[lang]}
      </button>
      {(Object.keys(labels) as (keyof Contact)[]).map((k) => {
        const bad =
          checked && !result.success && result.error.issues.some((i) => i.path[0] === k);
        return (
          <label key={k}>
            {labels[k][lang]}
            <input
              autoComplete="off"
              type={k === 'phone' ? 'tel' : k === 'email' ? 'email' : 'text'}
              value={value[k]}
              maxLength={120}
              aria-invalid={bad}
              aria-describedby={bad ? 'error-' + k : undefined}
              onChange={(e) => change({ ...value, [k]: e.target.value })}
            />
            {bad && (
              <span role="alert" id={'error-' + k}>
                {w('Ellenőrizd a mező formátumát.', 'Check the format of this field.')[lang]}
              </span>
            )}
          </label>
        );
      })}
    </>
  );
}
