import { SIZES } from '../facts.mjs';
import { c, code } from '../layout.mjs';

const ROWS = [
  ['char', 'One line of text', 'email, phone, url, password, tags (free text), time (HH:MM), color (#rrggbb), copy, embed (a page shown inline), repeat (an iCalendar repeat rule), one-time-code (a box per digit), qrcode, barcode (a code to scan), code (with @fieldia/code), monaco (with @fieldia/monaco)', 'size, pattern (the whole answer), patternHint, translate, requiredIn'],
  ['text', 'Several lines of text', 'copy, qrcode, code (with @fieldia/code), monaco (with @fieldia/monaco)', 'size, translate, requiredIn'],
  ['html', 'Formatted text with a toolbar, cleaned of scripts on every change', '', 'translate, requiredIn'],
  ['integer', 'A whole number', 'rating (stars), scale (1 to 10 buttons), progressbar, label, color (a tag colour, 0 to 11), barcode', 'min, max'],
  ['float', 'A decimal number', 'progressbar, label, duration (HH:MM), percentage, timer, place (a latitude, with @fieldia/map)', 'min, max, digits'],
  ['monetary', 'An amount of money', 'progressbar, label', 'currencyField or currency, min, max, digits, money'],
  ['boolean', 'Yes or no', 'toggle, priority (one star)', ''],
  ['date', 'A date — or a month alone, or a year alone', 'daterange', 'min, max, days, precision, hijri'],
  ['datetime', 'A date and a time, kept as an instant', 'daterange, timer, slots (booking a time from those free)', 'min, max, days, timeZone'],
  ['selection', 'One choice from a list, or several with multiple', 'radio, checkboxes, statusbar, priority (stars), dot (a state’s dot)', 'options, multiple, optionsFrom'],
  ['many2one', 'A link to one record of another model, found by typing', 'statusbar, path (a record of a tree as its path)', 'relation, filter'],
  ['many2many', 'Links to several records', 'tags, checkboxes, tree (several records of a tree, ticked)', 'relation, filter'],
  ['one2many', 'A table of lines that belong to this record', '', 'relation, fields; columns on the node'],
  ['reference', 'A link to a record of one of several models', '', 'models'],
  ['binary', 'A file, uploaded or dropped; several with multiple, as a list, thumbnails or cards, each opening in a viewer', 'pdf (shown inline)', 'accept, maxSize, multiple, minFiles, maxFiles, shrink'],
  ['image', 'An image, with a preview; several with multiple, as thumbnails, cards or a list', '', 'maxSize, multiple, minFiles, maxFiles, shrink'],
  ['json', 'Structured data, checked as it is typed', 'code (with @fieldia/code), monaco (with @fieldia/monaco), place and area (with @fieldia/map), address, pins (on a picture), distribution, tax-totals, payments, hours (a week’s opening hours)', ''],
  ['properties', 'Extra values, each edited with the field for its type', '', 'definitions, definitionsFrom'],
];

/** "currencyField or currency" → both names as code; "columns on the node" → the name as code. */
const optionText = (text) => text.replace(/\b(?!or\b|on\b|the\b|node\b)([a-zA-Z]+)\b/g, (name) => c(name));

