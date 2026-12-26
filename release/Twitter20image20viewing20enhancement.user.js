// ==UserScript==
// @name         Twitter image viewing enhancement
// @name:zh-CN   Twitter 图片查看增强
// @name:zh-TW   Twitter 圖像查看增強
// @icon         https://twitter.com/favicon.ico
// @namespace    https://moe.best/
// @version      2.1.0
// @description        Make Twitter photo viewing more humane
// @description:zh-CN  让推特图片浏览更加人性化
// @description:zh-TW  讓 Twitter 照片瀏覽更人性化
// @author       Jindai Kirin
// @include      https://x.com/*
// @include      https://twitter.com/*
// @license      MIT
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-end
// @downloadURL https://raw.githubusercontent.com/BoscoFZ/makeshortuserscript/release/release/Twitter20image20viewing20enhancement.user.js
// @updateURL https://raw.githubusercontent.com/BoscoFZ/makeshortuserscript/release/release/Twitter20image20viewing20enhancement.meta.js
// ==/UserScript==
(()=>{"use strict";let e=GM_getValue("enableDragToSwitch",!1);GM_registerMenuCommand("Drag to switch images",()=>{e=confirm(`Do you want to enable drag to switch images?\nCurrent: ${e?"Enabled":"Disabled"}\n\nPlease refresh to take effect after modification.`),GM_setValue("enableDragToSwitch",e)}),e&&GM_addStyle("img{-webkit-user-drag:none}");const t=e=>{const t=(e=>document.querySelector(`button[aria-label] > svg[data-icon="${e}"]`)?.parentElement)(e);return t&&t.click(),!!t},a=e=>document.querySelector(e)?.click(),n=()=>t("icon-close-md")||a('div[role="presentation"] > button'),i=()=>t("icon-arrow-left")||a('data-testid="Carousel-NavLeft" > button'),o=()=>t("icon-arrow-right")||a('div[data-testid="Carousel-NavRight"] > button'),s=e=>"IMG"==e.tagName&&e.baseURI.includes("/photo/"),r=e=>e.classList.contains("cursor-zoom-in");if(window.addEventListener("wheel",({deltaY:e,target:t})=>{(s(t)||"swipe-to-dismiss"===t.dataset.testid)&&(e<0?i():e>0&&o())},{capture:!0,passive:!0}),e){let e=0,t=0;window.addEventListener("mousedown",({clientX:a,clientY:n})=>{e=a,t=n},{capture:!0,passive:!0}),window.addEventListener("mouseup",({button:a,clientX:c,clientY:d,target:l})=>{if(0!==a||!s(l)||r(l))return;const[u,g]=[c-e,d-t].map(Math.abs),m=c-e;u<=10&&g<=10&&n(),g<=u&&(m>0?i():m<0&&o())},{capture:!0,passive:!0})}else document.addEventListener("click",e=>{s(e.target)&&!r(e.target)&&(n(),e.stopPropagation())},{capture:!0,passive:!0})})();