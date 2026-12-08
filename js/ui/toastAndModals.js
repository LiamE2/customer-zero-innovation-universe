// =============================================================================
// TOASTS & MODALS — lightweight notification + input dialogs.
// =============================================================================
// Security note: all dynamic text (idea titles, user-entered feedback, etc.)
// is inserted via textContent only — never via innerHTML string
// interpolation — so idea content and user input can never execute as HTML.

import { el, clearChildren } from '../core/utils.js';

let toastStack = null;
function getStack() {
  if (!toastStack) {
    toastStack = document.getElementById('toast-stack');
  }
  return toastStack;
}

const ICONS = { success: '✅', info: 'ℹ️', support: '👍', feedback: '💬', improvement: '💡', badge: '🏅', warn: '⚠️' };

export function showToast({ title, subtext, type = 'info', duration = 4500 }) {
  const stack = getStack();
  if (!stack) return;
  const toast = el('div', { className: 'cz-toast cz-glass' }, [
    el('span', { className: 'icon', text: ICONS[type] || ICONS.info }),
    el('div', { className: 'msg' }, [
      el('strong', { text: title }),
      subtext ? el('span', { className: 'sub', text: subtext }) : null
    ])
  ]);
  stack.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = 'opacity 300ms ease, transform 300ms ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 320);
  }, duration);
}

function openBackdrop(contentNode) {
  const backdrop = el('div', { className: 'cz-modal-backdrop', attrs: { role: 'dialog', 'aria-modal': 'true' } });
  backdrop.appendChild(contentNode);
  document.body.appendChild(backdrop);
  function close() { backdrop.remove(); document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', onKey);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  return { backdrop, close };
}

/**
 * Text-input modal used for "Suggest an improvement" and "Leave feedback".
 * kind: 'feedback' | 'improvement'
 */
export function showTextInputModal({ kind, ideaTitle, onSubmit }) {
  const isFeedback = kind === 'feedback';
  const heading = isFeedback ? 'Leave feedback' : 'Suggest an improvement';
  const placeholder = isFeedback
    ? 'What do you think of this idea? What would make it even better…'
    : 'What would you change or add to make this idea stronger…';

  const textarea = el('textarea', { attrs: { maxlength: 600, 'aria-label': heading }, style: {} });
  textarea.placeholder = placeholder;

  const modal = el('div', { className: 'cz-modal cz-glass' }, [
    el('h3', { text: heading }),
    el('p', { className: 'sub', text: ideaTitle }),
    textarea,
    el('div', { className: 'modal-actions' }, [
      el('button', { className: 'cz-btn cz-btn-ghost', text: 'Cancel', on: { click: () => close() } }),
      el('button', {
        className: 'cz-btn cz-btn-primary',
        text: isFeedback ? 'Submit feedback' : 'Submit suggestion',
        on: {
          click: () => {
            const text = textarea.value.trim();
            if (!text) { textarea.focus(); return; }
            onSubmit(text);
            close();
          }
        }
      })
    ]),
    el('p', {
      className: 'modal-privacy-note',
      text: 'Saved on this device only, for this prototype session — not sent to the live Customer Zero Idea Gallery.'
    })
  ]);

  const { close } = openBackdrop(modal);
  setTimeout(() => textarea.focus(), 50);
  return { close };
}

/** Generic confirm dialog, used for the asteroid "acknowledge" action. */
export function showConfirmModal({ title, body, confirmLabel = 'Confirm', onConfirm }) {
  const modal = el('div', { className: 'cz-modal cz-glass' }, [
    el('h3', { text: title }),
    el('p', { className: 'sub', text: body }),
    el('div', { className: 'modal-actions' }, [
      el('button', { className: 'cz-btn cz-btn-ghost', text: 'Cancel', on: { click: () => close() } }),
      el('button', { className: 'cz-btn cz-btn-primary', text: confirmLabel, on: { click: () => { onConfirm(); close(); } } })
    ])
  ]);
  const { close } = openBackdrop(modal);
  return { close };
}
