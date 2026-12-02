import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dishes, menus, pairings, filterDishes, allergens } from '../src/content/menu/catalog';
import { photos } from '../src/content/photos';
import { articles } from '../src/content/articles/journal';
import {
  bookingWindow,
  addDays,
  slots,
  initial,
  estimate,
  budapestDay,
  contactSchema,
  sample,
  hours,
} from '../src/lib/booking';
test('Katalógus, fordítások és képek', () => {
  assert.equal(new Set(dishes.map((d) => d.id)).size, dishes.length);
  assert.equal(new Set(articles.map((a) => a.slug)).size, articles.length);
  for (const d of dishes) {
    assert.ok(d.price > 0 && d.name.hu && d.name.en && d.description.hu && d.description.en);
    assert.ok(d.allergens.every((a) => allergens[a]));
  }
  for (const p of photos) assert.ok(existsSync('src/assets/plate-' + p.id + '.webp'));
  for (const m of menus) {
    assert.ok(m.courses.every((id) => dishes.some((d) => d.id === id)));
    assert.ok(m.price > 0);
  }
  assert.deepEqual(
    menus.map((m) => m.courses.length),
    [7, 5, 6],
  );
  assert.ok(menus[2].courses.every((id) => dishes.find((d) => d.id === id)?.diet === 'V'));
});
test('Étrend, kategória és allergén együtt', () => {
  const result = filterDishes(0, 'O', 'celery');
  assert.ok(result.length);
  assert.ok(
    result.every((d) => d.category === 0 && d.diet && !d.allergens.includes('celery')),
  );
});
test('Asztalok, nyitvatartás és helyi dátum', () => {
  const now = new Date('2030-01-01T22:00Z'),
    date = '2030-01-03';
  assert.equal(budapestDay(new Date('2030-01-01T23:10Z')), '2030-01-02');
  assert.deepEqual(slots('2030-01-06', 2, 'carte', now), []);
  assert.deepEqual(slots('2029-01-01', 2, 'carte', now), []);
  const small = slots(date, 2, 'signature', now),
    large = slots(date, 8, 'signature', now);
  assert.deepEqual(large, slots(date, 8, 'signature', now));
  assert.ok(large.length && large.length < small.length);
  for (const s of large) {
    const [h, m] = s.time.split(':').map(Number);
    assert.ok(h * 60 + m >= hours.open && h * 60 + m + 150 <= hours.close && s.capacity >= 8);
  }
  assert.deepEqual(slots(date, 0, 'carte', now), []);
});
test('Összeg és kapcsolattartási adatok', () => {
  assert.equal(
    estimate({ ...initial, menu: 'signature', pairing: 'wine' }),
    2 * (menus[0].price + pairings[1].price),
  );
  assert.ok(contactSchema.safeParse(sample).success);
  assert.ok(!contactSchema.safeParse({ ...sample, email: 'x', phone: '--' }).success);
});

test('A foglalási határ a budapesti naptári naphoz igazodik', () => {
  const now = new Date('2031-01-15T12:00Z');
  const { first, last } = bookingWindow(now);
  assert.equal(first, '2031-01-15');
  assert.equal(last, '2031-04-15');
  assert.ok(slots(last, 2, 'carte', now).length > 0);
  assert.deepEqual(slots(addDays(last, 1), 2, 'carte', now), []);
  assert.deepEqual(slots(addDays(first, -1), 2, 'carte', now), []);
});
