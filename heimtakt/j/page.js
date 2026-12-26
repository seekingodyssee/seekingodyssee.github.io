// Einladungsseite: Sprache (data-de, data-en, …, nur Elemente ohne Kind-Elemente) und Zustände.
// Ohne gültiges Geheimnis Fehlerhinweis, auf Android „In Heimtakt öffnen“, sonst der Hinweis aufs Android-Handy.
// Ohne JavaScript bleiben Schritte und „Heimtakt installieren“ sichtbar. Kein Speicher, keine Cookies.
import { secretFrom, intentUrl, isAndroid, pickLang } from './link.js';

const lang = pickLang(navigator.language);
document.documentElement.lang = lang;
for (const node of document.querySelectorAll('[data-de]')) node.textContent = node.getAttribute(`data-${lang}`);

const el = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));
const secret = secretFrom(location.hash);
if (!secret) {
  el('bad').hidden = false;
  el('lede').hidden = true;
  el('steps').hidden = true;
} else if (isAndroid(navigator.userAgent)) {
  const open = /** @type {HTMLAnchorElement} */ (el('open'));
  open.href = intentUrl(secret);
  open.hidden = false;
} else {
  el('hint').hidden = false;
}
