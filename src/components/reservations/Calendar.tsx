import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addDays, bookingWindow, closed } from '../../lib/booking';
import { locale, words as w, type Lang } from '../../i18n/text';

interface CalendarProps {
  lang: Lang;
  date: string;
  select: (date: string) => void;
}

function monthDays(month: string) {
  const start = month + '-01';
  const end = new Date(start + 'T12:00Z');
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  return Array.from({ length: end.getUTCDate() }, (_, i) => addDays(start, i));
}

function relativeMonth(month: string, amount: number) {
  const start = new Date(month + '-01T12:00Z');
  start.setUTCMonth(start.getUTCMonth() + amount);
  return start.toISOString().slice(0, 7);
}

export default function Calendar({ lang, date, select }: CalendarProps) {
  const { first, last } = bookingWindow();
  const enabled = (day: string) => day >= first && day <= last && !closed(day);
  function seek(day: string, direction: number): string | undefined {
    while (day >= first && day <= last) {
      if (enabled(day)) return day;
      day = addDays(day, direction);
    }
  }

  // A nyilak a fókuszt mozgatják. Csak az Enter, a Szóköz vagy a kattintás választ napot.
  const [cursor, setCursor] = useState(() => (enabled(date) ? date : seek(first, 1)!));
  const month = cursor.slice(0, 7);
  const days = monthDays(month);
  const buttons = useRef<HTMLDivElement>(null);
  const focusRequested = useRef(false);
  useLayoutEffect(() => {
    if (focusRequested.current) {
      buttons.current
        ?.querySelector<HTMLButtonElement>('[data-day="' + cursor + '"]')
        ?.focus();
      focusRequested.current = false;
    }
  }, [cursor]);

  function adjacentDay(offset: number) {
    const targetDays = monthDays(relativeMonth(month, offset)).filter(enabled);
    const dayOfMonth = cursor.slice(-2);
    return targetDays.find((day) => day.slice(-2) >= dayOfMonth) ?? targetDays.at(-1);
  }
  function move(day: string | undefined, focus = true) {
    if (!day || day === cursor) return;
    focusRequested.current = focus;
    setCursor(day);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, day: string) {
    const weekday = (new Date(day + 'T12:00Z').getUTCDay() + 6) % 7;
    const week = Array.from({ length: 7 }, (_, i) => addDays(day, i - weekday)).filter(
      enabled,
    );
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    if (event.key in offsets) {
      const offset = offsets[event.key];
      move(seek(addDays(day, offset), Math.sign(offset)));
    } else if (event.key === 'Home') move(week[0]);
    else if (event.key === 'End') move(week.at(-1));
    else if (event.key === 'PageUp') move(adjacentDay(-1));
    else if (event.key === 'PageDown') move(adjacentDay(1));
    else return;
    event.preventDefault();
  }
  const format = (day: string, options: Intl.DateTimeFormatOptions) =>
    new Date(day + 'T12:00Z').toLocaleDateString(locale(lang), {
      ...options,
      timeZone: 'UTC',
    });
  const offset = (new Date(days[0] + 'T12:00Z').getUTCDay() + 6) % 7;
  return (
    <div className="calendar">
      <p>
        {w('A legkésőbbi foglalható dátum', 'Booking window ends')[lang]} ·{' '}
        {format(last, { dateStyle: 'long' })}
      </p>
      <div className="controls">
        <button
          aria-label={w('Előző hónap', 'Previous month')[lang]}
          disabled={!adjacentDay(-1)}
          onClick={() => move(adjacentDay(-1), false)}
        >
          ←
        </button>
        <strong aria-live="polite">
          {format(days[0], { year: 'numeric', month: 'long' })}
        </strong>
        <button
          aria-label={w('Következő hónap', 'Next month')[lang]}
          disabled={!adjacentDay(1)}
          onClick={() => move(adjacentDay(1), false)}
        >
          →
        </button>
      </div>
      <p className="sr-only" id="calendar-keys">
        {
          w(
            'Nyilak: nap vagy hét. Home és End: a hét szélei. Page Up és Page Down: hónapváltás. Enter: kiválasztás.',
            'Use arrows for days or weeks, Home and End for the week, Page Up and Page Down for months, and Enter to select.',
          )[lang]
        }
      </p>
      <div
        className="days"
        ref={buttons}
        role="group"
        aria-label={w('Foglalási nap', 'Reservation day')[lang]}
        aria-describedby="calendar-keys"
      >
        {Array.from({ length: 7 }, (_, i) => (
          <small key={'weekday' + i}>
            {format(addDays('2024-01-01', i), { weekday: 'short' })}
          </small>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={'space' + i} />
        ))}
        {days.map((day) => (
          <button
            key={day}
            data-day={day}
            aria-label={day}
            aria-pressed={day === date}
            aria-current={day === first ? 'date' : undefined}
            tabIndex={day === cursor ? 0 : -1}
            disabled={!enabled(day)}
            onKeyDown={(event) => navigate(event, day)}
            onClick={() => {
              setCursor(day);
              select(day);
            }}
          >
            {Number(day.slice(-2))}
          </button>
        ))}
      </div>
    </div>
  );
}
