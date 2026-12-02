import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
mkdirSync('docs/portfolio', { recursive: true });
async function shot(page: Page, name: string, fullPage = false) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({ path: 'docs/portfolio/' + name + '.jpg', quality: 76, fullPage });
}
test('Desktop, mobile, language and navigation', async ({ page }) => {
  await page.goto('/hu/');
  await expect(page.locator('h1')).toContainText('Egy este');
  await shot(page, 'desktop');
  await shot(page, 'home-full', true);
  await page.locator('.lang').click();
  await expect(page).toHaveURL(/\/en\//);
  await expect(page.locator('h1')).toContainText('beyond taste.');
  await page.setViewportSize({ width: 390, height: 844 });
  await shot(page, 'mobile');
  await page.locator('.mobile summary').focus();
  await page.keyboard.press('Enter');
  await page
    .locator('.mobile nav')
    .getByRole('link', { name: 'Experience', exact: true })
    .click();
  await expect(page.locator('.chapter')).toHaveCount(6);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
});
test('Menu, editorial pages and gallery', async ({ page }) => {
  await page.goto('/en/menu/');
  await page.getByRole('button', { name: 'Starters', exact: true }).click();
  await page.getByLabel('Diet', { exact: true }).selectOption('V');
  await page.locator('main summary').first().click();
  await expect(page.locator('main details[open]')).toHaveCount(1);
  await shot(page, 'menu');
  for (const [path, name] of [
    ['experience', 'experience'],
    ['tasting-menu', 'tasting'],
    ['private-dining', 'events'],
  ]) {
    await page.goto('/en/' + path + '/');
    await shot(page, name);
  }
  await page.goto('/en/gallery/');
  await page.getByRole('button', { name: 'Kitchen', exact: true }).click();
  await page.locator('.masonry button').first().click();
  await expect(page.locator('dialog')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toBeHidden();
});
test('Booking, edits, contact validation and privacy', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (r) => {
    if (r.method() !== 'GET' || r.url().includes('example.test')) writes.push(r.url());
  });
  await page.goto('/en/reservations/?menu=signature');
  const next = page.getByRole('button', { name: /Continue/ });
  await next.click();
  await expect(page.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  await page.getByRole('button', { name: 'Next month' }).click();
  await shot(page, 'calendar');
  await page.locator('.days button:enabled').first().click();
  await next.click();
  await page.locator('.panel .pills button').first().click();
  await next.click();
  await expect(page.getByLabel('Menu', { exact: true })).toHaveValue('signature');
  await next.click();
  await next.click();
  await next.click();
  await expect(page.getByRole('alert').first()).toBeVisible();
  await page.getByRole('button', { name: 'Use sample details' }).click();
  await next.click();
  await expect(page.getByText('Estimated total')).toBeVisible();
  await shot(page, 'summary');
  await page.getByRole('button', { name: 'Edit Guests' }).click();
  await page.getByRole('button', { name: '3', exact: true }).click();
  await next.click();
  await next.click();
  await expect(next).toBeDisabled();
  await page.locator('.panel .pills button').first().click();
  for (let i = 0; i < 4; i++) await next.click();
  await page.getByRole('button', { name: /Finish demonstration/ }).click();
  await expect(page.getByText(/No table has been reserved/)).toBeVisible();
  expect(writes).toEqual([]);
});
test('Local event enquiry', async ({ page }) => {
  await page.goto('/en/private-dining/');
  await page.getByLabel('Date', { exact: true }).fill('2099-12-10');
  await page.getByRole('button', { name: /Continue/ }).click();
  await page.getByRole('button', { name: 'Use sample details' }).click();
  await page.getByRole('button', { name: /Finish demonstration/ }).click();
  await expect(page.getByRole('status')).toContainText('Demonstration complete');
});
test('Accessibility on primary views', async ({ page }) => {
  for (const path of ['', 'menu/', 'reservations/', 'gallery/']) {
    await page.goto('/en/' + path);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  }
});

test('Past dates stay disabled in Budapest on a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date('2031-01-15T12:00:00Z'));
  await page.goto('/en/reservations/?menu=invalid');
  await page.getByRole('button', { name: /Continue/ }).click();
  await expect(page.getByRole('button', { name: '2031-01-14' })).toBeDisabled();
  await expect(page.getByRole('button', { name: '2031-01-16' })).toBeEnabled();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
});
test('Editorial motion and local links on the generated site', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/hu/experience/');
  const picture = page.locator('.chapter figure img').nth(2);
  await picture.scrollIntoViewIfNeeded();
  await expect
    .poll(() => picture.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe('none');
  const pages = new Set<string>();
  for (const lang of ['hu', 'en']) {
    await page.goto('/' + lang + '/journal/');
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')!)))
      pages.add(href);
  }
  for (const path of pages) expect((await request.get(path)).status(), path).toBe(200);
});

test('Calendar keyboard travel, weekend skip and booking horizon', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2031-01-15T12:00Z'));
  await page.goto('/en/reservations/');
  await page.getByRole('button', { name: /Continue/ }).click();
  const day = (date: string) => page.getByRole('button', { name: date, exact: true });
  await day('2031-01-15').focus();
  await page.keyboard.press('End');
  await expect(day('2031-01-18')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(day('2031-01-21')).toBeFocused();
  await page.keyboard.press('PageDown');
  await expect(day('2031-02-21')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(day('2031-02-21')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('PageDown');
  await page.keyboard.press('PageDown');
  await expect(day('2031-04-15')).toBeFocused();
  await expect(day('2031-04-16')).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Next month' })).toBeDisabled();
  await page.keyboard.press('ArrowRight');
  await expect(day('2031-04-15')).toBeFocused();
});
