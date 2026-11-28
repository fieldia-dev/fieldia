import Ajv2020 from 'ajv/dist/2020';
import { checkPage, createForm, pageJsonSchema, validatePage, type DataSource, type ListOption, type Line, type Page, type Values } from '../../index';
import { wholeCheck } from '../format/check-whole';
import { stampPage } from '../format/stamp';

/**
 * An option no longer offered, kept where it is the answer (`options[].hidden`): a channel a server has stopped
 * offering, which saved records still name. It is in no list a person picks from — `form.offered` leaves it out — yet
 * a record that holds it keeps it: offered while it is the answer (still marked hidden, so a widget shows it by its
 * words and lists only the rest), never taken out, never refused on save, never said to be no longer offered. Once
 * another option is picked it is not offered back.
 */

const send = (more: Record<string, unknown> = {}): Page =>
  ({
    fieldia: '0.14',
    id: 'send',
    data: { kind: 'record', model: 'step' },
    fields: {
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
      apps: {
        type: 'selection',
        label: 'Also on',
        multiple: true,
        options: [
          { value: 'teams', label: 'Teams' },
          { value: 'messenger', label: 'Messenger', hidden: true },
        ],
      },
      to: { type: 'char', label: 'To' },
      ...more,
    },
    layout: {
      type: 'sections',
      id: 'root',
      children: [
        { type: 'field', id: 'f-channel', field: 'channel' },
        { type: 'field', id: 'f-apps', field: 'apps' },
        { type: 'field', id: 'f-to', field: 'to' },
      ],
    },
  }) as Page;

const labels = (options: readonly { label: string }[] | null) => options?.map((o) => o.label) ?? null;
const issues = (page: unknown) => {
  const result = validatePage(page);
  return result.ok ? [] : result.issues.map((issue) => `${issue.path}: ${issue.message}`);
};
const opened = async (page: Page, stored: Values, source: DataSource = {}) => {
  const form = createForm({ page, recordId: 1, dataSource: { load: async () => structuredClone(stored), save: async ({ values }) => ({ id: 1, values }), ...source } });
  await form.load();
  return form;
};

describe('an option no longer offered (`hidden`), in the format', () => {
  it('is read by validatePage, the whole check, the check before the draw and the JSON Schema; a page with one is stamped 0.14', () => {
    expect(issues(send())).toEqual([]);
    expect(checkPage(send())).toMatchObject({ ok: true });
    expect(wholeCheck(send())).toMatchObject({ ok: true });
    const ajv = new Ajv2020({ allErrors: true, strict: false });
    expect(ajv.validate(pageJsonSchema(), send())).toBe(true);
    expect(stampPage(send()).fieldia).toBe('0.14');
  });

  it('is a yes or no: anything else is refused, by both checks', () => {
    const odd = send() as unknown as { fields: Record<string, { options: Record<string, unknown>[] }> };
    odd.fields['channel'].options[2]['hidden'] = 'yes';
    expect(issues(odd)).toHaveLength(1);
    expect(issues(odd)[0]).toMatch(/^fields\.channel\.options\[2\]\.hidden: /);
    expect(wholeCheck(odd as unknown as Page).ok).toBe(false);
  });

  it('is never a choice’s first value: a new answer would start on it, and hold it', () => {
    const started = send() as unknown as { fields: Record<string, Record<string, unknown>> };
    started.fields['channel']['default'] = 'messenger';
    expect(issues(started)).toEqual(['fields.channel.default: "messenger" is an option no longer offered (hidden): a new answer would start on it. Start on one offered ("email", "whatsapp"), or leave the first value out']);
    started.fields['channel']['default'] = 'email';
    expect(issues(started)).toEqual([]);
  });
});

describe('an option no longer offered, on a new record', () => {
  it('is offered nowhere: neither a choice of one nor of several', () => {
    const form = createForm({ page: send() });
    expect(labels(form.offered('channel'))).toEqual(['E-mail', 'WhatsApp']);
    expect(labels(form.offered('apps'))).toEqual(['Teams']);
    expect(form.offersChange('channel')).toBe(true);
    expect(form.offersChange('to')).toBe(false);
  });

  it('is never listed among the choices a problem names', () => {
    const form = createForm({ page: send() });
    form.setValue('channel', 'sms');
    expect(form.problem('channel')).toBe('Must be one of: E-mail, WhatsApp');
  });
});

