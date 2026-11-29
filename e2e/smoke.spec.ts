import { expect, test } from '@playwright/test';

test('главная открывается и показывает карту курса', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('От первой строки');
  await expect(page.getByText('Семь модулей без лишнего')).toBeVisible();
});

test('пример Python запускается в браузере', async ({ page }) => {
  await page.goto('/#/lesson/01-first-program');
  await page.getByRole('button', { name: 'Запустить' }).first().click();
  await expect(page.locator('.output').first()).toContainText('Привет, мир!', { timeout: 45_000 });
});

test('отметка теории сохраняется после перезагрузки', async ({ page }) => {
  await page.goto('/#/lesson/01-first-program');
  await page.getByRole('button', { name: 'Я изучил теорию' }).click();
  await page.reload();
  await expect(page.getByText('Теория изучена').first()).toBeVisible();
  const saved = await page.evaluate(() => localStorage.getItem('python-start:progress:v1'));
  expect(saved).toContain('01-first-program');
});

test('на мобильном нет горизонтального скролла', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/lesson/01-first-program');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
});
