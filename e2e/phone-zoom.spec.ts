import { devices, type Browser, type BrowserContextOptions, type Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { quietMapServers } from './map-support';

/**
 * No box makes a phone zoom in when it is tapped (docs/maintainers/real-devices.md, on every screen). iOS Safari zooms
 * the page in when a box whose words are under 16px takes the focus, and leaves the page wider than the screen: 0.37's
 * survey on the owner's iPhone, its Next button and its boxes' right side off it, its boxes 14px. Playwright's WebKit
 * does not zoom, so what is held here is what makes a phone zoom: on a touch phone — WebKit as an iPhone 14, Chromium
 * as a phone (isMobile and touch, as perf-phone) — every box a person types or picks in (an input of every text-like
 * type, a textarea, a select, an editable text) on the screens the checklist and the how-tos open, a dialog, Search
 * more…, a list's filters, the phone's country search, a survey's steps, the designers and the demo's own frame, is
 * 16px at least; and one larger than that on the same screen with a mouse keeps its size (a record's title its 20px).
 * On a desktop, nothing changes: the phone's rules do not hold there, the boxes stay their own size (14px), and so
 * do the stored desktop screens (screens.spec.ts).
 *
 * Each screen is opened twice, as a visitor opens it (navigator.webdriver hidden: the demo's frame with its menu): on
 * the touch phone, and at the same size with a mouse — each box's size there is what the phone's must be at least.
 */

/** What a phone's own rules ask: a pointer that is a finger, which cannot hover (widgets' styles.ts says why). */
const PHONE = '(hover: none) and (pointer: coarse)';
/** Every box a person types or picks in: what the widgets' rule sizes, and nothing else. */
const BOXES = 'input:not([type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"], [type="hidden"]), textarea, select, [contenteditable]:not([contenteditable="false"])';

type Step = (page: Page) => Promise<unknown>;
/** A screen: where it opens, and what is done there in turn — every box drawn after each step is read. */
const SCREENS: { name: string; at: string; steps?: Step[] }[] = [
  {
    name: 'a customer’s record, its phone’s country search and the demo’s frame',
    at: '/plain/?page=customer&skin=underline',
    steps: [
      (page) => page.locator('[data-node="f-phone"] .fd-phone-country').click().then(() => expect(page.getByRole('combobox', { name: 'Search countries' })).toBeVisible()),
      (page) => page.keyboard.press('Escape').then(() => page.locator('#demo-head .dh-options').click()).then(() => expect(page.locator('#dh-theme')).toBeVisible()),
      (page) => page.locator('#demo-head .dh-menu').click().then(() => expect(page.locator('#demo-nav .dn-filter')).toBeVisible()),
    ],
  },
  { name: 'a sales order’s lines', at: '/plain/?page=order&skin=underline' },
  {
    name: 'a list, its search’s menu and a custom filter',
    at: '/plain/?page=customers&skin=underline',
    steps: [(page) => page.locator('.fd-search-toggle').first().click().then(() => page.locator('.fd-search-add').first().click()).then(() => expect(page.locator('.fd-custom-filter:visible')).toBeVisible())],
  },
  {
    name: 'a list’s filters in their sheet',
    at: '/plain/?page=homes-search&skin=underline',
    steps: [(page) => page.locator('.fd-filter-sheet-open').click().then(() => expect(page.getByRole('dialog', { name: 'Filters' })).toBeVisible())],
  },
  {
    name: 'a survey, step by step',
    at: '/plain/?page=survey&skin=outlined',
    steps: [
      (page) => page.getByRole('button', { name: /^Next/ }).first().click().then(() => expect(page.locator('.fd-error').first()).toBeVisible()),
      async (page) => {
        await page.getByRole('textbox', { name: 'Your name' }).fill('Mona Adel');
        await page.getByRole('button', { name: /^Next/ }).first().click();
        await expect(page.getByText('Step 2 of 3')).toBeVisible();
      },
    ],
  },
  { name: 'a flat let, its days and a Hijri day', at: '/plain/?page=lease&skin=underline' },
  { name: 'a buyer’s enquiry', at: '/plain/?page=enquiry&skin=underline' },
  { name: 'photos stored as they are picked', at: '/plain/?page=listing-photos&skin=outlined' },
  { name: 'a site visit', at: '/plain/?page=site-visit&record=1&skin=outlined' },
  { name: 'an injectable’s lot, its table’s cells', at: '/plain/?page=clinic-treatment&record=1&skin=outlined' },
  { name: 'an area on a map', at: '/plain/?page=map-zone&skin=outlined' },
  { name: 'a viewing report', at: '/plain/?page=viewing-report&skin=outlined' },
  { name: 'a consent', at: '/plain/?page=clinic-consent&record=new&skin=outlined' },
  { name: 'an enquiry from a broker’s link', at: '/plain/?page=unit-enquiry&skin=outlined' },
  { name: 'an account manager who has left', at: '/plain/?page=account-manager&record=1&skin=underline' },
  { name: 'the customer in Arabic, right to left', at: '/plain/?page=customer&skin=underline&locale=ar&dir=rtl' },
  {
    name: 'a record in a dialog, and Search more…',
    at: '/plain/?page=fields&skin=outlined',
    steps: [
      (page) => page.getByRole('button', { name: 'Open Nile Traders' }).click().then(() => expect(page.getByRole('dialog', { name: 'Nile Traders' })).toBeVisible()),
      async (page) => {
        await page.getByRole('dialog', { name: 'Nile Traders' }).getByRole('button', { name: 'Discard' }).click();
        const client = page.locator('[data-node="f-client"]').getByRole('combobox');
        await client.fill('');
        await page.locator('[data-node="f-client"]').getByRole('option', { name: 'Search more…' }).click();
        await expect(page.getByRole('dialog', { name: 'Client' })).toBeVisible();
      },
    ],
  },
  {
    name: 'the survey designer, a question picked',
    at: '/designer/?start=survey',
    steps: [(page) => page.locator('.fd-q').first().click().then(() => expect(page.locator('.fd-q-selected .fd-q-label')).toBeVisible())],
  },
  { name: 'the screen designer', at: '/screen/' },
];

/** Every box drawn, by where it is (a key that is the same on both screens) and its words' size in px. */
async function boxes(page: Page) {
  return page.evaluate((selector) => {
    const where = (el: Element) => {
      const path: string[] = [];
      for (let at: Element | null = el; at && at !== document.body && path.length < 4; at = at.parentElement) path.unshift(at.tagName.toLowerCase() + [...at.classList].slice(0, 2).map((c) => `.${c}`).join(''));
      return path.join(' > ') + (el instanceof HTMLInputElement ? `[type=${el.type}]` : '');
    };
    const drawn = [...document.querySelectorAll(selector)].filter((el) => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(el).visibility !== 'hidden';
    });
    const seen = new Map<string, number>();
    return drawn.map((el) => {
      const key = where(el);
      const nth = seen.get(key) ?? 0;
      seen.set(key, nth + 1);
      return { key: `${key} #${nth}`, size: parseFloat(getComputedStyle(el).fontSize) };
    });
  }, BOXES);
}

