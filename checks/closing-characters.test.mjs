import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { avatarMarkup, LIGHT_POINT } from '../public/character-art.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// The owner chose small saucers for the closing section on 2026-11-15, from several drafts
// (../../previews/closing-characters-20261115/). They carry no face and hold nothing: the light
// comes from the saucer itself, so the hand sprayer and its DOM stand-in are gone.
test('each member is drawn as a saucer in its own colors', () => {
  const bodies = { kang: '#a3e816', kalya: '#abc1f2', mascot: '#e8b58d' };
  for (const [member, body] of Object.entries(bodies)) {
    const markup = avatarMarkup(member);
    assert.match(markup, new RegExp(`class="character-art character-art--${member}"`));
    assert.match(markup, /viewBox="0 0 80 80"/);
    assert.equal(markup.match(/<ellipse /g).length, 2, `${member}: a body and a light port`);
    assert(markup.includes(`<ellipse cx="40" cy="38" rx="29" ry="10" fill="${body}"`), `${member} body color`);
    assert.doesNotMatch(markup, /character-(face|blink|look|arm|feet)/, `${member} should have no face or limbs`);
  }
  assert.equal(avatarMarkup('someone else'), avatarMarkup('kang'), 'an unknown member falls back to Kang');
});

test('the light leaves from the port under the saucer and nothing is held', () => {
  // The port is the ellipse at (40, 45) before the saucer's 8 degree tilt; the point sits on it.
  assert(LIGHT_POINT.x > .45 && LIGHT_POINT.x < .6 && LIGHT_POINT.y > .55 && LIGHT_POINT.y < .65, JSON.stringify(LIGHT_POINT));
  const spray = read('public/closing-spray.js');
  assert.match(spray, /const nozzle = \{ \.\.\.LIGHT_POINT \};/);
  const sprite = spray.slice(spray.indexOf('function spriteMarkup'), spray.indexOf('export function createClosingSpray'));
  assert.doesNotMatch(sprite, /<rect|rotate\(18\)/, 'the sprite should not draw a sprayer');
  for (const page of ['public/index.html', 'public/sample.html']) {
    const html = read(page);
    assert.equal(html.match(/class="spotlight-character"/g).length, 2, `${page} keeps its two closing figures`);
    assert(!html.includes('character-torch'), `${page} still carries the torch stand-in`);
  }
  assert(!read('public/styles.css').includes('character-torch'), 'styles.css still styles the torch stand-in');
});

test('the saucers rock and stop with the rest of the motion', () => {
  const css = read('public/character-art.css');
  assert.match(css, /\.character-body \{ animation: character-rock /);
  assert.match(css, /@keyframes character-rock /);
  assert.match(avatarMarkup('kang'), /<g class="character-body">/);
  assert.match(css, /\.character-art g,\.floating-member \.member-flag \{ animation-play-state: paused; \}/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  for (const gone of ['character-blink', 'character-wave', 'character-coil', 'character-star', 'character-orbit']) assert(!css.includes(gone), `${gone} belongs to the earlier characters`);
});
