const BLUE = '#013dd6';
const PALE = '#abc1f2';
const LIME = '#c8f173';
const GREEN = '#a3e816';
const APRICOT = '#e8b58d';
const PAPER = '#fcfbf9';

// Small saucers that shine the closing section's light themselves. The owner chose them on
// 2026-11-15 from several drafts (kept in ../../previews/closing-characters-20261115/); until
// then each member was a drawn character with a face, holding a sprayer.
function saucer(body, dome) {
  return `<g class="character-body"><g transform="rotate(-8 40 40)">
    <path d="M26 31C26 11 54 11 54 31Z" fill="${dome}" stroke="${BLUE}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M31 25Q32 19 38 17.5" fill="none" stroke="${PAPER}" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="40" cy="38" rx="29" ry="10" fill="${body}" stroke="${BLUE}" stroke-width="1.5"/>
    <ellipse cx="40" cy="45" rx="12" ry="4.2" fill="${PAPER}" stroke="${BLUE}" stroke-width="1.3"/>
    <circle cx="20" cy="38.5" r="2.3" fill="${PAPER}" stroke="${BLUE}" stroke-width="1.1"/><circle cx="40" cy="36" r="2.3" fill="${PAPER}" stroke="${BLUE}" stroke-width="1.1"/><circle cx="60" cy="38.5" r="2.3" fill="${PAPER}" stroke="${BLUE}" stroke-width="1.1"/></g></g>`;
}

// Where the light leaves a saucer, as a share of its 80 x 80 box: the port underneath.
export const LIGHT_POINT = { x: 42 / 80, y: 48 / 80 };

export function avatarMarkup(member) {
  const identity = ['kang', 'kalya', 'mascot'].includes(member) ? member : 'kang';
  const figures = {
    kang: saucer(GREEN, LIME),
    kalya: saucer(PALE, PAPER),
    mascot: saucer(APRICOT, PAPER),
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" class="character-art character-art--${identity}" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true" focusable="false" style="display:block;width:100%;height:100%;overflow:visible">${figures[identity]}</svg>`;
}
