import { checkPage, FORMAT_VERSION, FORMAT_VERSIONS, PAGE_UPGRADES, upgradePage, validatePage, type Page, type PageJson, type PageUpgrade } from '../../index';
import { compareFormats, formatProblem } from './version';

/**
 * A page says which format it is written in (`fieldia`). One written in an older format is brought up to date step by
 * step as it is read; one newer than this Fieldia is refused with words that say so, instead of a key it cannot place.
 */

const page = (more: Record<string, unknown> = {}): PageJson => ({
  fieldia: FORMAT_VERSION,
  id: 'p',
  data: { kind: 'responses' },
  fields: { name: { type: 'char', label: 'Name' } },
  layout: { type: 'sections', id: 'root', children: [{ type: 'field', id: 'n', field: 'name' }] },
  ...more,
});

/**
 * A made-up history, for the steps' order: format 0.8 called a field's label `caption`; 0.9 put it as `label`; 0.10 put
 * the page's skin under `look` — 0.10 after 0.9, as numbers are, where comparing them as words would put it first.
 */
const HISTORY = {
  versions: ['0.8', '0.9', '0.10'],
  steps: [
    {
      to: '0.9',
      changes: "A field's caption is its label.",
      upgrade: (old: PageJson) => {
        const fields = old['fields'] as Record<string, Record<string, unknown>>;
        for (const field of Object.values(fields)) {
          if ('caption' in field) {
            field['label'] = field['caption'];
            delete field['caption'];
          }
        }
        return old;
      },
      example: { before: {}, after: {} },
    },
    {
      to: '0.10',
      changes: 'The skin is part of the look.',
      upgrade: ({ skin, ...rest }: PageJson) => (skin === undefined ? rest : { ...rest, look: { ...(rest['look'] as object), skin } }),
      example: { before: {}, after: {} },
    },
  ] satisfies PageUpgrade[],
};

describe('upgradePage', () => {
  it('hands back a page in the current format as it is: the same object', () => {
    const current = page();
    expect(upgradePage(current)).toBe(current);
  });

  it('brings a page up step by step, from its own format on, and never changes the page given', () => {
    const old = { ...page(), fieldia: '0.8', skin: 'quiet', fields: { name: { type: 'char', caption: 'Name' } } };
    const before = JSON.stringify(old);
    const upgraded = upgradePage(old, HISTORY) as PageJson;
    expect(upgraded).toEqual({ ...page(), fieldia: '0.10', look: { skin: 'quiet' }, fields: { name: { type: 'char', label: 'Name' } } });
    expect(JSON.stringify(old)).toBe(before);
    // Its format still comes first, as a reader looks for it.
    expect(Object.keys(upgraded)[0]).toBe('fieldia');
  });

  it("takes only the steps after the page's own format", () => {
    const fromMiddle = { ...page(), fieldia: '0.9', skin: 'quiet', fields: { name: { type: 'char', caption: 'kept' } } };
    // 0.9 already had labels: a key called caption is left alone (the reference check will name it).
    expect(upgradePage(fromMiddle, HISTORY)).toMatchObject({ fieldia: '0.10', look: { skin: 'quiet' }, fields: { name: { caption: 'kept' } } });
  });

  it('hands back a page newer than this Fieldia, or of no known format, as it is: the checks say why', () => {
    for (const version of ['0.15', '1.0', '0.6', 'one', undefined]) {
      const odd = { ...page(), fieldia: version };
      expect(upgradePage(odd, HISTORY)).toBe(odd);
    }
    expect(upgradePage(null)).toBeNull();
    expect(upgradePage('a page')).toBe('a page');
  });
});