/** A screen opened as a visitor has it, its steps taken: every box seen on the way, by key, and whether PHONE holds. */
async function read(browser: Browser, options: BrowserContextOptions, at: string, steps: Step[] = []) {
  const context = await browser.newContext(options);
  await quietMapServers(context);
  await context.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  const page = await context.newPage();
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  await page.goto(at);
  // Drawn, every part it waits for in: a machine under load can take longer than an expect's 5 s for a page and its parts.
  await expect(page.locator('.fd-form').first()).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('#app .fd-loader, #app .fd-skeleton')).toHaveCount(0, { timeout: 15_000 });
  const phone = await page.evaluate((query) => matchMedia(query).matches, PHONE);
  const seen = new Map<string, number>();
  const take = async (when: number) => {
    for (const box of await boxes(page)) if (!seen.has(`${when}: ${box.key}`)) seen.set(`${when}: ${box.key}`, box.size);
  };
  await take(0);
  for (const [n, step] of steps.entries()) {
    await step(page);
    await take(n + 1);
  }
  await context.close();
  return { phone, seen, problems };
}

test.describe('on a touch phone, no box is under 16px', () => {
  test.skip(({ browserName }) => browserName === 'firefox', 'Firefox has no touch phone to be (isMobile): WebKit is an iPhone’s engine, Chromium an Android phone’s');
  for (const screen of SCREENS) {
    test(`${screen.name}: each box 16px at least, a larger one its own size`, async ({ browser, browserName, baseURL }) => {
      // WebKit as the iPhone the owner tapped; Chromium as a mid-range Android phone (perf-phone's).
      const touch: BrowserContextOptions =
        browserName === 'webkit' ? devices['iPhone 14'] : { ...devices['Desktop Chrome'], viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true };
      // The same screen with a mouse: the same size, the desktop's browser.
      const mouse: BrowserContextOptions = { ...(browserName === 'webkit' ? devices['Desktop Safari'] : devices['Desktop Chrome']), viewport: touch.viewport, deviceScaleFactor: touch.deviceScaleFactor };
      const [onPhone, withMouse] = [await read(browser, { ...touch, baseURL }, screen.at, screen.steps), await read(browser, { ...mouse, baseURL }, screen.at, screen.steps)];
      // A gate that tests nothing passes too: the phone is one by the stylesheet's own query, the mouse's screen is not.
      expect(onPhone.phone, `${PHONE} holds on the touch phone`).toBe(true);
      expect(withMouse.phone, `${PHONE} does not hold with a mouse`).toBe(false);
      expect(onPhone.seen.size, 'boxes were read').toBeGreaterThan(0);
      const wrong: string[] = [];
      for (const [key, size] of onPhone.seen) {
        const own = withMouse.seen.get(key);
        if (size < 16) wrong.push(`${key}: ${size}px on the phone`);
        else if (own !== undefined && Math.abs(size - Math.max(16, own)) > 0.01) wrong.push(`${key}: ${size}px on the phone, ${own}px with a mouse (it should be ${Math.max(16, own)}px)`);
      }
      expect(wrong).toEqual([]);
      expect([...onPhone.problems, ...withMouse.problems]).toEqual([]);
    });
  }
});

