import { expect, test } from './fixtures';

/**
 * An option no longer offered (`options[].hidden`, format 0.14), in each engine's own dropdown, through the one-tag
 * script: a new record's list never has it; a record that holds it shows it as its answer, out of the list and out of
 * reach, with nothing said of it, and saves it; once another is picked, it is not offered back.
 */

const page = {
  fieldia: '0.14',
  id: 'send',
  data: { kind: 'record', model: 'step' },
  fields: {
    name: { type: 'char', label: 'Name' },
    channel: {
      type: 'selection',
      label: 'How to send it',
      required: true,
      options: [
        { value: 'email', label: 'E-mail' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'messenger', label: 'Messenger', hidden: true },
        { value: 'instagram', label: 'Instagram', hidden: true },
      ],
    },
  },
  layout: { type: 'sheet', id: 'sheet', children: [{ type: 'field', id: 'f-name', field: 'name' }, { type: 'field', id: 'f-channel', field: 'channel' }] },
};

async function mount(p: import('@playwright/test').Page, recordId: number | null) {
  await p.goto('/script/');
  await p.waitForFunction(() => 'Fieldia' in window);
  await p.evaluate(async ({ page, recordId }) => {
    const W = window as any;
    const host = document.createElement('div');
    host.id = 'hidden-options';
    document.body.prepend(host);
    W.hiddenSource = W.Fieldia.createMemoryDataSource({ records: { step: { 1: { name: 'Welcome', channel: 'messenger' } } } });
    W.hiddenHandle = W.Fieldia.mountViewer(host, { page, dataSource: W.hiddenSource, ...(recordId ? { recordId } : {}) });
    await W.hiddenHandle.drawn;
  }, { page, recordId });
  return p.locator('#hidden-options').getByLabel('How to send it');
}
/** What the dropdown lists to pick: its options neither hidden nor out of reach, the blank one left aside. */
const listed = (select: import('@playwright/test').Locator) => select.evaluate((s: HTMLSelectElement) => [...s.options].filter((o) => o.textContent && !o.hidden && !o.disabled).map((o) => o.textContent));

test('a new record’s dropdown never lists an option no longer offered', async ({ page: p }) => {
  const select = await mount(p, null);
  expect(await listed(select)).toEqual(['E-mail', 'WhatsApp']);
});

test('a record that holds it shows it as its answer, out of reach, says nothing, saves it, and does not offer it back', async ({ page: p }) => {
  const select = await mount(p, 1);
  await expect(select).toHaveValue(/.+/);
  expect(await select.evaluate((s: HTMLSelectElement) => s.selectedOptions[0]?.textContent)).toBe('Messenger');
  expect(await listed(select)).toEqual(['E-mail', 'WhatsApp']);
  await expect(p.locator('#hidden-options')).not.toContainText('no longer offered');
  // Another answer changed and saved: the channel kept as it was.
  await p.locator('#hidden-options').getByLabel('Name').fill('Welcome back');
  expect(await p.evaluate(() => (window as any).hiddenHandle.form.save())).toBe(true);
  expect(await p.evaluate(async () => (await (window as any).hiddenSource.load({ model: 'step', id: 1 })).channel)).toBe('messenger');
  // E-mail picked: Messenger is gone from the list for good.
  await select.selectOption({ label: 'E-mail' });
  expect(await p.evaluate(() => (window as any).hiddenHandle.form.getState().values.channel)).toBe('email');
  expect(await select.evaluate((s: HTMLSelectElement) => [...s.options].map((o) => o.textContent).filter(Boolean))).toEqual(['E-mail', 'WhatsApp']);
});
