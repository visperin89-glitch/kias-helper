// ==UserScript==
// @name         КІАС Аудитор РКК (Пакетна перевірка за Наказом 19)
// @namespace    http://tampermonkey.net/
// @version      1.0.6
// @description  Ізольований read-only аудитор карток клієнтів (РКК) за вигрузкою Excel/CSV: Стать ↔ ПІБ (shevchenko@4.0.3), кирилиця ПІБ, Джерело (п. 22), телефон (п. 20.3), документи та РНОКПП (п. 20.4). 100% локально у браузері.
// @updateURL    https://raw.githubusercontent.com/visperin89-glitch/kias-helper/main/dist/kias-auditor.meta.js
// @downloadURL  https://raw.githubusercontent.com/visperin89-glitch/kias-helper/main/dist/kias-auditor.user.js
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
// @include      /^https?:\/\/(?:[^/]*\.)?kias[^/]*\//i
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==