export default {
  path: '/fields/',
  title: 'Fields',
  description: 'The eighteen Fieldia field types, how each can be shown, and how to add your own widget.',
  wide: true,
  body: `
<p class="lead">Every field has a ${c('type')}: what kind of value it holds. A field node can pick a ${c('widget')}, how that value is shown, and give it ${c('options')}. Leave the widget out and the type's own is used.</p>

<div class="table-scroll">
<table class="fields">
  <thead><tr><th>Type</th><th>Holds</th><th>Widgets</th><th>Options of its own</th></tr></thead>
  <tbody>
${ROWS.map(([type, holds, widgets, options]) => `    <tr><td>${c(type)}</td><td>${holds}</td><td>${widgets ? widgets.split(', ').map((w) => w.replace(/^\w+/, (name) => c(name))).join(', ') : '—'}</td><td>${options ? options.split(/, |; /).map(optionText).join(', ') : '—'}</td></tr>`).join('\n')}
  </tbody>
</table>
</div>
<p>Every type also takes ${c('label')}, ${c('help')}, ${c('required')}, ${c('readonly')} and ${c('default')}, and ${c('"copy": false')} for a value a copy of the record does not keep — a status, a number: the copy starts it as a new record does (<a href="/record/#copy">what a copy keeps</a>). To see them all at once, open <a href="/demos/plain/?page=fields&amp;skin=outlined">the every-field demo</a>.</p>
<p>A date's ${c('min')} and ${c('max')} are its earliest and latest day: a day, ${c('"2026-03-02"')}, or one counted from the day the form is opened, ${c('"today"')}, ${c('"today+30"')}, ${c('"today-7"')}; a date and time keeps them by the day it falls on. ${c('days')} are the days of the week it may fall on, ISO numbers from 1, Monday, to 7, Sunday: ${c('[1, 2, 3, 4, 5]')} refuses a weekend of Saturday and Sunday, ${c('[7, 1, 2, 3, 4]')} one of Friday and Saturday. A date's ${c('default')} may be ${c('"today"')}. A field with the widget ${c('email')}, ${c('url')}, ${c('phone')} or ${c('time')} is checked as one, and says what to type.</p>

<h2 id="months">A month alone, a year alone, and the Hijri calendar</h2>
<p>A date of a month alone — a billing period, a card's expiry — says ${c('"precision": "month"')}, and of a year alone — a building's year — ${c('"precision": "year"')}. Its box takes a month as people write one — <em>10/2026</em>, <em>2026-10</em>, <em>Oct 2026</em>, <em>أكتوبر ٢٠٢٦</em> — or four digits, and keeps its first day, ${c('"2026-10-01"')}, as every backend keeps a date; at rest it shows <em>Oct 2026</em> or <em>2026</em>, and so does a list. Its button opens a year's twelve months, or twelve years. A whole day typed or pasted gives its month, the day it leaves out said. Its ${c('min')} and ${c('max')} are kept by the month or the year: with ${c('"min": "today"')}, this month is still within it.</p>
<p>A date with ${c('"hijri": true')} is shown and typed in the Hijri calendar beside the Gregorian day it keeps, by Umm al-Qura's reckoning, as your browser's Intl keeps it: a second box reads <em>2 Jumada I 1448 AH</em> at rest — <em>2 جمادى الأولى 1448 هـ</em> on an Arabic page — and <em>02/05/1448</em> while it is typed in, in the page's order; a day typed in either box writes the other. A Hijri month has 29 or 30 days as Umm al-Qura says, and a day past them is said with the days it has, the field keeping the day it held. Its calendar shows each day's Hijri day under it; a list writes both days. The value stays the Gregorian day.</p>
${code(
  'json',
  `"first_rent": { "type": "date", "label": "First rent's month", "precision": "month", "min": "today" },
"built": { "type": "date", "label": "Building built in", "precision": "year", "max": "today" },
"starts_on": { "type": "date", "label": "Starts on", "hijri": true }`
)}
<p>In the designer: a date's Keeps (a day, a month, a year) and Hijri date beside it. Open <a href="/demos/plain/?page=lease&amp;skin=underline">the lease demo</a>.</p>

<h2 id="option-looks">Options with a second line, an icon or a colour</h2>
<p>A choice's options may say more than their words: a ${c('caption')} — a second line under them, a service's length and price, a plan's limits — an ${c('icon')}, by the name of one of Fieldia's icons (or your app's), and a ${c('color')}, #rrggbb, a dot beside them. Radios and checkboxes show them; a dropdown whose options have any is Fieldia's own list, never the browser's, which shows one line of words; a list that searches shows them too. Each option is still named by its words, its second line read after them.</p>
${code(
  'json',
  `"plan": { "type": "selection", "label": "Paid", "options": [
  { "value": "monthly", "label": "Monthly", "caption": "12 payments, on the first of each month", "icon": "calendar" },
  { "value": "yearly", "label": "Once a year", "caption": "1 payment, 3% off the rent", "icon": "money", "color": "#30c381" }
] }`
)}
<p>An option may stop being offered and still be a right answer where it is held — a channel a server no longer offers, a plan no longer sold: ${c('"hidden": true')} on it (format 0.14). No dropdown, Fieldia's own list, search, radio, checkbox or tag lists it or finds it by its words, unless the answer holds it: a record that does keeps it, shown by its words, never taken out, never refused on save, never said to be no longer offered — and once another is picked, it is not offered back. An option of your app's list may say it too.</p>
<p>A link's suggestions show what your data source gives of each record (<a href="/data/#related">what a link shows</a>): its picture, or its colour as Flectra numbers them, before its name; its first line of ${c('details')} under it — a staff member's role, a service's price — and its ${c('aside')} at the row's end. Each is named by its record's name alone, as it always was; what it shows besides describes it, read after the name. In the designer: a choice's <em>Describe the options</em>, then each option's Second line, Icon and Colour. Open <a href="/demos/plain/?page=template-appointment-booking&amp;theme=apple">the booking template</a>.</p>

<h2 id="masks">Masks and one-time codes</h2>
<p>A char field's node may type it to a mask — a national ID, an IBAN, a car plate: ${c('9')} is a digit, in any script, ${c('a')} a letter, ${c('*')} either, ${c('\\')} before a character that character itself, and ${c('[ ]')} round its end what may be left out; every other character is the mask's own, written in as the person types, and Backspace over one takes the character before it. A key no slot takes there is refused with why — <em>a digit goes here, not “x”</em> — said while the keys after it go in where they fit, never hidden; a paste is laid out against the mask, one with words round the value (<em>ID 1023456789</em>, <em>IBAN: SA03 …</em>) gives the one value in them, and one with none, or two, is refused whole, saying why. The field takes the characters typed once every slot it needs is filled, or as shown with ${c('"maskKeeps": "shown"')}; ${c('"upper": true')} writes its letters in capitals. Left before it is whole, what was typed stays, marked, with how many are still to type.</p>
${code(
  'json',
  `{ "type": "field", "id": "f-id", "field": "national_id", "options": { "mask": "9 999 999 999" } },
{ "type": "field", "id": "f-iban", "field": "iban", "options": { "mask": "aa99 **** **** **** **** **[** **** **** **]", "upper": true } },
{ "type": "field", "id": "f-plate", "field": "plate", "options": { "mask": "9999 aaa", "upper": true, "maskKeeps": "shown" } },
{ "type": "field", "id": "f-code", "field": "code", "widget": "one-time-code", "options": { "length": 6 } }`
)}
<p>A number or an amount with ${c('"shorthand": true')} in its node's options is typed as agents write big amounts: <em>3.5m</em>, <em>500k</em>, <em>1.2bn</em>, <em>٣٫٥ مليون</em>, <em>3,5 Mio.</em> — read on the digits, its word the power of ten it names in the page's language or English, and k, m and b anywhere. As it is typed the box says <em>3.5m is 3,500,000</em>; once left, it shows the whole amount. Open <a href="/demos/plain/?page=listing&amp;record=new&amp;skin=underline">the listing demo</a> and type a price of 6m.</p>
<p>${c('"widget": "one-time-code"')} draws a box for each digit — ${c('length')} 4 to 12, 6 unless said; ${c('letters')} for letters too — over one text box the phone's autofill of a code sent by SMS fills whole (${c('autocomplete="one-time-code"')}); a code pasted with its spaces or dashes lands across the boxes — a whole message pasted gives the one code of its length in it — and a screen reader reads one box by its label. The field takes the code once it is whole, so a step on its change can send it. In the designer: a short answer's Mask and Letters in capitals; the kind One-time code, with its Digits and Letters too.</p>

<h2 id="check-tree">A checkbox tree</h2>
<p>A ${c('many2many')} with ${c('"widget": "tree"')} picks several records of a tree at once — the areas a buyer wants, a doctor's specialties, a role's permissions — as a tree of boxes to tick. A branch's box is ticked when all under it are and part-ticked when some are; ticking it ticks all under it. Its records are the link's, each placed by its ${c('path')}, as the ${c('path')} picker's are (see <a href="/data/#related">what a link shows</a>). What the field keeps is ${c('keeps')}: every record ticked (${c('"all"')}, unless said, a branch's own record too once all under it are), a whole branch as its own record alone (${c('"top"')}: all of Nasr City kept as Nasr City), or the records with none under them alone (${c('"leaves"')}). A record the value holds that the tree does not show is kept as it is.</p>
<p>A search over the tree keeps the rows whose names have the words, with the branches they are in, open (${c('"search": false')} leaves it out); how many are chosen is said under it. It is used as a tree: ↓↑ move, → opens a branch or goes into it, ← closes it or goes up (the other way round right to left), Home and End, Space ticks, and typing a name's first letters goes to it.</p>
${code(
  'json',
  `"areas": { "type": "many2many", "label": "Areas wanted", "relation": "area" }

{ "type": "field", "id": "f-areas", "field": "areas", "widget": "tree", "options": { "keeps": "top" } }`
)}
<p>In the designer: a link to several records' <em>A tree to tick</em>, with its Keeps and A search over it. Open <a href="/demos/plain/?page=lead&amp;record=1&amp;skin=underline">a lead</a>: his areas wanted are a tree.</p>

<h2 id="phone">Phone numbers the world over</h2>
<p>A phone field is a text box until its page says how phone numbers are read: ${c('"phone"')}, with the ${c('country')} a number typed without its + is read in, and whether a number is ${c('shown')} at rest abroad's way, ${c('"international"')} (the default), or at home's, ${c('"national"')}. A field can say it for itself in its ${c('options')}, which win over the page's.</p>
${code(
  'json',
  `
{
  "fieldia": "0.13",
  "phone": { "country": "EG", "shown": "national" },
  "fields": { "mobile": { "type": "char", "label": "Mobile" }, "office": { "type": "char", "label": "Dubai office" } },
  "layout": { "type": "sections", "id": "s", "children": [
    { "type": "field", "id": "f-mobile", "field": "mobile", "widget": "phone" },
    { "type": "field", "id": "f-office", "field": "office", "widget": "phone", "options": { "country": "AE" } }
  ] }
}`
)}
<ul>
  <li><strong>Its country, picked or typed.</strong> Before the number, its country's flag and dialling code; pressed, a box to type in over every country, each with its flag and code — found by its name in the page's language or in English, its code (<em>ae</em>) or its dialling code (<em>+971</em>, <em>20</em>), the page's country and the reader's first. The arrows, Enter and Escape work it, typing on the flag opens it, and on a phone it is a sheet from the foot of the screen. ${c('"countries": "native"')}, on the page's ${c('phone')} or the field's ${c('options')}, puts the browser's own list there instead. "010 1234 5678" is read in the country picked, which starts as the field's or the page's; "+20 10 1234 5678", "0020 10 1234 5678" (or a +1 country's 011) in Egypt whatever was picked, the flag following the keys. No country is assumed: with none, a number is written with its +.</li>
  <li><strong>Checked by its country.</strong> How many digits a number has by how it starts, and whether any number there starts so: "010 1234 567" is too short, "014 1234 5678" no Egyptian number, and each is said in words under the box. The trunk digit typed after the code ("+44 (0)20…", "+20 010…") and the code typed without its + are read too, in any digits.</li>
  <li><strong>Kept as E.164</strong> — ${c('"+201012345678"')} — and shown at rest as the page says: ${c('+20 10 1234 5678')}, or ${c('010 1234 5678')} at home, a number of another country always abroad's way. A number kept another way (an older record's ${c('"+20 2 2345 6789"')}) is shown the same, and kept until it is changed.</li>
  <li><strong>Call and WhatsApp</strong> links beside a number that reads (${c('tel:+201012345678')}, ${c('https://wa.me/201012345678')}) — WhatsApp only where it may be a mobile, by how its country's mobiles start: a Cairo landline is called, never chatted with; where a country's mobiles cannot be told from its fixed lines (+1's), any number may be one. None beside a number that does not read — hidden, never disabled.</li>
  <li><strong>The input rules kept.</strong> A letter is refused, and said why, the keys after it held — left so, the box says letters are not allowed in a phone number, never that the digits are too short; a number that does not read stays as it was typed, marked, with why, the field keeping what it held, and the save refuses it.</li>
  <li><strong>A list writes them as people read them.</strong> A list's column with ${c('"cells": { "phone": { "widget": "phone" } }')} on a page with ${c('phone')} shows ${c('02 2345 6789')} and ${c('+971 50 123 4567')}; a table's phone cells are the phone box.</li>
</ul>
<p>The country table — every country's dialling code, the lengths its numbers have by how they start, and how they are written in groups — is made from libphonenumber's metadata and comes with the box in a part of its own, ${c('fieldia.phone.js')} (${SIZES.phone} KB gzipped), the first time a page shows such a phone; libphonenumber's own smallest build is 34. A page that says nothing of phones never downloads it. In the designer: the screen's Phone numbers, Phone country to start on and Phone numbers shown; a phone field's Country to start on and Shown.</p>

<h2 id="languages">One text in several languages</h2>
<p>A listing's title read on a portal in Arabic and in English, a service's name on a clinic's site in both: a line, a paragraph or formatted text says the languages it is kept in, ${c('translate')}, each typed by a person — Fieldia never translates it, nor offers to. Its value is an object of each language's text by its tag, a language not typed yet left out, none typed no value at all.</p>
${code(
  'json',
  `
{
  "fields": {
    "title": { "type": "char", "label": "Title", "translate": ["ar", "en"], "required": true, "size": 80 },
    "description": { "type": "text", "label": "Description", "translate": ["ar", "en"], "required": true, "requiredIn": ["en"] }
  }
}

// its value, as the data source loads and saves it
{ "title": { "ar": "شقة بإطلالة على النيل", "en": "Nile-view flat" }, "description": { "en": "Three bedrooms." } }`
)}
<ul>
  <li><strong>A switch over its box</strong>, one press for each language, named in itself — <em>English</em>, <em>العربية</em> — the reader's language first (the page's), and the box under it that language's: the field's own box, its most characters counted and its keys held as any, written its own way — Arabic right to left on an English page, English left to right on an Arabic one. The arrows move along the switch (mirrored right to left), Home and End to its ends. A language not typed yet has a ring on its press, and one a required answer still needs a dot; a screen reader is told which.</li>
  <li><strong>Required in the languages the page says.</strong> ${c('required')} asks for every language, ${c('requiredIn')} for some of them: <em>Title is required in Arabic</em>, <em>Description is required in English</em>; a save refused so takes the focus to the language still to type. Each language's text is held to the field's ${c('size')} and ${c('pattern')}, the problem naming the language: <em>Title (English) is 4 characters too long: shorten it to 80</em>.</li>
  <li><strong>Read in the reader's language.</strong> A list's cell and a card show the text in the reader's language — else in the field's first it was typed in, marked with that language's code (<em>EN</em>), said as <em>in English</em> — written its own way; a value shown as words (a record's name in its crumb, a sentence) is the reader's too.</li>
  <li><strong>Found in either.</strong> A list's search for <em>villa</em> or <em>فيلا</em> finds it: a condition on such a text holds where it holds in any of its languages (the data source's to answer so; the memory source does).</li>
  <li><strong>A source that keeps one language.</strong> A plain text loaded for such a field is read as its first language's, and saved as the object once changed. An app whose server keeps each language apart — Flectra's translated fields, a ${c('name_ar')} and a ${c('name_en')} column — builds the object as it loads and splits it as it saves.</li>
</ul>
<p>It comes in a part of its own, ${c('fieldia.languages.js')}, with its checks, the first time a page with one is shown; a page with none never downloads it. A table's line keeps one language. In the designer: a short answer's, a paragraph's or formatted text's <em>Typed in several languages</em>, its languages, and, while it is required, <em>Required in</em>. <a href="/demos/plain/?page=listing-languages&amp;record=2&amp;skin=underline">See a listing in Arabic and English</a>, and <a href="/demos/plain/?page=services-languages&amp;skin=underline">a clinic's services named in both</a>.</p>
<p>A list whose cells change in place never opens such a field's cell — its languages are typed under the switch, on the record's page — and AI help fills the one language the person is looking at, never the others (<a href="/data/#ai">AI help</a>). Such a text is typed as words: a mask or shorthand on it is refused, a link's words fill none of its languages, a record template keeps it whole and lays both, and ${c('pageFromSchema')} keeps the languages Fieldia's own fields name (a backend's ${c('translate: true')} is typed in one, said in its notes). <strong>Not done yet</strong>, for 0.29: the exported ${c('matchesFilter')} judges one text (the memory source finds a record by any of its languages); Export writes the reader's language alone, and Import reads one text, taken as the first language; the quiet look leaves the switch's tabs boxed; a map's pins and cards show the reader's language without its mark.</p>

<h2 id="scan">Scanning a code with the camera</h2>
<p>A field whose node says ${c('options.scan')} gets a Scan button at the end of its box: a line of words, a paragraph, a link to another record, a table's column, or a table of lines that counts what is scanned. The camera opens in a sheet over the page — the back camera on a phone — and a code read fills the field, with a beep where the browser lets it and a buzz on a phone; Escape, × and Type it instead close it, and the camera stops the moment it closes. It reads QR codes, DataMatrix, EAN-13 and EAN-8, UPC-A and UPC-E, Code 128 and Code 39 — ${c('formats')} keeps it to some, and a code of another kind held up is said: <em>“This code has no Lot in it.”</em> A scanner gun plugged in types into the box, and what it typed is read as the camera reads it once Enter is pressed or the box is left — a patient found by her card's code, a box's code filling the product, the lot and the expiry — while words a person types stay as typed. A table counted by scanning has a box in its sheet to type a code whose label will not scan.</p>
${code(
  'json',
  `
{ "type": "field", "id": "f-patient", "field": "patient_id", "options": { "scan": { "by": "card" } } },
{ "type": "field", "id": "f-lines", "field": "line_ids", "columns": ["product_id", "lot", "expiry"],
  "cells": { "lot": { "options": { "scan": {
    "formats": ["data_matrix"], "part": "10",
    "fills": { "expiry": "17", "product_id": { "part": "01", "by": "gtin" } } } } } } },
{ "type": "field", "id": "f-count", "field": "count_ids",
  "options": { "scan": { "field": "product_id", "count": "counted", "by": "barcode" } } }
`
)}
<ul>
  <li><strong>A link finds its record by the code</strong> through the data source's ${c('search')}: by the field of its records that holds their codes (${c('by')}, asked as the search's filter), else by name, the name itself first. One record is taken; none, or several, is said in the sheet, which reads on. A GTIN of 14 digits is found as the 13 or 12 a shop keeps.</li>
  <li><strong>A medicine's GS1 DataMatrix fills a line in one read.</strong> ${c('part')} is the part the field takes by its Application Identifier — ${c('"10"')} a lot, ${c('"21"')} a serial number, ${c('"17"')} an expiry — and ${c('fills')} the other fields the same code fills: the product by its GTIN, the expiry as the day it names. A code without the part is said, and the camera reads on.</li>
  <li><strong>A table counted</strong> (${c('field')} and ${c('count')}): each read adds one to the line of what it names, or a line with one; the sheet stays open saying each count until Done, and an item held still is counted once.</li>
  <li><strong>No camera, no stop.</strong> Where the camera is not allowed, there is none, another app holds it or the page cannot use one, the field says why beside its button and the cursor waits in its box, to type.</li>
</ul>
<p>Where the browser reads codes itself (${c('BarcodeDetector')}: Chrome on Android, ChromeOS and macOS) nothing more is downloaded. Elsewhere — Safari on an iPhone, Firefox, Chrome on Windows and Linux — ZXing's readers come in a part of their own, ${c('fieldia.decode.js')} (${SIZES.decode} KB gzipped), the first time Scan is pressed there. The button and the sheet are ${c('fieldia.scan.js')} (${SIZES.scan} KB gzipped), loaded with a page that scans. An app with its own scanning library hands it over with ${c('useCodeReader')}. In the designer: a field's Scan with the camera, and for a link the field its records keep their code in. Try it on <a href="/demos/plain/?page=clinic-treatment&amp;record=1&amp;skin=outlined">a clinic's treatment</a> and <a href="/demos/plain/?page=stock-count&amp;record=1&amp;skin=outlined">a shelf's stock count</a>, with <a href="/demos/samples/codes-to-scan.html">the codes to scan</a> on another screen.</p>

<h2 id="time-zones">Time zones</h2>
<p>A page may name the time zone its dates and times are in — a branch's, a clinic's — by its IANA name, and a date and time field its own: a flight's departure in its airport's. A date and time is kept as an instant, as always; it is shown and typed on the zone's clock wherever the person is, with the zone's short name beside its box where the browser's zone is another, and after it in words: <em>15 Oct 2026, 14:30 CEST</em>, which a paste reads back. Today is the zone's day: a date's default ${c('"today"')}, its earliest and latest counted from today, ${c('today()')}, a rule's past and future, and a booking's days. Without ${c('timeZone')}, the browser's own zone, as before.</p>
${code(
  'json',
  `
{
  "timeZone": "Europe/Berlin",
  "fields": {
    "call_back": { "type": "datetime", "label": "Call back at" },
    "flight": { "type": "datetime", "label": "Departs", "timeZone": "Africa/Cairo" }
  }
}`
)}
<p>On the night the clocks change, a time may not exist, or exist twice. Neither is ever moved in silence: <em>there is no 02:30 on 29 Mar 2026 in Central European Time: the clocks go from 02:00 to 03:00</em>; and <em>02:30 comes twice on 25 Oct 2026 in Central European Time, as the clocks go back; write 02:30 +02:00 or 02:30 +01:00</em> — the box keeps what was typed until an offset, or the zone's short name (${c('02:30 CEST')}), says which. A box shows such a time with its zone's short name after it, so it reads back as the same instant. A zone the browser does not know is refused as the page is read. In the designer: the screen's Time zone, and a date and time's.</p>

<h2 id="slots">Booking slots</h2>
<p>${c('"widget": "slots"')} on a date and time books a time from those your app has free: a month whose days are shaded by how they are booked — free times left, fully booked, closed, a holiday by its name — beside the chosen day's free times as chips, all asked of the data source's <a href="/data/#slots">${c('slots')}</a>, on the field's zone's clock. The arrows move across the days, the day's times following; Enter goes to its times, the arrows move among them, and Enter books one. A time someone else booked meanwhile is said when it is picked, and never booked — nor the time that slides under the pointer as the day's times close up: a double-click's second click books nothing, and what was said stays until another time is picked. Where the zone is not the browser's, a note under the picker names it all year (<em>Times are Central European Time</em>), and the booking chosen says its season's short name beside its times: <em>10:00 to 10:45 CET</em> on 26 October, CEST the week before. Without ${c('slots')} in the data source, it is the date and time box. Open <a href="/demos/plain/?page=test-drive&amp;skin=outlined">the test drive demo</a>.</p>
${code(
  'json',
  `
{ "type": "field", "id": "f-start", "field": "start", "widget": "slots",
  "options": { "schedule": "showroom", "length": 45, "between": 15, "endField": "stop", "dependsOn": ["car"] } }`
)}
<p>${c('schedule')} names what the app is asked for (the field's name unless said); ${c('length')} and ${c('between')} are the minutes a booking lasts and those kept free after it, unless the app says; ${c('endField')}, a date and time, takes the booking's end; ${c('dependsOn')}, the fields whose change asks again. In the designer: the kind Booking slots, with its Schedule, Minutes a booking lasts, Minutes kept free after one, Its end in, Asked again when, and Time zone.</p>

<h2 id="repeat">A repeat rule</h2>
<p>${c('"widget": "repeat"')} on a char field says how often something comes back — a treatment course, a hearing, a check: every day, every week on the days ticked, every month on a day, on its last, or on the first Monday; every so many; never ending, until a day, or a number of times. Its value is an iCalendar rule (RFC 5545's RRULE), which a calendar or your server reads as it is, said in words under its boxes, at rest and in a list's column: <em>Every 2 weeks on Tuesday and Thursday, 6 times</em>. ${c('startField')} names the date it starts from: a new week's day and a month's day come from it. A rule the box cannot change (an hour, several days of a month) is kept as it is and said so. Its numbers and its end day are Fieldia's own boxes, with their input rules. In the designer: the kind Repeat rule.</p>
${code(
  'json',
  `
{ "type": "field", "id": "f-sessions", "field": "sessions", "widget": "repeat", "options": { "startField": "first_session" } }
// "sessions": "FREQ=WEEKLY;INTERVAL=2;BYDAY=TU,TH;COUNT=6"`
)}

