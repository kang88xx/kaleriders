import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Search and AI-answer visibility (owner, 2026-12-12: the site should be found as a crypto agency).
const read = file => readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8');
const html = read('index.html');
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
const decode = text => text.replaceAll('&amp;', '&');

test('the search title and description say what the company is', () => {
  const title = decode(head.match(/<title[^>]*>([^<]+)<\/title>/)[1]);
  assert.equal(title, 'KALE Riders | Crypto & Web3 Marketing Agency in Korea');
  assert(title.length <= 60, `The title is ${title.length} characters; search results cut it near 60`);
  const description = head.match(/<meta name="description" content="([^"]*)"/)[1];
  for (const word of ['crypto', 'Web3', 'marketing agency', 'Korea', 'KOL', 'Seoul']) assert(description.includes(word), `The description lacks "${word}"`);
  assert(description.length <= 160, `The description is ${description.length} characters; search results cut it near 160`);
  assert.match(head, /<meta name="robots" content="index, follow">/);
  assert.match(head, /<link rel="canonical" href="https:\/\/kaleriders\.com\/">/);
});

test('the Naver and Google ownership tags are in the head once each', () => {
  // The owner registered the site with their Naver and Google accounts on 2026-12-12. Both re-read their tag, so removing one drops the site from that console.
  const owners = {
    'naver-site-verification': 'a65952760f1264cc899e4dc897868a57a4803f3c',
    'google-site-verification': 'L0B4snmifziWy_7F8zRy5cTE5eA_t93Nv4gMhxTnRRQ',
  };
  for (const [name, code] of Object.entries(owners)) {
    const tags = [...head.matchAll(new RegExp(`<meta name="${name}" content="([^"]*)">`, 'g'))];
    assert.equal(tags.length, 1, `${name} appears ${tags.length} times`);
    assert.equal(tags[0][1], code);
  }
});

test('structured data describes the organisation and the services on the page', () => {
  const blocks = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const graph = JSON.parse(blocks[0][1])['@graph'];
  const organisation = graph.find(item => item['@type'] === 'Organization');
  assert.equal(organisation.name, 'KALE Riders');
  assert.equal(organisation.url, 'https://kaleriders.com/');
  assert.equal(organisation.email, 'hello@kaleriders.com');
  assert.equal(organisation.address.addressLocality, 'Seoul');
  assert.match(organisation.description, /crypto and Web3 marketing agency/);
  // Only what the page itself says: no languages, no social profiles until the owner supplies them.
  for (const key of ['knowsLanguage', 'sameAs']) assert.equal(organisation[key], undefined);
  for (const key of ['logo', 'image']) {
    const url = new URL(organisation[key]);
    assert.equal(url.origin, 'https://kaleriders.com');
    assert(readFileSync(new URL(`../public${url.pathname}`, import.meta.url)).length > 0, `${key} file is missing`);
  }
  // The same service names the page shows; translations.js holds the English labels of the inquiry form's options.
  const names = organisation.hasOfferCatalog.itemListElement.map(offer => offer.itemOffered.name);
  assert.deepEqual(names, ['KOL campaigns', 'Community management', 'Meetups', 'Press outreach', 'Airdrops', 'KBW & event production', 'Reporting & market research']);
  const translations = read('translations.js');
  for (const name of names) assert(translations.includes(`"${name}"`) || translations.includes(`'${name}'`), `"${name}" is not a service name on the page`);
  assert(graph.some(item => item['@type'] === 'WebSite' && item.url === 'https://kaleriders.com/'));
});

test('readers without scripts get an English summary of the page', () => {
  const summary = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
  assert.match(summary, /crypto and Web3 marketing agency in Korea/);
  for (const name of ['KOL campaigns', 'Community management', 'Meetups', 'Press outreach', 'Airdrops', 'KBW &amp; event production', 'Reporting &amp; market research', 'KGeN', 'Axis Robotics', 'Buidlpad', 'Fogo', 'Superwalk', 'hello@kaleriders.com']) {
    assert(summary.includes(name), `The summary lacks ${name}`);
  }
  assert.doesNotMatch(summary, /[ㄱ-ㆎ가-힣]/);
  // i18n.js leaves it alone, and it sits inside <main>.
  assert.match(read('i18n.js'), /closest\('[^']*\bnoscript\b/);
  assert(html.indexOf('<main') < html.indexOf('<noscript>') && html.indexOf('<noscript>') < html.indexOf('</main>'));
});

test('the hero line names the field in both languages', () => {
  const line = html.match(/<p class="hero-description">([^<]+)<\/p>/)[1];
  assert.match(line, /크립토/);
  assert(read('translations.js').includes(`'${line}': 'We help global crypto projects enter Korea and build a community that stays involved.'`));
});

test('robots.txt, the sitemap and llms.txt point crawlers at the homepage', () => {
  const robots = read('robots.txt');
  assert.match(robots, /User-agent: \*\nAllow: \//);
  assert.match(robots, /Sitemap: https:\/\/kaleriders\.com\/sitemap\.xml/);
  assert.match(read('sitemap.xml'), /<loc>https:\/\/kaleriders\.com\/<\/loc><lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  const llms = read('llms.txt');
  assert.match(llms, /^# KALE Riders\n\n> KALE Riders is a Seoul-based crypto and Web3 marketing agency\./);
  for (const word of ['KOL campaigns', 'Telegram', 'Korea Blockchain Week', 'hello@kaleriders.com', 'https://kaleriders.com/']) assert(llms.includes(word), `llms.txt lacks ${word}`);
});

test('the IndexNow key file holds its own name', () => {
  // Naver and Bing fetch https://kaleriders.com/<key>.txt to accept a crawl request (owner, 2026-12-19). Removing or renaming it makes them refuse later requests.
  const key = '6f4f0dd7e211b2e7ce9ab6c4c5a3f1bd';
  assert.equal(read(`${key}.txt`), key);
});

test('pages that are not the homepage stay out of search results', () => {
  for (const file of ['sample.html', 'botanical-options.html', 'mixed-botanical-options.html', 'spray-colors.html']) {
    assert.match(read(file), /<meta name="robots" content="noindex/, `${file} would be indexed`);
  }
});
