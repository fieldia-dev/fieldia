import { KINDS_CSS } from './styles-kinds';
import { CHOICES_CSS } from './styles-choices';
import { INPUTS_CSS } from './styles-inputs';
import { PARTS_CSS } from './styles-parts';
import { SHEET_CSS } from './styles-sheet';
import { BUSINESS_CSS } from './styles-business';
import { LOCK_CSS } from './styles-lock';
import { PICKER_CSS } from './styles-picker';
import { HEAD_CSS } from './styles-head';
import { TEXT_CSS } from './styles-text';
import { BROKEN_CSS } from './broken-styles';
import { PRINT_CSS } from './styles-print';
import { LOADING_CSS } from './styles-loading';

/**
 * Fieldia's stylesheet: two skins and the layout chrome, all scoped to the
 * form's own root (`.fd-form[data-fd-skin=…]`), so two forms on one page can
 * wear different skins and the host page's own controls are never touched.
 *
 * underline — the Flectra and Odoo style: flat inputs on a single line, labels
 *             beside the field, navy accents.
 * outlined  — the Ant Design style: boxed inputs with rounded corners, labels
 *             above the field, a blue focus glow.
 * quiet     — the outlined skin's page, each value plain words until pointed
 *             at or entered, as Azure DevOps draws a work item (styles-quiet.ts,
 *             a part loaded the first time a page wears it).
 *
 * Written with logical properties (inline/block, start/end), so a right-to-left
 * form mirrors without a second stylesheet.
 */
import { LAYOUT_CSS } from './layout-styles';
import { LOOK_TOKENS_CSS } from './look-styles';
import { fieldiaStyle } from './style-nonce';

/**
 * The widths of a form at which its groups take their medium and their narrow
 * columns: up to 760px and up to 520px of the form's own width, as the
 * stylesheet's @container rules say (a spec holds the two together). What
 * shows a form at a width — the designer's canvas — asks these.
 */
export const FORM_WIDTHS = { medium: 760, narrow: 520 } as const;

