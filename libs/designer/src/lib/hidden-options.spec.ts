import { validatePage, type Field, type FieldNode, type Page, type SectionNode } from '@fieldia/core';
import { blankPage, createDesigner, createMemoryPageStore } from './designer';
import { screenCanvas } from './screen-canvas';

/**
 * A page whose choice has an option no longer offered (`options[].hidden`), edited in the designer: the option keeps
 * its flag through every edit of the options — their words, one added or taken away, their order — the page stays
 * valid, its preview lists only the options offered, and a version published says the format that brought the flag.
 */

const channelOf = (page: Page) => {
  const node = (page.layout as { children: SectionNode[] }).children[0].children[0] as FieldNode;
  return page.fields[node.field] as Field & { options: { value: string | number; label: string; hidden?: boolean }[] };
};

/** A screen with one dropdown whose last two options are no longer offered, as the app saved it. */
function withHidden() {
  const store = createMemoryPageStore();
  const designer = createDesigner({ page: blankPage('screen', 'Send'), store });
  const id = designer.addQuestion('dropdown') as string;
  designer.setOptions(id, ['E-mail', 'WhatsApp', 'Messenger', 'Instagram']);
  const json = JSON.parse(designer.pageJson());
  const name = (Object.keys(json.fields) as string[]).find((key) => json.fields[key].type === 'selection') as string;
  json.fields[name].options[2].hidden = true;
  json.fields[name].options[3].hidden = true;
  expect(designer.setPageJson(JSON.stringify(json))).toEqual({ ok: true });
  return { designer, id, store };
}

describe('an option no longer offered, in the designer', () => {
  it('is taken in as the page says it, and the page stays valid', () => {
    const { designer } = withHidden();
    expect(channelOf(designer.getPage()).options.map((o) => [o.label, o.hidden === true])).toEqual([
      ['E-mail', false],
      ['WhatsApp', false],
      ['Messenger', true],
      ['Instagram', true],
    ]);
    expect(validatePage(designer.getPage()).ok).toBe(true);
    expect(designer.getState().issues).toEqual([]);
  });

  it('keeps its flag as the options’ words change, one is added, one taken away, and as they are reordered', () => {
    const { designer, id } = withHidden();
    designer.setOptions(id, ['Email', 'WhatsApp', 'Facebook Messenger', 'Instagram', 'Telegram']);
    expect(channelOf(designer.getPage()).options.map((o) => [o.label, o.hidden === true])).toEqual([
      ['Email', false],
      ['WhatsApp', false],
      ['Facebook Messenger', true],
      ['Instagram', true],
      ['Telegram', false],
    ]);
    designer.setOptions(id, ['Email', 'Facebook Messenger', 'Instagram', 'Telegram']);
    expect(channelOf(designer.getPage()).options.filter((o) => o.hidden).map((o) => o.label)).toEqual(['Facebook Messenger', 'Instagram']);
    designer.moveOption(id, 2, 0);
    expect(channelOf(designer.getPage()).options.map((o) => [o.label, o.hidden === true])).toEqual([
      ['Instagram', true],
      ['Email', false],
      ['Facebook Messenger', true],
      ['Telegram', false],
    ]);
    expect(validatePage(designer.getPage()).ok).toBe(true);
  });

  it('publishes a version stamped 0.14, the format that brought it, and reopens it as it was', async () => {
    const { designer, store } = withHidden();
    await designer.publish();
    const published = (await store.load('send')).versions[0].page;
    expect(published.fieldia).toBe('0.14');
    expect(channelOf(published).options.filter((o) => o.hidden).map((o) => o.label)).toEqual(['Messenger', 'Instagram']);
    const reopened = await createDesigner.open('send', store);
    expect(channelOf(reopened.getPage()).options.filter((o) => o.hidden).map((o) => o.label)).toEqual(['Messenger', 'Instagram']);
  });

  it('is not among the choices its canvas draws, as the viewer draws them (its options typed in place list every one)', () => {
    const { designer } = withHidden();
    // Not the card being edited, whose options are typed in place: the field's own widget, as the form draws it.
    designer.select(null);
    const host = document.createElement('div');
    host.className = 'fd-form';
    document.body.replaceChildren(host);
    const canvas = screenCanvas({ designer, doc: document, skin: 'outlined', more: () => undefined, dropTool: () => undefined });
    host.append(canvas.element);
    canvas.update(designer.getState());
    const select = canvas.element.querySelector('select[id^="fd-canvas-"]') as HTMLSelectElement;
    expect([...select.options].map((o) => o.textContent).filter(Boolean)).toEqual(['E-mail', 'WhatsApp']);
    canvas.destroy();
    document.body.replaceChildren();
  });
});
