import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// The owner fixed the brand colors on 2026-11-15 (docs/brand.md): blue #013dd6 and green #a3e816
// on cream #f4f3eb, with the pale lime #c8f173 and the light blue #abc1f2 chosen from two drafts.
// On 2026-11-17 the owner asked for a brighter page and chose the lighter of two drafts: the
// page ground is #fcfbf9 (the share image keeps the cream it was drawn with).
// Until then the logo, the leaf, the share image and the site each had their own blue and green.
// These are the values that were replaced; none of them may come back in a file the site serves
// or in the scripts that draw its images.
const retired = [
  '#254ad8', '#193bb8', '#183cc5', '#1538bb', '#1734a4', // the earlier site blue and its darker steps
  '#0029c3', '#0033b5', '#90c909', '#8db80d', '#7fcf1f', // the earlier leaf, logo and share-card dots
  '#d8ee7a', '#e2f49c', '#baca76', '#e9edde', // the earlier pale lime and its steps
  '#b8c6f3', '#e0e5fa', '#dce1f3', '#e2e7fd', '#7d9ae5', '#8aabdd', '#bdc4e5', '#e8ecf3', '#b7cbef', // the earlier light blues
];
const root = fileURLToPath(new URL('../', import.meta.url));
const textTypes = new Set(['.css', '.js', '.mjs', '.html', '.svg']);

function textFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.')) return [];
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return textFiles(path);
    return textTypes.has(extname(entry.name).toLowerCase()) ? [path] : [];
  });
}

test('no served file or drawing script carries a retired brand color', () => {
  const files = [...textFiles(join(root, 'public')), ...textFiles(join(root, 'scripts'))];
  assert(files.length > 60, `Expected the whole site, found ${files.length} files`);
  const pattern = new RegExp(retired.join('|'), 'gi');
  const found = files.flatMap(file => {
    const matches = readFileSync(file, 'utf8').match(pattern) || [];
    return matches.length ? [`${relative(root, file)}: ${[...new Set(matches.map(match => match.toLowerCase()))].join(', ')}`] : [];
  });
  assert.deepEqual(found, []);
});

test('the color tokens and the drawn artwork use the brand colors', () => {
  const styles = readFileSync(join(root, 'public/styles.css'), 'utf8');
  for (const token of ['--paper:#fcfbf9', '--blue:#013dd6', '--ink:#0132b1', '--deep:#0135bb', '--lime:#c8f173']) {
    assert(styles.includes(`${token};`), `styles.css should define ${token}`);
  }
  // The CRYPTO artwork, the characters and the closing spray take their colors from constants.
  const botanical = readFileSync(join(root, 'public/botanical-art.js'), 'utf8');
  for (const color of ['#013dd6', '#c8f173', '#abc1f2']) assert(botanical.includes(color), `botanical-art.js should use ${color}`);
  assert.match(readFileSync(join(root, 'public/assets/botanical/garden-field.svg'), 'utf8'), /#013dd6/);
  assert.match(readFileSync(join(root, 'scripts/social-card.html'), 'utf8'), /fill: #a3e816/);
});

// The three hero ribbons and both logo files were recolored, not redrawn: they keep their size.
test('the recolored images keep their dimensions', () => {
  const png = name => readFileSync(join(root, 'public/assets', name));
  const size = file => [file.readUInt32BE(16), file.readUInt32BE(20)];
  assert.deepEqual(size(png('kale-riders-logo-transparent.png')), [1984, 793]);
  assert.deepEqual(size(png('kale-riders-logo.png')), [1983, 793]);
  assert.deepEqual(size(png('favicon-kale-rider.png')), [1254, 1254]);
  assert.deepEqual(size(png('kale-leaf-128.png')), [128, 128]);
  for (const name of ['kang', 'kalya', 'mascot']) {
    const webp = readFileSync(join(root, 'public/assets/ribbons', `${name}.webp`));
    assert.equal(webp.subarray(0, 4).toString(), 'RIFF', `${name}.webp`);
    // Lossless WebP (VP8L): 14-bit width and height, each stored minus one, after the signature byte.
    assert.equal(webp.subarray(12, 16).toString(), 'VP8L', `${name}.webp should stay lossless`);
    const bits = webp.readUInt32LE(21);
    assert.deepEqual([(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1], [2172, 724], `${name}.webp`);
  }
});

// The owner brightened the page on 2026-11-17. The earlier ground and the lighter surfaces that
// sat on it may not return to a served file; the share image source keeps the cream it was drawn
// with, so scripts/ is not read here.
test('no served file carries the earlier page ground', () => {
  const earlier = /#f4f3eb|#fafaf5|#fbfaf5|#faf9f3/gi;
  const found = textFiles(join(root, 'public')).flatMap(file => {
    const matches = readFileSync(file, 'utf8').match(earlier) || [];
    return matches.length ? [`${relative(root, file)}: ${matches.length}`] : [];
  });
  assert.deepEqual(found, []);
  const index = readFileSync(join(root, 'public/index.html'), 'utf8');
  assert.match(index, /<meta name="theme-color" content="#fcfbf9">/);
});
