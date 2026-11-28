import type { Page } from '@playwright/test';
import type { DemoReplay } from '../hand';
import { closePanel } from './support';

/** Account manager: the browser's own list (a <select>), its options picked as the browser's list picks them. */
const manager = (page: Page) => page.getByRole('combobox', { name: 'Account manager' });
/** What its list offers to pick: its options neither hidden nor out of reach, the blank one left aside. */
const offered = (page: Page) => manager(page).locator('option:not([hidden]):not([disabled]):not([value=""])');
const TEAM = ['Mona Adel', 'Omar Hassan', 'Sara Nabil'];

/** The account-manager demo’s how-to steps, replayed by hand (e2e/how-to.spec.ts). */
export const replay: DemoReplay = {
  steps: [
    {
      says: 'Account manager shows Tarek Salem. Open its list',
      async run({ page, see }) {
        await see(manager(page).locator('option:checked')).toHaveText('Tarek Salem');
        // Held by the record, drawn as its answer: out of the list, out of reach, nothing said of it.
        await see(manager(page).locator('option', { hasText: 'Tarek Salem' })).toHaveAttribute('hidden', '');
        await see(offered(page)).toHaveText(TEAM);
        await see(page.locator('[data-node="f-manager"]')).not.toContainText('no longer offered');
      },
    },
    {
      says: 'Pick Mona Adel, then open the list again',
      async run({ page, see }) {
        await manager(page).selectOption({ label: 'Mona Adel' });
        await see(manager(page).locator('option:checked')).toHaveText('Mona Adel');
        await see(manager(page).locator('option', { hasText: 'Tarek Salem' })).toHaveCount(0);
        await see(offered(page)).toHaveText(TEAM);
      },
    },
    {
      says: 'Save, then reload the page: Mona Adel is kept',
      async run({ page, press, see }) {
        await press(page.getByRole('button', { name: 'Save', exact: true }));
        await see(page.locator('.fd-status')).toHaveText('Saved');
        await page.reload();
        await see(manager(page).locator('option:checked')).toHaveText('Mona Adel');
        await see(manager(page).locator('option', { hasText: 'Tarek Salem' })).toHaveCount(0);
        await see(offered(page)).toHaveText(TEAM);
      },
    },
    {
      says: 'Start a new customer: Tarek Salem is not in its list either.',
      async run(hand) {
        const { page, see, seePage } = hand;
        await hand.follow('Start a new customer');
        await seePage().toHaveURL(/[?&]record=new(&|$)/);
        await closePanel(hand);
        await see(page.locator('[data-node="#title"] textarea')).toHaveValue('');
        await see(manager(page)).toHaveValue('');
        await see(manager(page).locator('option', { hasText: 'Tarek Salem' })).toHaveCount(0);
        await see(offered(page)).toHaveText(TEAM);
      },
    },
  ],
};