/** The skins and the parts' chrome. One literal, so the script bundle can minify it as CSS. */
const SKINS_CSS = /* css */ `
/* Fieldia's tokens (its colours, sizes and fonts) live in a cascade layer: a host's own rule, of any weight, sets
   them over Fieldia's, whole. The skins, themes, page looks and schemes keep their order inside it.
   .fd-theme carries the same tokens for things outside a form, such as a dialog over the page. One inside a form
   with no skin of its own (the conversation beside a record) wears the form's skin and scheme instead. */
@layer fieldia-tokens {
.fd-form, .fd-theme:is([data-fd-skin], :not(.fd-form *)) {
  --fd-font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans Arabic", sans-serif;
  --fd-text: #212529;
  --fd-muted: #636976;
  --fd-page: #f2f3f5;
  --fd-surface: #ffffff;
  --fd-border: #cfd4da;
  --fd-border-strong: #9aa3ad;
  --fd-accent: #002855;
  --fd-accent-text: #ffffff;
  --fd-accent-soft: #e6ebf2;
  --fd-focus: #002855;
  --fd-focus-ring: none;
  --fd-error: #c62828;
  --fd-error-soft: #fdecea;
  --fd-success: #2e7d32;
  --fd-success-soft: #e8f5e9;
  --fd-warning: #8a5300;
  --fd-warning-soft: #fff4e0;
  --fd-info: #0b5cad;
  --fd-info-soft: #e7f0fb;
  --fd-radius: 0px;
  --fd-control-radius: 0px;
  --fd-pad-y: 3px;
  --fd-pad-x: 4px;
  --fd-input-border: 0 0 1px 0;
  --fd-label-weight: 600;
  --fd-gap-x: 32px;
  --fd-gap-y: 14px;
}
/* Ant Design's blue and red, a shade darker: words in them read at 4.5:1 (WCAG AA) on white, the page and their soft shades.
   The quiet skin is drawn on the outlined one's page. */
:is(.fd-form, .fd-theme):is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) {
  --fd-text: rgba(0, 0, 0, 0.88);
  --fd-muted: rgba(0, 0, 0, 0.55);
  --fd-page: #f5f5f5;
  --fd-border: #d9d9d9;
  --fd-border-strong: #bfbfbf;
  --fd-accent: #1365d9;
  --fd-accent-soft: #e6f4ff;
  --fd-focus: #1365d9;
  --fd-focus-ring: 0 0 0 2px rgba(5, 145, 255, 0.12);
  --fd-error: #c63c3d;
  --fd-error-soft: #fff2f0;
  --fd-radius: 8px;
  --fd-control-radius: 6px;
  --fd-pad-y: 4px;
  --fd-pad-x: 11px;
  --fd-input-border: 1px;
  --fd-label-weight: 400;
  --fd-gap-x: 24px;
  --fd-gap-y: 18px;
}
/* Its values read as words, set in from their labels by no more than a light box needs. */
:is(.fd-form, .fd-theme)[data-fd-skin="quiet"] { --fd-pad-x: 8px; }
}
.fd-form, .fd-theme:is([data-fd-skin], :not(.fd-form *)) {
  container-type: inline-size;
  font-family: var(--fd-font);
  font-size: 14px;
  line-height: 1.45;
  color: var(--fd-text);
  -webkit-text-size-adjust: 100%;
}
.fd-form *, .fd-form *::before, .fd-form *::after { box-sizing: border-box; }
.fd-form [hidden] { display: none !important; }

/* ---- page frame ---------------------------------------------------------- */
.fd-page-head { display: grid; gap: 4px; margin-block-end: 20px; }
.fd-page-title { font-size: 22px; font-weight: 650; margin: 0; line-height: 1.25; }
.fd-page-description { color: var(--fd-muted); margin: 0; }

/* ---- how wide a page goes, and Save above its sections ----------------------- */
.fd-form[data-max-width="narrow"] { --fd-page-max: 640px; }
.fd-form[data-max-width="medium"] { --fd-page-max: 900px; }
.fd-form[data-max-width="wide"] { --fd-page-max: 1180px; }
.fd-form[data-max-width="full"] { --fd-page-max: none; }
.fd-form[data-max-width] > .fd-content:not(:has(> .fd-sheet-page)) { max-width: var(--fd-page-max); margin-inline: auto; }
.fd-actions.fd-actions-top { margin-block-start: 0; padding-block-end: 14px; margin-block-end: 18px; border-block-end: 1px solid var(--fd-border); }

/* ---- icons: drawn with lines in the colour of the words beside them ------------ */
.fd-icon { width: 1.15em; height: 1.15em; flex: none; vertical-align: -0.2em; }
.fd-section-title .fd-icon, .fd-tab .fd-icon, .fd-button .fd-icon, .fd-step-title .fd-icon { margin-inline-end: 0.4em; }
.fd-section-title .fd-icon { color: var(--fd-muted); }

/* ---- fields ---------------------------------------------------------------- */
/* A grid of parts. --fd-cols is how many columns it has at the width it has now: the
   rules for narrower widths change only that, and each part spans its --fd-span of them, never more. */
.fd-grid {
  --fd-cols: var(--fd-columns, 1);
  /* A group that spans columns does not hand its width down to the parts inside it. */
  --fd-span: 1;
  display: grid;
  grid-template-columns: repeat(var(--fd-cols), minmax(0, 1fr));
  gap: var(--fd-gap-y) var(--fd-gap-x);
  align-items: start;
}
.fd-grid > * { grid-column: span min(var(--fd-span, 1), var(--fd-cols)); }
/* Twelfths keep the page's gap while it takes under half their width, so they line up with the columns
   round them; in a narrow column it shrinks with them instead of pushing past its edge. */
.fd-grid[data-twelfths] { column-gap: min(var(--fd-gap-x), 100% / 24); }
.fd-field { display: grid; gap: 4px; min-width: 0; }
.fd-label { font-weight: var(--fd-label-weight); color: var(--fd-text); }
/* The ✓ of a field filled in right, by its label. */
.fd-valid-mark { color: var(--fd-success); width: 1em; height: 1em; margin-inline-start: 6px; vertical-align: -0.15em; stroke-width: 2.4; }
/*
 * No space between the star and the label's last word, its gap a margin: a line never breaks before it. Drawn, never
 * said: its alternative text is none ("*" / ""), so the field is named by its label's words in every look ("Full name",
 * required: aria-required says it), never "*Full name" or "Full name*"; a browser that cannot read that has the star alone.
 */
.fd-field.fd-required > .fd-label::after { content: "*"; content: "*" / ""; margin-inline-start: 0.25em; color: var(--fd-error); }
.fd-form:is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) .fd-field.fd-required > .fd-label::after { content: none; }
.fd-form:is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) .fd-field.fd-required > .fd-label::before { content: "*"; content: "*" / ""; margin-inline-end: 0.25em; color: var(--fd-error); }
.fd-help { color: var(--fd-muted); font-size: 12.5px; }
/* A field's help behind a (?) by its label: a bubble on hover, focus or a tap. */
.fd-help-tip-wrap { position: relative; display: inline-flex; vertical-align: 0.05em; margin-inline-start: 6px; }
/* In a label it stands just after the last word, out of the line's flow: a browser may always break a line
   before a box such as the (?), no-break space or not, and it would wrap onto a line of its own.
   The label keeps room for it at its end, and a required star moves past it. */
.fd-label > .fd-help-tip-wrap { position: absolute; margin-block-start: 0.15em; }
.fd-label:has(> .fd-help-tip-wrap) { padding-inline-end: 22px; }
.fd-field.fd-required > .fd-label:has(> .fd-help-tip-wrap)::after { padding-inline-start: 22px; }
.fd-form:not([data-fd-skin="outlined"], [data-fd-skin="quiet"]) .fd-field.fd-required > .fd-label:has(> .fd-help-tip-wrap) { padding-inline-end: 0; }
.fd-help-tip { all: unset; box-sizing: border-box; display: inline-grid; place-items: center; width: 16px; height: 16px; border: 1px solid var(--fd-border); border-radius: 50%; color: var(--fd-muted); font-size: 11px; font-weight: 600; line-height: 1; cursor: help; }
.fd-help-tip:hover, .fd-help-tip[aria-expanded="true"] { color: var(--fd-accent); border-color: var(--fd-accent); }
.fd-help-tip:focus-visible { outline: 2px solid var(--fd-focus); outline-offset: 2px; }
.fd-help-bubble { position: absolute; inset-block-start: calc(100% + 6px); inset-inline-start: -8px; z-index: 30; width: max-content; max-width: min(280px, calc(100vw - 16px)); padding: 6px 9px; border-radius: 6px; background: var(--fd-text); color: var(--fd-surface); font-size: 12.5px; font-weight: 400; line-height: 1.4; white-space: normal; box-shadow: 0 6px 18px rgb(0 0 0 / 0.18); }
/*
 * A page's words run the way they are written — a sentence left in English on
 * an Arabic page keeps its full stop at its end — and line up with the form.
 * Titles with an icon keep their words apart instead, in a <bdi>. So does
 * every value a person typed, wherever it is shown — its box here; a table's
 * cell and card, a list's cell (<bdi>), a read view, paper (dir="auto") in
 * their own sheets: one rule.
 */
.fd-page-title, .fd-page-description, .fd-section-description, .fd-label, .fd-help, .fd-text-heading, .fd-text-paragraph, .fd-text-note, .fd-choice > span,
.fd-field:is([data-type="char"], [data-type="text"]) :is(input, textarea).fd-input {
  unicode-bidi: plaintext; text-align: match-parent; text-align: -webkit-match-parent;
}
/* A box's placeholder too ("Search…" left in English on a page right to left reads "Search…", never "…Search"), while
   it shows: Firefox reads it from the box (:placeholder-shown), the others from the placeholder itself. */
/* Its side the box's own wherever a sheet sets one (an amount's end): this rule weighs nothing. */
:where(.fd-form) :where(input, textarea):placeholder-shown, :where(.fd-form) :where(input, textarea)::placeholder { unicode-bidi: plaintext; text-align: match-parent; text-align: -webkit-match-parent; }
.fd-error { color: var(--fd-error); font-size: 12.5px; }
.fd-warning {
  color: var(--fd-warning); background: var(--fd-warning-soft); font-size: 12.5px;
  padding: 3px 8px; border-radius: var(--fd-control-radius); justify-self: start;
}
/* A keystroke or a paste a box refused, said right under it until the next one it takes (input-rules.ts): the
   warning's colours, never the error's — nothing is wrong yet, the character simply did not land. And a field whose
   own box's part could not come, drawn plainly and saying so under it (the viewer's partNote), its Retry beside. */
.fd-refusal-hint, .fd-part-unloaded {
  color: var(--fd-warning); background: var(--fd-warning-soft); font-size: 12.5px; line-height: 1.4;
  padding: 3px 8px; border-radius: var(--fd-control-radius); justify-self: start; width: fit-content; max-width: 100%;
  box-sizing: border-box; margin-block-start: 4px; text-align: start;
}
.fd-field > .fd-refusal-hint { margin-block-start: 0; }
/* In a table's cell or a grid's editor it floats just under the box, over the line below, never making the row taller. */
:is(.fd-lines-table td, .fd-grid-editor) .fd-refusal-hint { position: absolute; inset-block-start: calc(100% + 2px); inset-inline-start: 0; z-index: 6; margin: 0; width: max-content; max-width: 320px; flex: none; box-shadow: 0 2px 8px rgb(0 0 0 / 0.14); }
:is(.fd-lines-table td, .fd-grid-editor) .fd-refusal-hint[data-above] { inset-block-start: auto; inset-block-end: calc(100% + 2px); }
/* The cell is placed for its hint from the moment its box is entered, never as the hint comes: a cell whose position
   changes mid-edit is built again by Firefox, and its box loses the key being refused and all it held ("1x5" empty). */
.fd-lines-table td:is(:focus-within, :has(.fd-refusal-hint:not([hidden]))), .fd-grid-editor { position: relative; }
.ag-cell-inline-editing:has(.fd-refusal-hint:not([hidden])), .ag-row:has(.fd-refusal-hint:not([hidden])) { overflow: visible; z-index: 6; }


/* underline: label beside the value, the way a Flectra sheet reads. A field whose page or group
   says where its label goes (data-labels) is laid out by those rules instead, in either skin. */
.fd-form[data-fd-skin="underline"] .fd-field:where(:not([data-labels])) {
  /* One label width for every field, so a field spanning two columns lines up with its neighbours. */
  grid-template-columns: var(--fd-label-width, 11em) minmax(0, 1fr);
  column-gap: 12px;
}
/* The label at its value's top, its words level with a one-line box's, as labels set beside by a page sit: never
   by the value's baseline, which a box of several lines (a code box, rich text, files) puts at its foot. */
.fd-form[data-fd-skin="underline"] .fd-field:where(:not([data-labels])) > .fd-label {
  grid-column: 1; align-self: start; padding-block-start: max(0px, calc((var(--fd-control-height, 30px) - 1.45em) / 2));
}
/* A table of lines needs the full width: its label sits above it. */
.fd-form[data-fd-skin="underline"] .fd-field[data-type="one2many"] { grid-template-columns: minmax(0, 1fr); }
.fd-form[data-fd-skin="underline"] .fd-field[data-type="one2many"] > * { grid-column: 1 !important; }
.fd-form[data-fd-skin="underline"] .fd-field:where(:not([data-labels])) > :not(.fd-label) { grid-column: 2; }
/* A row of twelfths led by a field with its label beside — the skin's (data-row="skin") or the page's
   ("beside") — Flectra's o_row: that label sits with the labels round it, the parts share the values' room. */
.fd-form[data-fd-skin="underline"] .fd-section[data-row="skin"] { --fd-row-label: var(--fd-label-width, 11em); --fd-row-gap: 12px; --fd-row-place: absolute; --fd-row-drop: max(0px, calc((var(--fd-control-height, 30px) - 1.45em) / 2)); }
.fd-form .fd-section[data-row="beside"] { --fd-row-label: var(--fd-label-width, 140px); --fd-row-gap: 14px; --fd-row-place: absolute; --fd-row-drop: max(0px, calc((var(--fd-control-height, 30px) - 1.45em) / 2)); }
.fd-form .fd-section[data-row] { padding-inline-start: calc(var(--fd-row-label, 0px) + var(--fd-row-gap, 0px)); }
.fd-form .fd-section[data-row] > .fd-grid > .fd-field:first-child { grid-template-columns: minmax(0, 1fr); position: relative; }
.fd-form .fd-section[data-row] > .fd-grid > .fd-field:first-child > :not(.fd-label) { grid-column: 1; }
.fd-form .fd-section[data-row] > .fd-grid > .fd-field:first-child > .fd-label {
  /* Out of the field's own box, back over the row's room for it — where the row has one. */
  position: var(--fd-row-place, static); inset-inline-start: calc(-1 * (var(--fd-row-label, 0px) + var(--fd-row-gap, 0px))); inset-block-start: 0;
  width: var(--fd-row-label, auto); padding-block-start: var(--fd-row-drop, 0px);
}
/* A label beside every value needs room twice over: the underline skin stacks its columns sooner. */
@container (max-width: 760px) {
  .fd-form[data-fd-skin="underline"] .fd-grid { --fd-cols: 1; }
  /* A section that says how many columns it keeps here keeps them, in either skin. */
  .fd-form .fd-grid[data-columns-medium] { --fd-cols: var(--fd-columns-medium); }
  /* Kept side by side here, the underline skin's fields have no room for a label beside: it goes above. */
  .fd-form[data-fd-skin="underline"] .fd-grid[data-columns-medium]:not([data-columns-medium="1"]) .fd-field:where(:not([data-labels])) { grid-template-columns: minmax(0, 1fr); }
  .fd-form[data-fd-skin="underline"] .fd-grid[data-columns-medium]:not([data-columns-medium="1"]) .fd-field:where(:not([data-labels])) > * { grid-column: 1 !important; }
}
@container (max-width: 520px) {
  .fd-grid { --fd-cols: 1; }
  /* Labels go above here: a row's first one too, the parts stacked under it. */
  .fd-form .fd-section.fd-section[data-row] { --fd-row-label: auto; --fd-row-gap: 0px; --fd-row-place: static; --fd-row-drop: 0px; }
  .fd-form .fd-section[data-row] { padding-inline-start: 0; }
  .fd-form[data-fd-skin="underline"] .fd-field:where(:not([data-labels])) { grid-template-columns: minmax(0, 1fr); }
  .fd-form[data-fd-skin="underline"] .fd-field:where(:not([data-labels])) > * { grid-column: 1 !important; }
  /* The narrow count, or one column when only the medium one was given. */
  .fd-form .fd-grid[data-columns-medium], .fd-form .fd-grid[data-columns-narrow] { --fd-cols: var(--fd-columns-narrow, 1); }
}

/* ---- inputs ---------------------------------------------------------------- */
.fd-input {
  width: 100%;
  min-width: 0;
  font: inherit;
  color: inherit;
  background: var(--fd-surface);
  border: solid var(--fd-border);
  border-width: var(--fd-input-border);
  border-radius: var(--fd-control-radius);
  padding: var(--fd-pad-y) var(--fd-pad-x);
  min-height: var(--fd-control-height, 30px);
  /* A value longer than its box ends in "…", not cut mid-letter (the whole of it shows on hover). */
  text-overflow: ellipsis;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.fd-input::placeholder { color: var(--fd-muted); opacity: 0.8; }
.fd-input:hover { border-color: var(--fd-border-strong); }
.fd-input:focus { outline: none; border-color: var(--fd-focus); box-shadow: var(--fd-focus-ring); }
.fd-form[data-fd-skin="underline"] .fd-input { background: transparent; }
.fd-form[data-fd-skin="underline"] .fd-input:focus { box-shadow: 0 1px 0 0 var(--fd-focus); }
.fd-form[data-fd-skin="underline"] .fd-field.fd-required:not([data-quiet]) .fd-input { border-color: var(--fd-accent); }
.fd-input[readonly] { background: transparent; border-color: transparent; padding-inline: 0; }
.fd-form:is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) .fd-input[readonly] { background: color-mix(in srgb, var(--fd-text) 5%, var(--fd-surface)); border-color: var(--fd-border); padding-inline: var(--fd-pad-x); color: var(--fd-muted); }
/* A whole form locked reads as a record: plain values in either skin, no boxes, and no prompts to type. */
.fd-form[data-readonly] .fd-input[readonly] { background: transparent; border-color: transparent; padding-inline: 0; color: var(--fd-text); }
.fd-form[data-readonly] .fd-input::placeholder { color: transparent; }
/* Nothing to read in a read-only box draws nothing, in either skin: no prompt to type, and no date's dd.mm.yyyy or its calendar. */
.fd-input[readonly]::placeholder, .fd-form .fd-input.fd-blank[readonly] { color: transparent; }
.fd-blank[readonly]::-webkit-calendar-picker-indicator { display: none; }
.fd-form[data-readonly] select.fd-input:disabled { appearance: none; background: transparent; border-color: transparent; padding-inline: 0; color: var(--fd-text); opacity: 1; }
.fd-input[aria-invalid="true"] { border-color: var(--fd-error); }
.fd-form:is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) .fd-input[aria-invalid="true"]:focus { box-shadow: 0 0 0 2px rgba(255, 38, 5, 0.06); }
.fd-textarea { resize: vertical; min-height: 64px; }
/* On a touch phone, the words in every box a person types or picks in are 16px at least: iOS Safari zooms the page in
   when a box under 16px takes the focus, and leaves it zoomed, wider than the screen (0.37's survey on an iPhone). A
   phone is a device whose pointer is a finger, coarse and unable to hover (a tablet held in the hand too); a desktop,
   and a laptop whose touchscreen is not its pointer, keep their sizes. One rule for every box Fieldia draws — input,
   textarea, select and an editable text, in a form, a list, a dialog, a sheet or a part — that weighs nothing and
   insists: it is over each box's own size whatever rule set it (a table's 13.5px, a look's size, a filter's), and a
   host's own rule that insists is over it. A box made larger than the words round it says its size again in
   --fd-box-font-size, which it keeps (a title's 24px); one of 16px or over in a box of the same size needs nothing.
   --fd-touch-font-size: 0px keeps each box at the size of the words round it. */
@media (hover: none) and (pointer: coarse) {
  :where(.fd-form, .fd-theme) :where(input:not([type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"]), textarea, select, [contenteditable]:not([contenteditable="false"])) {
    font-size: max(var(--fd-touch-font-size, 16px), var(--fd-box-font-size, 1em)) !important;
  }
}
/* One line that wraps (a record's title): as tall as its words, never a grip to resize, read from its start; its words
   whole, a word broken only when it is longer than the line (a web address, a German compound), at the line's end or
   at a soft hyphen the words carry. Never hyphenated by the browser: "auto" broke words that fit the next line whole,
   as Firefox does ("re-leasing"), and no rule hyphenates only a word too long for any line. */
.fd-line-wraps { display: block; resize: none; overflow: hidden; white-space: pre-wrap; overflow-wrap: break-word; hyphens: manual; line-height: 1.25; }
/* On a phone, a record's name a size smaller, so a long word fits a line beside its photo. */
@container (max-width: 520px) { .fd-form .fd-title .fd-field .fd-line-wraps { font-size: 20px; --fd-box-font-size: 20px; } }
.fd-select { appearance: auto; }
.fd-number { display: flex; align-items: baseline; gap: 6px; }
.fd-number-input { font-variant-numeric: tabular-nums; }
.fd-currency { color: var(--fd-muted); font-size: 12.5px; font-weight: 600; }
/* With the currency after it, the amount ends right beside it. */
.fd-currency-after > .fd-number-input { text-align: end; }
/* Right to left, a number is read as a number — "-5" and "12 34" as typed, never "5-" or "34 12" — while it is edited (it
   carries no direction mark then) and when text that does not read is left in it: its words run left to right, where
   they stood. Its side is said outright, as a paragraph of its own takes start and end from its words. */
.fd-number-input:dir(rtl) { unicode-bidi: plaintext; text-align: right; }
:is(.fd-currency-after > .fd-number-input, .fd-lines-table td:is([data-fit="integer"], [data-fit="float"], [data-fit="monetary"]) input, .fd-tax-totals .fd-input, .fd-grid-editor:is([data-type="integer"], [data-type="float"], [data-type="monetary"]) input):dir(rtl) { text-align: left; }
/* A picked currency is a small box of its own beside the amount. */
.fd-currency-picked { align-items: center; }
.fd-currency-picked > :not(.fd-number-input) { flex: 0 0 104px; min-width: 0; }
.fd-currency-picked > .fd-number-input { flex: 1 1 auto; min-width: 0; }
.fd-pending { color: var(--fd-muted); font-style: italic; }
.fd-pending:empty::before { content: "—"; }

/* ---- a radio and a tick box, Fieldia's own --------------------------------------------------------------------
   Every one in a form or in Fieldia's own box over the page — a field's tick box, a group's options and its "Other", a
   matrix's, a table's tick cells, a list's rows, a dialog's, the designers' settings — drawn the same way in every skin
   and theme over the browser's own input, which stays (a form posts it, the keys and a screen reader work it): 18px,
   its edge in the muted colour; chosen, filled in the accent with a tick or a dot in the accent's own words' colour, a
   dash for some; pressed anywhere in 24px round it (WCAG 2.5.8); ringed in the accent when the keys reach it; filled
   grey when it cannot be changed. A switch draws its own (below); a theme reshapes them by its tokens, and a host by
   the same: --fd-tick-size (the box; its tick, dot and dash keep their shape at any size, its press target 24px at
   least), --fd-tick-line (its edge's width), --fd-tick-edge (its edge's colour) and --fd-tick-radius (a tick box's
   corners; a radio stays round). With no colours of its own (Windows High Contrast) it is the browser's again, which the
   system draws in its colours; on paper, ink: a page printed without its backgrounds still shows the one chosen. */
/* Its tick, its dot and its dash drawn with lines alone (ink on paper), in proportion to its box (--fd-t: at 18px a tick
   6 by 11 and 2 wide, a dot 8, a dash 10), whole inside a box of any size; its press target round it, 24px at least. */
:where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch)) {
  --fd-t: var(--fd-tick-size, 18px); --fd-tw: max(1.5px, var(--fd-t) / 9);
  appearance: none; position: relative; display: inline-grid; place-content: center; flex: none;
  width: var(--fd-t); height: var(--fd-t); margin: 0; padding: 0; vertical-align: calc(5px - var(--fd-t) / 2);
  border: var(--fd-tick-line, 1.5px) solid var(--fd-tick-edge, var(--fd-muted)); border-radius: var(--fd-tick-radius, clamp(2px, var(--fd-control-radius), 4px));
  background: var(--fd-surface); color: var(--fd-accent-text); cursor: pointer; transition: background-color 0.12s ease, border-color 0.12s ease;
}
:where(.fd-form, .fd-theme) input:where([type="radio"]):not(:where(.fd-switch)) { border-radius: 50%; }
:where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch))::before {
  content: ""; box-sizing: border-box; width: calc(var(--fd-t) / 3); height: calc(var(--fd-t) * 11 / 18); margin-block-start: calc(var(--fd-t) / -9);
  border: solid currentColor; border-width: 0 var(--fd-tw) var(--fd-tw) 0; transform: rotate(45deg); visibility: hidden;
}
:where(.fd-form, .fd-theme) input:where([type="radio"]):not(:where(.fd-switch))::before { width: calc(var(--fd-t) * 4 / 9); height: calc(var(--fd-t) * 4 / 9); margin: 0; border-width: calc(var(--fd-t) * 2 / 9); border-radius: 50%; transform: none; }
:where(.fd-form, .fd-theme) input:where([type="checkbox"]:indeterminate):not(:where(.fd-switch))::before { width: calc(var(--fd-t) * 5 / 9); height: 0; margin: 0; border-width: 0 0 var(--fd-tw); transform: none; }
:where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch))::after {
  content: ""; position: absolute; inset: min(-5px, (var(--fd-t) - 2 * var(--fd-tick-line, 1.5px) - 24px) / 2);
}
:where(.fd-form, .fd-theme) input:where([type="checkbox"]:indeterminate, :checked):not(:where(.fd-switch)) { border-color: var(--fd-accent); background: var(--fd-accent); }
:where(.fd-form, .fd-theme) input:where([type="checkbox"]:indeterminate, :checked):not(:where(.fd-switch))::before { visibility: visible; }
@media (hover: hover) { :where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch, :disabled, :checked, :indeterminate)):where(:hover) { border-color: var(--fd-accent); } }
:where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch)):where(:focus-visible) { outline: 2px solid var(--fd-accent); outline-offset: 2px; }
:where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch)):where(:disabled) {
  cursor: default; border-color: color-mix(in srgb, var(--fd-muted) 45%, var(--fd-surface)); background: color-mix(in srgb, var(--fd-text) 7%, var(--fd-surface));
}
:where(.fd-form, .fd-theme) input:where([type="checkbox"]:indeterminate, :checked):not(:where(.fd-switch)):where(:disabled) {
  border-color: transparent; background: color-mix(in srgb, var(--fd-muted) 70%, var(--fd-surface)); color: var(--fd-surface);
}
@media (forced-colors: active) {
  :where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch)) { appearance: auto; }
  :where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch))::before { content: none; }
}
@media print {
  :where(.fd-form, .fd-theme) input:where([type="checkbox"], [type="radio"]):not(:where(.fd-switch)) { border-color: var(--fd-text) !important; background: none !important; color: var(--fd-text) !important; }
}
.fd-switch {
  appearance: none; width: 34px; height: 20px; margin: 0; border-radius: 999px; position: relative;
  background: var(--fd-border-strong); cursor: pointer; transition: background 0.2s ease;
}
.fd-switch::after {
  content: ""; position: absolute; inset-block-start: 2px; inset-inline-start: 2px; width: 16px; height: 16px;
  border-radius: 50%; background: #fff; transition: transform 0.2s ease; box-shadow: 0 1px 2px rgba(0,0,0,0.25);
}
.fd-switch:checked { background: var(--fd-accent); }
.fd-switch:checked::after { transform: translateX(14px); }
[dir="rtl"] .fd-switch:checked::after { transform: translateX(-14px); }
.fd-choices { display: flex; flex-wrap: wrap; gap: 6px 18px; }
.fd-choice { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
/* An option's icon or colour's dot before its words, its second line under them (option-look.ts), and in a list's row
   that says more than its words, its own words at its end. */
:is(.fd-option-icon, .fd-option-dot) { flex: none; display: inline-grid; place-items: center; width: 16px; height: 16px; color: var(--fd-option-color, var(--fd-muted)); }
.fd-option-icon svg { width: 100%; height: 100%; }
.fd-option-dot::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: var(--fd-option-color); }
.fd-option-rich { display: flex; align-items: center; gap: 8px; }
:is(.fd-choice-text, .fd-option-text) { display: inline-flex; flex-direction: column; flex: 1 1 auto; min-width: 0; }
:is(.fd-option-caption, .fd-option-aside) { font-size: 12.5px; line-height: 1.35; color: var(--fd-muted); }
.fd-option-aside { margin-inline-start: auto; white-space: nowrap; }

/* An option's places left beside its words ("3 left"), and one whose places are all taken ("Full"): shown, never hidden. */
.fd-seats { font-size: 0.85em; color: var(--fd-muted); white-space: nowrap; }
.fd-seats[data-full] { color: var(--fd-error); font-weight: 600; }
.fd-image-card-words .fd-seats { display: block; }
.fd-option > .fd-seats { margin-inline-start: 6px; }
/* "Other:", with a box for an answer of one's own, a choice like the others. */
.fd-choice-other { cursor: default; flex: 1 1 260px; max-width: 420px; min-width: 0; }
.fd-choice-other-pick { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; flex: none; }
.fd-choice-other .fd-other-input { flex: 1; min-width: 6em; width: auto; min-height: 30px; padding-block: 2px; }
/* A scale's ends in words, under its first and last points. */
.fd-scale-box { display: inline-grid; gap: 4px; max-width: 100%; }
.fd-scale-ends { display: flex; justify-content: space-between; gap: 16px; font-size: 12.5px; color: var(--fd-muted); }
/* "Clear selection", at the question's end, once a single choice that need not be answered has one; never in a table's cell. */
.fd-choices-box { display: grid; gap: 6px; min-width: 0; }
.fd-choice-clear {
  justify-self: end; font: inherit; font-size: 13px; color: var(--fd-muted); background: none; border: 0;
  padding: 2px 4px; border-radius: 4px; cursor: pointer;
}
.fd-choice-clear:hover { color: var(--fd-text); text-decoration: underline; text-underline-offset: 3px; }
.fd-lines-table .fd-choice-clear, .fd-grid-editor .fd-choice-clear { display: none; }
.fd-points { display: flex; flex-wrap: wrap; gap: 6px; }
.fd-points button {
  font: inherit; cursor: pointer; border: 1px solid var(--fd-border); background: var(--fd-surface);
  color: var(--fd-text); border-radius: var(--fd-control-radius); min-width: 34px; height: 34px; padding: 0 8px;
}
.fd-points button.fd-on { background: var(--fd-accent); color: var(--fd-accent-text); border-color: var(--fd-accent); }
/* Stars spaced by their own padding: five fit a column a third of a form's width (0.35.1: the fifth wrapped there). */
.fd-points.fd-rating { gap: 2px; }
.fd-rating button { border: none; background: none; font-size: 24px; color: var(--fd-border-strong); padding: 0 2px; min-width: 0; }
.fd-rating button.fd-on { background: none; color: #f5a623; }
.fd-points button:disabled, .fd-choice input:disabled { cursor: default; }
.fd-form :focus-visible { outline: 2px solid var(--fd-focus); outline-offset: 2px; }
.fd-form .fd-input:focus-visible { outline: none; }

/* ---- pickers: many2one, many2many, reference ------------------------------ */
.fd-combo { position: relative; display: flex; align-items: center; min-width: 0; }
.fd-combo-input { padding-inline-end: 30px; }
/* Its buttons are 24px each way at least: a target a finger or a shaking hand can hit (WCAG 2.5.8). */
.fd-combo-clear {
  position: absolute; inset-inline-end: 3px; border: none; background: none; cursor: pointer; color: var(--fd-muted);
  font-size: 16px; line-height: 1; padding: 0 4px; border-radius: 4px; min-width: 24px; min-height: 24px; display: inline-grid; place-items: center;
}
.fd-combo-clear:hover { color: var(--fd-text); background: var(--fd-page); }
/* A link that can be opened has its open button beside the clear button. */
.fd-combo:has(> .fd-combo-open:not([hidden])) .fd-combo-input { padding-inline-end: 56px; }
/* Read-only, its clear button is gone: its words take the room, and an open button moves to the end. */
.fd-combo:not(.fd-choice-search .fd-combo):has(> .fd-combo-clear[hidden]) .fd-combo-input[readonly] { padding-inline-end: var(--fd-pad-x); }
.fd-combo:not(.fd-choice-search .fd-combo):has(> .fd-combo-clear[hidden]):has(> .fd-combo-open:not([hidden])) .fd-combo-input[readonly] { padding-inline-end: 30px; }
.fd-combo:has(> .fd-combo-input[readonly]) > .fd-combo-clear[hidden] ~ .fd-combo-open { inset-inline-end: 3px; }
.fd-combo-open {
  position: absolute; inset-inline-end: 29px; border: none; background: none; cursor: pointer; color: var(--fd-accent);
  font-size: 14px; line-height: 1; padding: 0 4px; border-radius: 4px; min-width: 24px; min-height: 24px; display: inline-grid; place-items: center;
}
.fd-combo-open:hover { background: var(--fd-page); }
.fd-listbox {
  position: absolute; inset-inline: 0; inset-block-start: calc(100% + 2px); z-index: 20; margin: 0; padding: 4px 0;
  list-style: none; background: var(--fd-surface); border: 1px solid var(--fd-border); border-radius: max(var(--fd-control-radius), 4px);
  box-shadow: 0 8px 24px rgba(15, 20, 25, 0.12); max-height: 240px; overflow-y: auto;
}
.fd-option { padding: 6px 12px; cursor: pointer; }
.fd-option:hover, .fd-option.fd-active { background: var(--fd-accent-soft); }
.fd-option-create { color: var(--fd-accent); border-block-start: 1px solid var(--fd-border); }
.fd-empty { padding: 6px 12px; color: var(--fd-muted); font-style: italic; }
/* A list's line that is no option — its wait, its failure and Retry, nothing found — wraps in the list's width (its box's,
   or its options'), never widening it past its box. */
.fd-listbox > .fd-empty { contain: inline-size; }
.fd-tags { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; min-width: 0; }
.fd-chips { display: contents; list-style: none; margin: 0; padding: 0; }
.fd-chip {
  display: inline-flex; align-items: center; gap: 4px; padding: 1px 4px 1px 10px; border-radius: 999px;
  background: var(--fd-accent-soft); color: var(--fd-text); font-size: 13px; line-height: 22px;
}
button.fd-chip-label { border: none; padding: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
button.fd-chip-label:hover { text-decoration: underline; }
.fd-chip-remove { border: none; background: none; cursor: pointer; color: var(--fd-muted); font-size: 15px; line-height: 1; padding: 0 4px; border-radius: 999px; }
.fd-chip-remove:hover { color: var(--fd-error); }
.fd-tags .fd-combo { flex: 1 1 140px; }
/* A tag typed again: its chip, marked a moment, as the hint under the tags says it is there already. */
.fd-chip.fd-chip-there { box-shadow: 0 0 0 2px var(--fd-warning); }
.fd-reference { display: grid; grid-template-columns: minmax(7em, 34%) minmax(0, 1fr); gap: 8px; }

/* ---- one2many lines ------------------------------------------------------- */
/* What a table of lines shares with a grid's lines and a distribution's table; a table of lines' own rules come with
   it, in the lines part (styles-lines.ts). */
/* The table scrolls sideways inside its own box; the grid around it must not grow to the table's width. */
/* position: relative keeps the cells' hidden labels inside the scroll box; without it they widen the page. */
.fd-lines-scroll { overflow-x: auto; min-width: 0; position: relative; }
.fd-lines-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.fd-lines-table th { text-align: start; font-weight: 600; color: var(--fd-muted); font-size: 12.5px; padding: 6px 8px; border-block-end: 1px solid var(--fd-border); white-space: nowrap; }
.fd-lines-table td { padding: 4px 8px; border-block-end: 1px solid var(--fd-border); vertical-align: top; min-width: 7em; }
.fd-lines-table td.fd-lines-tools, .fd-lines-table th.fd-lines-tools { width: 32px; min-width: 32px; padding-inline: 0; text-align: center; }
.fd-lines-table .fd-input { min-height: 28px; }
/* A head may take two lines rather than widen a column of short values: "Delivery Lead Time" over "45". */
.fd-lines-table thead th:not(.fd-lines-grip, .fd-lines-tools) { white-space: normal; }
.fd-lines-table thead th { vertical-align: bottom; }
.fd-line-delete { border: none; background: none; cursor: pointer; color: var(--fd-muted); font-size: 16px; line-height: 1; padding: 4px 6px; border-radius: 4px; min-width: 24px; min-height: 24px; }
.fd-line-delete:hover { color: var(--fd-error); background: var(--fd-error-soft); }
.fd-lines-table td.fd-lines-tools { white-space: nowrap; }
/* Buttons on a line, as a table and a grid draw them. */
.fd-line-button { padding: 2px 6px; font-size: 12.5px; vertical-align: middle; }
.fd-line-button-icon { padding: 4px; color: var(--fd-muted); }
.fd-line-button-icon:hover { color: var(--fd-accent); }
.fd-line-button svg { width: 15px; height: 15px; display: block; }
.fd-lines-totals td { padding: 8px; font-weight: 600; border-block-start: 1px solid var(--fd-border); font-variant-numeric: tabular-nums; }
.fd-lines-adds { display: flex; flex-wrap: wrap; gap: 4px 16px; justify-self: start; }
.fd-lines-control { display: inline-flex; align-items: center; gap: 6px; }
.fd-lines-control svg, .fd-lines-chosen-button svg { width: 15px; height: 15px; }
/* Lines chosen for the table's buttons: a bar of buttons over the table (a table's and a grid's). */
.fd-lines-chosen { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding: 6px 10px; border-radius: var(--fd-radius); background: var(--fd-accent-soft); }
.fd-lines-chosen[hidden] { display: none; }
.fd-lines-chosen-count { font-weight: 600; font-size: 13px; margin-inline-end: 6px; }
.fd-lines-chosen-button { display: inline-flex; align-items: center; gap: 6px; padding-block: 3px; }
.fd-line-copy { border: none; background: none; cursor: pointer; color: var(--fd-muted); font-size: 15px; line-height: 1; padding: 4px 6px; border-radius: 4px; }
.fd-line-copy:hover { color: var(--fd-accent); background: var(--fd-accent-soft); }
.fd-cell-error { color: var(--fd-error); font-size: 12px; }
.fd-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* A value worked out from a field or a line holding text that does not read: a dash where the value goes, why on pointing at it. */
.fd-value-waits:not([hidden]) { display: block; position: relative; min-height: var(--fd-control-height, 30px); padding: var(--fd-pad-y) var(--fd-pad-x); box-sizing: border-box; color: var(--fd-muted); cursor: help; }
.fd-value-waits-why { margin-inline-start: 8px; font-size: 12.5px; }
.fd-value-waits[data-failed] { cursor: default; }
.fd-value-waits[data-failed] .fd-value-waits-why { color: var(--fd-warning); }

/* ---- rich text, json (files and pictures are the files part's: styles-files.ts) ---- */
/* Asking first, in place, before a file or a table's line goes (askFirst): "Remove report.pdf?  Remove · Keep". */
.fd-file-confirm:not([hidden]) { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
.fd-richtext { min-height: 96px; line-height: 1.5; overflow-wrap: anywhere; }
.fd-richtext-box { display: grid; gap: 0; min-width: 0; }
.fd-richtext-box > .fd-richtext { border-start-start-radius: 0; border-start-end-radius: 0; }
.fd-richtext-bar {
  display: flex; flex-wrap: wrap; align-items: center; gap: 2px; padding: 4px; min-width: 0;
  border: 1px solid var(--fd-border); border-block-end: none; border-start-start-radius: var(--fd-control-radius); border-start-end-radius: var(--fd-control-radius);
  background: var(--fd-page);
}
.fd-richtext-style { font: inherit; font-size: 12.5px; padding: 3px 6px; margin-inline-end: 4px; border: 1px solid var(--fd-border); border-radius: 4px; background: var(--fd-surface); color: var(--fd-text); }
.fd-richtext-tool {
  display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: none; border-radius: 4px;
  background: none; cursor: pointer; color: var(--fd-text); font: inherit; font-size: 14px;
}
.fd-richtext-tool:hover { background: var(--fd-surface); }
.fd-richtext-tool[aria-pressed="true"] { background: var(--fd-accent-soft); color: var(--fd-accent); }
.fd-richtext-tool svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; }
.fd-richtext-tool svg circle { fill: currentColor; stroke: none; }
.fd-link-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding: 6px; border: 1px solid var(--fd-border); border-block-end: none; background: var(--fd-surface); }
.fd-link-row > .fd-input { flex: 1 1 200px; min-width: 0; }
.fd-link-row > .fd-link-problem { flex: 1 0 100%; margin: 0; }
.fd-richtext.fd-blank[contenteditable="true"]::before { content: attr(data-placeholder); position: absolute; color: var(--fd-muted); opacity: 0.8; pointer-events: none; }
.fd-richtext[contenteditable="false"] { background: transparent; border-color: transparent; padding-inline: 0; min-height: 0; }
.fd-richtext p { margin: 0 0 6px; }
/* A formatted text's tables: plain, in the field's own look, as wide as the text, a header row on a light ground, words
   wrapped in their cells, never cut. The text part's editors (styles-editor.ts) and a conversation's messages draw
   theirs alike. */
.fd-richtext table { width: 100%; margin: 0 0 6px; border-collapse: collapse; }
.fd-richtext :is(td, th) { min-width: 2em; padding: 4px 8px; border: 1px solid var(--fd-border-strong); text-align: start; vertical-align: top; }
.fd-richtext th { font-weight: 600; background: color-mix(in srgb, var(--fd-text) 6%, var(--fd-surface)); }
.fd-richtext :is(td, th) > :last-child { margin-block-end: 0; }
textarea.fd-code { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 12.5px; min-height: 96px; }

/* ---- sections, tabs ---------------------------------------------------- */
.fd-sections { display: grid; gap: var(--fd-gap-block, 24px); }
/*
 * Each section a paint layer of its own (position: relative, no offset): a key repaints the section it is in, not the
 * page — on a phone, 500 fields' Paint per key went from about 22 ms to 4. Not contain: paint or isolation, which
 * paint as quickly: the first cuts what reaches out of a section (a date's calendar, a field's help, a focus ring at its
 * edge), and both make it a stacking context, so a popup with a z-index inside it would go under the next section. With
 * no z-index it is none: every popup, menu, date picker, dialog, toast and tooltip shows whole (e2e/section-popups).
 */
.fd-section { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 14px; position: relative; }
.fd-section-title { font-size: 15px; font-weight: 650; padding: 0; margin: 0; float: inline-start; width: 100%; }
.fd-section-title ~ * { clear: both; }
.fd-form[data-fd-skin="underline"] .fd-section-title {
  text-transform: uppercase; letter-spacing: 0.05em; font-size: 12.5px; color: var(--fd-muted);
  border-block-end: 1px solid var(--fd-border); padding-block-end: 6px; width: 100%;
}
.fd-section-description { color: var(--fd-muted); margin: 0; }
.fd-section-toggle {
  font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px; text-align: start;
}
.fd-section-toggle:focus-visible { outline: 2px solid var(--fd-focus); outline-offset: 2px; border-radius: 2px; }
.fd-section-chevron {
  width: 0.5em; height: 0.5em; border: solid currentColor; border-width: 0 2px 2px 0;
  transform: rotate(45deg); margin-block-start: -0.2em; transition: transform 0.15s ease; flex: none;
}
.fd-section-folded .fd-section-chevron { transform: rotate(-45deg); margin-block-start: 0; }
[dir="rtl"] .fd-section-folded .fd-section-chevron { transform: rotate(135deg); }
/* A card on the page's own ground is a box of its own: on the page, or in an arrangement, a line or tabs there (data-on-page). */
.fd-form:is([data-fd-skin="outlined"], [data-fd-skin="quiet"]) :is(.fd-sections > .fd-section:not([data-style]), .fd-section[data-style="card"][data-on-page]) {
  background: var(--fd-surface); border: 1px solid var(--fd-border); border-radius: var(--fd-radius); padding: var(--fd-group-pad, 20px 24px);
}
/* A saved form placed in another: a quiet line while its page comes, and words in a dashed box when it cannot be shown. */
.fd-form-part-note { margin: 0; color: var(--fd-muted); font-size: 13px; }
.fd-form-part-problem { padding: 10px 12px; border: 1px dashed var(--fd-border); border-radius: var(--fd-radius); }
.fd-tablist { display: flex; gap: 2px; border-block-end: 1px solid var(--fd-border); overflow-x: auto; scrollbar-width: none; }
.fd-tablist::-webkit-scrollbar { display: none; }
/* Too long for its room: the tabs fade out at an edge with more past it, under a button that scrolls them along. */
.fd-tabbar { position: relative; min-width: 0; --fd-fade: to right; }
[dir="rtl"] .fd-tabbar { --fd-fade: to left; }
/* Nothing shows under a button (28px); the tabs fade in over the next 36. */
.fd-tabbar[data-more="start"] > .fd-tablist { mask-image: linear-gradient(var(--fd-fade), transparent 28px, #000 64px); }
.fd-tabbar[data-more="end"] > .fd-tablist { mask-image: linear-gradient(var(--fd-fade), #000 calc(100% - 64px), transparent calc(100% - 28px)); }
.fd-tabbar[data-more="start end"] > .fd-tablist { mask-image: linear-gradient(var(--fd-fade), transparent 28px, #000 64px, #000 calc(100% - 64px), transparent calc(100% - 28px)); }
.fd-tabs-scroll {
  position: absolute; inset-block: 0 1px; z-index: 1; width: 28px; padding: 0; border: none; background: none; cursor: pointer;
  color: var(--fd-muted); display: grid; place-items: center;
}
.fd-tabs-scroll[hidden] { display: none; }
.fd-tabs-scroll:hover { color: var(--fd-accent); }
.fd-tabs-scroll::before { content: ""; width: 7px; height: 7px; border: solid currentColor; border-width: 0 0 2px 2px; }
.fd-tabs-before { inset-inline-start: 0; }
.fd-tabs-after { inset-inline-end: 0; }
.fd-tabs-before::before { transform: translateX(2px) rotate(45deg); }
.fd-tabs-after::before { transform: translateX(-2px) rotate(-135deg); }
[dir="rtl"] .fd-tabs-before::before { transform: translateX(-2px) rotate(-135deg); }
[dir="rtl"] .fd-tabs-after::before { transform: translateX(2px) rotate(45deg); }
.fd-tab {
  font: inherit; background: none; border: none; cursor: pointer; padding: 8px 14px; color: var(--fd-muted);
  border-block-end: 2px solid transparent; margin-block-end: -1px; white-space: nowrap;
}
.fd-tab[aria-selected="true"] { color: var(--fd-accent); border-block-end-color: var(--fd-accent); font-weight: 600; }
/* A tab with a problem in it, seen or not: a dot in the error colour after its words. */
.fd-tab[data-problem]::after { content: ""; display: inline-block; width: 6px; height: 6px; margin-inline-start: 6px; border-radius: 50%; background: var(--fd-error); vertical-align: 0.15em; }
/* A tab's count in a pill after its words, on any page: a record's head greys it (--fd-head-pill). */
.fd-tab-count {
  display: inline-grid; place-items: center; min-width: 25px; height: 19px; padding: 0 6px; border-radius: 10px;
  background: var(--fd-head-pill, var(--fd-accent-soft)); font-size: 12px; font-weight: 600; line-height: 19px; color: var(--fd-text);
}
/* 6px from its words with the space between them in the tab's text (a record's head lays its tabs out with a gap). */
.fd-tabs:not(.fd-tabs-in-head) .fd-tab-count { margin-inline-start: 2px; }
.fd-tab-count[hidden] { display: none; }
.fd-tabpanel { padding-block: 16px; display: grid; gap: 16px; }

/* ---- buttons ---------------------------------------------------------- */
.fd-button {
  font: inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; justify-content: center;
  min-height: var(--fd-control-height, 32px); padding: 4px 14px; border-radius: var(--fd-control-radius);
  border: 1px solid var(--fd-border); background: var(--fd-surface); color: var(--fd-text);
}
.fd-button:hover { border-color: var(--fd-accent); color: var(--fd-accent); }
.fd-button-primary { background: var(--fd-accent); border-color: var(--fd-accent); color: var(--fd-accent-text); }
.fd-button-primary:hover { color: var(--fd-accent-text); filter: brightness(1.12); }
.fd-button-danger { color: var(--fd-error); border-color: var(--fd-error); }
/* The surface's colour on the error's: white on a light page's deep red, near-black on a dark page's coral. */
.fd-button-danger:hover { background: var(--fd-error); color: var(--fd-surface); }
.fd-button-link { border-color: transparent; background: none; color: var(--fd-accent); padding-inline: 4px; }
.fd-form[data-fd-skin="underline"] .fd-button { border-radius: 3px; }
.fd-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.fd-actions-end { justify-content: flex-end; margin-block-start: 24px; }

/* ---- record sheet --------------------------------------------------------- */
.fd-sheet-page { background: var(--fd-page); padding: 0 0 32px; min-width: 0; }
.fd-header {
  display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; justify-content: space-between;
  background: var(--fd-surface); border-block-end: 1px solid var(--fd-border); padding: 8px 16px;
}
.fd-sheet-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; max-width: var(--fd-page-max, 1180px); margin: 16px auto 0; padding-inline: 16px; }
/* The sheet keeps its own height: a long side panel beside it must not stretch it. */
.fd-sheet-layout { align-items: start; }
/* Save and Discard closing the sheet, when the page puts them at its foot. */
.fd-sheet-foot { margin: 4px -28px -28px; padding: 12px 28px; border-block-start: 1px solid var(--fd-border); border-end-start-radius: inherit; border-end-end-radius: inherit; }
/* The side panel under the sheet, the sheet taking the whole width; beside it, as Flectra's chatter, on a form of
   1534px or more — the page growing by the panel's width, so the sheet keeps its own ("none" plus a width is no
   width: a full page stays full). A page that asks keeps it beside down to 600px (record-styles). */
@container (min-width: 1534px) {
  .fd-sheet-layout.fd-has-side { grid-template-columns: minmax(0, 1fr) minmax(260px, 360px); max-width: calc(var(--fd-page-max, 1180px) + 376px); }
}
.fd-sheet-layout.fd-has-side[data-side-beside="always"] { grid-template-columns: minmax(0, 1fr) minmax(260px, 360px); }
/* A part hidden at some widths of the form (hideOn): narrow up to 520px, medium up to 760px, wide above — the form's own width, as its columns. */
.fd-form { container-name: fd-form; }
@container fd-form (max-width: 520px) { .fd-form [data-hide-on~="narrow"] { display: none !important; } }
@container fd-form (min-width: 521px) and (max-width: 760px) { .fd-form [data-hide-on~="medium"] { display: none !important; } }
@container fd-form (min-width: 761px) { .fd-form [data-hide-on~="wide"] { display: none !important; } }
.fd-card {
  position: relative; background: var(--fd-surface); border: 1px solid var(--fd-border);
  border-radius: var(--fd-radius); padding: 24px 28px 28px; display: grid; gap: 18px; min-width: 0;
  /* The card's own width decides its columns, not the page's: beside a side panel it has less. */
  container-type: inline-size;
}
.fd-alert { padding: 10px 14px; border-radius: var(--fd-control-radius); border: 1px solid; font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; }
.fd-alert-message { flex: 1 1 auto; min-width: 0; }
.fd-alert-close { border: none; background: none; color: inherit; cursor: pointer; font: inherit; font-size: 18px; line-height: 1; padding: 0 4px; border-radius: 4px; opacity: 0.75; }
.fd-alert-close:hover { opacity: 1; }
.fd-alert-close:focus-visible { outline: 2px solid var(--fd-focus); opacity: 1; }
.fd-alert.fd-tone-warning { background: var(--fd-warning-soft); border-color: #f0c47a; color: var(--fd-warning); }
.fd-alert.fd-tone-danger { background: var(--fd-error-soft); border-color: #f1a7a7; color: var(--fd-error); }
.fd-alert.fd-tone-success { background: var(--fd-success-soft); border-color: #a7d7ab; color: var(--fd-success); }
.fd-alert.fd-tone-info, .fd-alert:not([class*="fd-tone-"]) { background: var(--fd-info-soft); border-color: #a9c8ef; color: var(--fd-info); }
/* The title keeps room for its words (12em): where the avatar beside it would leave less — a phone, a theme's wider
   Replace — the avatar goes under it, and the name is never broken mid-word ("Salm / a Adel"). */
.fd-title-row { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; justify-content: space-between; }
.fd-title { display: grid; gap: 4px; flex: 1 1 12em; min-width: 0; }
.fd-avatar { flex: none; }
.fd-avatar > .fd-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.fd-form[data-fd-skin="underline"] .fd-avatar { grid-template-columns: minmax(0, 1fr); }
.fd-form[data-fd-skin="underline"] .fd-avatar > * { grid-column: 1 !important; }
.fd-avatar .fd-button-link { flex-basis: auto; font-size: 12.5px; }
/* The title and subtitle themselves: big, their labels only for screen readers. */
.fd-title > .fd-field .fd-input { font-size: 24px; --fd-box-font-size: 24px; font-weight: 600; min-height: 40px; }
.fd-form[data-fd-skin="underline"] .fd-title > .fd-field { grid-template-columns: minmax(0, 1fr); }
.fd-form[data-fd-skin="underline"] .fd-title > .fd-field > * { grid-column: 1; }
.fd-title > .fd-field > .fd-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* Fields over and under the title: one row, each label beside its control. */
.fd-title-above, .fd-title-below { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 24px; }
.fd-title-above { margin-block-end: 4px; }
.fd-title-below { margin-block-start: 6px; }
.fd-form .fd-title-above > .fd-field, .fd-form .fd-title-below > .fd-field { display: flex; align-items: center; gap: 8px; grid-template-columns: none; }
.fd-form .fd-title-above > .fd-field > *, .fd-form .fd-title-below > .fd-field > * { grid-column: auto !important; }
.fd-title-above .fd-label:empty, .fd-title-below .fd-label:empty { display: none; }
/* A choice over the title, such as Individual or Company, speaks for itself: its label is for screen readers. */
.fd-title-above > .fd-field > .fd-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* Badges over the title (their row: the sheet part's sheet). */
.fd-badge {
  display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 600; line-height: 1; padding: 5px 10px;
  border-radius: 999px; border: 1px solid var(--fd-border); background: var(--fd-page); color: var(--fd-muted);
}
.fd-badge .fd-icon { width: 13px; height: 13px; }
.fd-badge.fd-tone-info { background: var(--fd-info-soft); border-color: #a9c8ef; color: var(--fd-info); }
.fd-badge.fd-tone-success { background: var(--fd-success-soft); border-color: #a7d7ab; color: var(--fd-success); }
.fd-badge.fd-tone-warning { background: var(--fd-warning-soft); border-color: #f0c47a; color: var(--fd-warning); }
.fd-badge.fd-tone-danger { background: var(--fd-error-soft); border-color: #f1a7a7; color: var(--fd-error); }
.fd-side { display: grid; gap: 12px; align-content: start; min-width: 0; }

/* ---- wizard -------------------------------------------------------------- */
.fd-wizard { display: grid; gap: 20px; }
.fd-progress { display: grid; gap: 8px; }
.fd-progress-text { color: var(--fd-muted); font-size: 13px; }
.fd-value-text { display: block; padding-block: 6px; font-variant-numeric: tabular-nums; }
/* A field's own value in a tone while a condition holds, and in bold (Flectra's decoration-* on a field). */
.fd-field[data-tone="info"] { --fd-tone: var(--fd-info); --fd-tone-soft: var(--fd-info-soft); }
.fd-field[data-tone="success"] { --fd-tone: var(--fd-success); --fd-tone-soft: var(--fd-success-soft); }
.fd-field[data-tone="warning"] { --fd-tone: var(--fd-warning); --fd-tone-soft: var(--fd-warning-soft); }
.fd-field[data-tone="danger"] { --fd-tone: var(--fd-error); --fd-tone-soft: var(--fd-error-soft); }
.fd-field[data-tone="muted"] { --fd-tone: var(--fd-muted); --fd-tone-soft: color-mix(in srgb, var(--fd-muted) 14%, transparent); }
.fd-field[data-tone] :is(input, select, textarea, .fd-value-text, .fd-pending) { color: var(--fd-tone); -webkit-text-fill-color: var(--fd-tone); }
.fd-field.fd-value-bold :is(input, select, textarea, .fd-value-text, .fd-pending, .fd-value-badge) { font-weight: 700; }
/* A value as a pill (widget badge): grey, or its tone's colour on its soft shade — laid on the surface, so its ground is
   its own whatever is under it (a row under the pointer, a row ticked) and its words read as they do at rest. */
.fd-value-badge { --fd-pill: var(--fd-tone-soft, color-mix(in srgb, var(--fd-tone, var(--fd-muted)) 14%, transparent)); justify-self: start; align-self: center; display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 2px 10px; border-radius: 999px; font-size: 12.5px; line-height: 18px; font-weight: 500; color: var(--fd-tone, var(--fd-muted)); background: linear-gradient(var(--fd-pill), var(--fd-pill)) var(--fd-surface); }
.fd-value-badge[hidden] { display: none; }
/* A value given its own tone by options.tones, over the part's. */
.fd-value-badge[data-tone="info"] { --fd-tone: var(--fd-info); --fd-tone-soft: var(--fd-info-soft); }
.fd-value-badge[data-tone="success"] { --fd-tone: var(--fd-success); --fd-tone-soft: var(--fd-success-soft); }
.fd-value-badge[data-tone="warning"] { --fd-tone: var(--fd-warning); --fd-tone-soft: var(--fd-warning-soft); }
.fd-value-badge[data-tone="danger"] { --fd-tone: var(--fd-error); --fd-tone-soft: var(--fd-error-soft); }
.fd-value-badge[data-tone="muted"] { --fd-tone: var(--fd-muted); --fd-tone-soft: color-mix(in srgb, var(--fd-muted) 14%, var(--fd-surface)); }
.fd-date-pick { position: relative; display: flex; align-items: center; gap: 6px; min-width: 0; }
.fd-date-pick > .fd-input { flex: 1 1 auto; min-width: 0; }
/* A date and time on another clock than the browser's: its zone's short name beside the box, "CEST". */
.fd-zone { flex: 0 0 auto; font-size: 12px; font-weight: 600; color: var(--fd-muted); white-space: nowrap; cursor: default; }
.fd-calendar-button {
  flex: 0 0 auto; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; cursor: pointer;
  border: 1px solid var(--fd-border); border-radius: var(--fd-control-radius); background: var(--fd-surface); color: var(--fd-muted);
}
.fd-calendar-button:hover, .fd-calendar-button[aria-expanded="true"] { color: var(--fd-text); background: var(--fd-page); }
.fd-calendar-button svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; }
.fd-calendar {
  position: absolute; inset-block-start: calc(100% + 4px); inset-inline-end: 0; z-index: 30; padding: 8px;
  background: var(--fd-surface); border: 1px solid var(--fd-border); border-radius: max(var(--fd-control-radius), 6px);
  box-shadow: 0 8px 24px rgba(15, 20, 25, 0.14);
}
/* Opened over its box where there is not room under it and more over it (room.ts), scrolling within where it must. */
.fd-calendar[data-up] { inset-block-start: auto; inset-block-end: calc(100% + 4px); }
.fd-calendar[data-cut] { overflow-y: auto; }
.fd-calendar-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 4px 6px; }
.fd-calendar-head button { border: none; background: none; cursor: pointer; font-size: 18px; line-height: 1; padding: 4px 8px; border-radius: 4px; color: var(--fd-text); }
.fd-calendar-head button:hover { background: var(--fd-page); }
.fd-calendar-title { font-weight: 600; }
.fd-calendar-grid { border-collapse: collapse; font-variant-numeric: tabular-nums; }
.fd-calendar-grid th { font-size: 11.5px; font-weight: 600; color: var(--fd-muted); padding: 4px 0; width: 34px; text-align: center; }
.fd-calendar-grid .fd-week { color: var(--fd-accent); font-weight: 600; border-inline-end: 1px solid var(--fd-border); }
.fd-calendar-grid td { padding: 1px; }
.fd-calendar-grid td button {
  width: 32px; height: 30px; border: none; border-radius: 4px; background: none; cursor: pointer; color: var(--fd-text); font: inherit; font-size: 13px;
}
.fd-calendar-grid td button:hover { background: var(--fd-accent-soft); }
.fd-calendar-grid td button.fd-outside { color: var(--fd-muted); opacity: 0.6; }
.fd-calendar-grid td button[aria-current="date"] { box-shadow: inset 0 0 0 1px var(--fd-accent); }
.fd-calendar-grid td button[aria-selected="true"] { background: var(--fd-accent); color: var(--fd-accent-text); font-weight: 600; }
.fd-calendar-grid td button:focus-visible { outline: 2px solid var(--fd-focus); outline-offset: 1px; }
/* A day past the field's limits: faint and struck through; pressed, the note under the month says why. */
.fd-calendar-grid td button.fd-off { color: var(--fd-muted); opacity: 0.55; text-decoration: line-through; }
.fd-calendar-note {
  max-width: 17em; margin-block-start: 6px; padding: 3px 8px; border-radius: var(--fd-control-radius);
  color: var(--fd-warning); background: var(--fd-warning-soft); font-size: 12.5px; line-height: 1.4; text-align: start;
}
/* Properties' box: the designer's inspector wears the class too, so it stays here; their rows are the survey part's. */
.fd-properties { display: grid; gap: 8px; min-width: 0; }
.fd-progress-bar { height: 4px; background: var(--fd-border); border-radius: 999px; overflow: hidden; }
.fd-progress-bar > span { display: block; height: 100%; background: var(--fd-accent); transition: width 0.25s ease; }
.fd-step { display: grid; gap: 18px; }
.fd-step-title { font-size: 18px; font-weight: 650; margin: 0; }
.fd-wizard-nav { display: flex; gap: 8px; justify-content: space-between; }
/* A clickable wizard's steps: numbered, the current one filled, those behind it ticked. */
.fd-steps-list { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; counter-reset: fd-step; }
.fd-steps-list > li { counter-increment: fd-step; }
.fd-step-link {
  font: inherit; font-size: 13.5px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;
  border: 1px solid var(--fd-border); background: var(--fd-surface); color: var(--fd-muted); border-radius: 999px; padding: 4px 12px 4px 6px;
}
.fd-step-link::before {
  content: counter(fd-step); display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: var(--fd-page); color: var(--fd-muted); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums;
}
.fd-step-link:hover { border-color: var(--fd-accent); color: var(--fd-text); }
.fd-step-link:focus-visible { outline: 2px solid var(--fd-focus); outline-offset: 2px; }
.fd-step-link.fd-step-done { color: var(--fd-text); }
.fd-step-link.fd-step-done::before { content: "✓"; background: var(--fd-accent-soft); color: var(--fd-accent); }
/* Skipped is not done: no tick, no colour. */
.fd-step-link.fd-step-skipped { border-style: dashed; color: var(--fd-muted); }
.fd-step-link.fd-step-skipped::before { content: "–"; background: var(--fd-page); color: var(--fd-muted); }
.fd-step-link[aria-current="step"] { border-color: var(--fd-accent); color: var(--fd-accent); font-weight: 600; }
.fd-step-link[aria-current="step"]::before { content: counter(fd-step); background: var(--fd-accent); color: var(--fd-accent-text); }
.fd-wizard-nav .fd-spacer { flex: 1; }

/* ---- text, status, dialog ------------------------------------------------- */
.fd-text-heading { font-size: 16px; font-weight: 650; margin: 0; }
/* Blocks between fields: a line across the row; empty room or a picture that spans like a field. */
.fd-divider { grid-column: 1 / -1; width: 100%; border: 0; border-top: 1px solid var(--fd-border); margin: 4px 0; }
.fd-block { min-width: 0; }
.fd-spacer { min-height: 24px; }
.fd-image { display: block; max-width: 100%; height: auto; border-radius: var(--fd-radius); }
/* A picture's width, by name or in pixels, its place in its row, its link and its caption. */
.fd-figure { display: grid; justify-items: start; gap: 6px; margin: 0; }
.fd-figure[data-align="center"] { justify-items: center; }
.fd-figure[data-align="end"] { justify-items: end; }
.fd-figure > a, .fd-figure .fd-image { width: var(--fd-image-width, auto); max-width: 100%; }
.fd-figure > a { display: block; border-radius: var(--fd-radius); }
.fd-caption { font-size: 13px; color: var(--fd-muted); }
.fd-text-paragraph { margin: 0; }
.fd-text-note { margin: 0; color: var(--fd-muted); font-size: 13px; }
.fd-status { min-height: 1.4em; color: var(--fd-muted); font-size: 13px; }
.fd-status-box { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
/* Beside the buttons, what the status says takes the room left and wraps its own words — never pushing Save onto a line
   of its own under Discard; a failure, said with its Retry, on a line of its own under them: the buttons kept together,
   Save where it was pressed. */
.fd-actions-end > .fd-status-box { flex: 1 1 12em; justify-content: flex-end; flex-wrap: wrap; text-align: end; }
.fd-actions-end > .fd-status-box:has(> .fd-status:empty):has(> .fd-retry[hidden]) { flex: 0 1 auto; }
.fd-actions-end > .fd-status-box:has(> .fd-status-error) { flex-basis: 100%; order: 1; }
.fd-status-box .fd-retry { font-size: 13px; }
/* Said to screen readers only. */
.fd-announce { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* A public page's hidden box (botCheck): drawn for a bot that fills every box, seen, reached and heard by no person. */
.fd-trap { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; opacity: 0; pointer-events: none; }
/* The server out of reach: a banner over the page, with Retry. A part of the page that could not come, said over it. */
.fd-banner, .fd-parts-unloaded {
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 10px 14px; margin-block-end: 16px;
  border: 1px solid #f0c47a; border-radius: var(--fd-control-radius); background: var(--fd-warning-soft); color: var(--fd-warning); font-size: 13.5px;
}
.fd-banner-text { flex: 1 1 16em; min-width: 0; }
.fd-content > .fd-banner:has(+ .fd-draft + .fd-sheet-page), .fd-content > .fd-banner:has(+ .fd-sheet-page), .fd-content > .fd-parts-unloaded:has(~ .fd-sheet-page) { margin: 12px 16px 0; }
/* The status as a toast in a corner, or as a bar across the top. */
.fd-status-box.fd-toast {
  position: fixed; inset-block-end: max(20px, env(safe-area-inset-bottom, 0px)); inset-inline-end: 20px; z-index: 900;
  padding: 10px 16px; border-radius: 8px; background: var(--fd-text); box-shadow: 0 8px 24px rgba(15, 20, 25, 0.25);
}
/* Light words on the dark toast, saved or not: the status's own colours are for a light ground. */
.fd-toast .fd-status, .fd-toast .fd-status.fd-status-saved, .fd-toast .fd-status.fd-status-error { color: var(--fd-surface); font-size: 13.5px; min-height: 0; }
.fd-toast .fd-retry { color: var(--fd-surface); text-decoration: underline; }
.fd-toast:has(.fd-status-error) { background: var(--fd-error); }
.fd-status-box.fd-status-bar { display: flex; justify-content: center; min-height: 32px; padding: 6px 16px; background: var(--fd-surface); border-block-end: 1px solid var(--fd-border); }
.fd-status-bar .fd-status-error { color: var(--fd-error); }
.fd-status.fd-status-error { color: var(--fd-error); }
.fd-status.fd-status-saved { color: var(--fd-success); }
.fd-draft { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; padding: 10px 14px; margin-block-end: 16px;
  background: var(--fd-info-soft); border: 1px solid #a9c8ef; border-radius: var(--fd-control-radius); }
.fd-done { padding: 40px 0; text-align: center; display: grid; gap: 12px; justify-items: center; }
.fd-done-title { font-size: 20px; font-weight: 650; margin: 0; }
/* An ending's words under its title; it takes the focus as it shows, so its words are read out: no ring for that. */
.fd-done-text { display: grid; gap: 8px; max-width: 60ch; }
.fd-done-words { margin: 0; }
.fd-done-title:focus, .fd-done-words:focus { outline: none; }
.fd-dialog-backdrop { position: fixed; inset: 0; background: rgba(15, 20, 25, 0.45); display: grid; place-items: center; z-index: 1000; padding: 16px; }
.fd-dialog {
  background: var(--fd-surface); color: var(--fd-text); border-radius: max(var(--fd-radius), 6px); max-width: 420px; width: 100%;
  padding: 20px 22px; display: grid; gap: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); font-family: var(--fd-font);
  /* An edge of its own: in the dark scheme a shadow is lost on the dimmed page, so the box would barely stand out. */
  border: 1px solid var(--fd-edge, transparent);
}
.fd-dialog p { margin: 0; }
/* Words a step says: toasts at the foot of the screen, one over another, each in its tone; over the page and over a dialog or panel, whose own words they are too. */
.fd-says {
  position: fixed; inset-inline: 16px; inset-block-end: max(20px, env(safe-area-inset-bottom, 0px)); z-index: 1100;
  display: grid; justify-items: center; gap: 8px; pointer-events: none;
}
.fd-say {
  pointer-events: auto; display: flex; align-items: center; gap: 8px; max-width: 420px;
  padding-block: 8px; padding-inline: 14px 6px; border: 1px solid var(--fd-border); border-inline-start: 4px solid var(--fd-tone);
  border-radius: max(var(--fd-control-radius), 6px); background: var(--fd-surface); color: var(--fd-text);
  box-shadow: 0 8px 24px rgba(15, 20, 25, 0.25); font-size: 13.5px;
}
.fd-say > span { flex: 1 1 auto; min-width: 0; }
/* A button whose steps are running: busy, a turning ring beside its words, not pressed again. */
.fd-button[aria-busy="true"], .fd-stat[aria-busy="true"] { cursor: progress; }
.fd-button:is([aria-busy="true"], [data-fd-wait])::after {
  content: ""; width: 0.85em; height: 0.85em; border: 2px solid currentColor; border-inline-end-color: transparent; border-radius: 50%;
  animation: fd-spin 0.8s linear infinite, fd-unseen var(--fd-loading-delay, 150ms) step-end;
}
@keyframes fd-spin { to { rotate: 1turn; } }
/* Its ring drawn after the wait's delay (loading.ts): a quick press never flashes one; once drawn, kept its minimum
   (data-fd-wait), the button free again as its steps end. Where the page draws a save's or a button's wait over the
   form, or not at all (its action), no ring. */
@keyframes fd-unseen { from { visibility: hidden; } }
.fd-form[data-fd-action] .fd-button:is([aria-busy="true"], [data-fd-wait])::after { display: none; }
/* A control a press waits on, a part on its way or the app's answer (press.ts): a ring turning in its place from the
   press — over an icon's glyph, at the end of a box, its buttons hidden — a button's own at once; under a name (a card's
   head, a stat button), whose end may be another control's, a bar running along its foot. Nothing moves. */
:where(.fd-form [data-fd-pressing]) { position: relative; }
.fd-form [data-fd-pressing] { cursor: progress; }
.fd-form [data-fd-pressing="icon"] { color: transparent !important; }
[data-fd-pressing="box"] > :is(.fd-combo-open, .fd-combo-clear) { visibility: hidden; }
.fd-button[data-fd-pressing]::after { animation: fd-spin 0.8s linear infinite; }
.fd-pressing {
  position: absolute; inset-block: 0; inset-inline-end: 8px; margin-block: auto; inline-size: 14px; block-size: 14px; box-sizing: border-box;
  border: 2px solid var(--fd-accent, currentColor); border-inline-end-color: transparent; border-radius: 50%; animation: fd-spin 0.8s linear infinite; pointer-events: none;
}
[data-fd-pressing="icon"] > .fd-pressing { inset-inline-start: 0; margin: auto; }
[data-fd-pressing="words"] > .fd-pressing { inset: auto 0 0; margin: 0; inline-size: auto; block-size: 3px; border: 0; background: var(--fd-accent); animation: fd-pressing 0.6s ease-in-out infinite alternate; }
@keyframes fd-pressing { from { scale: 0.1 1; } }
/* A page opened in a form's place: Back over it, the way the page reads. */
.fd-back { margin: 8px 12px; }
.fd-back::before { content: "←"; }
.fd-back:dir(rtl)::before { content: "→"; }
.fd-form[data-scheme] > .fd-back { margin: 12px 20px 0; }
/* A page in a dialog: a head with its title and ×, a body that scrolls, a foot with Discard and Save & Close. */
.fd-form-dialog {
  display: flex; flex-direction: column; width: 100%; max-height: min(90vh, 100%); min-height: 0;
  background: var(--fd-page); color: var(--fd-text); border-radius: max(var(--fd-radius), 8px);
  box-shadow: 0 24px 64px rgba(15, 20, 25, 0.3); overflow: hidden;
}
.fd-form-dialog:focus { outline: none; }
.fd-form-dialog.fd-size-small { max-width: 440px; }
.fd-form-dialog.fd-size-medium { max-width: 760px; }
.fd-form-dialog.fd-size-large { max-width: 1080px; }
/* A dialog of the full size, and a panel (below): the whole height, square, nothing round it. */
.fd-form-dialog-backdrop:has(> .fd-size-full), .fd-form-panel-backdrop { padding: 0; }
.fd-form-dialog:is(.fd-size-full, .fd-form-panel) { max-height: none; height: 100%; border-radius: 0; }
.fd-size-full { max-width: none; }
.fd-form-dialog-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-block-end: 1px solid var(--fd-border); background: var(--fd-surface); }
.fd-form-dialog-title { margin: 0; font-size: 16px; font-weight: 600; }
.fd-dialog-close { border: none; background: none; cursor: pointer; font-size: 22px; line-height: 1; padding: 2px 8px; border-radius: 4px; color: var(--fd-muted); }
.fd-dialog-close:hover { background: var(--fd-page); color: var(--fd-text); }
.fd-form-dialog-body { flex: 1 1 auto; min-height: 0; overflow: auto; container-type: inline-size; }
.fd-form-dialog-body .fd-sheet-layout { margin-block-start: 12px; }
/* The dialog's head names the page; a record in a dialog leaves its side panel (the chatter) to the full page. */
.fd-form-dialog-body .fd-page-title { display: none; }
.fd-form-dialog-body .fd-page-head:not(:has(.fd-page-description)) { display: none; }
.fd-form-dialog-body .fd-sheet-layout.fd-has-side { grid-template-columns: minmax(0, 1fr); }
.fd-form-dialog-body .fd-side { display: none; }
/* Search more…: a search box over a list of rows. */
.fd-search-body { display: grid; gap: 12px; align-content: start; }
.fd-search-list { list-style: none; margin: 0; padding: 0; border: 1px solid var(--fd-border); border-radius: var(--fd-control-radius); overflow: auto; max-height: min(60vh, 520px); }
.fd-search-list .fd-option { padding: 8px 12px; }
.fd-search-list .fd-option + .fd-option { border-block-start: 1px solid var(--fd-border); }
.fd-search-list .fd-empty { padding: 10px 12px; color: var(--fd-muted); }
/* A page with no sheet of its own sits on the dialog's surface, clear of its edges. */
.fd-form-dialog-body:not(:has(.fd-sheet-layout)) { background: var(--fd-surface); padding: 16px 20px 20px; }
.fd-form-dialog-foot { padding: 12px 16px; border-block-start: 1px solid var(--fd-border); background: var(--fd-surface); margin: 0; }
/* A dialog's own head and foot sit outside the form it holds: a button hidden there (Save & Close, for a record only
   to read or a list) is hidden, whatever its look's display. */
.fd-form-dialog [hidden] { display: none !important; }
/* A page in a side panel: at the inline-end edge unless it names another, the page behind dimmed, sliding in from its edge; on a phone, the whole screen. */
.fd-form-panel-backdrop { justify-items: end; }
.fd-form-panel { max-width: 560px; position: relative; }
/* Its question before changes are dropped sits over the panel, not over the page. */
.fd-form-panel > .fd-dialog-backdrop { position: absolute; }
.fd-width-narrow { max-width: 420px; }
.fd-width-wide { max-width: 720px; }
/* The other edges: the start of the line as the page reads; the left, right, top or bottom whatever it reads, the top and bottom the whole width.
   Each says where its slide starts (--fd-from) and which edge it steps back from (--fd-back): the right unless told. */
.fd-form-panel[data-side="start"] { justify-self: start; }
.fd-form-panel[data-side="left"] { justify-self: left; }
.fd-form-panel[data-side="right"] { justify-self: right; }
.fd-form-panel[data-side="top"] { align-self: start; --fd-from: 0 -100%; --fd-back: 48px 0 0; }
.fd-form-panel[data-side="bottom"] { align-self: end; --fd-from: 0 100%; --fd-back: 0 0 48px; }
.fd-form-panel[data-side="end"]:dir(rtl), .fd-form-panel[data-side="start"]:dir(ltr), .fd-form-panel[data-side="left"] { --fd-from: -100% 0; --fd-back: 0 0 0 48px; }
.fd-form-panel:is([data-side="top"], [data-side="bottom"]) { max-width: none; height: 60%; }
.fd-form-panel.fd-height-short { height: 40%; }
.fd-form-panel.fd-height-tall { height: 85%; }
/* A panel opened from another: the older one steps back from its own edge, still in sight. */
.fd-form-panel[data-behind] { margin: var(--fd-back, 0 48px 0 0); }
@media (max-width: 600px) { .fd-form-dialog.fd-form-panel[data-side] { max-width: none; height: 100%; margin: 0; --fd-from: 0 100%; } .fd-form-dialog.fd-form-panel[data-side="top"] { --fd-from: 0 -100%; } }
@media (prefers-reduced-motion: no-preference) { .fd-form-panel { animation: fd-slide 0.25s ease-out; transition: margin 0.2s; } }
@keyframes fd-slide { from { translate: var(--fd-from, 100% 0); } }
@media (prefers-reduced-motion: reduce) { .fd-form *, .fd-form *::before, .fd-form *::after { transition: none !important; } .fd-button:is([aria-busy="true"], [data-fd-wait])::after, .fd-pressing { animation: none; } }
`;

