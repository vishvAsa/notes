// ==UserScript==
// @name         Devanagari Font Enlarger for X.com
// @namespace    http://tampermonkey.net/
// @version      1.9
// @description  Enlarge Devanagari text in tweets and compose boxes on X.com (overlay-aware, syntax-fixed)
// @author       Vishvas
// @match        https://x.com/*
// @match        https://twitter.com/*
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        /* Target tweet text containers with language attribute */
        div[lang][lang="mr"],
        div[lang][lang="hi"],
        div[lang][lang="sa"],
        div[lang][lang="ne"] {
            font-size: 25px !important;
            line-height: 1.6 !important;
            font-family: 'Noto Sans Devanagari','Tiro Devanagari',sans-serif !important;
        }

        /* Compose / reply / DM text boxes.
           Post-Nov-2026 X redesign: composer is a plain textarea
           (aria-label varies by surface/locale: "What's happening?",
           "Post your reply", ...). Bare textarea covers every composer
           surface (home inline, modal dialog, reply, DMs); on x.com
           textareas are effectively all message composers.
           Older contenteditable/Draft.js shapes kept as fallback. */
        /* The visible text is NOT the textarea (its text is transparent):
           X paints a mirror overlay div (aria-hidden, group/overlay) stacked
           in the same grid cell. Size their shared parent so the overlay
           inherits it; overlay uses font-inherit/leading-inherit. */
        div:has(> textarea[aria-label]),
        div:has(> textarea[aria-label]) > div[aria-hidden="true"],
        div:has(> textarea[aria-label]) > div[aria-hidden="true"] *,
        textarea,
        [role="dialog"] textarea,
        textarea[aria-label],
        div[data-testid^="tweetTextarea"],
        div[data-testid^="tweetTextarea"] *,
        div[data-testid="dmComposerTextInput"],
        div[data-testid="dmComposerTextInput"] *,
        div[contenteditable="true"][role="textbox"],
        div[contenteditable="true"][role="textbox"] *,
        div[role="textbox"][data-lexical-editor="true"],
        .public-DraftEditor-content {
            font-size: 25px !important;
            line-height: 1.6 !important;
            font-family: 'Noto Sans Devanagari','Tiro Devanagari',sans-serif !important;
        }
    `);
})();