describe('the format in the checks', () => {
  it('a page newer than this Fieldia: checkPage and validatePage say to update Fieldia', () => {
    const newer = { ...page(), fieldia: '0.15' };
    const said = `this page is in format 0.15, newer than this Fieldia reads (${FORMAT_VERSION}): update Fieldia to show it`;
    expect(checkPage(newer)).toEqual({ ok: false, issues: [{ path: 'fieldia', message: said }] });
    const validated = validatePage(newer);
    expect(validated.ok).toBe(false);
    expect(!validated.ok && validated.issues).toContainEqual({ path: 'fieldia', message: said });
  });

  it('a page that names no format, or none Fieldia has had, is told which this Fieldia reads', () => {
    expect(checkPage({ ...page(), fieldia: undefined })).toMatchObject({ ok: false, issues: [{ path: 'fieldia', message: `"fieldia" says which format the page is written in: "${FORMAT_VERSION}" for this Fieldia` }] });
    expect(formatProblem('0.0')).toBe(`format 0.0 is not one Fieldia has had: this Fieldia reads ${FORMAT_VERSION}`);
  });

  it('an older format Fieldia has had is named with the way up, where a page is checked as it stands', () => {
    expect(formatProblem('0.8', HISTORY.versions)).toBe('this page is in format 0.8: upgradePage(page) brings it to 0.10');
    expect(formatProblem('0.9', HISTORY.versions)).toBe('this page is in format 0.9: upgradePage(page) brings it to 0.10');
    expect(formatProblem('0.10', HISTORY.versions)).toBeNull();
  });

  it('a current page passes as before, handed back equal', () => {
    const current = page() as unknown as Page;
    expect(checkPage(current)).toEqual({ ok: true, page: current });
    expect(validatePage(current)).toEqual({ ok: true, page: current });
  });

  it('versions compare as numbers: 0.10 is after 0.9', () => {
    expect(compareFormats('0.10', '0.9')).toBeGreaterThan(0);
    expect(compareFormats('0.9', '0.10')).toBeLessThan(0);
    expect(compareFormats('0.10', '0.10')).toBe(0);
    expect(compareFormats('0.11', '0.10')).toBeGreaterThan(0);
    expect(compareFormats('0.11', '0.9')).toBeGreaterThan(0);
    expect(compareFormats('0.10', '0.11')).toBeLessThan(0);
    expect(compareFormats('0.11', '0.1')).toBeGreaterThan(0);
    expect(compareFormats('0.12', '0.11')).toBeGreaterThan(0);
    expect(compareFormats('0.12', '0.9')).toBeGreaterThan(0);
    expect(compareFormats('0.11', '0.12')).toBeLessThan(0);
    expect(compareFormats('0.12', '0.1')).toBeGreaterThan(0);
    expect(compareFormats('0.13', '0.12')).toBeGreaterThan(0);
    expect(compareFormats('0.12', '0.13')).toBeLessThan(0);
    expect(compareFormats('0.13', '0.1')).toBeGreaterThan(0);
    expect(compareFormats('0.14', '0.13')).toBeGreaterThan(0);
    expect(compareFormats('0.13', '0.14')).toBeLessThan(0);
    expect(compareFormats('0.14', '0.9')).toBeGreaterThan(0);
    expect(compareFormats('1.0', '0.21')).toBeGreaterThan(0);
    expect(compareFormats('0.1', '0.1')).toBe(0);
    expect(compareFormats('0.1', 'x')).toBeNull();
  });
});