/** Fieldia's whole stylesheet: the skins, then the layout over them, the inputs' details, the question kinds and the choices' details. */
// The page's look's tokens after the skins' (in their layer, look-styles); the themes' (themes.ts) and the quiet look
// (styles-quiet) are parts of their own, whose sheets go in after this one (PART_RANK): a theme's shapes after the
// parts they reshape, and before the page's own looks for each kind of part, which win over a theme as the page's look
// does; the quiet look after the themes' shapes, which it quietens. What the quiet look styles outside a quiet place
// too — a state's words, a field's lock (styles-lock) — stays here, where it stood. The pickers' (a work tracker's
// lists, styles-picker); a record's head after them, which draws its boxes (and a dot in its lead slot) its own way;
// a work item's text, groups and links (styles-text) after those.
// A wait's skeleton, its bar along the top and its words (LOADING, loading.ts) before paper, which shows none of them.
// A form on paper (PRINT) closes them: the printout's parts kept off the screen and a plain look for paper — the whole
// look is the print part's, whose sheet goes right after this one (PART_RANK.print), where its rules stood here: what
// it hides or shows for paper insists, as the other parts' sheets come after it.
// The page's own looks for each kind of part (KINDS, CHOICES, PARTS) come last, so they win over everything before them.
const BASE_CSS = SKINS_CSS + LOOK_TOKENS_CSS + LAYOUT_CSS + INPUTS_CSS + SHEET_CSS + BUSINESS_CSS + LOCK_CSS + PICKER_CSS + HEAD_CSS + TEXT_CSS + BROKEN_CSS + LOADING_CSS + PRINT_CSS;
const LOOKS_CSS = KINDS_CSS + CHOICES_CSS + PARTS_CSS;
/**
 * Fieldia's stylesheet as every page has it. The parts loaded on first use (parts.ts) bring their own sheets, each
 * put between this one's two halves — after the pickers', the head's and the text's own rules, and before the page's
 * own looks — so they win and lose as they would inside it (`installPartStyles`).
 */
