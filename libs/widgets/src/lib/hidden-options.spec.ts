import { createForm, type FieldNode, type Page, type Values } from '@fieldia/core';
import { WIDGET_LABELS } from './labels';
import { createWidget } from './widgets';
import { press, typeInto } from './test-kinds';

/**
 * An option no longer offered (`options[].hidden`), in every widget that shows a choice: never listed, found or picked
 * by its words — in a dropdown, Fieldia's own list, a search, radios, checkboxes or tags — yet on a record that holds
 * it, shown as the answer by its words, with nothing said of it; gone from the choices once another is picked.
 */

const page = {
  fieldia: '0.14',
  id: 'send',
  data: { kind: 'responses' },
  fields: {
    channel: {
      type: 'selection',
      label: 'How to send it',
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
        { value: 'slack', label: 'Slack' },
        { value: 'messenger', label: 'Messenger', hidden: true },
      ],
    },
  },
  layout: { type: 'sections', id: 'root', children: [] },
} as unknown as Page;

function mount(name: string, node: Partial<FieldNode> = {}, values: Values = {}) {
  const form = createForm({ page, values });
  const shown = createWidget({ form, name, field: page.fields[name], node: { type: 'field', id: `f-${name}`, field: name, ...node } as FieldNode, id: `fd-${name}`, document, labels: WIDGET_LABELS.en, locale: 'en' });
  document.body.replaceChildren(shown.element);
  const refresh = () => shown.update({ value: form.getState().values[name], values: form.getState().values, readonly: false, required: false, invalid: false });
  form.subscribe(refresh);
  refresh();
  const el = shown.element;
  const select = () => el.querySelector('select') as HTMLSelectElement;
  /** What a dropdown lists to pick: its options that are neither hidden nor out of reach. */
  const listed = () => [...select().options].filter((o) => o.value !== '' && !o.hidden && !o.disabled).map((o) => o.textContent);
  const chosen = () => select().selectedOptions[0]?.textContent ?? '';
  const radios = () => [...el.querySelectorAll('label.fd-choice')].map((l) => l.textContent);
  const ticked = () => [...el.querySelectorAll('label.fd-choice')].filter((l) => (l.querySelector('input') as HTMLInputElement).checked).map((l) => l.textContent);
  const pick = (words: string) => ([...el.querySelectorAll('label.fd-choice')].find((l) => l.textContent === words)?.querySelector('input') as HTMLInputElement).click();
  const note = () => [...el.querySelectorAll('[role=status]')].filter((n) => !(n as HTMLElement).hidden).map((n) => n.textContent).filter(Boolean);
  const rows = () => [...el.querySelectorAll('[role=option]')].map((o) => o.textContent);
  return { form, el, select, listed, chosen, radios, ticked, pick, note, rows };
}

describe('an option no longer offered, in a dropdown', () => {
  it('is not among its options on a new record', () => {
    const { listed, select } = mount('channel');
    expect(listed()).toEqual(['E-mail', 'WhatsApp']);
    expect([...select().options].map((o) => o.textContent).filter(Boolean)).toEqual(['E-mail', 'WhatsApp']);
  });

  it('shows the answer a record holds by its words, out of the list and out of reach, and says nothing of it', () => {
    const { select, listed, chosen, note } = mount('channel', {}, { channel: 'messenger' });
    expect(chosen()).toBe('Messenger');
    const held = select().selectedOptions[0];
    expect(held.hidden).toBe(true);
    expect(held.disabled).toBe(true);
    expect(listed()).toEqual(['E-mail', 'WhatsApp']);
    expect(note()).toEqual([]);
  });

  it('once another is picked, is not offered back', () => {
    const { form, select, chosen } = mount('channel', {}, { channel: 'instagram' });
    select().value = '0';
    select().dispatchEvent(new Event('change'));
    expect(form.getState().values['channel']).toBe('email');
    expect(chosen()).toBe('E-mail');
    expect([...select().options].map((o) => o.textContent).filter(Boolean)).toEqual(['E-mail', 'WhatsApp']);
  });
});

describe('an option no longer offered, as radios and checkboxes', () => {
  it('is no radio on a new record; on one that holds it, the answer ticked, gone once another is picked', () => {
    expect(mount('channel', { widget: 'radio' }).radios()).toEqual(['E-mail', 'WhatsApp']);
    const { form, radios, ticked, pick, note } = mount('channel', { widget: 'radio' }, { channel: 'messenger' });
    expect(radios()).toEqual(['E-mail', 'WhatsApp', 'Messenger']);
    expect(ticked()).toEqual(['Messenger']);
    expect(note()).toEqual([]);
    pick('WhatsApp');
    expect(form.getState().values['channel']).toBe('whatsapp');
    expect(radios()).toEqual(['E-mail', 'WhatsApp']);
  });

  it('as checkboxes: ticked while held, gone once unticked', () => {
    const { form, radios, ticked, pick } = mount('apps', {}, { apps: ['teams', 'messenger'] });
    expect(radios()).toEqual(['Teams', 'Slack', 'Messenger']);
    expect(ticked()).toEqual(['Teams', 'Messenger']);
    pick('Messenger');
    expect(form.getState().values['apps']).toEqual(['teams']);
    expect(radios()).toEqual(['Teams', 'Slack']);
  });
});

describe('an option no longer offered, in Fieldia’s own list', () => {
  it('is never a row; the answer a record holds is the button’s words', () => {
    const fresh = mount('channel', { options: { list: 'own' } });
    expect(fresh.rows()).toEqual(['E-mail', 'WhatsApp']);
    const { el, rows, form } = mount('channel', { options: { list: 'own' } }, { channel: 'messenger' });
    expect(el.querySelector('.fd-own-words')?.textContent).toBe('Messenger');
    expect(rows()).toEqual(['E-mail', 'WhatsApp']);
    // Typing its first letters reaches nothing of it.
    const button = el.querySelector('button') as HTMLButtonElement;
    press(button, 'M');
    expect(el.querySelector('[role=listbox]')?.getAttribute('aria-activedescendant') ?? null).toBeNull();
    expect(form.getState().values['channel']).toBe('messenger');
  });
});

describe('an option no longer offered, in a search and in tags', () => {
  it('is never found by its words, held or not', () => {
    const fresh = mount('channel', { options: { search: true } });
    typeInto(fresh.el.querySelector('input[role=combobox]') as HTMLInputElement, 'Insta');
    expect(fresh.rows()).toEqual([]);
    const { el, rows } = mount('channel', { options: { search: true } }, { channel: 'messenger' });
    const input = el.querySelector('input[role=combobox]') as HTMLInputElement;
    expect(input.value).toBe('Messenger');
    typeInto(input, 'Mess');
    expect(rows()).toEqual([]);
    typeInto(input, '');
    expect(rows()).toEqual(['E-mail', 'WhatsApp']);
  });

  it('as tags: the answer held is a tag, never one to add', () => {
    const { el, rows, form } = mount('apps', { widget: 'tags' }, { apps: ['messenger'] });
    expect([...el.querySelectorAll('.fd-chip-label')].map((c) => c.textContent)).toEqual(['Messenger']);
    const input = el.querySelector('input') as HTMLInputElement;
    typeInto(input, 'e');
    expect(rows()).toEqual(['Teams']);
    // Its exact words typed and Enter: nothing of it is added twice, nor taken.
    typeInto(input, 'Messenger');
    press(input, 'Enter');
    expect(form.getState().values['apps']).toEqual(['messenger']);
  });
});
