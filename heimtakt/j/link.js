// Einladungsseite (GitHub Pages): baut aus dem #-Teil den Knopf „In Heimtakt öffnen“.
// Das Geheimnis wird nie an einen Server geschickt (der #-Teil verlässt den Browser nicht).
export const PKG = 'com.seekingodyssee.heimtakt';
export const STORE = `https://play.google.com/store/apps/details?id=${PKG}`;
/** @param {string} hash */
export const secretFrom = (hash) => (/^#([A-Za-z0-9_-]{22})$/.exec(hash || '') || [])[1] || null;
/** @param {string} secret */
export const intentUrl = (secret) => `intent://seekingodyssee.github.io/heimtakt/j/?s=${secret}#Intent;scheme=https;package=${PKG};S.browser_fallback_url=${encodeURIComponent(STORE)};end`;
/** Heimtakt gibt es nur für Android; nur dort führt der Intent-Link zur App. @param {string} ua */
export const isAndroid = (ua) => /\bAndroid\b/i.test(ua || '');
/** Sprachen der Seite (wie die App, ADR A59). */
export const LANGS = ['de', 'en', 'tr', 'es', 'fr', 'it'];
/** Sprache der Seite nach dem Browser, sonst Englisch. @param {string} language */
export const pickLang = (language) => { const l = (language || '').toLowerCase().split('-')[0]; return LANGS.includes(l) ? l : 'en'; };
/** Impressum und Datenschutz der Dachmarke (gleiche Pages-Adresse, gepflegt im Repo Marke-Rechte). */
export const IMPRINT_URL = 'https://seekingodyssee.github.io/impressum/';
export const PRIVACY_PAGE_URL = 'https://seekingodyssee.github.io/datenschutz/#heimtakt';