test.describe('on a desktop, the boxes keep their own size', () => {
  for (const screen of SCREENS) {
    test(`${screen.name}: as before, a box of 14px among them`, async ({ page }) => {
      await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
      await page.goto(screen.at);
      await expect(page.locator('.fd-form').first()).toBeVisible({ timeout: 15_000 });
      await expect(page.locator('#app .fd-loader, #app .fd-skeleton')).toHaveCount(0, { timeout: 15_000 });
      expect(await page.evaluate((query) => matchMedia(query).matches, PHONE), `${PHONE} does not hold on a desktop`).toBe(false);
      const sizes = await boxes(page);
      // The skins' 14px, as 0.37.0 drew every one of these screens: never the phone's 16px.
      expect(sizes.map((box) => box.size), 'a box at the skin’s 14px').toContain(14);
      // And every box as it is with no rule for a touch phone at all: each one's taken out of the page's sheets.
      await page.evaluate(() => {
        const takeOut = (list: CSSRuleList, from: CSSStyleSheet | CSSGroupingRule) => {
          for (let i = list.length - 1; i >= 0; i--) {
            const rule = list[i];
            if (rule instanceof CSSMediaRule && /pointer:\s*coarse/.test(rule.conditionText)) from.deleteRule(i);
            else if (rule instanceof CSSGroupingRule) takeOut(rule.cssRules, rule);
          }
        };
        // A sheet of another origin cannot be read, and holds none of Fieldia's.
        for (const sheet of document.styleSheets) if (!sheet.href || new URL(sheet.href).origin === location.origin) takeOut(sheet.cssRules, sheet);
      });
      expect(await boxes(page)).toEqual(sizes);
    });
  }
});