describe('a page from 0.20 or 0.21 (format 0.1)', () => {
  it('is read as it is, its version moved on and its own fields, layout and options the very objects given', () => {
    const fields = { name: { type: 'char', label: 'Name', size: 20 } };
    const layout = { type: 'sections', id: 'root', children: [{ type: 'field', id: 'n', field: 'name' }] };
    const given = { fieldia: '0.1', id: 'old', data: { kind: 'responses' }, fields, layout };
    const read = upgradePage(given);
    expect(read).not.toBe(given);
    expect(given.fieldia).toBe('0.1');
    expect(read.fieldia).toBe(FORMAT_VERSION);
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.22 or 0.23 (format 0.2)', () => {
  it('is read as it is, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { when: { type: 'datetime', label: 'When' } };
    const layout = { type: 'sections', id: 'root', children: [{ type: 'field', id: 'w', field: 'when' }] };
    const given = { fieldia: '0.2', id: 'kept', data: { kind: 'responses' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.2');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.24 (format 0.3)', () => {
  it('is read as it is, 0.4, 0.5, 0.6, 0.7, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { when: { type: 'datetime', label: 'When', timeZone: 'Africa/Cairo' } };
    const layout = { type: 'list', id: 'root', columns: ['when'], export: true, bulkEdit: true };
    const given = { fieldia: '0.3', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.3');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.25 (format 0.4)', () => {
  it('is read as it is, 0.5, 0.6, 0.7, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { name: { type: 'char', label: 'Name' }, phone: { type: 'char', label: 'Phone' } };
    const layout = { type: 'list', id: 'root', columns: ['name', 'phone'], card: { title: 'name', fields: ['phone'] }, optionalColumns: { phone: 'show' }, rowBold: 'phone', print: true };
    const given = { fieldia: '0.4', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.4');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.26 (format 0.5)', () => {
  it('is read as it is, 0.6, 0.7, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { city: { type: 'selection', label: 'City', options: [], optionsFrom: { list: 'cities', dependsOn: ['country'] } }, country: { type: 'char', label: 'Country' } };
    const layout = { type: 'sections', id: 'root', children: [{ type: 'field', id: 'c', field: 'country' }, { type: 'field', id: 'y', field: 'city' }] };
    const given = { fieldia: '0.5', id: 'kept', records: { one: 'customer', other: 'customers' }, data: { kind: 'record', model: 'm' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.5');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.27 (format 0.6)', () => {
  it('is read as it is, 0.7, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { name: { type: 'char', label: 'Name' }, lines: { type: 'one2many', label: 'Lines', relation: 'line', fields: { what: { type: 'char', label: 'What' } } } };
    const layout = { type: 'sections', id: 'root', children: [{ type: 'field', id: 'n', field: 'name' }, { type: 'field', id: 'l', field: 'lines', cards: 'narrow' }] };
    const endings = [{ title: 'Thank you, {name}' }];
    const given = { fieldia: '0.6', id: 'kept', data: { kind: 'responses' }, endings, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.6');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.28 (format 0.7)', () => {
  it('is read as it is, 0.8 and 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { name: { type: 'char', label: 'Name' }, lines: { type: 'one2many', label: 'Lines', relation: 'line', fields: { what: { type: 'char', label: 'What' } } } };
    const layout = { type: 'sections', id: 'root', children: [{ type: 'field', id: 'n', field: 'name' }, { type: 'field', id: 'l', field: 'lines', cards: 'never' }] };
    const given = { fieldia: '0.7', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.7');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.29 (format 0.8)', () => {
  it('is read as it is, 0.9 having only added: its version moved on, its own objects kept', () => {
    const fields = { name: { type: 'char', label: 'Name' }, notes: { type: 'html', label: 'Notes' } };
    const layout = { type: 'sheet', id: 'sheet', toolbar: { menu: [{ id: 'm-copy', label: 'Copy link', action: 'copy-link' }] }, children: [{ type: 'field', id: 'n', field: 'name' }, { type: 'field', id: 'd', field: 'notes', options: { editor: 'rich', toolbar: 'focus' } }] };
    const given = { fieldia: '0.8', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.8');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.30 (format 0.9)', () => {
  it('is read as it is, 0.10 having only added: its version moved on, older than this one and never newer', () => {
    const fields = { name: { type: 'char', label: 'Name' } };
    const layout = { type: 'sheet', id: 'sheet', toolbar: { menu: [{ id: 'm-sep', type: 'divider' }, { id: 'm-copy', label: 'Copy link', action: 'copy-link' }] }, children: [{ type: 'field', id: 'n', field: 'name' }] };
    const given = { fieldia: '0.9', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    expect(formatProblem('0.9')).toBe('this page is in format 0.9: upgradePage(page) brings it to 0.14');
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.9');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(checkPage(given)).toMatchObject({ ok: true });
    expect(validatePage(given)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.31 (format 0.10)', () => {
  it('is read as it is, 0.11 having only added: its version moved on, older than this one and never newer', () => {
    const fields = { phone: { type: 'char', label: 'Phone' } };
    const layout = { type: 'sheet', id: 'sheet', children: [{ type: 'field', id: 'p', field: 'phone', widget: 'phone', options: { country: 'EG' } }] };
    const given = { fieldia: '0.10', id: 'kept', data: { kind: 'record', model: 'm' }, phone: { shown: 'national' }, fields, layout };
    expect(compareFormats('0.10', FORMAT_VERSION)).toBeLessThan(0);
    expect(formatProblem('0.10')).toBe('this page is in format 0.10: upgradePage(page) brings it to 0.14');
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.10');
    expect(read).toMatchObject({ fieldia: '0.14', phone: { shown: 'national' } });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(checkPage(given)).toMatchObject({ ok: true });
    expect(validatePage(given)).toMatchObject({ ok: true });
    // What 0.11 added: how a phone's country is picked, on the page and on a field.
    const now = { ...given, fieldia: FORMAT_VERSION, phone: { countries: 'native' }, layout: { ...layout, children: [{ ...layout.children[0], options: { country: 'EG', countries: 'list' } }] } };
    expect(validatePage(now)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.32 (format 0.11)', () => {
  it('is read as it is, 0.12 having only added: its version moved on, older than this one and never newer', () => {
    const fields = { name: { type: 'char', label: 'Name' } };
    const layout = { type: 'list', id: 'l', columns: ['name'] };
    const given = { fieldia: '0.11', id: 'kept', data: { kind: 'record', model: 'm' }, phone: { countries: 'native' }, fields, layout };
    expect(compareFormats('0.11', FORMAT_VERSION)).toBeLessThan(0);
    expect(formatProblem('0.11')).toBe('this page is in format 0.11: upgradePage(page) brings it to 0.14');
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.11');
    expect(read).toMatchObject({ fieldia: '0.14', phone: { countries: 'native' } });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(checkPage(given)).toMatchObject({ ok: true });
    expect(validatePage(given)).toMatchObject({ ok: true });
    // What 0.12 added: how the page waits, and a list's own way.
    const now = { ...given, fieldia: FORMAT_VERSION, loading: { first: 'spinner', delay: 200 }, layout: { ...layout, loading: { refresh: 'dim' } } };
    expect(checkPage(now)).toMatchObject({ ok: true });
    expect(validatePage(now)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.33 (format 0.12)', () => {
  it('is read as it is, 0.13 having only added: its version moved on, older than this one and never newer', () => {
    const fields = { name: { type: 'char', label: 'Name' } };
    const layout = { type: 'list', id: 'l', columns: ['name'], loading: { refresh: 'dim' } };
    const given = { fieldia: '0.12', id: 'kept', data: { kind: 'record', model: 'm' }, loading: { first: 'spinner' }, fields, layout };
    expect(compareFormats('0.12', FORMAT_VERSION)).toBeLessThan(0);
    expect(formatProblem('0.12')).toBe('this page is in format 0.12: upgradePage(page) brings it to 0.14');
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.12');
    expect(read).toMatchObject({ fieldia: '0.14', loading: { first: 'spinner' } });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(checkPage(given)).toMatchObject({ ok: true });
    expect(validatePage(given)).toMatchObject({ ok: true });
    // What 0.13 added: a field never kept in a draft.
    const now = { ...given, fieldia: FORMAT_VERSION, fields: { ...fields, pin: { type: 'char', label: 'PIN', secret: true } } };
    expect(checkPage(now)).toMatchObject({ ok: true });
    expect(validatePage(now)).toMatchObject({ ok: true });
  });
});

describe('a page from 0.34, 0.35 or 0.36 (format 0.13)', () => {
  it('is read as it is, 0.14 having only added: its version moved on, its own objects kept, and it does what it did', () => {
    const fields = { name: { type: 'char', label: 'Name' }, state: { type: 'selection', label: 'Status', default: 'draft', options: [{ value: 'draft', label: 'Draft' }, { value: 'posted', label: 'Posted' }] }, channel: { type: 'selection', label: 'How to send it', options: [{ value: 'email', label: 'E-mail' }, { value: 'sms', label: 'Text message' }] }, pin: { type: 'char', label: 'PIN', secret: true } };
    const layout = { type: 'list', id: 'l', columns: ['name', 'state', 'channel'], filters: [{ id: 'draft', label: 'Draft', filter: [{ field: 'state', op: '=', value: 'draft' }] }, { id: 'posted', label: 'Posted', filter: [{ field: 'state', op: '=', value: 'posted' }] }] };
    const given = { fieldia: '0.13', id: 'kept', data: { kind: 'record', model: 'm' }, fields, layout };
    expect(compareFormats('0.13', FORMAT_VERSION)).toBeLessThan(0);
    expect(formatProblem('0.13')).toBe('this page is in format 0.13: upgradePage(page) brings it to 0.14');
    const read = upgradePage(given);
    expect(given.fieldia).toBe('0.13');
    expect(read).toMatchObject({ fieldia: '0.14' });
    expect(read.fields).toBe(fields);
    expect(read.layout).toBe(layout);
    expect(checkPage(given)).toMatchObject({ ok: true });
    expect(validatePage(given)).toMatchObject({ ok: true });
    // What 0.14 added: a field a copy does not keep, filters in groups, and an option no longer offered, kept where it
    // is the answer.
    const now = { ...given, fieldia: FORMAT_VERSION, fields: { ...fields, state: { ...fields.state, copy: false }, channel: { ...fields.channel, options: [fields.channel.options[0], { ...fields.channel.options[1], hidden: true }] } }, layout: { ...layout, filters: layout.filters.map((filter) => ({ ...filter, group: 'state' })) } };
    expect(checkPage(now)).toMatchObject({ ok: true });
    expect(validatePage(now)).toMatchObject({ ok: true });
  });
});

describe("the format's history", () => {
  it('runs from the first format to this one, newest last', () => {
    expect(FORMAT_VERSIONS[0]).toBe('0.1');
    expect(FORMAT_VERSIONS[FORMAT_VERSIONS.length - 1]).toBe(FORMAT_VERSION);
    for (let i = 1; i < FORMAT_VERSIONS.length; i++) expect(compareFormats(FORMAT_VERSIONS[i], FORMAT_VERSIONS[i - 1])).toBeGreaterThan(0);
  });

  it('has at most one step to each format after the first, in order, and none to a format it does not list', () => {
    const reached = PAGE_UPGRADES.map((step) => step.to);
    expect(new Set(reached).size).toBe(reached.length);
    for (const to of reached) expect(FORMAT_VERSIONS.slice(1)).toContain(to);
    expect([...reached].sort((a, b) => compareFormats(a, b) ?? 0)).toEqual(reached);
  });

  // Every step comes with a page before it and after it, checked here: none goes untested.
  it('each step turns its example into what it says, and says what changed', () => {
    for (const step of PAGE_UPGRADES) {
      const before = JSON.parse(JSON.stringify(step.example.before));
      expect({ to: step.to, page: step.upgrade(before) }).toEqual({ to: step.to, page: step.example.after });
      expect(step.changes.trim()).not.toBe('');
    }
  });

  it("an example of the newest step, brought up, is a page this Fieldia validates", () => {
    const last = PAGE_UPGRADES[PAGE_UPGRADES.length - 1];
    if (!last) return expect(PAGE_UPGRADES).toHaveLength(0);
    const before = { ...last.example.before, fieldia: FORMAT_VERSIONS[FORMAT_VERSIONS.length - 2] };
    expect(validatePage(upgradePage(before))).toMatchObject({ ok: true });
  });
});

describe('a choice that writes no options, read at the door as having none', () => {
  const choice = (more: Record<string, unknown> = {}) => ({ type: 'selection', label: 'Pick', optionsFrom: { list: 'picks' }, ...more });
  const listed = (fields: Record<string, unknown>, layout: Record<string, unknown> = { type: 'sections', id: 'r', children: [] }): PageJson => ({ ...page(), fields, layout });

  it('fills `options: []` on the page’s fields, its lines’ and links’, and the fields a list or a related list shows', () => {
    const given = listed(
      { pick: choice(), lines: { type: 'one2many', label: 'Lines', relation: 'm.line', fields: { pick: choice(), parts: { type: 'one2many', label: 'Parts', relation: 'm.part', fields: { pick: choice() } } } }, tags: { type: 'many2many', label: 'Tags', relation: 'm.tag', fields: { kind: { type: 'selection', label: 'Kind' } } } },
      { type: 'sections', id: 'r', children: [{ type: 'related', id: 'rel', model: 'm.x', field: 'pick', fields: { kind: { type: 'selection', label: 'Kind' } }, columns: ['kind'] }] }
    );
    const before = JSON.stringify(given);
    const read = upgradePage(given) as unknown as { fields: any; layout: any };
    expect(read.fields.pick.options).toEqual([]);
    expect(read.fields.lines.fields.pick.options).toEqual([]);
    expect(read.fields.lines.fields.parts.fields.pick.options).toEqual([]);
    expect(read.fields.tags.fields.kind.options).toEqual([]);
    expect(read.layout.children[0].fields.kind.options).toEqual([]);
    // The page given is never changed.
    expect(JSON.stringify(given)).toBe(before);
  });

  it('hands back the very page, and its very parts, where every choice writes its options', () => {
    const given = listed({ pick: choice({ options: [] }), name: { type: 'char', label: 'Name' } });
    expect(upgradePage(given)).toBe(given);
    const one = listed({ pick: choice(), name: { type: 'char', label: 'Name' } });
    const read = upgradePage(one) as unknown as { fields: Record<string, unknown>; layout: unknown };
    expect(read.fields['name']).toBe((one['fields'] as Record<string, unknown>)['name']);
    expect(read.layout).toBe(one['layout']);
  });

  it('a choice with neither options nor a list is still refused, saying what it needs', () => {
    const result = validatePage(listed({ pick: { type: 'selection', label: 'Pick' } }));
    expect(result.ok).toBe(false);
    expect(JSON.stringify(result)).toContain('a choice needs its options');
  });
});
