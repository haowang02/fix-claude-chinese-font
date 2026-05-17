// ==UserScript==
// @name         修复 Claude 网页中文字体渲染
// @namespace    https://claude.ai/
// @version      1.0
// @description  将 claude.ai 字体栈中的 Hiragino Sans 重定向到 Hiragino Sans GB，修复 macOS 上中文字符以日文字形渲染的问题
// @author       Hao Wang
// @match        https://claude.ai/*
// @match        https://*.claude.ai/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const css = `
        @font-face {
            font-family: "Hiragino Sans";
            src: local("HiraginoSansGB-W3"), local("Hiragino Sans GB W3");
            font-weight: normal;
        }
        @font-face {
            font-family: "Hiragino Sans";
            src: local("HiraginoSansGB-W6"), local("Hiragino Sans GB W6");
            font-weight: bold;
        }
    `;

    const inject = () => {
        if (document.getElementById('hiragino-alias-style')) return;
        const style = document.createElement('style');
        style.id = 'hiragino-alias-style';
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
    };

    inject();
    new MutationObserver(inject).observe(document.documentElement, {
        childList: true,
        subtree: true,
    });
})();