describe('an option no longer offered, on a record that holds it', () => {
  it('is kept and offered as the answer it is, marked hidden — the others as before', async () => {
    const form = await opened(send(), { channel: 'messenger', apps: ['teams', 'messenger'], to: 'Sara' });
    expect(form.getState().values).toMatchObject({ channel: 'messenger', apps: ['teams', 'messenger'] });
    expect(form.offered('channel')).toEqual([
      { value: 'email', label: 'E-mail' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'messenger', label: 'Messenger', hidden: true },
    ]);
    expect(labels(form.offered('apps'))).toEqual(['Teams', 'Messenger']);
    expect(form.getState().takenOut).toEqual({});
  });

  it('is never taken out by another change, never refused on save, never said to be no longer offered', async () => {
    const sent: Values[] = [];
    const form = await opened(send(), { channel: 'instagram', apps: ['messenger'], to: 'Sara' }, { save: async ({ values }) => (sent.push(values), { id: 1, values }) });
    form.setValue('to', 'Omar');
    expect(form.getState().values).toMatchObject({ channel: 'instagram', apps: ['messenger'], to: 'Omar' });
    expect(form.getState().takenOut).toEqual({});
    expect(form.problem('channel')).toBeNull();
    expect(form.problem('apps')).toBeNull();
    expect(form.validate()).toBe(true);
    expect(await form.save()).toBe(true);
    expect(sent).toEqual([expect.objectContaining({ channel: 'instagram', apps: ['messenger'], to: 'Omar' })]);
    expect(form.getState().values).toMatchObject({ channel: 'instagram', apps: ['messenger'] });
  });

  it('is not offered back once another is picked — and offered again only as the answer, written back', async () => {
    const form = await opened(send(), { channel: 'messenger', apps: ['teams', 'messenger'] });
    form.setValue('channel', 'email');
    expect(labels(form.offered('channel'))).toEqual(['E-mail', 'WhatsApp']);
    form.setValue('apps', ['teams']);
    expect(labels(form.offered('apps'))).toEqual(['Teams']);
    expect(form.getState().takenOut).toEqual({});
    // The app, an undo, the record loaded again: the answer it holds is kept, as on opening.
    form.setValue('channel', 'messenger');
    expect(labels(form.offered('channel'))).toEqual(['E-mail', 'WhatsApp', 'Messenger']);
    expect(form.problem('channel')).toBeNull();
  });

  it('with options shown by a condition beside it, is kept through the changes that hide the others', async () => {
    const page = send({ kind: { type: 'selection', label: 'Kind', options: [{ value: 'staff', label: 'Staff' }, { value: 'customer', label: 'Customer' }] } });
    const channel = (page.fields['channel'] as { options: Record<string, unknown>[] }).options;
    channel[1] = { ...channel[1], invisible: "kind != 'customer'" };
    const form = await opened(page, { kind: 'customer', channel: 'messenger' });
    await new Promise((done) => setTimeout(done, 0));
    expect(labels(form.offered('channel'))).toEqual(['E-mail', 'WhatsApp', 'Messenger']);
    form.setValue('kind', 'staff');
    expect(labels(form.offered('channel'))).toEqual(['E-mail', 'Messenger']);
    expect(form.getState().values['channel']).toBe('messenger');
    expect(form.getState().takenOut).toEqual({});
  });
});

describe('an option of the app’s list no longer offered', () => {
  const ACCOUNTS: ListOption[] = [
    { value: 'page-1', label: 'Nile Homes (Facebook Page)', hidden: true },
    { value: 'ig-1', label: '@nilehomes (Instagram)', hidden: true },
    { value: 'wa-1', label: '+20 100 000 0000 (WhatsApp)' },
  ];
  const listed = (): Page =>
    ({
      fieldia: '0.14',
      id: 'listed',
      data: { kind: 'record', model: 'step' },
      fields: {
        mode: { type: 'selection', label: 'Mode', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
        account: { type: 'selection', label: 'From which account', options: [], optionsFrom: { list: 'accounts', dependsOn: ['mode'] } },
      },
      layout: { type: 'sections', id: 'root', children: [{ type: 'field', id: 'm', field: 'mode' }, { type: 'field', id: 'a', field: 'account' }] },
    }) as Page;
  const lists: DataSource = { options: async () => ACCOUNTS.map((option) => ({ ...option })) };
  const settled = () => new Promise((done) => setTimeout(done, 0));

  it('is offered only where the answer holds it, and kept as its list is asked again', async () => {
    const fresh = createForm({ page: listed(), dataSource: lists });
    fresh.loadChoices('account');
    await settled();
    expect(labels(fresh.offered('account'))).toEqual(['+20 100 000 0000 (WhatsApp)']);
    const form = await opened(listed(), { mode: 'a', account: 'page-1' }, lists);
    form.loadChoices('account');
    await settled();
    expect(labels(form.offered('account'))).toEqual(['Nile Homes (Facebook Page)', '+20 100 000 0000 (WhatsApp)']);
    // What it changes with changes: asked again, the answer it holds is still one of its list's, so it stays.
    form.setValue('mode', 'b');
    await settled();
    expect(form.getState().values['account']).toBe('page-1');
    expect(form.getState().takenOut).toEqual({});
    expect(form.validate()).toBe(true);
    form.setValue('account', 'wa-1');
    expect(labels(form.offered('account'))).toEqual(['+20 100 000 0000 (WhatsApp)']);
  });
});

describe('a table line’s option no longer offered', () => {
  const rooms = (): Page =>
    ({
      fieldia: '0.14',
      id: 'rooms',
      data: { kind: 'record', model: 'unit' },
      fields: {
        rooms: {
          type: 'one2many',
          label: 'Rooms',
          relation: 'room',
          fields: {
            name: { type: 'char', label: 'Name' },
            use: { type: 'selection', label: 'Use', options: [{ value: 'bed', label: 'Bedroom' }, { value: 'office', label: 'Office' }, { value: 'store', label: 'Store room', hidden: true }] },
          },
        },
      },
      layout: { type: 'sections', id: 'root', children: [{ type: 'field', id: 'r', field: 'rooms' }] },
    }) as Page;

  it('is offered on the line that holds it, as the answer it is, and on no other', async () => {
    expect(issues(rooms())).toEqual([]);
    const lines: Line[] = [
      { key: 'k1', id: 1, values: { name: 'Back', use: 'store' } },
      { key: 'k2', id: 2, values: { name: 'Front', use: 'bed' } },
    ];
    const form = await opened(rooms(), { rooms: lines });
    expect(labels(form.offered('rooms.k1.use'))).toEqual(['Bedroom', 'Office', 'Store room']);
    expect(labels(form.offered('rooms.k2.use'))).toEqual(['Bedroom', 'Office']);
    expect(form.offersChange('rooms.k1.use')).toBe(true);
    expect(form.validate()).toBe(true);
  });
});
