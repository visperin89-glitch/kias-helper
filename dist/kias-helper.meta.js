// ==UserScript==
// @name         КІАС Помічник БПД (Наказ 19 від 08.04.2026)
// @namespace    http://tampermonkey.net/
// @version      1.5.5
// @description  Модульний помічник для КІАС та HelpCrunch (локально вшитий shevchenko@4.0.3): 12 модулів контролю РКК, РКЗК, Джерела, суті питання, ID-клієнтів, документів і файлів
// @updateURL    https://raw.githubusercontent.com/visperin89-glitch/kias-helper/main/dist/kias-helper.meta.js
// @downloadURL  https://raw.githubusercontent.com/visperin89-glitch/kias-helper/main/dist/kias-helper.user.js
// @match        *://kias.legalaid.gov.ua/*
// @match        *://kias.legalaid.ck.ua/*
// @match        *://kias.legalaid.cn.ua/*
// @match        *://kias.legalaid.cv.ua/*
// @match        *://kias.legalaid.dn.ua/*
// @match        *://kias.legalaid.dp.ua/*
// @match        *://kias.legalaid.if.ua/*
// @match        *://kias.legalaid.kh.ua/*
// @match        *://kias.legalaid.kiev.ua/*
// @match        *://kias.legalaid.km.ua/*
// @match        *://kias.legalaid.kr.ua/*
// @match        *://kias.legalaid.ks.ua/*
// @match        *://kias.legalaid.lg.ua/*
// @match        *://kias.legalaid.lt.ua/*
// @match        *://kias.legalaid.lviv.ua/*
// @match        *://kias.legalaid.mk.ua/*
// @match        *://kias.legalaid.od.ua/*
// @match        *://kias.legalaid.pl.ua/*
// @match        *://kias.legalaid.rv.ua/*
// @match        *://kias.legalaid.sm.ua/*
// @match        *://kias.legalaid.te.ua/*
// @match        *://kias.legalaid.uz.ua/*
// @match        *://kias.legalaid.vn.ua/*
// @match        *://kias.legalaid.zp.ua/*
// @match        *://kias.legalaid.zt.ua/*
// @match        *://kias.ic-lap.te.ua/*
// @match        *://kias.iclap.kiev.ua/*
// @match        *://kias.iclap.te.ua/*
// @match        *://kias.te.ua/*
// @match        *://legalaid.helpcrunch.com/*
// @include      /^https?:\/\/(?:[^/]*\.)?kias[^/]*\//i
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        unsafeWindow
// ==/UserScript==
