import type { Page } from '@playwright/test';
import { test, expect } from './fixtures/hass';
import { demoDevice, useDashboard } from './helpers/homeassistant';

let urlPath: string;

test.beforeAll(async () => {
  const device = await demoDevice();
  urlPath = await useDashboard('launcher', {
    views: [
      {
        title: 'Resorts',
        type: 'sections',
        badges: [{ type: 'custom:snowsure-badge', device }],
        sections: [{ type: 'grid', cards: [{ type: 'custom:snowsure-tile-card', devices: [device] }] }],
      },
      { title: 'Elsewhere', cards: [{ type: 'markdown', content: 'nothing here' }] },
    ],
  });
});

const opened = (page: Page, tag: string) => page.locator(`${tag} dialog[open]`);

test('the badge opens the wide resort card, and Escape closes it', async ({ page, consoleErrors }) => {
  await page.goto(`/${urlPath}/0`);
  const badge = page.locator('snowsure-badge .badge');
  await expect(badge).toContainText('Kaiserberg (Demo)', { timeout: 60_000 });
  await badge.click();
  const dialog = opened(page, 'snowsure-badge');
  await expect(dialog.locator('.mountain')).toBeVisible();
  // Wide enough for the two-column layout.
  expect((await dialog.locator('ha-card').boundingBox())!.width).toBeGreaterThan(900);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(badge).toBeFocused();
  expect(consoleErrors).toEqual([]);
});

test('a row of the small card is as high as a tile card, opens by keyboard and closes beside the card', async ({
  page,
}) => {
  await page.goto(`/${urlPath}/0`);
  const tile = page.locator('snowsure-tile-card .row');
  await expect(tile).toContainText('Kaiserberg (Demo)', { timeout: 60_000 });
  expect((await page.locator('snowsure-tile-card ha-card').boundingBox())!.height).toBe(56);
  await tile.focus();
  await page.keyboard.press('Enter');
  const dialog = opened(page, 'snowsure-tile-card');
  await expect(dialog.locator('.mountain')).toBeVisible();
  await page.mouse.click(5, 300);
  await expect(dialog).toHaveCount(0);
});

test('makes way for more-info, and closes with the view', async ({ page }) => {
  await page.goto(`/${urlPath}/1`);
  await page.getByRole('tab', { name: 'Resorts' }).click();
  const tile = page.locator('snowsure-tile-card .row');
  await tile.click({ timeout: 60_000 });
  const dialog = opened(page, 'snowsure-tile-card');
  await dialog.locator('.header .chip.open').click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('ha-more-info-dialog')).toHaveCount(1);
  await page.keyboard.press('Escape');

  await tile.click();
  await expect(dialog).toBeVisible();
  await page.goBack();
  await expect(page.locator('snowsure-tile-card')).toHaveCount(0);
  await page.goForward();
  await expect(tile).toBeVisible();
  await expect(dialog).toHaveCount(0);
});
