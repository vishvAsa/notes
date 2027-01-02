// ==UserScript==
// @name         GitHub CSS Override
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Override code and comment font styles on GitHub PR, issue, discussion pages
// @match        https://github.com/*
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    // Inject custom CSS
    GM_addStyle(`
        textarea, code, tt, pre, .markdown-body, .comment-body, .blob-code-inner, .blob-code, .react-issue-comment, .timeline-comment-group {
            font-family: var(--fontStack-monospace, monospace) !important;
            font-size: 25px !important;
            line-height: 1.5 !important;
        }
    `);
})();
