import { expect, test } from 'playwright/test';

test.beforeEach(async ({ page }) => {
  // The demo uses third-party avatars. Keep the smoke test local.
  await page.route('https://**', (route) => route.abort());
});

test('Pages serves SSR HTML, static assets and a hydrated home page', async ({
  page,
  request,
}) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(await response?.text()).toContain('Move Goal');

  const stylesheet = await page
    .locator('link[rel="stylesheet"]')
    .first()
    .getAttribute('href');
  const css = await request.get(stylesheet!);
  expect(css.status()).toBe(200);
  expect(css.headers()['content-type']).toContain('text/css');

  const message = 'Hello from Pages';
  const input = page.getByPlaceholder('Type your message...');
  await input.fill(message);
  await input.press('Enter');
  await expect(page.getByText(message)).toBeVisible();

  expect((await page.reload())?.status()).toBe(200);
  await expect(input).toBeVisible();
  await expect(page.getByText(message)).toHaveCount(0);
});

for (const path of ['/404', '/missing/nested-page']) {
  test(`Pages returns HTTP 404 and the error page for ${path}`, async ({
    page,
  }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'You have found a secret place.' }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Take me back to home page' }).click();
    await expect(
      page.getByRole('heading', { name: 'Move Goal' }),
    ).toBeVisible();
  });
}