export const FIELDIA_CSS = BASE_CSS + LOOKS_CSS;

const STYLE_ID = 'fieldia-styles';
const LOOKS_ID = 'fieldia-styles-looks';
/** Fieldia's stylesheet as its two `<style>` elements have it, by their ids: what a server's first paint brings (`@fieldia/viewer/server`), which `installStyles` then keeps. */
export const FIELDIA_STYLE_SHEETS: readonly (readonly [id: string, css: string])[] = [
  [STYLE_ID, BASE_CSS],
  [LOOKS_ID, LOOKS_CSS],
];

/** Add Fieldia's stylesheet to a document, once: two <style> elements, the page's own looks in the second, so a part's sheet can go between them. */
export function installStyles(document: Document): void {
  if (document.getElementById(STYLE_ID)) return;
  // Each with the page's nonce, for a policy with no 'unsafe-inline' (style-nonce.ts).
  (document.head ?? document.documentElement).append(fieldiaStyle(document, BASE_CSS, STYLE_ID), fieldiaStyle(document, LOOKS_CSS, LOOKS_ID));
}

/**
 * Where a part's sheet stands among Fieldia's, as the rules it was cut from stood in FIELDIA_CSS (0.22): a table of
 * lines', the business widgets', the survey kinds' and the files' first (their rules stood among the skins', the
 * inputs', the sheet's and the business'), then the themes' shapes, which reshape them, and the quiet look's, which
 * quietens those; a path picker's after the pickers', a record's head after that, a work item's groups and its text
 * editor after those; and last the survey kinds' own looks, which stood among the page's looks for each kind. A sheet
 * of a higher rank goes after one of a lower, all before the page's own looks.
 *
 * The phone's and the booking slots' (0.24) are new, cut from no rule of 0.22's: each lays out its own parts alone (a
 * number's country and links; a month of days and the times free as chips), drawing its boxes and its calendar with
 * the main sheet's rules. Each goes after the sheets cut from Fieldia's first (nothing in those names a phone's or a
 * slot's parts, so nothing it overrides comes after it) and before the themes', so a theme still reshapes its focus,
 * its corners and its calendar's days, and the quiet look still quietens its boxes. A list's (the list part's own
 * sheet, `fd-list-styles`, its totals, export and bulk edit's rules among it) is no ranked part's: it goes after them
 * all, where it stood at 0.23, and no theme's rule names what it added.
 *
 * A list's Import's (0.25) is new too, cut from no rule: it lays out its own parts alone (the place a file is
 * dropped, its columns' table, the rows refused) in a dialog drawn by the main sheet. It goes after the phone's and
 * the booking slots', for the same reason, and before the themes', so a theme still reshapes its dialog, its
 * buttons and its boxes.
 *
 * Possible duplicates' (0.25, the viewer's duplicates part) is new too, cut from no rule: a note of records like the one
 * typed under a field, and the merge's screen of two records side by side, laid out alone, their buttons, radios and
 * dialog drawn with the main sheet's rules. It goes after the phone's and the slots' (neither names the other's
 * parts) and before the themes', so a theme still reshapes its buttons' corners and focus and its
 * dialog, and the quiet look leaves it as it is (it quietens boxes; the note holds none).
 *
 * Joined for 0.25, one order: Import 7 and possible duplicates 8 — both after the slots' and before the themes', so
 * a theme reshapes both their dialogs and buttons; neither names the other's parts, so their order between them
 * changes nothing (Import's first, as the lanes met). The ranks from the themes' on move on by two. A list's cards'
 * and the columns a person shapes (0.25, `fd-list-cards-styles`, `fd-list-columns-styles`) are the list's, cut from
 * it: no ranked part's, they go right after the list's own sheet, after all of these.
 *
 * A repeating group of cards' (0.25, the lines part's; `cards`, a table of lines drawn as cards — never a list's cards,
 * which are the list's, above): its rules stood at the head of the page's own looks, just after the survey kinds'
 * looks and a line's grip, so its sheet goes after the survey kinds' looks, last of the parts' — before the grip's
 * rule, which names nothing of a card.
 *
 * The print part's (0.26, the viewer's `print`, loaded as a person shows they mean to print: Ctrl+P, a Print pressed,
 * the gear opened): the whole look on paper, cut from the end of this sheet's first half, where it stood after every
 * rule of the main sheet and before every part's sheet — whose own rules for paper (a table of lines', a list's, a
 * statusbar's) come after it, as they did. So it is first of them all, rank 0, right after this sheet; on the screen it
 * holds nothing but what lays a form out while a heading's room on paper is measured.
 *
 * A signature's evidence (0.27, the evidence part, loaded for a signature that signs answers): who signed and when,
 * whether the answers are as signed and Change answers, written under the files part's signature — cut from the files'
 * sheet, where its rules stood last. So it goes right after the files' (rank 5), before the phone's and every sheet
 * after, as it stood: it names only its own parts, so nothing it would override comes after it, and a theme still
 * reshapes its buttons and their focus. The ranks from the phone's on move on by one.
 *
 * A page's limits and Continue later (0.27, the viewer's limits part) are new too, cut from no rule: a closed form's
 * words in place of its questions, what Continue later kept and its link's box, laid out alone, their buttons, boxes
 * and banner drawn by the main sheet's rules. Like possible duplicates', they go after the slots' and Import's (none
 * names another's parts) and before the themes', so a theme still reshapes their buttons, their box and their words'
 * type: rank 10 after the evidence's (5) moved the phone's on, the ranks from the themes' on moving on by one again.
 *
 * A record's approvals (0.29, the viewer's approvals part) are new too, cut from no rule: the band over a record that
 * says where its approval stands, its levels, its history and Reject's question, laid out alone, their buttons, boxes and
 * dialog drawn by the main sheet's rules. Like a page's limits, they go after the slots', Import's, possible duplicates'
 * and the limits' (none names another's parts) and before the themes', so a theme still reshapes their buttons, their
 * focus, the dialog's corners and their words' type: rank 11.
 *
 * AI help's (0.29, the viewer's assist part) is new too, cut from no rule: Fill from text and the review of what was
 * proposed over the fields, a proposal under its field, a text field's tools and a list's words read as filters, laid
 * out alone, their buttons, boxes and dialog drawn by the main sheet's rules. It names none of the other parts' parts,
 * so it goes with the parts of its kind, after the limits' (10) and before the themes' — a theme still reshapes its
 * buttons' corners and focus, its dialog and its box, and the quiet look leaves it as it is (it quietens a field's
 * box; a proposal holds none): rank 12.
 *
 * A photo set's (0.29, the photos part, loaded for a picture field drawn as `"widget": "photos"`) is new too, cut from no
 * rule: its tiles, their cover mark, tools and captions, a tile lifted while it is dragged, and the crop and turn
 * dialog, laid out alone, its tiles drawn after the files part's sheet (a file on its way is the files part's item,
 * the add tile its picker). It goes after the limits' (none of those names its parts) and before the themes', so a
 * theme still reshapes its buttons, its caption boxes, its dialog and their focus, and the quiet look quietens its
 * boxes: rank 13.
 *
 * A text kept in several languages (0.29, the languages part) is new too, cut from no rule: the switch between its
 * languages over its box, and a list's mark beside a text in another language than the reader's, laid out alone; each
 * language's box is the main sheet's. It goes after the limits' (none names another's parts) and before the themes',
 * so a theme still reshapes the boxes it holds and the tokens its tabs take their corners and focus from, and the quiet
 * look still quietens those boxes: rank 14.
 *
 * Those four of 0.29 — a record's approvals' (11), AI help's (12), a photo set's (13) and a text's languages' (14) —
 * each style only their own parts and name none of another's, so their order among them changes nothing (the one
 * order the 0.29 merge gave the four lanes that each took 11); all four go before the themes', which reshape them. The
 * ranks from the themes' on move on by four.
 *
 * A code scanned with the camera (0.29, the scan part) is new too, cut from no rule: a field's box and its Scan button
 * side by side, a table's button under it, the camera's picture, its frame and its words — laid out alone, the button,
 * the dialog round the camera and its words drawn by the main sheet's rules, which a theme and the quiet look reshape.
 * It names no class a theme, the quiet look, a picker's, the head's, the text's or the cards' sheet names, nor do they
 * name its own: placed after them all it overrides nothing of theirs, and they nothing of its. So it goes last — rank
 * 23 at 0.29 (after 0.29's four before the themes moved the cards' to 22), 32 since Wave 6's nine came before the
 * themes — and no other rank moves for it.
 *
 * Wave 6 (0.31) brings nine sheets of parts more, each cut from no rule and naming none of another part's parts, so
 * their order among them changes nothing; each goes after 0.29's four (none of which names theirs) and before the
 * themes', which reshape them — the ranks from the themes' on move on by nine.
 *
 * The months part's (0.31, `styles-months`): a year's twelve months or twelve years in a month's or a year's calendar,
 * a Hijri date's day under each day, and its Hijri box beside its date's — cut from no rule: the calendar, its days
 * and the boxes are drawn by the main sheet's rules, and these only size and lay out what they add. It goes after the
 * slots' (the booking slots' month is the date part's calendar's, and names none of these) and before the themes', so
 * a theme still reshapes the months' and years' buttons as it does the days', their corners and their focus: rank 15.
 *
 * The typed part's (0.31, `styles-typed`): a one-time code's boxes, each a character's, drawn under the text box typed
 * in — cut from no rule: it lays out its own boxes alone, their look borrowed from a text box's. It goes after the
 * months part's (neither names the other's parts) and before the themes', so a theme still reshapes the boxes'
 * corners and their focus as it does a text box's: rank 16.
 *
 * The recorder's (0.31, the record part, loaded the first time a person presses Record on a file field that records) is
 * new too, cut from no rule: its dialog's stage — a film's live picture, a voice's level — the time and the recording
 * played back, laid out alone in a dialog the main sheet draws, its buttons the main sheet's. It goes after the typed
 * part's (none names another's parts) and before the themes', so a theme still reshapes its dialog, its buttons and their
 * focus: rank 17.
 *
 * A value shown as a code's (0.31, the codes part): the code on its white ground, its words under it and why one cannot
 * be drawn, under the field's own box — cut from no rule. After the recorder's (neither names the other's parts) and
 * before the themes', so a theme still reshapes the box over it, its words' type and the note; the code keeps its own
 * black on white under every theme and scheme: rank 18.
 *
 * Pins on a picture's (0.31, the pins part): the picture, its numbered pins, the keyboard's cross and the list of notes
 * under it — cut from no rule. After the codes' (none names another's parts) and before the themes', so a theme still
 * reshapes the note boxes, the buttons and their focus: rank 19.
 *
 * Proof of an email or a phone by a code (0.31, the viewer's verify part) is new too, cut from no rule: Send a code, the
 * code's box, Confirm and what is said under a field, laid out alone, their buttons and box drawn by the main sheet's
 * rules. It names none of the other parts' parts, so it goes with the parts of its kind, after the pins' and before the
 * themes', so a theme still reshapes its buttons, its box and their focus: rank 20.
 *
 * A payment the answers wait for (0.31, the viewer's pay part) is new as well, cut from no rule: the payment step in the
 * questions' place, laid out alone, its buttons the main sheet's. Like the verify part's, it names no other part's parts:
 * rank 21, after the verify part's, before the themes', so a theme still reshapes its buttons.
 *
 * An offline outbox (0.31, the viewer's outbox part), new in the same way: a bar over the form saying what waits on the
 * device, its buttons the main sheet's. Rank 22, after the pay part's, before the themes'.
 *
 * A repeat field and a week's opening hours (0.31, the schedule part) are new, cut from no rule: their rows laid out
 * alone, a week's days as toggles, their boxes Fieldia's own (the main sheet's, a number's and a time's). Like the
 * limits', they go before the themes' — after the outbox's (none names another's parts) — so a theme still reshapes
 * their toggles' colours and type, its own boxes and buttons over them: rank 23.
 *
 * Wave 6's other sheets take no rank of their own: a survey's flow (the surveyflow part) styles only what it draws and
 * what the main sheet draws — a wizard's progress and buttons, a choice's options, a group's grid — which nothing
 * between it and the themes touches, so it shares the survey kinds' rank (3), as their sheet does; a list's views and
 * its rows opened in place (the views and rows parts) go right after the list's own sheet, as its cards' and columns'
 * do; the Gantt timeline's (@fieldia/gantt) goes first in the document's head, as the calendar's does.
 *
 * The one order of 0.31: print 0, lines 1, business 2, survey 3 (and the survey flow), files 4, evidence 5, phone 6,
 * slots 7, import 8, duplicates 9, limits 10, approvals 11, assist 12, photos 13, languages 14, months 15, typed 16,
 * record 17, codes 18, pins 19, verify 20, pay 21, outbox 22, schedule 23, themes 24, quiet 25, picker 26, head 27,
 * groups 28, text 29, surveyLooks 30, cards 31, scan 32.
 *
 * A wait's spinners, its inline bar and the overlay over a form (0.33, the loading part): cut from no rule, and styling
 * only its own elements — a ring, three dots, a bar's track, a veil — which no theme, no quiet look and no other part
 * reshapes (a theme speaks to them through the tokens, `--fd-spinner` and `--fd-bar`, alone). So it takes the last rank,
 * after the scan's, moving none: rank 33.
 *
 * A record sheet's furniture (0.37, the sheet part: @fieldia/viewer's sheet-styles.ts) — its ribbons, stat buttons,
 * badges' row, statusbar under the title, the attachment beside it — cut from this sheet's rules and the viewer's: it
 * goes first, rank 0, right after Fieldia's own sheet where its rules stood, so every part's sheet after it reshapes it
 * as before (on paper, the print part's). Every other rank one more than 0.36's.
 */
export const PART_RANK = { sheet: 0, print: 1, lines: 2, business: 3, survey: 4, files: 5, evidence: 6, phone: 7, slots: 8, import: 9, duplicates: 10, limits: 11, approvals: 12, assist: 13, photos: 14, languages: 15, months: 16, typed: 17, record: 18, codes: 19, pins: 20, verify: 21, pay: 22, outbox: 23, schedule: 24, themes: 25, quiet: 26, picker: 27, head: 28, groups: 29, text: 30, surveyLooks: 31, cards: 32, scan: 33, loading: 34 } as const;

/** A part's stylesheet in a document, once (by its id), in its place among Fieldia's (`PART_RANK`). */
export function installPartStyles(document: Document, id: string, css: string, rank: number): void {
  if (document.getElementById(id)) return;
  installStyles(document);
  const sheet = fieldiaStyle(document, css, id);
  sheet.setAttribute('data-fd-rank', String(rank));
  const later = [...document.querySelectorAll('style[data-fd-rank]')].find((other) => Number(other.getAttribute('data-fd-rank')) > rank);
  const looks = later ?? document.getElementById(LOOKS_ID);
  if (looks) looks.before(sheet);
  else (document.head ?? document.documentElement).append(sheet);
}
