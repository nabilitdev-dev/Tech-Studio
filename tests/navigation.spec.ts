import { test, expect } from '@playwright/test';
import { workflows } from '../src/lib/workflows';

test('Navigation, Anker und Tastaturmenü', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
  const menu = nav.getByRole('button', { name: 'Menü' });
  const compact = await menu.isVisible();
  if (compact) {
    await menu.press('Enter');
    await page.keyboard.press('Tab');
    await expect(nav.getByRole('link', { name: 'Studio' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
  }
  const packages = nav.getByRole('link', { name: 'Pakete' });
  await packages.click();
  await expect(page).toHaveURL(/#pakete$/);
  if (compact) await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const bar = await page.locator('.masthead').boundingBox();
  const heading = await page.locator('#price-title').boundingBox();
  expect(heading!.y).toBeGreaterThan(bar!.y + bar!.height);
  if (compact) await menu.click();
  await expect(packages).toHaveAttribute('aria-current', 'location');
  await nav.getByRole('link', { name: 'Automatisierungen' }).click();
  await expect(page).toHaveURL(/\/Automatisierung\/?$/);
  await page.getByRole('link', { name: 'Unverbindlich anfragen' }).click();
  await expect(page.locator('#package-select')).toHaveValue('individuell');
});

test('Abläufe auswählen und im sichtbaren Bereich simulieren', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/Automatisierung/');
  await page.getByRole('link', { name: 'Workflows entdecken' }).click();
  const select = page.getByLabel('Workflow wählen');
  for (const workflow of workflows) {
    if (await select.isVisible()) await select.selectOption(workflow.id);
    else await page.getByRole('button', { name: workflow.title, exact: true }).click();
    const panel = page.getByRole('article', { name: workflow.title });
    await expect(panel).toBeVisible();
    await expect(panel.locator('[data-flow-node]')).toHaveCount(workflow.steps.length);
    await panel.locator('[data-flow-node]').last().click();
    await expect(panel.locator('[data-flow-detail]:visible h4')).toHaveText(workflow.steps.at(-1)!.label);
    await expect(page.locator('html').evaluate(el => el.scrollWidth)).resolves.toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  const active = page.locator('[data-workflow-panel]:visible');
  await active.locator('summary').click();
  await expect(active.getByRole('list', { name: 'Mögliche Integrationen' })).toBeVisible();
  await active.getByRole('button', { name: 'Workflow simulieren' }).click();
  await expect(active.locator('.flow-canvas')).toBeInViewport({ ratio: .99 });
  const bar = await page.locator('.masthead').boundingBox();
  const diagram = await active.locator('.flow-canvas').boundingBox();
  expect(diagram!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
  const steps = workflows.at(-1)!.steps;
  await expect(active.locator('[data-flow-detail]:visible h4')).toHaveText(steps[1].label);
  await expect(active.locator('[data-flow-status]')).toHaveText('Simulation abgeschlossen.');
  await expect(active.locator('[data-state=done]')).toHaveCount(steps.length);
});
