// Notifications that float at the top right and close by themselves: 4 s (success, info), 6 s (warning), 8 s (error).
// Only for messages that need no answer; a message with buttons stays where it is. Hovering or focusing a card pauses it.
// The time is the CSS animation of the bar (css/app.css, .toast-bar): when it ends, the card closes.

import { h } from './dom.js';

/** The most cards on screen at once; a new one closes the oldest. */
export const MAX_TOASTS = 4;

const GLYPH = { success: '✓', info: 'i', warning: '!', error: '×' };

export function createToasts() {
  const el = h('div', { class: 'toasts', role: 'region', 'aria-label': 'Notifications' });

  /** @param {{kind?: 'success'|'info'|'warning'|'error', title?: string, text?: string}} note */
  function show({ kind = 'info', title, text }) {
    const card = h(
      'div',
      { class: 'toast', role: kind === 'error' ? 'alert' : 'status', dataset: { kind } },
      h('span', { class: 'toast-icon', 'aria-hidden': 'true' }, GLYPH[kind] ?? GLYPH.info),
      h('div', { class: 'toast-body' }, title ? h('p', { class: 'toast-title' }, title) : null, text ? h('p', { class: 'toast-text' }, text) : null),
      h('button', { type: 'button', class: 'toast-close', 'aria-label': 'Close notification', onclick: () => card.remove() }, '×'),
      h('div', { class: 'toast-bar', 'aria-hidden': 'true', onanimationend: () => card.remove() }),
    );
    el.prepend(card);
    while (el.children.length > MAX_TOASTS) el.lastElementChild.remove();
    return card;
  }

  return { el, show, clear: () => el.replaceChildren() };
}