<h2 id="hours">A week's opening hours</h2>
<p>${c('"widget": "hours"')} on a json field is a week's opening hours: a row a weekday, open or closed, its shifts from and to — <em>Add a break</em> splits the last at its middle — a shift taken away, and a day's hours copied to every day. Its value is what a booking schedule reads (the memory source's ${c('scheduleSlots')} reads it as ${c('hours')}): by ISO weekday, ${c('"1"')} Monday to ${c('"7"')} Sunday, each day's shifts in order; a day not named is closed. A shift that ends before it starts, or overlaps another, is said under its day and the record is not saved until it is put right. ${c('weekStart')} (1 to 7) is the day its week starts on; without it, the week's first day where the page is read (${c('firstWeekday')}: an English page read in Cairo from Saturday, in London from Monday, in New York from Sunday), as a repeat's days are offered. At rest and in a list's column: <em>Mon–Fri 09:00–13:00, 14:00–18:00 · Sat 10:00–14:00 · Sun closed</em>. In the designer: the kind Opening hours.</p>
${code(
  'json',
  `
{ "1": [["09:00", "13:00"], ["14:00", "18:00"]], "2": [["09:00", "18:00"]], "6": [["10:00", "14:00"]] }`
)}

<h2 id="options">Widget options</h2>
<p>A node's ${c('options')} tune its widget. An option whose name ends in ${c('Field')} names another field of the page, and the format checks that it exists.</p>
${code(
  'json',
  `
{
  "type": "field", "id": "f-spent", "field": "spent",
  "widget": "progressbar",
  "options": { "maxField": "budget" }
}`
)}
<div class="table-scroll">
<table>
  <thead><tr><th>Widget</th><th>Options</th></tr></thead>
  <tbody>
    <tr><td>${c('progressbar')}</td><td>${c('max')} (the field's own, else 100), ${c('maxField')}, ${c('color')} (${c('auto')}: red under 30 %, yellow under 70 %, green from there; or a fixed ${c('success')}, ${c('warning')}, ${c('danger')}, ${c('info')}), ${c('showPercent')}, ${c('editable')} (a box beside the bar)</td></tr>
    <tr><td>${c('label')}</td><td>${c('prefix')}, ${c('suffix')}, or ${c('prefixField')}, ${c('suffixField')} to take them from another field: “240.0 m”, “370,000.00 EGP”</td></tr>
    <tr><td>${c('tags')} on a ${c('char')}</td><td>${c('suggestions')} (a list of words), ${c('separator')} (${c('","')}), ${c('max')} (at most so many). Kept as ${c('"oak, glass"')}</td></tr>
    <tr><td>a ${c('char')} or ${c('text')} with a ${c('size')}</td><td>A count of characters under the box, ${c('"12 / 100"')}: a paste past it is kept whole, the count turns red, and the field says once, under its box, how much too long it is. A ${c('text')} takes ${c('rows')} (3) and grows as it is typed in unless ${c('autoGrow')} is ${c('false')}</td></tr>
    <tr><td>an ${c('integer')} or ${c('float')}</td><td>${c('prefix')}, ${c('suffix')}: a unit inside the box, before or after the number: ${c('"kg"')}, ${c('"°C"')}, ${c('"%"')}</td></tr>
    <tr><td>${c('radio')}, ${c('rating')}, ${c('scale')}, ${c('buttons')} on a ${c('boolean')}, ${c('slider')}, pictures to pick</td><td>One answer that need not be given shows <em>Clear selection</em> once picked; ${c('clear')}: ${c('false')} leaves it out, as an ERP's radios and priority stars have none — a rating's star picked, clicked again, then takes the answer away. A rating of one star (${c('max')} 1, a priority) never shows it: its second click takes the star away</td></tr>
    <tr><td>${c('rating')}</td><td>${c('icon')}: ${c('"heart"')}, ${c('"thumb"')} or ${c('"number"')} instead of stars; ${c('startLabel')}, ${c('endLabel')}: words at each end</td></tr>
    <tr><td>${c('scale')}</td><td>${c('startLabel')}, ${c('endLabel')}; ${c('nps')}: ${c('true')} colours a 0 to 10 scale as NPS, 0–6, 7–8 and 9–10 apart</td></tr>
    <tr><td>${c('slider')}</td><td>${c('step')} (1), ${c('startLabel')}, ${c('endLabel')}. Until it is moved it shows no value: a hollow ring at the start of a track with nothing filled, and <em>Not answered</em> beside it, never a knob halfway; a press or a key answers from there</td></tr>
    <tr><td>${c('time')} on a ${c('char')}</td><td>${c('min')}, ${c('max')} (${c('"09:00"')}), ${c('step')} in minutes</td></tr>
    <tr><td>${c('statusbar')}</td><td>${c('clickable')}, ${c('visibleStates')}. On a ${c('many2one')} its steps are the records the link may point to. ${c('durationsField')}: a ${c('json')} field holding the seconds spent in each step, by the step's value or stage's id, shown on each step (3d, 5h); ${c('fold')}: stages whose record is folded go under a ⋯ menu at the end, unless the record stands on one; ${c('saves')}: a click also saves the record, as Flectra's. Where its steps are wider than their room (a phone), the strip scrolls: the step the record is in is scrolled into view, at rest it starts on a step, never one cut mid-word, and each edge with more steps past it fades, with a sign that it scrolls</td></tr>
    <tr><td>${c('badge')} on a ${c('selection')}</td><td>The chosen option's words in a pill, as Flectra's ${c('widget="badge"')}; ${c('tones')}: a tone for each value, ${c('{ "high": "danger", "low": "success" }')}, muted for one given none</td></tr>
    <tr><td>a ${c('monetary')} field</td><td>The currency's symbol inside the box, where the page's language writes it for that currency, as every total and cell of the page does (the field's ${c('money')} ${c('at')} moves it everywhere the field is written); ${c('pickCurrency')}: a currency box beside the amount</td></tr>
    <tr><td>a ${c('date')} or ${c('datetime')}</td><td>${c('weekNumbers')}: a calendar beside the date, with ISO week numbers, each row an ISO week from Monday (without them, each row starts on the week's first day where the page is read, ${c('firstWeekday')}); on a ${c('datetime')}, ${c('step')} in minutes</td></tr>
    <tr><td>a ${c('binary')} or ${c('image')} field</td><td>${c('files')}: ${c('"list"')} (a file's default), ${c('"thumbnails"')} (an image's) or ${c('"cards"')}: a picture over each file's name and size, the name in two lines at most, cut in the middle so its extension stays; ${c('filesSwitch')}: ${c('true')} puts List and Cards (or Thumbnails, when the page shows thumbnails) over the files, for the person filling the form to choose, kept with the page's preferences; ${c('camera')}: ${c('true')} has a phone offer its rear camera, ${c('"user"')} its front one</td></tr>
    <tr><td>a ${c('char')}, ${c('text')} or ${c('html')} field</td><td>${c('rewrite')}: AI help by your app's own model — ${c('["draft", "polish"]')} (or ${c('true')}): <em>Draft</em> writes it from the record, <em>Polish</em> makes the words there clearer, and ${c('{ "how": "formal", "label": "More formal" }')} a tool of your own; each answer shown under the field to accept or reject, with Undo: see <a href="/data/#ai">AI help</a>. Hidden where the data source has no ${c('rewrite')}.; on a ${c('binary')}, ${c('record')}: ${c('"audio"')}, ${c('"video"')} or both records <a href="#recording">a voice note or a short film on the page</a>, each at most ${c('maxSeconds')} long</td></tr>
    <tr><td>an ${c('html')} field</td><td>${c('toolbar')}: ${c('false')} leaves the formatting toolbar off. The toolbar's Heading makes a heading in one press. As a work item's text: ${c('toolbar')} ${c('"focus"')} — no edge and no toolbar at rest, a light box when pointed at, the toolbar inside the box while worked in — at ${c('toolbarAt')} ${c('"top"')} or ${c('"bottom"')}; ${c('tools')}: which, in order, of ${c('bold')}, ${c('italic')}, ${c('underline')}, ${c('bulletList')}, ${c('numberList')}, ${c('highlight')}, ${c('colour')}, ${c('emoji')}, ${c('outdent')}, ${c('indent')}, ${c('strike')}, ${c('size')}, ${c('code')}, ${c('mention')}, ${c('reference')}, ${c('clearFormatting')}, ${c('image')}, ${c('link')}, ${c('unlink')}, ${c('taskList')}, ${c('heading')}, ${c('attach')}, ${c('table')} — those with no room go under “…”; what is pasted from Word, Excel, Google Docs or a page comes in plain in either editor — headings, marks, links, lists, tables and alignment kept; fonts, colours and widths left behind, though what is copied from a Fieldia editor keeps its own colours, highlights and sizes — and ${c('table')} puts one in at a size picked on a grid, adds and takes away rows and columns where the cursor is, sets its header row, and Tab goes from cell to cell; ${c('editor')}: ${c('"markdown"')} shows the text as it reads and edits it as Markdown in a card with a Preview, still stored as clean HTML — empty, with no ${c('placeholder')}, alone in a group whose heading holds its ✎, it takes no room until that ✎ starts it; ${c('edit')}: ${c('"button"')} reads the rich editor first too — its text formatted, links that open, pictures in place — with Edit (✎) in its group's heading; Edit, Enter or a press on its words opens the editor, Done or a press outside keeps what was typed, Escape puts it back, and empty it is its editor at rest; ${c('switchEditor')}: ${c('true')} offers the other editor, asking first when formatting would be lost; ${c('mention')}: ${c('{ "model": "res.users" }')} and ${c('references')}: ${c('[{ "key": "#", "model": "work.item", "label": "Work item", "icon": "hash" }]')} find people after @ and records after their key, with your data source's ${c('search')}</td></tr>
    <tr><td>${c('links')} on a ${c('many2many')}</td><td>A work item's links: ${c('add')}: ${c('"menu"')} — Add link opens Existing item (a search) and New item (a new record in a dialog) — or ${c('"search"')}; ${c('addLabel')}: its words; ${c('help')}: words in a light box while none is linked, ${c('[words](https://…)')} as links, with ${c('helpIcon')} before them — white on a tile of ${c('helpTile')}'s colour (${c('"#d84a12"')}), as a tracker marks its code's links; ${c('emptyLink')}: a link in the empty box that finds an existing record. Each record linked opens from its name, and goes with its ×</td></tr>
    <tr><td>a ${c('many2one')} or ${c('many2many')}</td><td>${c('create')}: ${c('false')} never offers to make a record from what was typed. With dialogs, both end their list with Search more… when it has no room, and open a linked record — a ${c('many2many')} from its tag — unless ${c('open')} is ${c('false')}, Flectra's ${c('no_open')}. ${c('avatar')}: ${c('true')} shows the record's picture before its name, or its initials (Flectra's avatar widgets) — and in the quiet look, while no one is picked, a person's outline before the node's ${c('placeholder')}, “No one selected”; on a ${c('many2one')}, ${c('details')}: ${c('true')} shows lines of the record under the link — an address, a tax number, as Flectra's ${c('show_address')}; on a ${c('many2many')}, ${c('colors')}: ${c('true')} draws each tag in its record's colour, 1 to 11 as Flectra numbers them (${c('color_field')}). The picture, lines and colour come from the data source, with each record it finds or loads — see <a href="/data/#related">what a link shows</a></td></tr>
    <tr><td>${c('photos')} on an ${c('image')} field with ${c('multiple')}</td><td>${c('cover')} (${c('true')}): the first photo is the cover, marked so; ${c('captions')}: ${c('true')} puts a caption under each photo; ${c('edit')} (${c('true')}): Crop and turn on each photo; ${c('keepOriginal')} (${c('true')}): the photo as it was kept beside one cropped; ${c('aspect')}: the shape every crop keeps, ${c('"4:3"')}: <a href="#photos">a photo set</a></td></tr>
    <tr><td>a ${c('char')}, ${c('text')} or ${c('many2one')} drawn as its box, a table's column, a ${c('one2many')} counted</td><td>${c('scan')}: ${c('true')}, or ${c('formats')}, ${c('by')}, ${c('part')}, ${c('fills')}, ${c('sound')}, and a table's ${c('field')} and ${c('count')}: a Scan button that reads a code with the camera — <a href="#scan">scanning a code</a></td></tr>
    <tr><td>${c('signature')} on a ${c('binary')}</td><td>${c('color')} (${c('"#1b2a5c"')}) and ${c('penWidth')} (3): the pen; the node's ${c('placeholder')}: words on the blank pad; ${c('footerLabel')}: words kept under it; ${c('upload')}: ${c('true')} lets a picture of a signature be uploaded. Undo takes the last stroke away; a typed name is kept as the value's ${c('text')}. ${c('signs')}: ${c('"form"')} or the fields by name, and ${c('signerField')}: <a href="#signature">a signature that signs the answers</a></td></tr>
    <tr><td>${c('address')} on a ${c('json')}</td><td>${c('parts')}: which, of ${c('street')}, ${c('line2')}, ${c('city')}, ${c('region')}, ${c('postcode')}, ${c('country')} (the first, third, fifth and sixth unless it says); ${c('requiredParts')}: those that must be filled, each asked for by name; ${c('country')}: the ISO code it starts on. The country is chosen from a list in the page's language and kept as its code, ${c('"EG"')}</td></tr>
    <tr><td>a ${c('one2many')} as a table</td><td>${c('min')}: lines at least, a new table starting with them; ${c('max')}: at most; ${c('addLabel')}: the Add button's words, and ${c('addSectionLabel')}, ${c('addNoteLabel')} those of its section's and note's (the grid takes the three too); ${c('emptyLabel')}: a sentence while there is no line; ${c('confirmDelete')}: ${c('true')} asks before a line with something in it goes. A line moves by its grip, or by Alt+↑/↓ from inside it</td></tr>
    <tr><td>${c('duration')} on a ${c('float')}</td><td>Hours as HH:MM, typed so or as ${c('6.5')}: Flectra's ${c('float_time')}. ${c('suffix')}: words after it in its box, ${c('"hours"')}</td></tr>
    <tr><td>${c('percentage')} on a ${c('float')}</td><td>A fraction shown and typed as a per cent: ${c('0.25')} is 25 %, with the field's ${c('digits')} at the most</td></tr>
    <tr><td>${c('priority')}</td><td>Stars over a ${c('selection')}, the first option none — ${c('"0"')}…${c('"3"')} is three — or one over a ${c('boolean')}; the star picked, clicked again, takes them back to none</td></tr>
    <tr><td>${c('dot')} on a ${c('selection')}</td><td>A state's dot with a menu of the states. ${c('tones')}: a tone by value, ${c('{ "blocked": "danger" }')} (else ${c('normal')} grey, ${c('blocked')} red, ${c('done')} green, then by place); ${c('colours')}: an exact colour by value, ${c('{ "active": "#007acc" }')}, over its tone; ${c('label')}: ${c('true')} shows the state's words beside it; ${c('listDots')}: ${c('false')} lists the states as Fieldia's own list does, a tick by the one picked and no dots, at the start of the value's box and as wide — as a work tracker's State. A press on its words opens it too, and a field with a lead slot before its value (a work item's band) holds the dot there</td></tr>
    <tr><td>a ${c('selection')} with no widget</td><td>${c('list')}: ${c('"own"')} draws it in Fieldia's own list in place of the browser's — its value as words on a button, and a list with a tick by the option picked, used with ↓↑, Home, End, Enter, Escape and by typing an option's first letters; Delete empties a choice that need not be made. As a work tracker's Priority and Severity</td></tr>
    <tr><td>${c('path')} on a ${c('many2one')}</td><td>A record of a tree — an area, an iteration — shown as its path, ${c('"Portal\\Sprint 14"')}, from the record's ${c('path')} (its names from the top down; see <a href="/data/#related">what a link shows</a>). Its list, as wide as its box: Suggestions (the value and the person's latest picks of the model, kept in the viewer's preferences under ${c('recent:&lt;model&gt;')}), then the tree folded to the value's branch, each row's ${c('aside')} — an iteration's dates — at its end. Typing shows the records whose path has the words, flat. ↓↑ move, → opens a branch or goes into it, ← closes it or goes up (the other way round right to left), Enter picks, Escape puts back. ${c('separator')} (${c('"\\"')}), ${c('suggestions')} (5; 0 for none), ${c('tree')} (${c('false')} leaves it out)</td></tr>
    <tr><td>${c('tree')} on a ${c('many2many')}</td><td>Several records of a tree ticked — <a href="#check-tree">a checkbox tree</a>. ${c('keeps')}: ${c('"all"')} every record ticked, ${c('"top"')} a whole branch as its own record, ${c('"leaves"')} the records with none under them; ${c('search')}: ${c('false')} leaves its search out</td></tr>
    <tr><td>a ${c('many2many')}, or ${c('tags')} on a ${c('char')}</td><td>${c('adder')}: ${c('"button"')} adds tags from a button — its words the node's ${c('placeholder')}, else “Add Tags” — that turns into the tag box; Enter adds the tag typed (an existing one by its name, or a new one) and the button comes back, as it does on Escape and when the box is left. As a work tracker's Add Tag</td></tr>
    <tr><td>${c('daterange')} on a ${c('date')} or ${c('datetime')}</td><td>${c('endField')}: the field of the last day. One box from → to, typed in or picked on a calendar</td></tr>
    <tr><td>${c('timer')}</td><td>On a ${c('float')}: the time logged, ${c('unit')} ${c('"minutes"')} when kept in minutes, and ${c('startField')}, a ${c('datetime')} it runs from while set. On a ${c('datetime')}: the time since it</td></tr>
    <tr><td>${c('color')}</td><td>On an ${c('integer')}, Flectra's twelve tag colours from a palette (0 none); on a ${c('char')}, a colour as ${c('#rrggbb')}</td></tr>
    <tr><td>${c('copy')}</td><td>The value and a Copy button</td></tr>
    <tr><td>${c('pdf')} on a ${c('binary')}, ${c('embed')} on a ${c('char')}</td><td>${c('height')} in pixels (480): the browser's own viewer of a PDF, or of the web page at the address, beside a link to open it in a tab — another site's page in its own origin, a page of yours in none (it never reaches the form's page), so its scripts need ${c('Access-Control-Allow-Origin')} from your server, as GitHub Pages and most CDNs send</td></tr>
    <tr><td>${c('distribution')} on a ${c('json')}</td><td>${c('model')}: the accounts' (${c('"account.analytic.account"')})</td></tr>
    <tr><td>${c('tax-totals')} on a ${c('json')}</td><td>${c('currencyField')} or ${c('currency')}; ${c('editable')}: ${c('true')} lets the tax amounts be typed while the field is not read-only</td></tr>
    <tr><td>${c('payments')} on a ${c('json')}</td><td>${c('currencyField')}, ${c('dueField')} (the amount still due), ${c('model')} of a payment's page (${c('"account.payment"')})</td></tr>
    <tr><td>a ${c('properties')} field</td><td>${c('columns')}: ${c('2')} lays them side by side; ${c('add')}: ${c('true')}, with ${c('definitionsFrom')}, offers Add a property in place</td></tr>
    <tr><td>${c('cards')} on a ${c('one2many')}</td><td>${c('min')}, ${c('max')}, ${c('itemLabel')} (a card's title), ${c('addLabel')}. Each card moves up and down by its arrows, and is copied, answers and all, right after itself</td></tr>
  </tbody>
</table>
</div>

<h2 id="files">Files and photos</h2>
<p>Where the data source stores files (its ${c('upload')}), each file goes to your store as soon as it is picked: a field of files or pictures shows it on its way — its picture, a bar that fills, where it is in words, × to cancel it, and Retry when it did not get there — and then holds its link alone. Save waits for files still going, saying so. See <a href="/data/#upload">files stored as they are picked</a>.</p>
<p>A field's ${c('shrink')} makes its photos smaller before they are kept: JPEG, PNG and WebP pictures (and HEIC, where the browser reads it) whose longest side is over ${c('maxSide')} pixels are drawn again that size, standing as they were taken (their EXIF turn applied), and written at ${c('quality')}. A photo already that small is kept as it is, none is made larger, and a smaller one is taken only when it is smaller in bytes. A field's ${c('maxSize')} is checked once a photo is made smaller, so a 12 MB photo from a phone fits a field of 5 MB.</p>
${code(
  'json',
  `
"photos": {
  "type": "image",
  "label": "Photos",
  "multiple": true,
  "maxFiles": 20,
  "maxSize": 5242880,
  "shrink": { "maxSide": 1600, "quality": 0.82 }
}`
)}
<ul>
  <li>Without ${c('shrink')}, a picture field makes its photos smaller where the data source stores files — 2048 pixels at 0.85 — and keeps them as they are where it does not; a file field keeps every file as it is.</li>
  <li>${c('"shrink": false')} keeps every photo as it was taken. ${c('maxSide')} runs from 160 to 16384, ${c('quality')} from 0.3 to 1; either may be left out.</li>
  <li>A GIF (it may move) and an SVG are never touched. A signature's picture uploaded is made smaller as a picture field's photos are.</li>
  <li>In the designer, a file or picture field's card and panel set it: <em>Make photos smaller</em>, then <em>Photo quality</em>.</li>
</ul>
<p>${c('shrinkPhoto(file, { maxSide, quality })')} from ${c('@fieldia/widgets')} does the same for your own code.</p>

<h2 id="photos">A photo set</h2>
<p>A listing's photos, a product's gallery, a clinic's before and after: a picture field of several photos drawn as ${c('"widget": "photos"')} shows them as tiles in the order a person puts them. The first is the cover — marked so, and what a list's card and a map's pin show — and each photo is cropped and turned in place, with a caption under it where the page asks.</p>
${code(
  'json',
  `
{
  "type": "field",
  "id": "f-photos",
  "field": "photos",
  "widget": "photos",
  "options": { "captions": true, "aspect": "4:3", "camera": true }
}`
)}
<ul>
  <li><strong>In order.</strong> A photo is dragged to its place, the others making room as it passes — on a phone, a finger rests on it a moment first, so a swipe still scrolls — or moved with Alt and an arrow key (Home and End to either end, mirrored right to left), each move said: “Kitchen.jpg moved to place 2 of 6”. Escape puts a drag back. <em>Make cover</em> puts a photo first; ${c('"cover": false')} marks none, for sets with no cover, such as a clinic's angles.</li>
  <li><strong>Cropped and turned in place.</strong> <em>Crop and turn</em> opens the photo in a dialog: the part kept dragged, sized by a corner or moved by the arrow keys (Shift and an arrow sizes it), kept to ${c('aspect')} — or to a shape the person picks where the page names none — and turned a quarter at a time. The picture made takes the photo's place, stored through your data source's ${c('upload')} at once where it has one, and the photo as it was is kept beside it, so cropping again starts from it and <em>Put back the original</em> brings it back. ${c('"keepOriginal": false')} keeps none; ${c('"edit": false')} offers no crop.</li>
  <li><strong>Captions.</strong> ${c('"captions": true')}: a box under each photo, read as it is left; the photo is named by its caption wherever it is named, its dialog's title too.</li>
  <li><strong>As many as the field takes.</strong> The field's ${c('maxFiles')} and ${c('maxSize')}, and its photos made smaller as any picture field's (${c('shrink')}).</li>
</ul>
<p>Everything is kept in the field's value, so any data source that keeps a file value keeps it: the photos in order, each one's ${c('caption')}, and a cropped one's ${c('original')} and ${c('edit')} — ${c('{ "turn": 90, "crop": { "x", "y", "width", "height" } }')}, fractions of the original as turned. A photo set comes in a part of its own, ${c('fieldia.photos.js')}, loaded only for a page that has one. In the designer, it is the <em>Photo set</em> kind, its settings on its card and in the panel.</p>
<p><strong>Not done yet</strong>, for 0.29: a photo set inside a table line's cell is untested; pictures a second crop or <em>Put back the original</em> replaced stay in your store — the form never deletes a stored file, so they are your store's to clean; a photo stored on another site is cropped only where that store lets the page read it (CORS), else the dialog says it cannot be read.</p>

<h2 id="media">Films and sounds</h2>
<p>A film or a sound in a file field plays in the browser's own player — a property's video tour, a procedure's clip, a voice note from a site visit. Among the files, a film shows its poster frame under a play mark; opened, it plays in the dialog's player, starting from that frame. A sound in a list plays where it is, its player under its name; on a card or a thumbnail it opens and plays under its name. A file's kind is its media type (${c('video/…')}, ${c('audio/…')}), else, where none is known, its extension (mp4, webm, mov; mp3, m4a, wav, ogg, opus). One the browser cannot play says so in the player's place, with Download over it.</p>
<p>The poster frame is the app's own where the file has one — a picture its store made, as ${c('poster')} in the file's value — else the film's frame half a second in, drawn by the browser from the film itself. Fieldia reads ${c('poster')}; it never writes it.</p>
${code(
  'json',
  `
{ "name": "tour.mp4", "type": "video/mp4", "size": 4182016, "url": "https://files.example/tour.mp4", "poster": "https://files.example/tour.jpg" }`
)}
<ul>
  <li>A film held inside the record (as base64, where the source has no ${c('upload')}) plays from an address the page makes for it and lets go once it is drawn again. A large film belongs in your store: give the source ${c('upload')}.</li>
  <li>A player's own arrows move through its film or sound; elsewhere in the dialog they go to the previous or next file.</li>
</ul>

<h2 id="recording">A voice note or a short film, recorded on the page</h2>
<p>A file field whose node says ${c('record')} offers <em>Record a voice note</em> or <em>Record a video</em> beside its picker — on a computer and on an iPhone alike, where a file input alone offers no recorder. The recorder opens over the form and the browser asks for the microphone (and the camera for a film, the rear one on a phone); then <em>Start recording</em>, the time against the limit, and <em>Stop</em>. Stopped, the recording plays back in the browser's own player, with <em>Use this recording</em> and <em>Record again</em>; used, it is the field's as a file picked is — stored as it is made where the data source has ${c('upload')}, else inside the record — and plays in place there.</p>
${code(
  'json',
  `
"voice_notes": { "type": "binary", "label": "Voice notes", "multiple": true, "accept": ["audio/*"], "maxSize": 10485760 }

{ "type": "field", "id": "f-voice", "field": "voice_notes", "options": { "record": "audio", "maxSeconds": 120 } }`
)}
<ul>
  <li>${c('record')} is ${c('"audio"')}, ${c('"video"')} or both, ${c('["audio", "video"]')}. ${c('maxSeconds')} is the longest a recording may be, 1 to 3600 seconds: 120 for a voice note and 60 for a film unless it says. The limit is said under the field before anyone records ("voice notes up to 2:00"); at the limit — or at the field's ${c('maxSize')} — the recording stops itself and says why.</li>
  <li>A refused microphone or camera is said in words, with <em>Try again</em> — and so is a device that is not there, or that another app holds. A recording made and not used is let go only once the person says so: Escape, × and Cancel ask first. The microphone's and the camera's light goes out whenever the recorder closes.</li>
  <li>It is recorded in MP4 where the browser records it (it plays everywhere), else WebM or Ogg — of the kinds the field's ${c('accept')} takes; a field whose ${c('accept')} takes none of a recording's kinds is refused by the page's check. It is named by when it was made, on the page's clock: "Voice note 2026-10-21 11.42.05.webm".</li>
  <li>Where the browser cannot record — no microphone to ask for, on a page not served over https — the buttons are not shown, and a file is picked as before.</li>
  <li>The recorder comes in a part of its own, ${c('fieldia.record.js')}, loaded the first time a person presses Record: a page that records nothing never loads it.</li>
  <li>In the designer, a file upload's card and panel set it: <em>Recorded on the page</em>, then <em>Longest recording</em>.</li>
</ul>

<h2 id="codes">A value shown as a QR code or a barcode</h2>
<p>A ticket at the door, "open it on your phone", an asset's label: ${c('"widget": "qrcode"')} on a ${c('char')} or ${c('text')} field shows its value as a QR code, ${c('"widget": "barcode"')} on a ${c('char')} or ${c('integer')} field as a Code 128 barcode — drawn on the page from the record's own value, so no picture is made on a server, and as sharp on paper as on the screen. Editable, the field's box is over the code, which follows what is typed; read-only, the code alone, its words under it where ${c('showValue')} says.</p>
${code(
  'json',
  `
{ "type": "field", "id": "f-link", "field": "ticket_link", "widget": "qrcode", "options": { "level": "Q", "size": 200 } }
{ "type": "field", "id": "f-number", "field": "reference", "widget": "barcode" }`
)}
<ul>
  <li>${c('level')}, a QR code's error correction: ${c('"L"')}, ${c('"M"')} (the default), ${c('"Q"')} or ${c('"H"')} — about 7, 15, 25 or 30 per cent of the code may be lost (a crease, a glare, a logo over it) and it still reads. ${c('size')}: a QR code's side, or a barcode's height, in pixels (160 and 64 unless it says, 48 to 640). ${c('showValue')}: the value's words under the code — a barcode's unless ${c('false')}, a QR code's where ${c('true')}. What is said of a code's value is what a person reads: a barcode's is an identifier, as it is — never a number grouped (20261105, never 20,261,105), in its box too; a QR code's is a short line as it is, else its summary — a link with parameters by its address, a contact card (vCard) or a Wi-Fi network by its name — or nothing, the code alone, named “QR code” to a screen reader. The code itself always holds the whole value. On paper, a read-only code prints the code and those words, never its raw text.</li>
  <li>A QR code holds the words as UTF-8 — Arabic, accents and signs too — in the smallest of its 40 sizes that fits them: about 2,300 letters at level M. Words too long for one are said in its place, with what to do. A barcode holds letters without accents, digits and signs (Code 128's ASCII), a run of digits two to a bar; a character it cannot hold is said, by name.</li>
  <li>Black on white whatever the page's scheme or theme, with the margin a scanner needs; a screen reader hears what it is and what it holds ("QR code: https://…").</li>
  <li>The encoders are Fieldia's own, in a part of their own, ${c('fieldia.codes.js')}, loaded the first time a page shows a code: ${c('(await codesPart.load()).qrCode(words, "M")')} gives a code's modules, and ${c('.code128(words)')} its bars, for your own drawing.</li>
  <li>In the designer: <em>QR code</em> and <em>Barcode</em> among a screen's kinds, with a QR code's <em>Error correction</em> and <em>Its words under it</em>.</li>
</ul>
<p>The legal codes on an invoice or a receipt (ZATCA's, an e-receipt's) belong on the printed document, which your report engine makes; this is for the screen.</p>

<h2 id="pins">Pins on a picture</h2>
<p>A clinic's face chart, a floor plan's snags, a car's damage at its return: ${c('"widget": "pins"')} on a ${c('json')} field puts pins with notes on a picture. A click or a tap puts a pin there and goes to its note; a pin is dragged to move it. By the keyboard, Tab reaches the picture, the arrow keys move a cross over it (Shift: further) and Enter puts a pin under it; on a pin, the arrow keys move it, Delete takes it away and Enter goes to its note. Under the picture the pins are a numbered list — each one's place in words, its note's box and Remove — which is what a screen reader reads, each pin a button named "Pin 2, top left, 18% across, 22% down: Botox, 4 units".</p>
${code(
  'json',
  `
"injections": { "type": "json", "label": "Injection points" }

{ "type": "field", "id": "f-injections", "field": "injections", "widget": "pins",
  "options": { "image": "/charts/face.svg", "alt": "Face, from the front", "noteLabel": "Product and units", "maxPins": 30 } }`
)}
<p>The value is the pins, each where it is on the picture as a share of its width and height from its top left corner, so they stand where they were put at any size the picture is drawn:</p>
${code('json', `[{ "x": 0.4, "y": 0.29, "note": "Botox, 4 units" }, { "x": 0.5, "y": 0.68, "note": "Filler, 0.5 ml" }]`)}
<ul>
  <li>${c('image')}: the picture's address — a web address, or the page's own as ${c('data:')}; or ${c('imageField')}: a field holding it — a picture or file field (a floor plan uploaded with the record), or a web address. One of the two. ${c('alt')}: what the picture is, for those who cannot see it. ${c('maxPins')}: the most it takes (1 to 200), said when a person tries one more. ${c('noteLabel')}: the words in an empty note's box.</li>
  <li>An app's own keys on a pin (an id, a product's code) are kept as it is moved or its note changed; a pin with no place on the picture is not shown.</li>
  <li>Read-only, the pins and their notes are shown and nothing moves. The picture is never mirrored right to left: left is the picture's left.</li>
  <li>It comes in a part of its own, ${c('fieldia.pins.js')}, loaded the first time a page shows pins; their notes in order meanwhile.</li>
  <li>In the designer: <em>Pins on a picture</em> among a screen's kinds, with its <em>Picture</em> and <em>What it shows</em>.</li>
</ul>

<h2 id="signature">A signature that signs the answers</h2>
<p>A consent, an engagement letter, a reservation contract: a signature's picture alone is weak evidence in a dispute. A signature whose node says ${c('signs')} — ${c('"form"')}, every answer shown, or the fields by name — keeps beside its picture who signed, when, and a fingerprint (SHA-256) of the answers it signed, and locks those answers while it is kept. ${c('signerField')} names the field holding the signer's name; left out, the name typed on the pad, else the person the app says is using the form.</p>
${code(
  'json',
  `
{
  "type": "field",
  "id": "f-signature",
  "field": "signature",
  "widget": "signature",
  "options": {
    "signs": ["patient", "treatment", "areas", "risks_read"],
    "signerField": "patient",
    "footerLabel": "I agree to the treatment described above."
  }
}`
)}
<ul>
  <li><strong>Signed as the person saw it.</strong> What is typed in the answers is read first; an answer still to give, or text that does not read, is said under the pad — “Not signed yet: first put right Treatment, then sign again.” — and nothing is signed, what was drawn kept. The words follow the answers as they are put right, and once none is left say “Your answers are ready to sign.” with <strong>Sign now</strong>, which signs that drawing: no second one, and never signed for the person as the last answer is given (signing locks the answers).</li>
  <li><strong>Said under it.</strong> “Signed by Mona Adel, 19 Oct 2026, 11:42” on the page's clock, and whether the answers are as they were signed: the fingerprint made again from them as the record opens and as they change — a step, the app or your server changing a signed answer is said, “An answer has changed since it was signed.”</li>
  <li><strong>Locked once signed.</strong> Each answer it signed is read-only while it is kept, its lock saying how to change it. <em>Change answers</em> asks in place, then takes the signature away: the answers open, and the person signs again.</li>
  <li><strong>Kept with the signature.</strong> The value's ${c('signed')}: ${c('{ "format": "fieldia-signature/1", "by", "at", "fields", "sha256" }')}. A save storing the picture keeps it; a store that keeps a signature as bytes keeps it beside them.</li>
</ul>
<p>The fingerprint is the SHA-256 of a canonical text your server can write again in any language: the JSON ${c('{ "answers", "at", "by", "field", "format", "page" }')} as RFC 8785 writes it — no spaces, keys in order — each answer as the person saw it, written so a store that hands it back another way reads the same (a link its record's id, a file its name, size and kind, nothing ${c('null')}). The rules are in ${c('@fieldia/core')}'s README; the evidence part — loaded only for a signature that signs answers, never for uploads or a plain signature — has them as functions:</p>
${code(
  'ts',
  `
import { evidencePart } from '@fieldia/widgets';

const { answersMatch, signatureText, sha256Hex } = await evidencePart.load();
await answersMatch(record.signature.signed, page, 'signature', record); // true while no signed answer changed`
)}
<p>In the designer, a signature's settings say what it <em>Signs</em> — nothing, every answer on the page, or the answers chosen — and the <em>Signer's name</em>. Two people signing in turn is your app's to order (a flow's): each signature signs its answers.</p>

<h2 id="autofill">Filled in by the browser, and a phone's keyboard</h2>
<p>A field node's ${c('autocomplete')} says what the browser may fill its box in with, from what the person saved: a purpose from the HTML standard's list — ${c('name')}, ${c('given-name')}, ${c('family-name')}, ${c('email')}, ${c('tel')}, ${c('organization')}, ${c('street-address')}, ${c('postal-code')}, ${c('country')}, ${c('bday')}, ${c('one-time-code')}, ${c('cc-number')}… — with ${c('shipping')}, ${c('billing')} or ${c('section-…')} before it, and ${c('home')}, ${c('work')} or ${c('mobile')} before a phone or an email; or ${c('off')}, so the browser offers nothing. Its ${c('inputmode')} picks the keyboard a phone shows: ${c('numeric')}, ${c('decimal')}, ${c('tel')}, ${c('email')}, ${c('url')}, ${c('search')} or ${c('text')}. The page's checks refuse a purpose the standard does not list, in its words.</p>
${code(
  'json',
  `
{ "type": "field", "id": "f-name", "field": "full_name", "autocomplete": "name" },
{ "type": "field", "id": "f-phone", "field": "phone", "widget": "phone", "autocomplete": "mobile tel" },
{ "type": "field", "id": "f-code", "field": "code", "autocomplete": "one-time-code" },
{ "type": "field", "id": "f-ship", "field": "ship_to", "widget": "address", "autocomplete": "shipping" }`
)}
<p>Each kind has its own unless the node says: an ${c('email')} box ${c('email')} and its keyboard, a ${c('phone')} ${c('tel')}, a ${c('url')} ${c('url')}, a ${c('password')} ${c('new-password')} — a password being set, never the one the person signs in with filled into a record's field — a number its digits (a decimal mark where it has places, the full keyboard where it may be below 0), and an address in parts each part its own (${c('address-line1')}, ${c('address-level2')}, ${c('postal-code')}, ${c('country')}): its node names only whose address it is, ${c('"shipping"')}, or ${c('"off"')}. A line of words offers nothing unless its node names a purpose, and then shows that purpose's keyboard (digits for ${c('one-time-code')}). A choice drawn as a list, or as a box to type in for a long one, takes a purpose too, such as ${c('country-name')}. A link to a record keeps the browser out: it looks records up by their names.</p>
<p>What the browser fills in is the person's own, read as typed: a box filled from a pick in another one is read at once, as one left, and says its problem there; in the box picked in, what the box would refuse is held, said, and taken as it is left, never lost. It is a change of theirs like any other: Discard and a way out ask about it, and Save sends it. In the designer, a field's Content tab sets both: <em>Filled in by the browser as</em> and <em>Keyboard on a phone</em>.</p>

<h2 id="numbers">Numbers in the reader's language</h2>
<p>Numbers are written grouped, with the field's ${c('digits')} (two for money and decimals by default), the way readers of the page's ${c('locale')} write them: ${c('1,850,000.00')} in English, ${c('1.850.000,00')} in German, ${c('1 850 000,00')} in French, in Latin digits in Arabic. What is typed is read the same way, Arabic-Indic digits included.</p>

<h2 id="relations">Links to other records</h2>
<p>${c('many2one')}, ${c('many2many')} and ${c('reference')} find records through your data source's ${c('search')}. A ${c('filter')} limits what can be picked, and ${c('valueFrom')} follows another field — here, the regions of the chosen country:</p>
${code(
  'json',
  `
"state_id": {
  "type": "many2one",
  "label": "Region",
  "relation": "country.region",
  "filter": [{ "field": "country_id", "op": "=", "valueFrom": "country_id" }]
}`
)}

<p>A filter's items all hold together; a group of ${c('any')} holds when one of its items does, and ${c('all')} groups nest inside it. Besides ${c('=')} ${c('!=')} ${c('<')} ${c('>')} ${c('<=')} ${c('>=')} ${c('in')} ${c('not in')}, a condition can find text with ${c('like')} (as typed), ${c('ilike')}, ${c('startswith')} or ${c('endswith')} (whatever the case), ask whether a field is ${c('set')} or ${c('notset')}, or take a value ${c('between')} two. ${c('contains')} holds when a record's many2many holds the value, or one of a list — Flectra's ${c('=')} and ${c('in')} on a many2many, such as a stage's projects — and ${c('not contains')} when it holds none. ${c('=?')} is ${c('=')} while its value is set and is left out while it is empty, as Flectra's: "this company, if the record has one". A record's own ${c('id')} can be tested against a list the form holds: ${c('{ "field": "id", "op": "in", "valueFrom": "available_journal_ids" }')}.</p>
${code(
  'json',
  `
"approver_id": {
  "type": "many2one",
  "label": "Signs off the design",
  "relation": "employee",
  "filter": [
    { "field": "active", "op": "set" },
    { "any": [
      { "field": "job", "op": "startswith", "value": "Head of" },
      { "field": "job", "op": "endswith", "value": "manager" }
    ] }
  ]
}`
)}

<p>When nothing found has the name that was typed, the list ends with <em>Create “…”</em>: it makes the record through the data source's ${c('create')} and links to it. It is offered only when the data source can create, and never on a node with ${c('"create": false')}.</p>

<h2 id="dialogs">Records in dialogs</h2>
<p>Give the viewer the pages that edit your related records, keyed by model, and a link field opens them in a dialog without leaving the page:</p>
${code(
  'ts',
  `
mountViewer(host, {
  page: projectPage,
  dataSource,
  pages: { partner: customerPage },   // or (request) => page | null: request.model for a link
});`
)}
<p>In React pass ${c('pages={…}')}, in Vue ${c(':pages="…"')}, in Angular ${c('[pages]="…"')}. The same option gives a saved form placed in a page by its id (${c('request.id')}, ${c('request.version')}); the older ${c('relatedPages')}, by model only, is still read. A link to one of those models then offers:</p>
<ul>
  <li><strong>↗ beside the link</strong> opens the linked record in a large dialog. Save &amp; Close saves it through the data source, and the link follows a new name.</li>
  <li><strong>Create and edit…</strong> after a name is typed opens the related page with that name filled in. Save &amp; Close makes the record and links to it.</li>
</ul>
<p>Every link, with or without a related page, ends its list with <strong>Search more…</strong> when more records match than the list shows (eight). It opens every match in a dialog with its own search box; a click or Enter picks one.</p>
<p>A dialog takes the focus to its first field, keeps Tab inside, and gives the focus back where it came from when it closes. A link's or a choice's list drops open for a person — a click or a tap on its box, a word typed, Alt+Down or the arrows — never for the focus alone: a dialog's first field, a refused save going to the field to fix, or Tab keeps its list closed over the fields under it. Escape closes a list open inside it first, then the dialog — asking “Discard your changes?” first when something was typed, the focus on Cancel so Enter keeps it. The page's own Save and Discard give way to the dialog's Discard and Save &amp; Close.</p>
<h3 id="your-dialogs">Your own dialogs</h3>
${code(
  'ts',
  `
import { openFormDialog, openSearchDialog } from '@fieldia/viewer';

const { saved, recordId, values } = await openFormDialog({
  page: taskPage, dataSource, recordId: null,
  title: 'New task',
  size: 'medium',          // 'small' | 'medium' | 'large' | 'full'
});

// "values" mode only checks the form and hands its values back: nothing is saved.
const line = await openFormDialog({ page: linePage, values, title: 'Line', mode: 'values' });

const picked = await openSearchDialog({ title: 'Customer', search: (query, limit) => mySearch(query, limit) });`
)}
<p>${c('openFormDialog')} takes every option ${c('mountViewer')} does. In ${c('"values"')} mode a ${c('recompute(values)')} option recalculates the values as they change, and the dialog shows what comes back.</p>
<h3 id="side-panels">Side panels</h3>
<p>${c('openFormPanel')} opens a page in a panel instead: full height at the inline-end edge (the left, right to left) unless it names another side, the page behind dimmed but still in sight, and the whole screen on a phone. It takes the dialog's options, with ${c('side')}, ${c('width')} and ${c('height')} in place of ${c('size')}, and hands back the same result.</p>
${code(
  'ts',
  `
import { openFormPanel } from '@fieldia/viewer';

const { saved, recordId, values } = await openFormPanel({
  page: callPage, dataSource, recordId: null,
  title: 'Log a call',
  width: 'medium',          // 'narrow' | 'medium' | 'wide': about 420, 560 or 720 pixels
  look: page.look,          // the opener's accent, scheme, corners and font
});

// From another edge: the whole width along the top, 40 in a hundred of the screen tall.
await openFormPanel({ page: callPage, dataSource, title: 'Log a call', side: 'top', height: 'short' });`
)}
<p>${c('side')} is the edge it comes from: ${c("'end'")} (the default: the end of the line, the right, or the left right to left) or ${c("'start'")}, as the page reads; or ${c("'left'")}, ${c("'right'")}, ${c("'top'")} or ${c("'bottom'")} of the screen, whatever the page's direction. At the left or right, ${c('width')} is how deep it is; at the top or bottom it runs the whole width, and ${c('height')} says how tall: ${c("'short'")}, ${c("'medium'")} (the default) or ${c("'tall'")}, about 40, 60 or 85 in a hundred of the screen. On a phone every side fills the screen, the top sliding down from above and the rest up from below. A page's step opens one with ${c('"as": "panel"')} and the same ${c('"side"')}.</p>
<p>Its foot has Discard and Save &amp; Close, or Discard and Done in ${c('"values"')} mode. Escape and × ask “Discard your changes?” first when something was changed; Discard does not ask. A dialog opened from inside it, such as a link's Create and edit…, sits above it; a panel opened from it stacks over it, the older one stepped back from its own edge; each gives the focus back as it closes. It slides in from its edge only when the reader's system welcomes motion. Try it on <a href="/demos/plain/?page=fields&amp;skin=outlined">Every field</a> in JavaScript: “Log a call in a side panel”, over the form, from the right, left, top or bottom.</p>

<h2 id="lines">Tables of lines</h2>
<p>A ${c('one2many')} declares the fields of each line; the node's ${c('columns')} says which show as columns. Lines are added, edited and removed in place, and saved as ${c('create')}, ${c('update')} and ${c('delete')} operations — see <a href="/data/#changes">what a save sends</a>.</p>
${code(
  'json',
  `
"child_ids": {
  "type": "one2many",
  "label": "Contacts",
  "relation": "partner",
  "fields": {
    "name":  { "type": "char", "label": "Name", "required": true },
    "email": { "type": "char", "label": "Email" }
  }
}`
)}

<h3 id="sections-notes">Sections and notes</h3>
<p>Lines can be headings and remarks between the items, the way a quotation is laid out. ${c('lineKinds')} names the line field that says what a line is and the field that holds its text. A section or note runs across the row, and it is never asked for what an item needs, such as a product.</p>
${code(
  'json',
  `
"line_ids": {
  "type": "one2many",
  "label": "Order lines",
  "relation": "sale.order.line",
  "lineKinds": { "field": "display_type", "text": "name", "section": "line_section", "note": "line_note" },
  "sequenceField": "sequence",
  "fields": { ... }
}`
)}
<p>${c('section')} and ${c('note')} are the values that mark each kind; they default to ${c('"section"')} and ${c('"note"')}. With a ${c('sequenceField')} (an integer line field) lines can be moved, and only the lines that moved are numbered again. Neither field shows as a column.</p>

<h3 id="lines-paste">Rows pasted from a spreadsheet</h3>
<p>Rows copied from Excel, Google Sheets, LibreOffice or Numbers and pasted in a cell of a table of lines — a dropdown's too, with Ctrl or ⌘ and V — or on a cell of the grid, chosen or opened for typing by a click, in Safari too — go each on its own line, across the columns from that cell: each cell read as its column reads what is typed — a number in any script with the page's marks, an amount in its line's currency, a day in the page's order, a choice by its label, a product or any link by its exact name, looked up through your data source's search as typing it is — a cell a spreadsheet quoted (a line break or a tab inside it) read as one. Rows past the last line add lines, as many as the table's ${c('max')} lets it have. A row whose name reads as no record — nothing, or more than one, called so — is not pasted at all: never its description and price on another product's line. A cell that cannot take what was pasted keeps what it holds, and one note under the table says what went in and what did not, with why: <em>Pasted into 7 cells. 2 lines added. Not pasted: the row starting “Laser printer”, none of it (Product: nothing is called “Laser printer”); Unit price, line 3 (Unit price: “abc” is not a number)</em>. One value pasted is the box's own paste, and a paragraph's lines go into the paragraph.</p>

<h3 id="lines-choices">Choices that follow another column</h3>
<p>A line's choice may take its options from one of your app's lists rather than the page — an agent's tools from the connection on that line, a size from the product chosen beside it. ${c('optionsFrom')} names the list and the columns it changes with; ${c('parent.')} and a field, the record the line is on. Each line's choices are asked through your data source's ${c('options')} with that line's values (the record as ${c('parent')}), and lines whose columns hold the same values share one answer. When a line's connection changes, its tools are asked again; a tool the new connection does not offer is taken out and said under its cell — <em>Send an email is no longer offered, so it was taken out</em> — in the grid too, and aloud there — until a tool is chosen or the connection that offers it is back; one it offers too stays. A record that comes in with a tool its choices no longer offer keeps it, said, until the person chooses: Save says why. The plain table, the grid, cards and a line's own form alike; a block pasted reads each tool among its own line's choices, its connection read first; Import reads a choice that follows another field by each row's own values. A page's own choice from a list — a city by its country — is taken out and said the same way when the field it changes with changes. In the designer, a table's column is a Choice, its options written under its row or one of your app's lists, ticking the line's columns and the record's fields it changes with.</p>
${code(
  'json',
  `
"tool_ids": {
  "type": "one2many",
  "label": "Tools",
  "relation": "ai.agent.tool",
  "fields": {
    "connection_id": { "type": "many2one", "label": "Connection", "relation": "ai.connection" },
    "tool": { "type": "selection", "label": "Tool", "options": [], "optionsFrom": { "list": "connection_tools", "dependsOn": ["connection_id"] } }
  }
}`
)}
<p>Your ${c('options({ list, values, parent })')} is asked ${c('{ list: "connection_tools", values: { connection_id: { id: 2, label: "Slack" }, … }, parent: { name: "Sales inbox helper", … } }')}. <a href="/demos/plain/?page=agent-tools&amp;skin=underline">Try an AI agent's tools</a>.</p>

<h3 id="table-node">On the node</h3>
<p>The node that shows the table can add up number columns in a row under the lines, and let people hide or show some columns:</p>
${code(
  'json',
  `
{
  "type": "field", "id": "f-lines", "field": "line_ids",
  "widget": "grid",
  "totals": ["qty", "subtotal"],
  "optionalColumns": { "discount": "show", "lead_days": "hide" }
}`
)}
<p>${c('"hide"')} starts a column hidden. Sections and notes stay out of the totals.</p>
<p>${c('order')} puts the lines in an order of their own fields as they load, as Flectra's list ${c('default_order')}: ${c('[{ "field": "is_done" }, { "field": "manual_consumption", "desc": true }, { "field": "sequence" }]')} — by the first field, then the next, ${c('desc')} turning one round; empty values and false first, a link by its name. Both the plain table and the grid show that order. A line a person drags (with a ${c('sequenceField')}) or adds stays where it is until the lines load again — opening the record, or a save bringing them back. In the designer: Table, Lines in order of — ${c('is_done, manual_consumption desc, sequence')}.</p>

<h2 id="grid">The grid</h2>
<p>For orders, invoices and timesheets, ${c('@fieldia/grid')} shows a table of lines as a spreadsheet on <a href="https://www.ag-grid.com/">AG Grid</a>, with Fieldia's own fields in the cells. It is a separate package, so simple forms never load it:</p>
${code(
  'sh',
  `
npm install @fieldia/grid ag-grid-community`
)}
${code(
  'ts',
  `
import { gridWidgets } from '@fieldia/grid';

mountViewer(host, { page, dataSource, widgets: gridWidgets });
// a one2many node with "widget": "grid" now shows the grid`
)}
<p>In React pass ${c('widgets={gridWidgets}')}, in Vue ${c(':widgets="gridWidgets"')}, in Angular ${c('[widgets]="gridWidgets"')}. A node without ${c('"widget": "grid"')} keeps the plain table.</p>
<ul>
  <li><strong>Keys.</strong> A click edits a cell. Enter keeps it and moves down; Tab moves across, skipping cells that cannot be edited; Shift+Tab goes back. Tab or Enter at the very end starts a new line. Escape puts the cell back, and takes away a line added a moment ago. Space ticks a yes/no cell. Alt+Up and Alt+Down move a line.</li>
  <li><strong>Dates.</strong> A day picked from a date's calendar keeps it and closes the cell, as a spreadsheet's does; a date typed is kept with Enter or Tab. Fieldia's own calendar with week numbers is the column's ${c('cells.<column>.options')}, ${c('{ "weekNumbers": true }')} — a column's options reach its editor with or without a widget — and its pick closes the cell too. A date with a time, or a whole line open at once, stays open.</li>
  <li><strong>Every keystroke reaches the form</strong>, so totals and other computed values follow while a cell is still being typed.</li>
  <li><strong>Sections and notes</strong> run across the row. A note grows as it is typed; Enter starts a new line of it, Ctrl+Enter (Cmd+Enter) finishes it.</li>
  <li><strong>Moving lines.</strong> With a ${c('sequenceField')}, each line has a handle to drag it by.</li>
  <li><strong>Columns.</strong> People resize them and drag them into another order by their headers, as in a list: the column slides along under its ghost, tinted with a line at its start; Escape puts it back, a drag out of the grid never hides it, a finger resting a moment on a header lifts its column (a swipe there scrolls the page), and a screen reader hears where it went. The button at the end of the header hides and shows the optional ones. Their choices are kept for the next visit, in the browser unless you pass your own ${c('preferences')} store to the viewer.</li>
  <li><strong>A refused save</strong> marks the wrong cells, lists the problems under the table and opens the first one.</li>
  <li><strong>Long tables</strong> stop growing at 15 lines and scroll inside, drawing only the rows in view.</li>
  <li><strong>A whole line at once.</strong> ${c('"editMode": "row"')} on the node opens every cell of a line together, as an editable list does.</li>
  <li><strong>A line in a dialog.</strong> ↗ at the end of a line opens its columns in a dialog — those a person hid too, those its rules hide on the record not — or its ${c('lineForm')}, where the page gives one; its other fields are kept as they are. Its links search the page's data source, and the page's ${c('onchange')} runs as it is edited, so a subtotal follows its quantity there. Save &amp; Close writes the line back; Discard leaves it as it was.</li>
</ul>

<h2 id="table-rules">A table's own rules</h2>
<p>Each line of a table can be read on its own, as Flectra's editable lists do. Under ${c('cells')}, a column's ${c('invisible')}, ${c('readonly')} and ${c('required')} are conditions on its line — its fields, its own ${c('id')} (empty until the line is saved, so ${c('"readonly": "id"')} locks a saved line), with the record it is on as ${c('parent')} — and its ${c('hidden')} a condition on the record that hides the whole column, as ${c('column_invisible')} does. A cell its line hides stays, blank, so the column still lines up; one its line requires stops a save until it has a value.</p>
${code(
  'json',
  `
{
  "type": "field", "id": "moves", "field": "move_ids", "widget": "grid",
  "cells": {
    "product_id": { "readonly": "parent.state != 'draft'" },
    "quantity": {
      "hidden": "state == 'draft'",
      "tones": [{ "tone": "danger", "when": "quantity > product_uom_qty" }],
      "bold": "quantity > 0"
    },
    "lot_id": { "invisible": "not has_tracking", "required": "has_tracking and parent.state == 'assigned'" },
    "state": { "badge": true, "tones": [{ "tone": "success", "when": "state == 'done'" }] }
  },
  "rowTones": [{ "tone": "muted", "when": "scrapped" }],
  "rowButtons": [
    { "type": "button", "id": "serials", "label": "Assign serial numbers", "icon": "list",
      "invisible": "not has_tracking", "action": "action_assign_serial" }
  ]
}`
)}
<ul>
  <li><strong>Tones.</strong> A line's ${c('rowTones')} and a cell's ${c('tones')} take the first that holds — ${c('info')}, ${c('success')}, ${c('warning')}, ${c('danger')} or ${c('muted')}, Flectra's ${c('decoration-*')} — and ${c('rowBold')} or a cell's ${c('bold')} its ${c('decoration-bf')}. Their colours are the theme's, readable in light and dark.</li>
  <li><strong>Badges.</strong> A choice with ${c('"badge": true')} shows as a pill in its tone, in the grid, as ${c('widget="badge"')}.</li>
  <li><strong>A line kept.</strong> ${c('lineDelete')} on the node is a condition on each line, as Flectra's ${c("options=\"{'delete': …}\"")}: ${c('"lineDelete": "parent.state == \'draft\' or not id"')} lets a manufacturing order's components go only while it is a draft — or a line not saved yet. A line it keeps has no ×, in the plain table, the grid and the cards, and ${c('form.removeLine')} refuses it. In the designer: Line rules, Lines deleted only when.</li>
  <li><strong>Buttons on a line</strong> are shown by their own condition on it. A press runs their steps, and each call your app answers carries the line: ${c('{ field, key, values }')}.</li>
  <li><strong>Width.</strong> A cell's ${c('width')} is the column's, in characters.</li>
  <li><strong>An analytic distribution in a column.</strong> A json line field with ${c('"widget": "distribution"')} under its ${c('cells')} (and its accounts' ${c('model')} in their ${c('options')}) is Flectra's ${c('analytic_distribution')} on order lines: in the grid its cell says each account by its name with its share — "Cairo office 60%, Marketing 40%" — and its editor opens the lines to change, Tab going round them; in the plain table the widget itself sits in the cell. Its accounts are searched by the line (${c('form.searchLine(field, key, column, query, limit, { model, ids })')}). In the designer: Line rules, Shown as, for a json column.</li>
  <li><strong>A column for some roles.</strong> A cell's ${c('roles')}, as a part's — ${c('["analytic.group_analytic_accounting"]')}, Flectra's ${c('groups=')} on a list's column — hides the whole column, as ${c('hidden')} does, from people holding none of them; their cells are asked nothing. The app names the person's roles (${c('user')}); its server still decides what they may do. In the designer: Line rules, Column shown only to.</li>
</ul>
<p>Both the plain table and the grid draw them; the form reads them, so your own widget can too, with ${c('form.lineState(node, key)')} and ${c('form.columnHidden(node, column)')}.</p>
<p id="money">How an amount is written where it is read — a list's cell, a field shown as words, a map's card and pins — is its field's ${c('money')}: ${c('currency')} ${c('"code"')} writes <em>EGP</em> for <em>E£</em>; ${c('at')} ${c('"before"')} or ${c('"after"')} puts it there instead of where the page's language does; ${c('short')} writes <em>13.9M</em>, <em>13.9 مليون</em> in Arabic; ${c('home')}, a currency's code, leaves that one unsaid and names any other; and ${c('per')} says what the amount is for while a condition holds on the record, the first that holds — ${c('[{ "period": "month", "when": "offer == \'rent\'" }]')} writes <em>25,000 EGP/month</em>, in each of Fieldia's languages (${c('day')}, ${c('night')}, ${c('week')}, ${c('month')}, ${c('year')}). Digits stay Latin, as everywhere in Fieldia, and each amount keeps its own direction: <em>1,610,000 EGP</em> reads the same on an Arabic page, and a symbol such as <em>E£</em> is never turned round. Without ${c('money')}, an amount is written as it always was. The amount's own box follows its ${c('currency')} and ${c('at')}. In the designer: an amount's Currency as, Currency goes and Short.</p>
${code('json', `
"price": {
  "type": "monetary", "label": "Price", "currencyField": "currency", "digits": [16, 0],
  "money": { "currency": "code", "at": "after", "per": [{ "period": "month", "when": "offer == 'rent'" }] }
}`)}
<p>A line's money can be in the record's currency, as Flectra's related ${c('currency_id')}: ${c('"currencyField": "parent.currency_id"')} on a line's monetary field. Its cells, the total under them and the line's dialog follow the record's currency as it changes.</p>
<p>An answer rule on a table, ${c('{ "distinct": "partner_id" }')}, refuses two lines with one value in that column — a split's payers, each once — as a model's constraint would: "Payer: Mona Adel is on more than one line of Split". Empty cells, sections and notes are left out.</p>

<h2 id="table-buttons">A table's buttons</h2>
<p>Besides a line's own ${c('rowButtons')}, a table takes buttons for the lines chosen in it and buttons beside Add a line:</p>
${code(
  'json',
  `
{
  "type": "field", "id": "workorders", "field": "workorder_ids", "widget": "grid",
  "selectedButtons": [
    { "type": "button", "id": "wo-start", "label": "Start", "action": "button_start", "invisible": "state == 'done'" },
    { "type": "button", "id": "wo-done", "label": "Done", "action": "button_finish", "confirm": "Mark the chosen work orders done?" }
  ],
  "controlButtons": [{ "type": "button", "id": "catalog", "label": "Catalog", "icon": "list", "action": "action_add_from_catalog" }],
  "options": { "copy": true }
}`
)}
<ul>
  <li><strong>Lines chosen.</strong> With ${c('selectedButtons')}, each line has a tick and the head one that chooses every line; while any is chosen, a bar over the table says how many and shows the buttons — Flectra's list header buttons. A press runs with the lines in the table's order: every call carries ${c('{ field, keys, ids, values }')} as its ${c('lines')}, the ids of those already saved. ${c('form.runLinesAction(node, button, keys)')} does the same.</li>
  <li><strong>Beside Add a line.</strong> ${c('controlButtons')} are the record's buttons, shown by a condition on it, as Flectra's ${c('<control>')}: a catalog to add from, say.</li>
  <li><strong>A copy of a line.</strong> ${c('"copy": true')} in the node's options puts ⧉ on each line: a copy of it, its values too, right after it — never its saved id.</li>
  <li>A button on a line asks its ${c('confirm')} first, as any button does.</li>
</ul>

<h2 id="line-pages">Lines with pages of their own</h2>
<ul>
  <li><strong>A line's own page.</strong> ${c('"lineOpens": "record"')} makes a line's ↗ open its own record, by the table's model, in the page your app gives for it (${c('pages')}) — Flectra's list opening a line's form. What that page saves comes back to the line's fields of the same names. A line not saved yet has no record: it opens its fields, as ${c('"lineOpens": "fields"')} does, and as the grid always can. The plain table shows ↗ only with ${c('lineOpens')}.</li>
  <li><strong>A line's own form.</strong> ${c('lineForm')} on the node lays a line out as a page is — sections, columns, words, tabs — its fields by the line's names: Flectra's ${c('<form>')} inside a one2many, such as a contact's child address. ↗ opens it, on each line of the plain table, the grid and the cards. Its conditions read the line — ${c('"invisible": "type != \'contact\'"')}, ${c('"required": "type == \'contact\'"')} — with the record as ${c('parent')}, in its conditions and its links' filters; the line's fields it does not place are kept as they are. Save &amp; Close checks it and writes the line back. In the designer: Table, A line opens, A form of its own — laid out of every line field, two columns, to arrange in the page's JSON.</li>
  <li><strong>Lines inside a line.</strong> A line field may be a one2many of its own, one level down — a survey question's answers: its lines are edited in the line's form (place it there), never drawn in the table's row, and kept in the line's values as its list of lines, ${c('{ key, values }')}, which the line's update carries to your data source. Its own lines' conditions read the line as ${c('parent')}.</li>
  <li><strong>A many2many as a table.</strong> Give the many2many its records' ${c('fields')} and its node ${c('columns')}: a table of the records it links to, its values read with your data source's ${c('list')} by their ids (${c('form.linkedValues(field, ids, columns)')}). Add a line finds one more by searching; × takes one away, never deleting it; ↗ opens a record's own page.</li>
</ul>
${code(
  'json',
  `
"compliance_ids": {
  "type": "many2many", "label": "Compliance", "relation": "legal.compliance",
  "fields": {
    "name": { "type": "char", "label": "Requirement" },
    "state": { "type": "selection", "label": "Status", "options": [{ "value": "open", "label": "Open" }, { "value": "met", "label": "Met" }] }
  }
}
…
{ "type": "field", "id": "compliance", "field": "compliance_ids", "columns": ["name", "state"] }`
)}

<h2 id="table-phone">On a phone</h2>
<ul>
  <li><strong>Lines as cards.</strong> A table of lines up to 520px wide — on a phone — draws its lines as cards, the plain table and the grid alike, as where it says ${c('"cards": "narrow"')} (Flectra's ${c('mode="tree,kanban"')} on a phone): a table's boxes and a grid's cells cut their words at a phone's width however its columns share it, and a card gives each the whole width — each column's label by its value, its tone, its buttons. A plain table's card keeps its boxes to type in; in the grid, a card's title opens the line in its own form, a section's or a note's its words, and a line added opens there (let go, it goes again) — a grid nothing can open a line of stays a grid. ${c('"cards": "always"')} keeps them at every width; ${c('"cards": "never"')} keeps the rows on a phone too.</li>
  <li><strong>Columns as wide as they hold.</strong> ${c('"fit": "content"')} sizes each column to what it holds, as Flectra's lists, rather than sharing the width: a wide table with short columns stops cutting text. A cell's ${c('width')} still fixes one.</li>
  <li><strong>A part hidden on a phone.</strong> Any part — a field, a section, a button, a text — takes ${c('"hideOn": ["narrow"]')}, Flectra's ${c('d-none d-sm-block')}: hidden while the form is that wide. ${c('narrow')} is up to 520px, ${c('medium')} up to 760px, ${c('wide')} above, the widths a section's columns change at.</li>
</ul>

<h2 id="field-tones">A field's value in a tone</h2>
<p>A field outside a table takes ${c('tones')} and ${c('bold')} too, read on the record — Flectra's ${c('decoration-danger')} on a field: a deadline red once it has passed, hours available red below what is needed. ${c('"widget": "badge"')} draws a choice, text or link as a pill in its tone, never edited; in a table, a cell's ${c('"badge": true')}.</p>
${code(
  'json',
  `
{ "type": "field", "id": "deadline", "field": "date_deadline",
  "tones": [{ "tone": "danger", "when": "date_deadline and date_deadline < today() and state != 'done'" }] }

{ "type": "field", "id": "status", "field": "deadline_status", "widget": "badge",
  "tones": [{ "tone": "danger", "when": "deadline_status == 'late'" }, { "tone": "success", "when": "deadline_status == 'ok'" }] }`
)}
<p>${c('form.fieldTone(node)')} says the tone and bold now.</p>

<h2 id="business">Business widgets</h2>
<p>The widgets an ERP's screens lean on, each the Flectra widget it stands for. Open <a href="/demos/plain/?page=business&amp;skin=underline">the business widgets demo</a> to use them all on one task.</p>
<ul>
  <li><strong>Priority and a state's dot on the title's line.</strong> A sheet's ${c('title')} takes ${c('before')} and ${c('after')}: fields on its line, as Flectra's ${c('&lt;h1&gt;')} holds the priority star, the name and the state. Each is a field like any other, with its conditions.</li>
  <li><strong>Hours as HH:MM.</strong> ${c('duration')} writes ${c('6.5')} as ${c('06:30')}, in fields, cells and totals alike.</li>
  <li><strong>A live timer.</strong> ${c('timer')} ticks each second while its ${c('startField')} is set, on top of the time logged; buttons with ${c('call')} steps start and stop it, the app answering with the new values.</li>
  <li><strong>A range of dates.</strong> ${c('daterange')} writes two fields: the node's and ${c('endField')}.</li>
  <li><strong>Structured data the app works out.</strong> ${c('tax-totals')} reads Flectra's own ${c('tax_totals')} — ${c('subtotals')}, ${c('groups_by_subtotal')}, ${c('amount_total')} — or ${c('{ untaxed, groups: [{ name, amount }], total }')}; ${c('payments')} reads Flectra's ${c('invoice_payments_widget')} (${c('{ content: [{ date, amount, name, journal_name, ref, account_payment_id }] }')}) or a plain list; ${c('distribution')} keeps ${c('{ "12": 60, "14": 40 }')}, shares by account id.</li>
</ul>
${code(
  'json',
  `
"title": {
  "field": "name",
  "before": [{ "type": "field", "id": "f-priority", "field": "priority", "widget": "priority" }],
  "after": [{ "type": "field", "id": "f-state", "field": "kanban_state", "widget": "dot" }]
}

{ "type": "field", "id": "f-dates", "field": "request_date_from", "widget": "daterange", "options": { "endField": "request_date_to" } }
{ "type": "field", "id": "f-duration", "field": "duration", "widget": "timer", "options": { "startField": "timer_start", "unit": "minutes" } }`
)}
<p>In a table, a column's cells take a widget of their own, and its options — Flectra's ${c('widget=')} on a list's column: ${c('progressbar')}, ${c('priority')}, ${c('dot')}, ${c('color')} and ${c('timer')} are used in the cell itself, in the plain table and the grid; ${c('duration')} and ${c('percentage')} are typed in the cell as in their field, and say their totals the same way.</p>
${code(
  'json',
  `
"cells": {
  "priority": { "widget": "priority" },
  "allocated_hours": { "widget": "duration" },
  "progress": { "widget": "progressbar", "options": { "maxField": "allocated_hours" } }
}`
)}
<p><strong>Properties defined by a linked record.</strong> A properties field with ${c('definitionsFrom')} takes its definitions from the app — those its link's record keeps, as a task's properties are its project's — through the data source's ${c('definitions')}, again as the link changes. With ${c('"add": true')} a property is added in place, its name and its kind, and handed to ${c('saveDefinitions')}.</p>
${code(
  'json',
  `
"task_properties": { "type": "properties", "label": "Properties", "definitionsFrom": { "list": "task_properties", "dependsOn": ["project_id"] } }

{ "type": "field", "id": "f-props", "field": "task_properties", "options": { "columns": 2, "add": true } }`
)}

<h2 id="code">Code in a code editor</h2>
<p>${c('@fieldia/code')} shows a ${c('json')}, ${c('text')} or ${c('char')} field in CodeMirror, coloured in the language its node names: 44 of them, from Python, SQL and TypeScript to YAML, shell and C#, each loaded only when a field uses it. Tab still moves to the next field (Ctrl+] and Ctrl+[ indent), code reads left to right on an Arabic page, and the colours follow the page's light or dark scheme. In a ${c('json')} field, valid JSON reaches the form as it is typed; text that is not valid is said so, and the last good value stays. <a href="/demos/plain/?page=code">Try it</a>.</p>
${code(
  'ts',
  `
import { codeWidgets } from '@fieldia/code';

mountViewer(host, { page, dataSource, widgets: { ...gridWidgets, ...codeWidgets } });
// { "widget": "code" } on a json field, or with { "options": { "language": "python" } } on a text field`
)}
<p><strong>VS Code's editor.</strong> ${c('@fieldia/monaco')} draws the same fields in Monaco, VS Code's own editor: find and replace, folding, several cursors, VS Code's keys, in the form's theme. It is large (about 800 KB gzipped), so it loads only when a page has such a field, and the field is a plain text box until then. Language services (checking JSON or TypeScript as it is typed) run when the app hands it their workers.</p>
<p><strong>One line.</strong> In either editor a ${c('char')} field is one line of code, such as a condition, as tall as a text box and drawn as one: Enter adds no line (it moves on to the next field where the page asks, with ${c('keys: { enterMovesToNext: true }')}), pasted lines join into one, Tab moves on, and the node's placeholder shows while it is empty.</p>
${code(
  'ts',
  `
import { monacoWidgets, createMonacoWidgets } from '@fieldia/monaco';

mountViewer(host, { page, dataSource, widgets: monacoWidgets });
// { "widget": "monaco", "options": { "language": "typescript" } } on a text or char field
// with workers: createMonacoWidgets({ getWorker: (_id, label) => new Worker(…), services: ['json'] })`
)}

<h2 id="map">Places and areas on a map</h2>
<p>${c('@fieldia/map')} adds a place and an area as fields, on the map provider you choose: Azure Maps, Google, Mapbox, your own map images, or OpenStreetMap's for a demo. A place is set by a press on the map, a dragged pin, an address found, typed coordinates or “My location”, and kept as a GeoJSON Point (or in two number fields, as Odoo keeps a partner's place). An area is a polygon, a box or a circle, drawn by mouse, finger or keyboard, reshaped by its grips, and kept as a GeoJSON Feature. Leaflet draws them, loaded only when a map is shown. An address with suggestions is a text field and no map: the provider suggests addresses as people type, what is typed stays when none is picked, and one picked can fill a place field and an address's parts (a ${c('json.address')} field). <a href="/demos/plain/?page=map-delivery&skin=outlined">Try a place</a> · <a href="/demos/plain/?page=map-zone&skin=outlined">try an area</a> · <a href="/demos/plain/?page=map-address&skin=outlined">try an address</a>. A list's records can be on a map too: see <a href="/lists/#map">lists on a map</a>.</p>
${code(
  'ts',
  `
import { mapWidgets, azureMaps } from '@fieldia/map';

mountViewer(host, { page, dataSource, widgets: mapWidgets({
  provider: azureMaps({ token: () => fetch('/maps/token').then((r) => r.text()) }),
}) });
// { "widget": "place", "options": { "addressField": "street" } } on a json field
// { "widget": "area", "options": { "shapes": ["polygon", "box"] } } on a json field
// { "widget": "address-search", "options": { "placeField": "spot", "partsField": "parts", "countries": ["EG"] } } on a char field`
)}

<h2 id="custom">Your own widget</h2>
<p>A widget is a function that gets the field and returns an element, an ${c('update')} that receives the current value, and a ${c('focus')}. Register it under a type, or under ${c('type.widget')} to offer it as a choice:</p>
${code(
  'ts',
  `
import type { WidgetFactory } from '@fieldia/widgets';

const colour: WidgetFactory = ({ form, name, id, document }) => {
  const input = document.createElement('input');
  input.type = 'color';
  input.id = id;
  input.addEventListener('input', () => form.setValue(name, input.value));
  return {
    element: input,
    focus: () => input.focus(),
    update: ({ value, readonly }) => {
      input.value = String(value ?? '#000000');
      input.disabled = readonly;
    },
  };
};

mountViewer(host, { page, dataSource, widgets: { 'char.colour': colour } });
// a node with "widget": "colour" on a char field now uses it`
)}
<p>In React, Vue and Angular a custom field can be a component of that framework instead — pass it as ${c('fieldTypes')}.</p>

<h2 id="fails">A part that fails</h2>
<p>Your own parts can have bugs. A widget — yours, or one of Fieldia's given what it cannot draw — a slot's content, a map, or any other part of the page that throws as it is drawn or brought up to date shows a small box in its place, "This field could not be shown: Price" or "This part could not be shown", in the page's language and as a status a screen reader says. The rest of the form goes on working, and saving: the field keeps the value it had. The error goes to the console and to ${c('onError')}, with where it happened:</p>
${code(
  'ts',
  `
mountViewer(host, {
  page,
  dataSource,
  widgets: { 'monetary.tag': yourPriceTag },
  slots: { planner: yourPlanner },
  onError(error, where) {
    // where: { stage: 'update', part: 'field', field: 'price', node: 'f-price', widget: 'monetary.tag' }
    //     or { stage: 'draw', part: 'slot', name: 'planner', node: 'n-planner' }
    yourErrorReporting.capture(error, { tags: where });
  },
});`
)}
<p>${c('stage')} is what was being done: ${c("'draw'")}, ${c("'update'")}, ${c("'focus'")} or ${c("'remove'")}. ${c('part')} is ${c("'field'")} for a field's widget (a table's cell too), else the part's type: ${c("'slot'")}, ${c("'map'")}, ${c("'section'")} and so on. A part that failed is left alone after: it is told once. A handler that throws is told to the console, and goes no further.</p>
<p>In React and Vue, a field's or a slot's component that throws as it renders is caught the same way — without it, React takes down everything under the nearest error boundary, the form with it. Pass ${c('onError')} as a prop (${c('@error')} in a Vue template). In Angular, listen to ${c('(partError)')}: ${c('{ error, where }')}. A widget of your own that learns of its own failure later, where nothing would catch it, calls ${c('context.fail(error)')}: its field shows the box, as if it had thrown. <a href="/demos/plain/?page=contained&amp;skin=outlined">Demo: a part that fails</a>.</p>
<p>A field that fails on a change the person is making in it — the key that made 450 into 4501 — keeps nothing it never showed: the field goes back to the value it last showed, and its box says so, naming the value as the field shows it, "Your change was not kept: it is back to EGP 450.00.", so nothing half-typed is saved unseen. The focus that was in the field goes to the box, which says what failed; Tab goes on from there, and the box is in the order the field had. A value the field was handed — the record's, a step's, the app's — is kept as it is. A widget that draws after its update returns, as a framework's component does, says what it drew with ${c('context.drew(value)')}, so the value it goes back to is one the person saw; the React and Vue bindings do this for you.</p>
`,
};
