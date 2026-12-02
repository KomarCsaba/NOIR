import { z } from 'zod';
import { menus, pairings, dishes } from '../content/menu/catalog';
export interface OpeningHours {
  open: number;
  close: number;
  closed: number[];
}
export const hours: OpeningHours = { open: 18 * 60, close: 23 * 60, closed: [0, 1] };
export interface ReservationSelection {
  guests: number;
  date: string;
  time: string;
  menu: string;
  pairing: string;
  preferences: string[];
}
export interface ReservationSlot {
  time: string;
  capacity: number;
}
export const initial: ReservationSelection = {
  guests: 2,
  date: '',
  time: '',
  menu: 'carte',
  pairing: 'none',
  preferences: [],
};
export const budapestDay = (now = new Date()) =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Budapest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
// A naptári napokat UTC-ben léptetjük, miután az aktuális napot Budapestre számoltuk.
// Így az óraátállítás nem rövidíti és nem hosszabbítja a foglalható időszakot.
export const bookingHorizonDays = 90;
export function addDays(date: string, days: number) {
  const day = new Date(date + 'T12:00Z');
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
export function bookingWindow(now = new Date()) {
  const first = budapestDay(now);
  return { first, last: addDays(first, bookingHorizonDays) };
}
export const closed = (date: string) =>
  hours.closed.includes(new Date(date + 'T12:00:00Z').getUTCDay());
export function slots(
  date: string,
  guests: number,
  menu: string,
  now = new Date(),
): ReservationSlot[] {
  const { first: today, last } = bookingWindow(now);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date < today ||
    date > last ||
    closed(date) ||
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > 8
  )
    return [];
  const parsed = new Date(date + 'T12:00Z');
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date)
    return [];
  const duration = menus.find((m) => m.id === menu)?.duration || 90;
  const clock = Number(
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Budapest',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .format(now)
      .replace(':', ''),
  );
  // Ugyanarra a napra és kezdésre minden vendég ugyanazt a mintaasztalt látja.
  const seed = Number(date.replaceAll('-', '')),
    result: ReservationSlot[] = [];
  for (let minutes = hours.open; minutes + duration <= hours.close; minutes += 30) {
    const capacity = [2, 4, 6, 8][(seed + (minutes - hours.open) / 30) % 4];
    const time =
      String(Math.floor(minutes / 60)).padStart(2, '0') +
      ':' +
      String(minutes % 60).padStart(2, '0');
    if (capacity >= guests && (date > today || Number(time.replace(':', '')) > clock))
      result.push({ time, capacity });
  }
  return result;
}
export function estimate(s: ReservationSelection) {
  const carte = ['rose', 'trout', 'pear'].reduce(
    (sum, id) => sum + dishes.find((d) => d.id === id)!.price,
    0,
  );
  return (
    s.guests *
    ((menus.find((m) => m.id === s.menu)?.price ?? carte) +
      (pairings.find((p) => p.id === s.pairing)?.price ?? 0))
  );
}
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().max(120).email(),
  phone: z
    .string()
    .regex(/^\+?[\d ()-]{7,20}$/)
    .refine((p) => p.replace(/\D/g, '').length >= 7),
});
export const sample = {
  name: 'Alex Demo',
  email: 'alex@example.test',
  phone: '+1 202 555 0143',
};
export const blank = { name: '', email: '', phone: '' };
