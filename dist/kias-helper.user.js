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

(function () {
    'use strict';

    // Миттєвий захист ДО завантаження shevchenko@4.0.3: не запускаємось у iframe та на сторонніх сайтах (АСКОД, GLPI тощо)
    const __isTestEnv = Boolean(typeof globalThis !== 'undefined' && globalThis.__KIAS_HELPER_TEST__);
    if (!__isTestEnv) {
        try {
            if (typeof window !== 'undefined' && window.top && window.self !== window.top) {
                return;
            }
            const __h = (typeof location !== 'undefined' && location.hostname)
                ? String(location.hostname).toLowerCase()
                : '';
            const __isKiasHost = /(^|[.-])kias/i.test(__h);
            const __isHelpCrunchHost = __h === 'legalaid.helpcrunch.com' || __h.endsWith('.helpcrunch.com');
            if (!__isKiasHost && !__isHelpCrunchHost) {
                return;
            }
        } catch (_) {
            return;
        }
    }

    // Локально вшита бібліотека shevchenko@4.0.3 (MIT, 100% офлайн, без CDN/eval/new Function)
    // Захищена try/catch, щоб будь-яке обмеження CSP/браузера не зупиняло запуск решти скрипта.
    let EMBEDDED_SHEVCHENKO = null;
    try {
        const __kiasShevchenkoMod = { exports: {} };
        (function (module, exports, define) {
/**
 * @file JavaScript library for the declension of Ukrainian personal names
 * @module shevchenko
 * @version 4.0.3
 * @author Oleksandr Tolochko <shevchenko-js@tooleks.com>
 * @license MIT
 * @copyright 2017-2026 Oleksandr Tolochko <shevchenko-js@tooleks.com>
 * @see {@link git+https://github.com/tooleks/shevchenko-js.git}
 */
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).shevchenko={})}(this,function(e){"use strict";function t(e,t,n,a){return new(n||(n=Promise))(function(i,s){function r(e){try{l(a.next(e))}catch(e){s(e)}}function o(e){try{l(a.throw(e))}catch(e){s(e)}}function l(e){var t;e.done?i(e.value):(t=e.value,t instanceof n?t:new n(function(e){e(t)})).then(r,o)}l((a=a.apply(e,t||[])).next())})}"function"==typeof SuppressedError&&SuppressedError;var n,a;!function(e){e[e["а"]=1]="а",e[e["б"]=2]="б",e[e["в"]=3]="в",e[e["г"]=4]="г",e[e["ґ"]=5]="ґ",e[e["д"]=6]="д",e[e["е"]=7]="е",e[e["є"]=8]="є",e[e["ж"]=9]="ж",e[e["з"]=10]="з",e[e["и"]=11]="и",e[e["і"]=12]="і",e[e["ї"]=13]="ї",e[e["й"]=14]="й",e[e["к"]=15]="к",e[e["л"]=16]="л",e[e["м"]=17]="м",e[e["н"]=18]="н",e[e["о"]=19]="о",e[e["п"]=20]="п",e[e["р"]=21]="р",e[e["с"]=22]="с",e[e["т"]=23]="т",e[e["у"]=24]="у",e[e["ф"]=25]="ф",e[e["х"]=26]="х",e[e["ц"]=27]="ц",e[e["ч"]=28]="ч",e[e["ш"]=29]="ш",e[e["щ"]=30]="щ",e[e["ь"]=31]="ь",e[e["ю"]=32]="ю",e[e["я"]=33]="я"}(n||(n={})),Object.keys(n).length,e.WordClass=void 0,(a=e.WordClass||(e.WordClass={})).NOUN="noun",a.ADJECTIVE="adjective";const i=/[аоуеиіяюєї]/gi;function s(e){return 1===function(e){const t=e.match(i);return null==t?0:t.length}(e)}var r;e.GrammaticalCase=void 0,(r=e.GrammaticalCase||(e.GrammaticalCase={})).NOMINATIVE="nominative",r.GENITIVE="genitive",r.DATIVE="dative",r.ACCUSATIVE="accusative",r.INSTRUMENTAL="instrumental",r.LOCATIVE="locative",r.VOCATIVE="vocative",Object.defineProperty(e.GrammaticalCase,"ABLATIVE",{value:e.GrammaticalCase.INSTRUMENTAL});var o,l;function c(e,t=0){const n=e.charAt(t);return n===n.toUpperCase()}function u(e,t=0){const n=e.charAt(t);return n===n.toLowerCase()}e.GrammaticalGender=void 0,(o=e.GrammaticalGender||(e.GrammaticalGender={})).MASCULINE="masculine",o.FEMININE="feminine";class h{constructor(e){this.command=e}exec(e){return e+this.command.value}}!function(e){e.REPLACE="replace",e.APPEND="append"}(l||(l={}));class p{constructor(e){this.command=e}exec(){return this.command.value}}class d{make(e){switch(e.action){case l.APPEND:return new h(e);case l.REPLACE:return new p(e);default:throw new TypeError(`Invalid command action: ${e.action}.`)}}}class f{constructor(e){this.rule=e,this.commandRunnerFactory=new d}inflect(e,t){var n;const[a]=null!==(n=this.rule.grammaticalCases[t])&&void 0!==n?n:[];if(a){const t=new RegExp(this.rule.pattern.modify,"gi"),n=e.replace(t,(e,...t)=>{let n="";const i=function(e){const t=new RegExp(`${e.toString()}|`).exec("");return null==t?0:t.length-1}(this.rule.pattern.modify);for(let e=0;e<i;e+=1){let i=t[e];const s=a[e];null!=s&&(i=this.commandRunnerFactory.make(s).exec(i)),n+=i}return n});return function(e,t){let n="";for(let a=0;a<t.length;a+=1){const i=e[a]||e[e.length-1],s=t[a];u(i)?n+=s.toLowerCase():c(i)?n+=s.toUpperCase():n+=s}return n}(e,n)}return e}}class m{constructor(e){this.declensionRules=[...e].sort((e,t)=>t.priority-e.priority)}inflect(n,a){return t(this,void 0,void 0,function*(){const[t]=yield this.findMatchingRules(n,a);return null==t?n:new f(t).inflect(n,"ablative"===(i=a.grammaticalCase)?e.GrammaticalCase.INSTRUMENTAL:i);var i})}findMatchingRules(e,n){return t(this,void 0,void 0,function*(){const t=this.declensionRules.filter(e=>!n.gender||e.gender.includes(n.gender)).filter(e=>0===e.applicationType.length||!!n.applicationType&&e.applicationType.includes(n.applicationType)).filter(t=>new RegExp(t.pattern.find,"gi").test(e)).filter(e=>!n.wordClass||e.wordClass===n.wordClass).filter((e,t,a)=>!n.customRuleFilter||n.customRuleFilter(e,t,a));return t.sort((e,t)=>t.priority-e.priority||this.rankApplicationType(t,n.applicationType)-this.rankApplicationType(e,n.applicationType))})}rankApplicationType(e,t){return t&&e.applicationType.includes(t)?1:0}}const g=new m([{description:"порядкові числівники / жіночий рід / на -ва, -ша, -га, -та, -ма, -на",examples:["0-ва","1-ша","2-га","4/5/6-та","7/8-ма","9-та","…000-на"],wordClass:"adjective",gender:["feminine"],priority:20,applicationType:[],pattern:{find:"\\d+-[вшгтмн]а$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:""},1:{action:"replace",value:"й"}}],accusative:[{1:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"replace",value:"ю"}}],locative:[{0:{action:"replace",value:""},1:{action:"replace",value:"й"}}],vocative:[]}},{description:"порядкові числівники / жіночий рід / на -тя",examples:["3-тя"],wordClass:"adjective",gender:["feminine"],priority:20,applicationType:[],pattern:{find:"\\d+-тя$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:""},1:{action:"replace",value:"й"}}],accusative:[{1:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"replace",value:"ю"}}],locative:[{0:{action:"replace",value:""},1:{action:"replace",value:"й"}}],vocative:[]}},{description:"порядкові числівники / жіночий рід / на -я",examples:["3-я"],wordClass:"adjective",gender:["feminine"],priority:20,applicationType:[],pattern:{find:"\\d+-я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:"й"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ю"}}],locative:[{0:{action:"replace",value:"й"}}],vocative:[]}},{description:"порядкові числівники / середній рід / на -ве, -ше, -ге, -тє, -те, -ме, -не",examples:["0-ве","1-ше","2-ге","3-тє","4/5/6-те","7/8-ме","9-те","…000-не"],wordClass:"adjective",gender:["masculine","feminine"],priority:20,applicationType:[],pattern:{find:"\\d+-([вшгтмн]е|тє)$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"го"}}],dative:[{0:{action:"replace",value:"му"}}],accusative:[],instrumental:[{0:{action:"replace",value:"м"}}],locative:[{0:{action:"replace",value:"му"}}],vocative:[]}},{description:"порядкові числівники / середній рід / на -е, -є",examples:["0/1/2/3/4/5/6/7/8/9-е"],wordClass:"adjective",gender:["masculine","feminine"],priority:20,applicationType:[],pattern:{find:"\\d+-[еє]$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"го"}}],dative:[{0:{action:"replace",value:"му"}}],accusative:[],instrumental:[{0:{action:"replace",value:"м"}}],locative:[{0:{action:"replace",value:"му"}}],vocative:[]}},{description:"порядкові числівники / чоловічий рід / на -й",examples:["1/2/3/4/5/6/7/8/9-й"],wordClass:"adjective",gender:["masculine"],priority:10,applicationType:[],pattern:{find:"\\d+-й$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"го"}}],dative:[{0:{action:"replace",value:"му"}}],accusative:[],instrumental:[{0:{action:"replace",value:"м"}}],locative:[{0:{action:"replace",value:"му"}}],vocative:[]}},{description:"порядкові числівники / жіночий рід / на -а",examples:["0/1/2/4/5/6/7/8/9-а"],wordClass:"adjective",gender:["feminine"],priority:10,applicationType:[],pattern:{find:"\\d+-а$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:"й"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ю"}}],locative:[{0:{action:"replace",value:"й"}}],vocative:[]}},{description:"жіноче ім'я либідь",examples:["либідь"],wordClass:"noun",gender:["feminine"],priority:6,applicationType:["givenName"],pattern:{find:"^либідь$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"і"}}],accusative:[],instrumental:[{1:{action:"replace",value:"дд"},2:{action:"replace",value:"ю"}}],locative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"е"}}]}},{description:"чоловічі імена федір, сидір, антін, нестір, ничипір, тихін",examples:["федір","сидір","антін"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:["givenName"],pattern:{find:"^(федір|сидір|антін|нестір|ничипір|тихін)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"чоловіче ім'я тиміш",examples:["тиміш"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:["givenName"],pattern:{find:"^тиміш$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ем"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"чоловіче ім'я терень",examples:["терень"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:["givenName"],pattern:{find:"^терень$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"еві"}},{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"чоловічі імена петер, павел, павол",examples:["петер","павел"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:["givenName"],pattern:{find:"^(петер|павел|павол)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"у"}},{0:{action:"replace",value:""},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}},{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"е"}}]}},{description:"чоловіче ім'я людвіг",examples:["людвіг"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:["givenName"],pattern:{find:"^людвіг$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"слово суддя",examples:["суддя"],wordClass:"noun",gender:["masculine","feminine"],priority:6,applicationType:["familyName"],pattern:{find:"^суддя$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"е"}}]}},{description:"слово рілля",examples:["рілля"],wordClass:"noun",gender:["masculine","feminine"],priority:6,applicationType:["familyName"],pattern:{find:"^рілля$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"е"}}]}},{description:"незмінювані іншомовні прізвища гюго, лонгфелло, руссо, дюма, золя",examples:["гюго","лонгфелло","руссо","дюма","золя"],wordClass:"noun",gender:["masculine","feminine"],priority:6,applicationType:[],pattern:{find:"^(гюго|лонгфелло|руссо|дюма|золя)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[],dative:[],accusative:[],instrumental:[],locative:[],vocative:[]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)вень",examples:["півень"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"[аеєиіїоуюя]вень$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:""},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}},{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}}],vocative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)(р|в)(б|п)ець",examples:["стовпець","карпець","щербець","бербець","вербець"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"[аеєиіїоуюя](р|в)(б|п)ець$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:""},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)лець",examples:["стрілець","білець"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"[аеєиіїоуюя]лець$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"ь"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"ь"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ь"},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(к|п|кр|пл|др|жив)іт",examples:["кіт","кріт"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"(к|п|кр|пл|др|жив)іт$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -грім",examples:["грім"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"грім$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(дзвін|хрін)",examples:["дзвін"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"(дзвін|хрін)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -батіг",examples:["батіг"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"батіг$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"replace",value:"зі"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"replace",value:"гу"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -сокіл",examples:["сокіл"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"сокіл$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)(л|м)ень, корень, гребень, ступень",examples:["олень","тюлень","кремень","корень"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"([аеєиіїоуюя](л|м)ень|корень|гребень|ступень)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)гень",examples:["сегень","селегень"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"[аеєиіїоуюя]гень$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -кріль",examples:["кріль"],wordClass:"noun",gender:["masculine"],priority:6,applicationType:[],pattern:{find:"кріль$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"о"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"о"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ю"}}]}},{description:"чоловічі імена ігор, лазар",examples:["ігор","лазар"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"^(ігор|лазар)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"я"}}],dative:[{0:{action:"append",value:"ю"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"я"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"ю"}},{0:{action:"append",value:"еві"}}],vocative:[{0:{action:"append",value:"ю"}}]}},{description:"слово сіль",examples:["сіль"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:["familyName"],pattern:{find:"^сіль$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"і"}}],accusative:[],instrumental:[{2:{action:"replace",value:"лю"}}],locative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"е"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)(твердий приголосний)е(ц|н)ь",examples:["половець"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"[аеєиіїоуюя]([бвгґджзклмнпрстфхцчшщ]|дз|дж)е(ц|н)ь$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:""},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:""},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:""},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:""},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(твердий приголосний)(твердий приголосний)е(ц|н)ь",examples:["жнець"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)([бвгґджзклмнпрстфхцчшщ]|дз|дж)е(ц|н)ь$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -іп без чергування і: скіп",examples:["скіп"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"скіп$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(рід|плід)",examples:["рід","плід"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"(рід|плід)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / чоловічі прізвища на -ніс, без чергування",examples:["іваніс","ханіс","деніс","маніс"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"^([аеєиіїоуюя])?([бвгґджзйклмнпрстфхцчшщ]|дз|дж)[аеєиіїоуюя]ніс$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"і"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(з|яв)ір",examples:["дивозір","явір"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"(з|яв|г)ір$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -якір",examples:["якір"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"якір$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"я"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ю"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"я"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ем"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ю"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -бідь, -дмідь",examples:["лебідь","ведмідь"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"(.бідь|дмідь)$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"е"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"е"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -мінь, корінь, гребінь, ступінь",examples:["кремінь","корінь","гребінь"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"(.мінь|корінь|гребінь|ступінь)$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"е"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"е"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"е"},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -сіль",examples:["кисіль"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"сіль$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -кінь",examples:["кінь"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"кінь$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"о"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"і"}},{0:{action:"replace",value:"о"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"о"},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / неслов'янські прізвища на -ов, -ін: бюлов, дарвін, кельвін, мартін, чаплін",examples:["бюлов","дарвін","чаплін"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:["familyName"],pattern:{find:"^(бюлов|дарвін|кельвін|мартін|чаплін)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -куліш",examples:["куліш"],wordClass:"noun",gender:["masculine"],priority:5,applicationType:[],pattern:{find:"куліш$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"жіночий рід / на -(твердий приголосний)ька",examples:["ільницька","сумська"],wordClass:"adjective",gender:["feminine"],priority:4,applicationType:["familyName"],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)ька$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"жіночий рід / на -ова",examples:["іванова"],wordClass:"adjective",gender:["feminine"],priority:4,applicationType:["familyName"],pattern:{find:"ова$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"жіночий рід / на -іна",examples:["зеленкіна"],wordClass:"adjective",gender:["feminine"],priority:4,applicationType:["familyName"],pattern:{find:"іна$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(голосний)єць",examples:["заєць"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"[аеєиіїоуюя]єць$",modify:"(.{1})(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"й"},2:{action:"replace",value:"еві"}}],accusative:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"ю"}},{0:{action:"replace",value:"й"},2:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"й"},2:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -віз",examples:["узвіз"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"віз$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ків",examples:["яків"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:["givenName"],pattern:{find:".ків$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(к|р)іп",examples:["прокіп"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:".(к|р)іп$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -піп",examples:["непіп"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"піп$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ніс",examples:["кривоніс"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"ніс$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -віл",examples:["рябовіл"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"віл$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ріг",examples:["пиріг"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"ріг$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"replace",value:"зі"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -хід",examples:["прихід"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"хід$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"у"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"і"}},{0:{action:"replace",value:"о"},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"третя відміна / жіночий рід / на -(голосний)ль",examples:["мішель","ніколь","сесіль"],wordClass:"noun",gender:["feminine"],priority:4,applicationType:["givenName"],pattern:{find:"[аеєиіїоуюя]ль$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{1:{action:"replace",value:"і"}}],dative:[{1:{action:"replace",value:"і"}}],accusative:[],instrumental:[{0:{action:"replace",value:"лл"},1:{action:"replace",value:"ю"}}],locative:[{1:{action:"replace",value:"і"}}],vocative:[{1:{action:"replace",value:"е"}}]}},{description:"третя відміна / жіночий рід / на -(б|п|в|ф)",examples:["зейнаб","руф"],wordClass:"noun",gender:["feminine"],priority:4,applicationType:["givenName"],pattern:{find:"[бпвф]$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"і"}}],dative:[{0:{action:"append",value:"і"}}],accusative:[],instrumental:[{0:{action:"append",value:"'ю"}}],locative:[{0:{action:"append",value:"і"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ов, -ев (-єв), -ів (-їв), -ін (-їн)",examples:["павлов","нікітін"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:["familyName"],pattern:{find:"([оеє]в|[ії]в|[ії]н)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"им"}}],locative:[{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ишин",examples:["ковалишин"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"ишин$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"им"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(аго|ово)",examples:["живаго"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"(аго|ово)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[],dative:[],accusative:[],instrumental:[],locative:[],vocative:[]}},{description:"незмінювані / чоловічий, жіночий роди / іншомовні прізвища на -(голосний)а",examples:["делакруа","моруа"],wordClass:"noun",gender:["masculine","feminine"],priority:4,applicationType:[],pattern:{find:"[аеєиіїоуюя]а$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[],dative:[],accusative:[],instrumental:[],locative:[],vocative:[]}},{description:"друга відміна / чоловічий рід / тверда група / прізвища гайдар, гончар",examples:["гайдар","гончар"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:["familyName"],pattern:{find:"(гайдар|гончар)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -вітер, бобер, цехмістер, буймістер, майстер, цебер",examples:["вітер","буймистер","бобер","майстер","цебер"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"(вітер|бобер|ц[еи]хмістер|буйм[іи]стер|майстер|цебер)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -єгер",examples:["єгер"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"єгер$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"я"}}],dative:[{0:{action:"append",value:"ю"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"я"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"і"}}],vocative:[{0:{action:"append",value:"ю"}}]}},{description:"перша відміна / чоловічий рід / тверда група / на -світ",examples:["світ"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"світ$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"чоловічі імена / на -(в|д)ір",examples:["дір","вір"],wordClass:"noun",gender:["masculine"],priority:4,applicationType:[],pattern:{find:"(в|д)ір$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"чоловічий рід / на -кій (помилкова транслітерація)",examples:["дідківській"],wordClass:"adjective",gender:["masculine"],priority:3,applicationType:["familyName"],pattern:{find:"кій$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ого"}}],dative:[{0:{action:"replace",value:"ому"}}],accusative:[{0:{action:"replace",value:"ого"}}],instrumental:[{0:{action:"replace",value:"им"}}],locative:[{0:{action:"replace",value:"ому"}}],vocative:[]}},{description:"чоловічий рід / на -лиций",examples:["білолиций","круглолиций"],wordClass:"adjective",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"лиций$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ього"}}],dative:[{0:{action:"replace",value:"ьому"}}],accusative:[{0:{action:"replace",value:"ього"}}],instrumental:[{0:{action:"replace",value:"им"}}],locative:[{0:{action:"replace",value:"ьому"}},{0:{action:"replace",value:"ім"}}],vocative:[]}},{description:"множина / на -их",examples:["седих"],wordClass:"adjective",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"их$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[],dative:[],accusative:[],instrumental:[],locative:[],vocative:[]}},{description:"жіночі імена / на -(твердий приголосний)я з кличним на -е: катря, мотря, настя, хівря, вівдя, текля, христя, зоря",examples:["катря","мотря","настя"],wordClass:"noun",gender:["feminine"],priority:3,applicationType:["givenName"],pattern:{find:"^(катря|мотря|настя|хівря|вівдя|текля|христя|зоря)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -га",examples:["нога"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"га$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{1:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"з"},1:{action:"replace",value:"і"}}],accusative:[{1:{action:"replace",value:"у"}}],instrumental:[{1:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"з"},1:{action:"replace",value:"і"}}],vocative:[{1:{action:"replace",value:"о"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ин, присвійні: савин, воронин, марусин та ін.",examples:["савин","воронин","марусин"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:["familyName"],pattern:{find:"^(савин|[ву]довин|головин|совин|булавин|михайловин|яковин|воловин|коровин|телевин|ревин|з['’ʼ]явин|калинин|воронин|оленин|аннин|фенин|стефінин|михайлинин|яцинин|палагнин|аксенин|веснин|гринин|сенин|марусин|ганусин|дусин)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"им"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -ар: бондар, кобзар, лікар та ін.",examples:["токар","пекар","лікар","решетар","слюсар","кожухар","кобзар","золотар","бондар","воротар"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"(окар|[еє]кар|лікар|етар|сл[юеєі]сар|([бвгґджзйклмнпрстфхцчшщ]|дз|дж)зар|ухар|кож(ох|ук)ар|золотар|бондар|воротар|пал[ая]мар|шахтар|друкар|писар|бровар|(го)?сподар|грабар|дудар|кесс?ар|крамар|лимар|лихвар|пахар|плугатар|по[шч]тар|пушкар|римар|с?винар|свічкар|скотар|сн[іе]сар|титар|^цар|ц[іеи]сар|чубар|шапар|шинкар|штукар|вівчар|гарбар|козар|^косар|моцар|ситар|ч[оеи]ботар|шафар|гайдар|гончар|[лр]ицар|ліхтар|[оа]рендар|млинар|ключар|бляхар|корчмар|гонтар|шлюсар|слюзар|перукар|дзигар|жихар|горничар|чучмар|кишкар|лифар|скудар|сн[іи]цар|стрихар|злидар|календар|плугар|піскар|блиндар|гаптар|собакар|^(губар|димар|зубар|келар|носар|псар|рибар|ротар))$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"я"}}],dative:[{0:{action:"append",value:"ю"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"я"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"і"}}],vocative:[{0:{action:"append",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -кіш",examples:["розкіш"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"кіш$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}}],accusative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:"о"},1:{action:"append",value:"ем"}}],locative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"еві"}}],vocative:[{0:{action:"replace",value:"о"},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -ьо",examples:["іваньо","кузьо"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"ьо$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"еві"}},{0:{action:"replace",value:"ьові"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}},{0:{action:"replace",value:"ьом"}}],locative:[{0:{action:"replace",value:"еві"}},{0:{action:"replace",value:"ьові"}},{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ок з невипадним о: пророк, отрок, новорок, -строк, -скок, чеснок, мондок, обмок, намок, -бок (кривобок, сухобок, голобок, хілобок, синебок, набок, тягнибок, четирбок), -(голосний)ок, -(голосний)щок",examples:["пророк","доброскок","кривобок","малоок","краснощок"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"((про|от|ново)рок|строк|скок|чеснок|мондок|(об|на)мок|(криво|сухо|голо|хіло|син[еєи]|тягни|на|четир)бок|[аеєиіїоуюя]щок|[аеєиіїоуюя]ок)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ред",examples:["альфред"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"ред$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / бусел, дятел, орел",examples:["бусел","дятел","орел"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"(бус|дят|ор)ел$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}},{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"і"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -е[вмн]",examples:["артем","семен","лев"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"е[вмн]$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ер",examples:["ріхтер"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"ер$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -пес",examples:["пес"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"пес$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ко",examples:["марко"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"ко$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"а"}}],dative:[{0:{action:"replace",value:"у"}},{0:{action:"replace",value:"ові"}}],accusative:[{0:{action:"replace",value:"а"}}],instrumental:[{0:{action:"replace",value:"ом"}}],locative:[{0:{action:"replace",value:"ові"}},{0:{action:"replace",value:"у"}}],vocative:[{0:{action:"replace",value:"у"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -ий",examples:["батий"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"ий$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"єм"}}],locative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"ї"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"перша відміна / чоловічий рід / тверда група / на -йо",examples:["йойо"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"йо$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"append",value:"ві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"append",value:"м"}}],locative:[{0:{action:"append",value:"ві"}}],vocative:[]}},{description:"перша відміна / чоловічий рід / тверда група / на -бо",examples:["голембо"],wordClass:"noun",gender:["masculine"],priority:3,applicationType:[],pattern:{find:"бо$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[]}},{description:"чоловічий рід / на -ой, -ий",examples:["толстой","сухомлинський"],wordClass:"adjective",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"(ой|ий)$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ого"}}],dative:[{0:{action:"replace",value:"ому"}}],accusative:[{0:{action:"replace",value:"ого"}}],instrumental:[{0:{action:"replace",value:"им"}}],locative:[{0:{action:"replace",value:"ому"}}],vocative:[]}},{description:"чоловічий рід / на -ій",examples:["заболотній"],wordClass:"adjective",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"ій$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ього"}}],dative:[{0:{action:"replace",value:"ьому"}}],accusative:[{0:{action:"replace",value:"ього"}}],instrumental:[{0:{action:"replace",value:"ім"}}],locative:[{0:{action:"replace",value:"ьому"}}],vocative:[]}},{description:"чоловічий рід / на -їй",examples:["безкраїй","довговіїй"],wordClass:"adjective",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"їй$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"його"}}],dative:[{0:{action:"replace",value:"йому"}}],accusative:[{0:{action:"replace",value:"його"}}],instrumental:[{0:{action:"replace",value:"їм"}}],locative:[{0:{action:"replace",value:"йому"}},{0:{action:"replace",value:"їм"}}],vocative:[]}},{description:"жіночий рід / на -(твердий приголосний)а",examples:["зелена"],wordClass:"adjective",gender:["feminine"],priority:2,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)а$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"жіночий рід / на -(твердий приголосний)я",examples:["задорожня"],wordClass:"adjective",gender:["feminine"],priority:2,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ьої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ьою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"жіночий рід / на -(а|і|и)я",examples:["безкрая","довговія","короткошия"],wordClass:"adjective",gender:["feminine"],priority:2,applicationType:[],pattern:{find:"[аіи]я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"йої"}}],dative:[{0:{action:"replace",value:"їй"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"йою"}}],locative:[{0:{action:"replace",value:"їй"}}],vocative:[]}},{description:"жіночий рід / на -ая",examples:["толстая"],wordClass:"adjective",gender:["feminine"],priority:2,applicationType:["familyName"],pattern:{find:"ая$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"ую"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"жіночий рід / на -яя",examples:["заболотняя"],wordClass:"adjective",gender:["feminine"],priority:2,applicationType:["familyName"],pattern:{find:"яя$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ьої"}}],dative:[{0:{action:"replace",value:"ій"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ьою"}}],locative:[{0:{action:"replace",value:"ій"}}],vocative:[]}},{description:"чоловічі по батькові та прізвища / на -ич",examples:["валерійович","риндич"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:["patronymicName","familyName"],pattern:{find:"ич$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"чоловічі по батькові та прізвища / на -іч",examples:["ілліч"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:["patronymicName","familyName"],pattern:{find:"іч$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}},{0:{action:"append",value:"еві"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"жіночі по батькові / на -на",examples:["юріївна"],wordClass:"noun",gender:["feminine"],priority:2,applicationType:["patronymicName"],pattern:{find:"на$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"о"}}]}},{description:"жіночі імена / на -(твердий приголосний)я",examples:["неля"],wordClass:"noun",gender:["feminine"],priority:2,applicationType:["givenName"],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"чоловічі імена / на -ня",examples:["женя"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:["givenName"],pattern:{find:"ня$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -уг",examples:["товстолуг","дорогобуг"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"уг$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -ин",examples:["гаршин"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:["familyName"],pattern:{find:"^(?!([\\s\\S]*(ус|в|н|с[еи]вер)|татар|угр|венгр|серб|болгар|німч|турч|греч|груз|мур|волош|кармаз|семиг|бояр|бар|гусар|шур|челяд|март|август|юст|констант|марц|лебед|попад|вдович|сороч|лат|бут|алт|кувш|л|кл|пол|буршт|сухомл)ин$)[\\s\\S]*ин$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"им"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / мішана група / на -яр",examples:["скляр"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"яр$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / жіночий рід / тверда, м'яка група / на -(о|ь|твердий приголосний)",examples:["шевченко"],wordClass:"noun",gender:["feminine"],priority:2,applicationType:[],pattern:{find:"(о|ь|([бвгґджзклмнпрстфхцчшщ]|дз|дж))$",modify:"(.{2})$"},grammaticalCases:{nominative:[],genitive:[],dative:[],accusative:[],instrumental:[],locative:[],vocative:[]}},{description:"друга відміна / чоловічий рід / тверда група / на -ок",examples:["бурячок"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"([аеєиіїоуюя].*[аеєиіїоуюя].*л|[аеєиіїоуюя].*[^л]|стріл|^кол)ок$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"у"}},{0:{action:"replace",value:""},1:{action:"append",value:"ові"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -е(тверда_прилосона)",examples:["марек"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"е([бвгґджзклмнпрстфхцчшщ]|дз|дж)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -(твердий приголосний)я",examples:["гмиря"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"е"}}]}},{description:"друга відміна / чоловічий, жіночий роди / м'яка група / на -(голосний|ь|й)я",examples:["юлія","майя"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"([аеєиіїоуюя]|ь|й)я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:"ї"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"єю"}}],locative:[{0:{action:"replace",value:"ї"}}],vocative:[{0:{action:"replace",value:"є"}}]}},{description:"друга відміна / чоловічий рід / мішана група / на -(дж|ж|ч|ш)",examples:["януш","джордж"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"(дж|ж|ч|ш)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"еві"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"і"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -н",examples:["міщанин"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"н$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"і"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / (свекор|цукор)",examples:["свекор","цукор"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"(свекор|цукор)$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],dative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}},{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],accusative:[{0:{action:"replace",value:""},1:{action:"append",value:"а"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"append",value:"ом"}}],locative:[{0:{action:"replace",value:""},1:{action:"append",value:"ові"}},{0:{action:"replace",value:""},1:{action:"append",value:"у"}}],vocative:[{0:{action:"replace",value:""},1:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / снігир",examples:["снігир"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"снігир$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"я"}}],dative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"ю"}}],accusative:[{0:{action:"append",value:"я"}}],instrumental:[{0:{action:"append",value:"ем"}}],locative:[{0:{action:"append",value:"еві"}},{0:{action:"append",value:"ю"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -к",examples:["кузик","мисяк"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"к$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -х",examples:["кожух"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"х$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}}],vocative:[{0:{action:"append",value:"у"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / соловей",examples:["соловей"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"соловей$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:""},1:{action:"replace",value:"'я"}}],dative:[{0:{action:"replace",value:""},1:{action:"replace",value:"'єві"}},{0:{action:"replace",value:""},1:{action:"replace",value:"'ю"}}],accusative:[{0:{action:"replace",value:""},1:{action:"replace",value:"'я"}}],instrumental:[{0:{action:"replace",value:""},1:{action:"replace",value:"'єм"}}],locative:[{0:{action:"replace",value:""},1:{action:"replace",value:"'ї"}},{0:{action:"replace",value:""},1:{action:"replace",value:"'ю"}},{0:{action:"replace",value:""},1:{action:"replace",value:"'єві"}}],vocative:[{0:{action:"replace",value:""},1:{action:"replace",value:"'ю"}}]}},{description:"перша відміна / чоловічий, жіночий роди / тверда група / на -ха",examples:["старуха"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"ха$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{1:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"с"},1:{action:"replace",value:"і"}}],accusative:[{1:{action:"replace",value:"у"}}],instrumental:[{1:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"с"},1:{action:"replace",value:"і"}}],vocative:[{1:{action:"replace",value:"о"}},{1:{action:"replace",value:"а"}}]}},{description:"перша відміна / чоловічий, жіночий роди / тверда група / на -ка",examples:["прилука"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"ка$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{1:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"ц"},1:{action:"replace",value:"і"}}],accusative:[{1:{action:"replace",value:"у"}}],instrumental:[{1:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"ц"},1:{action:"replace",value:"і"}}],vocative:[{1:{action:"replace",value:"о"}},{1:{action:"replace",value:"а"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / журавель",examples:["журавель"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"журавель$",modify:"(.{3})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ля"}}],dative:[{0:{action:"replace",value:"леві"}},{0:{action:"replace",value:"лю"}}],accusative:[{0:{action:"replace",value:"ля"}}],instrumental:[{0:{action:"replace",value:"лем"}}],locative:[{0:{action:"replace",value:"лю"}},{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"лю"}}]}},{description:"перша відміна / чоловічий рід / тверда група / на -(твердий приголосний)о",examples:["петро","павло"],wordClass:"noun",gender:["masculine"],priority:2,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)о$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"а"}}],dative:[{0:{action:"replace",value:"у"}}],accusative:[{0:{action:"replace",value:"а"}}],instrumental:[{0:{action:"replace",value:"ом"}}],locative:[{0:{action:"replace",value:"ові"}}],vocative:[{0:{action:"replace",value:"е"}}]}},{description:"перша відміна / жіночий рід / тверда група / на -(г|ґ)а",examples:["ольга"],wordClass:"noun",gender:["feminine"],priority:2,applicationType:[],pattern:{find:"(г|ґ)а$",modify:"(.{1})(.{1})$"},grammaticalCases:{nominative:[],genitive:[{1:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"з"},1:{action:"replace",value:"і"}}],accusative:[{1:{action:"replace",value:"у"}}],instrumental:[{1:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"з"},1:{action:"replace",value:"і"}}],vocative:[{1:{action:"replace",value:"о"}}]}},{description:"перша відміна / чоловічий рід / тверда група / на -ле",examples:["поле"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"ле$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}}],accusative:[{0:{action:"replace",value:"е"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[]}},{description:"перша відміна / чоловічий, жіночий роди / мішана група / на -а",examples:["мойша"],wordClass:"noun",gender:["masculine","feminine"],priority:2,applicationType:[],pattern:{find:"(дж|ж|ч|ш|щ)а$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"і"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ею"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"о"}}]}},{description:"друга відміна / чоловічий рід / тверда група / на -(твердий приголосний)",examples:["олександр"],wordClass:"noun",gender:["masculine"],priority:1,applicationType:[],pattern:{find:"([бвгґджзклмнпрстфхцчшщ]|дз|дж)$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"append",value:"а"}}],dative:[{0:{action:"append",value:"у"}},{0:{action:"append",value:"ові"}}],accusative:[{0:{action:"append",value:"а"}}],instrumental:[{0:{action:"append",value:"ом"}}],locative:[{0:{action:"append",value:"ові"}},{0:{action:"append",value:"у"}}],vocative:[{0:{action:"append",value:"е"}}]}},{description:"перша відміна / чоловічий, жіночий роди / тверда група / на -а",examples:["анна"],wordClass:"noun",gender:["masculine","feminine"],priority:1,applicationType:[],pattern:{find:"а$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"и"}}],dative:[{0:{action:"replace",value:"і"}}],accusative:[{0:{action:"replace",value:"у"}}],instrumental:[{0:{action:"replace",value:"ою"}}],locative:[{0:{action:"replace",value:"і"}}],vocative:[{0:{action:"replace",value:"о"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -й",examples:["валерій"],wordClass:"noun",gender:["masculine"],priority:1,applicationType:[],pattern:{find:"й$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"єві"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"єм"}}],locative:[{0:{action:"replace",value:"єві"}},{0:{action:"replace",value:"ю"}},{0:{action:"replace",value:"ї"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"друга відміна / чоловічий рід / м'яка група / на -ь",examples:["петрунь"],wordClass:"noun",gender:["masculine"],priority:1,applicationType:[],pattern:{find:"ь$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"я"}}],dative:[{0:{action:"replace",value:"ю"}}],accusative:[{0:{action:"replace",value:"я"}}],instrumental:[{0:{action:"replace",value:"ем"}}],locative:[{0:{action:"replace",value:"еві"}}],vocative:[{0:{action:"replace",value:"ю"}}]}},{description:"жіночі імена / на -'я",examples:["дар'я","мар'я"],wordClass:"noun",gender:["feminine"],priority:1,applicationType:["givenName"],pattern:{find:"['’ʼ]я$",modify:"(.{1})$"},grammaticalCases:{nominative:[],genitive:[{0:{action:"replace",value:"ї"}}],dative:[{0:{action:"replace",value:"ї"}}],accusative:[{0:{action:"replace",value:"ю"}}],instrumental:[{0:{action:"replace",value:"єю"}}],locative:[{0:{action:"replace",value:"ї"}}],vocative:[{0:{action:"replace",value:"є"}}]}}]);class v{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}}class y{refCount(e){return b("refCount")}incRef(e){return b("incRef")}timerAvailable(){return!0}time(e){return b("time")}read(e){return b("read")}readSync(e){return b("readSync")}readToGPU(e,t){return b("readToGPU")}numDataIds(){return b("numDataIds")}disposeData(e,t){return b("disposeData")}write(e,t,n){return b("write")}move(e,t,n,a,i){return b("move")}createTensorFromGPUData(e,t,n){return b("createTensorFromGPUData")}memory(){return b("memory")}floatPrecision(){return b("floatPrecision")}epsilon(){return 32===this.floatPrecision()?1e-7:1e-4}dispose(){return b("dispose")}}function b(e){throw new Error(`'${e}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function w(e){let t=e.length,n=0;for(;t>0;)n=Math.random()*t|0,t--,k(e,t,n)}function k(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function x(e,t){if(!e)throw new Error("string"==typeof t?t:t())}function S(e){x(null!=e,()=>"The input to the tensor constructor must be a non-null value.")}function N(e){if(0===e.length)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function I(e,t){if(e===t)return!0;if(null==e||null==t)return!1;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function T(e){return e%1==0}function $(e,t){return t<=e.length?e:e+" ".repeat(t-e.length)}function C(e,t){const n=t.length;return x((e=null==e?t.map((e,t)=>t):[].concat(e)).every(e=>e>=-n&&e<n),()=>`All values in axis param must be in range [-${n}, ${n}) but got axis ${e}`),x(e.every(e=>T(e)),()=>`All values in axis param must be integers but got axis ${e}`),e.map(e=>e<0?n+e:e)}function j(e,t){return A(e,t)}function A(e,t){let n=null;if(null==e||"float32"===e)n=new Float32Array(t);else if("int32"===e)n=new Int32Array(t);else if("bool"===e)n=new Uint8Array(t);else{if("string"!==e)throw new Error(`Unknown data type ${e}`);n=new Array(t)}return n}function E(e){if("float32"===e||"int32"===e)return 4;if("complex64"===e)return 8;if("bool"===e)return 1;throw new Error(`Unknown dtype ${e}`)}function z(e){return"string"==typeof e||e instanceof String}function F(e){return"number"==typeof e}function D(e){return Array.isArray(e)?D(e[0]):e instanceof Float32Array?"float32":e instanceof Int32Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray?"int32":F(e)?"float32":z(e)?"string":"boolean"==typeof e?"bool":"float32"}function L(e){return!!(e&&e.constructor&&e.call&&e.apply)}function M(e){const t=e.length;if(t<2)return[];const n=new Array(t-1);n[t-2]=e[t-1];for(let a=t-3;a>=0;--a)n[a]=n[a+1]*e[a+1];return n}function R(e,t,n,a=!1){const i=new Array;if(1===t.length){const s=t[0]*(a?2:1);for(let t=0;t<s;t++)i[t]=n[e+t]}else{const s=t[0],r=t.slice(1),o=r.reduce((e,t)=>e*t)*(a?2:1);for(let t=0;t<s;t++)i[t]=R(e+t*o,r,n,a)}return i}function _(e,t,n=!1){if(0===e.length)return t[0];const a=e.reduce((e,t)=>e*t)*(n?2:1);if(0===a)return[];if(a!==t.length)throw new Error(`[${e}] does not match the input size ${t.length}${n?" for a complex tensor":""}.`);return R(0,e,t,n)}function O(e,t){const n=P(e,t);for(let e=0;e<n.length;e++)n[e]=1;return n}function P(e,t){if(null==t||"float32"===t||"complex64"===t)return new Float32Array(e);if("int32"===t)return new Int32Array(e);if("bool"===t)return new Uint8Array(e);throw new Error(`Unknown data type ${t}`)}function B(e){e.forEach(t=>{x(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${e}].`)})}function U(e,t,n){if(0===t)return 0;if(1===t)return e[0];let a=e[e.length-1];for(let t=0;t<e.length-1;++t)a+=n[t]*e[t];return a}function W(e,t,n){if(0===t)return[];if(1===t)return[e];const a=new Array(t);for(let t=0;t<a.length-1;++t)a[t]=Math.floor(e/n[t]),e-=a[t]*n[t];return a[a.length-1]=e,a}function G(e){return e&&e.then&&"function"==typeof e.then}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const V="tfjsflags";class K{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=q,this.populateURLFlags()}setPlatform(e,t){null!=this.platform&&(H().getBool("IS_TEST")||H().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,n){if(this.flagRegistry[e]={evaluationFn:t,setHook:n},null!=this.urlFlags[e]){const t=this.urlFlags[e];H().getBool("IS_TEST")||H().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${t}.`),this.set(e,t)}}async getAsync(e){return e in this.flags||(this.flags[e]=await this.evaluateFlag(e)),this.flags[e]}get(e){if(e in this.flags)return this.flags[e];const t=this.evaluateFlag(e);if(G(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(null==this.flagRegistry[e])throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,null!=this.flagRegistry[e].setHook&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(null==this.flagRegistry[e])throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(void 0===this.global||void 0===this.global.location||void 0===this.global.location.search)return;const e=this.getQueryParams(this.global.location.search);if(V in e){e[V].split(",").forEach(e=>{const[t,n]=e.split(":");this.urlFlags[t]=function(e,t){const n=t.toLowerCase();return"true"===n||"false"===n?"true"===n:""+ +n===n?+n:t}(0,n)})}}}function q(e){const t={};return e.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...n)=>(function(e,t,n){e[decodeURIComponent(t)]=decodeURIComponent(n||"")}(t,n[0],n[1]),n.join("="))),t}function H(){return Z}let J,Z=null;function Y(){if(null==J){let e;if("undefined"!=typeof window)e=window;else if("undefined"!=typeof global)e=global;else if("undefined"!=typeof process)e=process;else{if("undefined"==typeof self)throw new Error("Could not find a global object");e=self}J=e}return J}function X(e,t){const n=function(){const e=Y();return null==e._tfGlobals&&(e._tfGlobals=new Map),e._tfGlobals}();if(n.has(e))return n.get(e);{const a=t();return n.set(e,a),n.get(e)}}const Q="Add",ee="ArgMax",te="AvgPool",ne="AvgPool3D",ae="BatchMatMul",ie="BatchToSpaceND",se="Cast",re="ClipByValue",oe="ComplexAbs",le="Concat",ce="Conv2D",ue="Conv2DBackpropInput",he="Conv3D",pe="Cosh",de="Cumsum",fe="DepthwiseConv2dNative",me="RealDiv",ge="Elu",ve="ExpandDims",ye="Floor",be="FloorDiv",we="FusedBatchNorm",ke="GatherV2",xe="GreaterEqual",Se="Identity",Ne="LeakyRelu",Ie="Log1p",Te="Maximum",$e="MaxPool",Ce="MaxPool3D",je="Mean",Ae="Minimum",Ee="Multiply",ze="OnesLike",Fe="OneHot",De="Pack",Le="PadV2",Me="Prelu",Re="Relu",_e="Reshape",Oe="ResizeNearestNeighbor",Pe="ResizeBilinear",Be="Relu6",Ue="Reverse",We="Round",Ge="Rsqrt",Ve="Select",Ke="Selu",qe="Slice",He="Sinh",Je="Sigmoid",Ze="Softplus",Ye="Sqrt",Xe="Sum",Qe="SpaceToBatchND",et="SplitV",tt="Softmax",nt="Tanh",at="Tile",it="Transpose",st="Unpack",rt="UnsortedSegmentSum",ot="ZerosLike",lt="Step",ct="_FusedMatMul",ut="FusedConv2D";
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ht(...e){H().getBool("IS_TEST")||H().getBool("PROD")||console.warn(...e)}
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const pt=X("kernelRegistry",()=>new Map),dt=X("gradRegistry",()=>new Map);function ft(e,t){const n=bt(e,t);return pt.get(n)}function mt(e){return dt.get(e)}function gt(e){const t=pt.entries(),n=[];for(;;){const{done:a,value:i}=t.next();if(a)break;const[s,r]=i,[o]=s.split("_");o===e&&n.push(r)}return n}function vt(e){const{kernelName:t,backendName:n}=e,a=bt(t,n);pt.has(a)&&ht(`The kernel '${t}' for backend '${n}' is already registered`),pt.set(a,e)}function yt(e){const{kernelName:t}=e;dt.has(t)&&H().getBool("DEBUG")&&ht(`Overriding the gradient for '${t}'`),dt.set(t,e)}function bt(e,t){return`${t}_${e}`}
/**
     * @license
     * Copyright 2023 Google LLC.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function wt(e){return e instanceof Float32Array||e instanceof Int32Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray}function kt(e){if(e.__esModule)return e;var t=e.default;if("function"==typeof t){var n=function e(){return this instanceof e?Reflect.construct(t,arguments,this.constructor):t.apply(this,arguments)};n.prototype=t.prototype}else n={};return Object.defineProperty(n,"__esModule",{value:!0}),Object.keys(e).forEach(function(t){var a=Object.getOwnPropertyDescriptor(e,t);Object.defineProperty(n,t,a.get?a:{enumerable:!0,get:function(){return e[t]}})}),n}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function xt(e,t){if("string"===t)throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(e)&&(e=$t(e)),H().getBool("DEBUG")&&function(e,t){for(let n=0;n<e.length;n++){const a=e[n];if(isNaN(a)||!isFinite(a))throw Error(`A tensor of type ${t} being uploaded contains ${a}.`)}}(e,t),function(e,t){return e instanceof Float32Array&&"float32"===t||e instanceof Int32Array&&"int32"===t||e instanceof Uint8Array&&"bool"===t}(e,t))return e;if(null==t||"float32"===t||"complex64"===t)return new Float32Array(e);if("int32"===t)return new Int32Array(e);if("bool"===t){const t=new Uint8Array(e.length);for(let n=0;n<t.length;++n)0!==Math.round(e[n])&&(t[n]=1);return t}throw new Error(`Unknown data type ${t}`)}function St(){return H().platform.now()}function Nt(e,t="utf-8"){return t=t||"utf-8",H().platform.encode(e,t)}function It(e,t="utf-8"){return t=t||"utf-8",H().platform.decode(e,t)}function Tt(e){return null!=H().platform.isTypedArray?H().platform.isTypedArray(e):wt(e)}function $t(e,t=[],n=!1){if(null==t&&(t=[]),"boolean"==typeof e||"number"==typeof e||"string"==typeof e||G(e)||null==e||Tt(e)&&n)t.push(e);else if(Array.isArray(e)||Tt(e))for(let a=0;a<e.length;++a)$t(e[a],t,n);else{let a=-1;for(const t of Object.keys(e))/^([1-9]+[0-9]*|0)$/.test(t)&&(a=Math.max(a,Number(t)));for(let i=0;i<=a;i++)$t(e[i],t,n)}return t}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class Ct{constructor(e,t){this.backendTimer=e,this.logger=t,null==t&&(this.logger=new At)}profileKernel(e,t,n){let a;const i=()=>{a=n()};let s;const r=St();if(this.backendTimer.timerAvailable())s=this.backendTimer.time(i);else{i();for(const e of a)e.dataSync();s=Promise.resolve({kernelMs:St()-r})}if(H().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let t=0;t<a.length;t++){const n=a[t];n.data().then(t=>{jt(t,n.dtype,e)})}return{kernelName:e,outputs:a,inputs:t,timeMs:s.then(e=>e.kernelMs),extraInfo:s.then(e=>null!=e.getExtraProfileInfo?e.getExtraProfileInfo():"")}}logKernelProfile(e){const{kernelName:t,outputs:n,timeMs:a,inputs:i,extraInfo:s}=e;n.forEach(e=>{Promise.all([e.data(),a,s]).then(n=>{this.logger.logKernelProfile(t,e,n[0],n[1],i,n[2])})})}}function jt(e,t,n){if("float32"!==t)return!1;for(let t=0;t<e.length;t++){const a=e[t];if(isNaN(a)||!isFinite(a))return console.warn(`Found ${a} in the result of '${n}'`),!0}return!1}class At{logKernelProfile(e,t,n,a,i,s){const r="number"==typeof a?$(`${a}ms`,9):a.error,o=$(e,25),l=t.rank,c=t.size,u=$(t.shape.toString(),14);let h="";for(const e in i){const n=i[e];if(null!=n){const a=n.shape||t.shape,i=a.length;h+=`${e}: ${i}D ${i>0?a:""} `}}console.log(`%c${o}\t%c${r}\t%c${l}D ${u}\t%c${c}\t%c${h}\t%c${s}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Et(e,t,n,a){const i=M(t),s=function(e,t,n,a){const i=N(t),s=a[a.length-1],r=new Array(s).fill(0),o=t.length,l="complex64"===n?Lt(e):e;if(o>1)for(let e=0;e<i/s;e++){const t=e*s;for(let e=0;e<s;e++)r[e]=Math.max(r[e],zt(l[t+e],0,n).length)}return r}(e,t,n,i),r=t.length,o=Dt(e,t,n,i,s),l=["Tensor"];return a&&(l.push(`  dtype: ${n}`),l.push(`  rank: ${r}`),l.push(`  shape: [${t}]`),l.push("  values:")),l.push(o.map(e=>"    "+e).join("\n")),l.join("\n")}function zt(e,t,n){let a;return a=Array.isArray(e)?`${parseFloat(e[0].toFixed(7))} + ${parseFloat(e[1].toFixed(7))}j`:z(e)?`'${e}'`:"bool"===n?Ft(e):parseFloat(e.toFixed(7)).toString(),$(a,t)}function Ft(e){return 0===e?"false":"true"}function Dt(e,t,n,a,i,s=!0){const r="complex64"===n?2:1,o=t[0],l=t.length;if(0===l){if("complex64"===n){return[zt(Lt(e)[0],0,n)]}return"bool"===n?[Ft(e[0])]:[e[0].toString()]}if(1===l){if(o>20){const t=3*r;let a=Array.from(e.slice(0,t)),s=Array.from(e.slice((o-3)*r,o*r));return"complex64"===n&&(a=Lt(a),s=Lt(s)),["["+a.map((e,t)=>zt(e,i[t],n)).join(", ")+", ..., "+s.map((e,t)=>zt(e,i[o-3+t],n)).join(", ")+"]"]}return["["+("complex64"===n?Lt(e):Array.from(e)).map((e,t)=>zt(e,i[t],n)).join(", ")+"]"]}const c=t.slice(1),u=a.slice(1),h=a[0]*r,p=[];if(o>20){for(let t=0;t<3;t++){const a=t*h,s=a+h;p.push(...Dt(e.slice(a,s),c,n,u,i,!1))}p.push("...");for(let t=o-3;t<o;t++){const a=t*h,s=a+h;p.push(...Dt(e.slice(a,s),c,n,u,i,t===o-1))}}else for(let t=0;t<o;t++){const a=t*h,s=a+h;p.push(...Dt(e.slice(a,s),c,n,u,i,t===o-1))}const d=2===l?",":"";p[0]="["+(o>0?p[0]+d:"");for(let e=1;e<p.length-1;e++)p[e]=" "+p[e]+d;let f=",\n";for(let e=2;e<l;e++)f+="\n";return p[p.length-1]=" "+p[p.length-1]+"]"+(s?"":f),p}function Lt(e){const t=[];for(let n=0;n<e.length;n+=2)t.push([e[n],e[n+1]]);return t}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class Mt{constructor(e,t,n){if(this.dtype=t,this.shape=e.slice(),this.size=N(e),null!=n){const e=n.length;x(e===this.size,()=>`Length of values '${e}' does not match the size inferred by the shape '${this.size}'.`)}if("complex64"===t)throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=n||A(t,this.size),this.strides=M(e)}set(e,...t){0===t.length&&(t=[0]),x(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);const n=this.locToIndex(t);this.values[n]=e}get(...e){0===e.length&&(e=[0]);let t=0;for(const n of e){if(n<0||n>=this.shape[t]){const t=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(t)}t++}let n=e[e.length-1];for(let t=0;t<e.length-1;++t)n+=this.strides[t]*e[t];return this.values[n]}locToIndex(e){if(0===this.rank)return 0;if(1===this.rank)return e[0];let t=e[e.length-1];for(let n=0;n<e.length-1;++n)t+=this.strides[n]*e[n];return t}indexToLoc(e){if(0===this.rank)return[];if(1===this.rank)return[e];const t=new Array(this.shape.length);for(let n=0;n<t.length-1;++n)t[n]=Math.floor(e/this.strides[n]),e-=t[n]*this.strides[n];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return Rt().makeTensor(this.values,this.shape,this.dtype)}}let Rt=null,_t=null;class Ot{constructor(e,t,n,a){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=N(e),this.strides=M(e),this.dataId=n,this.id=a,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){const e=await this.data();return _t.buffer(this.shape,this.dtype,e)}bufferSync(){return _t.buffer(this.shape,this.dtype,this.dataSync())}async array(){const e=await this.data();return _(this.shape,e,"complex64"===this.dtype)}arraySync(){return _(this.shape,this.dataSync(),"complex64"===this.dtype)}async data(){this.throwIfDisposed();const e=Rt().read(this.dataId);if("string"===this.dtype){const t=await e;try{return t.map(e=>It(e))}catch(e){throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),Rt().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();const e=Rt().readSync(this.dataId);if("string"===this.dtype)try{return e.map(e=>It(e))}catch(e){throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();const e=await Rt().read(this.dataId);return"string"===this.dtype?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Rt().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return _t.print(this,e)}clone(){return this.throwIfDisposed(),_t.clone(this)}toString(e=!1){return Et(this.dataSync(),this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),_t.cast(this,e)}variable(e=!0,t,n){return this.throwIfDisposed(),Rt().makeVariable(this,e,t,n)}}function Pt(){return X("Tensor",()=>Ot)}Object.defineProperty(Ot,Symbol.hasInstance,{value:e=>!!e&&null!=e.data&&null!=e.dataSync&&null!=e.throwIfDisposed}),Pt();class Bt extends Ot{constructor(e,t,n,a){super(e.shape,e.dtype,e.dataId,a),this.trainable=t,this.name=n}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!I(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);Rt().disposeTensor(this),this.dataId=e.dataId,Rt().incRef(this,null)}dispose(){Rt().disposeVariable(this),this.isDisposedInternal=!0}}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
var Ut,Wt,Gt,Vt,Kt;Object.defineProperty(Bt,Symbol.hasInstance,{value:e=>e instanceof Ot&&null!=e.assign&&e.assign instanceof Function}),function(e){e.R0="R0",e.R1="R1",e.R2="R2",e.R3="R3",e.R4="R4",e.R5="R5",e.R6="R6"}(Ut||(Ut={})),function(e){e.float32="float32",e.int32="int32",e.bool="int32",e.complex64="complex64"}(Wt||(Wt={})),function(e){e.float32="float32",e.int32="int32",e.bool="bool",e.complex64="complex64"}(Gt||(Gt={})),function(e){e.float32="float32",e.int32="float32",e.bool="float32",e.complex64="complex64"}(Vt||(Vt={})),function(e){e.float32="complex64",e.int32="complex64",e.bool="complex64",e.complex64="complex64"}(Kt||(Kt={}));const qt={float32:Vt,int32:Wt,bool:Gt,complex64:Kt};function Ht(e,t){if("string"===e||"string"===t){if("string"===e&&"string"===t)return"string";throw new Error(`Can not upcast ${e} with ${t}`)}return qt[e][t]}function Jt(e){return null!=e&&"object"==typeof e&&"texture"in e&&e.texture instanceof WebGLTexture}function Zt(e){return"undefined"!=typeof GPUBuffer&&null!=e&&"object"==typeof e&&"buffer"in e&&e.buffer instanceof GPUBuffer}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Yt(e,t){if(e.dtype===t.dtype)return[e,t];const n=Ht(e.dtype,t.dtype);return[e.cast(n),t.cast(n)]}function Xt(e){const t=[];return Qt(e,t,new Set),t}function Qt(e,t,n){if(null==e)return;if(e instanceof Ot)return void t.push(e);if(a=e,!Array.isArray(a)&&"object"!=typeof a)return;var a;
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const i=e;for(const e in i){const a=i[e];n.has(a)||(n.add(a),Qt(a,t,n))}}function en(e){return null!=e.kernelName}class tn{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(const e in this.registeredVariables)this.registeredVariables[e].dispose()}}class nn{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new tn}async ready(){if(null!=this.pendingBackendInit)return this.pendingBackendInit.then(()=>{});if(null!=this.backendInstance)return;const e=this.getSortedBackends();for(let t=0;t<e.length;t++){const n=e[t];if(await this.initializeBackend(n).success)return void await this.setBackend(n)}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(null!=this.pendingBackendInit)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(null==this.backendInstance){const{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry)){if(!(e in this.registryFactory))return null;{const{asyncInit:t}=this.initializeBackend(e);if(t)return null}}return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,n=1){return e in this.registryFactory?(ht(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:n},!0)}async setBackend(e){if(null==this.registryFactory[e])throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,null==this.registry[e]){this.backendInstance=null;const{success:t,asyncInit:n}=this.initializeBackend(e);if(!(n?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new Ct(this.backendInstance),!0}setupRegisteredKernels(){gt(this.backendName).forEach(e=>{null!=e.setupFunc&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){gt(e).forEach(t=>{null!=t.disposeFunc&&t.disposeFunc(this.registry[e])})}initializeBackend(e){const t=this.registryFactory[e];if(null==t)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{const n=t.factory();if(!n||n instanceof y||"function"!=typeof n.then)return this.registry[e]=n,{success:!0,asyncInit:!1};{const t=++this.pendingBackendInitId,a=n.then(n=>!(t<this.pendingBackendInitId)&&(this.registry[e]=n,this.pendingBackendInit=null,!0)).catch(n=>(t<this.pendingBackendInitId||(this.pendingBackendInit=null,ht(`Initialization of backend ${e} failed`),ht(n.stack||n.message)),!1));return this.pendingBackendInit=a,{success:a,asyncInit:!0}}}catch(t){return ht(`Initialization of backend ${e} failed`),ht(t.stack||t.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&null!=this.pendingBackendInit&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(0===Object.keys(this.registryFactory).length)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){const e=this.getSortedBackends();for(let t=0;t<e.length;t++){const n=e[t],{success:a,asyncInit:i}=this.initializeBackend(n);if(i||a)return{name:n,asyncInit:i}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){const n=this.state.tensorInfo.get(t),a=n.backend,i=this.readSync(t),s=a.refCount(t);a.disposeData(t,!0),n.backend=e,e.move(t,i,n.shape,n.dtype,s),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let n,a=null;if(null==t){if("function"!=typeof e)throw new Error("Please provide a function to tidy()");t=e}else{if("string"!=typeof e&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if("function"!=typeof t)throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");a=e}return this.scopedRun(()=>this.startScope(a),()=>this.endScope(n),()=>(n=t(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(e,t,n){e();try{const e=n();return t(),e}catch(e){throw t(),e}}nextTensorId(){return nn.nextTensorId++}nextVariableId(){return nn.nextVariableId++}clone(e){const t=sn.runKernel(Se,{x:e}),n={x:e};return this.addTapeNode(this.state.activeScope.name,n,[t],e=>({x:()=>{const t={x:e},n={dtype:"float32"};return sn.runKernel(se,t,n)}}),[],{}),t}runKernel(e,t,n){null==this.backendName&&this.backend;if(!(null!=ft(e,this.backendName)))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:n})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,n){const a=this.backend.numDataIds();let i=0;n.forEach(e=>{i+="complex64"===e.dtype?3:1});const s=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],r=a-t-i-s;if(r>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${r} data ids) after running '${e}'`)}runKernelFunc(e){let t,n=[];const a=this.isTapeOn(),i=this.state.numBytes,s=this.state.numTensors;let r,o;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0),null==this.backendName&&this.backend;const l=en(e)?e.kernelName:null!=this.state.activeScope?this.state.activeScope.name:"";if(en(e)){const{kernelName:t,inputs:i,attrs:s}=e;null==this.backendName&&this.backend;const l=ft(t,this.backendName);x(null!=l,()=>`Cannot find registered kernel '${t}' for backend '${this.backendName}'`),r=()=>{const e=this.backend.numDataIds();o=l.kernelFunc({inputs:i,attrs:s,backend:this.backend});const r=Array.isArray(o)?o:[o];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(t,e,r);const c=r.map(e=>null!=e.rank?e:this.makeTensorFromTensorInfo(e));if(a){const e=this.getTensorsForGradient(t,i,c);n=this.saveTensorsForBackwardMode(e)}return c}}else{const{forwardFunc:t}=e,i=e=>{a&&(n=e.map(e=>this.keep(this.clone(e))))};r=()=>{const e=this.backend.numDataIds();o=this.tidy(()=>t(this.backend,i));const n=Array.isArray(o)?o:[o];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,e,n),n}}const{inputs:c,attrs:u}=e,h=en(e)?null:e.backwardsFunc;let p;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{this.ENV.getBool("DEBUG")||this.state.profiling?(p=this.profiler.profileKernel(l,c,()=>r()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(p),t=p.outputs):t=r()}),a&&this.addTapeNode(l,c,t,h,n,u),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-i,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-s,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(e=>null!=c[e]?c[e].shape:null),outputShapes:t.map(e=>e.shape),kernelTimeMs:p.timeMs,extraInfo:p.extraInfo}),Array.isArray(o)?t:t[0]}saveTensorsForBackwardMode(e){const t=e.map(e=>this.keep(this.clone(e)));return t}getTensorsForGradient(e,t,n){const a=mt(e);if(null!=a){const e=a.inputsToSave||[],i=a.outputsToSave||[];let s;a.saveAllInputs?(x(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),s=Object.keys(t).map(e=>t[e])):s=e.map(e=>t[e]);const r=n.filter((e,t)=>i[t]);return s.concat(r)}return[]}makeTensor(e,t,n,a){if(null==e)throw new Error("Values passed to engine.makeTensor() are null");n=n||"float32",a=a||this.backend;let i=e;"string"===n&&z(e[0])&&(i=e.map(e=>Nt(e)));const s=a.write(i,t,n),r=new Ot(t,n,s,this.nextTensorId());if(this.trackTensor(r,a),"string"===n){const e=this.state.tensorInfo.get(s),t=function(e){if(null==e)return 0;let t=0;return e.forEach(e=>t+=e.length),t}(i);this.state.numBytes+=t-e.bytes,e.bytes=t}return r}makeTensorFromDataId(e,t,n,a){const i={dataId:e,shape:t,dtype:n=n||"float32"};return this.makeTensorFromTensorInfo(i,a)}makeTensorFromTensorInfo(e,t){const{dataId:n,shape:a,dtype:i}=e,s=new Ot(a,i,n,this.nextTensorId());return this.trackTensor(s,t),s}makeVariable(e,t=!0,n,a){n=n||this.nextVariableId().toString(),null!=a&&a!==e.dtype&&(e=e.cast(a));const i=new Bt(e,t,n,this.nextTensorId());if(null!=this.state.registeredVariables[i.name])throw new Error(`Variable with name ${i.name} was already registered`);return this.state.registeredVariables[i.name]=i,this.incRef(i,this.backend),i}trackTensor(e,t){this.state.numTensors++,"string"===e.dtype&&this.state.numStringTensors++;let n=0;"complex64"!==e.dtype&&"string"!==e.dtype&&(n=e.size*E(e.dtype)),this.state.numBytes+=n,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:n})),e instanceof Bt||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;const t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,"string"===e.dtype&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),"complex64"!==e.dtype&&"string"!==e.dtype){const t=e.size*E(e.dtype);this.state.numBytes-=t}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(const e in this.state.registeredVariables){const t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),null!=this.state.registeredVariables[e.name]&&delete this.state.registeredVariables[e.name]}memory(){const e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,null==e.reasons&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;const t=this.state.numBytes,n=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(e=>e.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-n;for(const e of this.state.activeProfile.kernels)e.kernelTimeMs=await e.kernelTimeMs,e.extraInfo=await e.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&0===this.state.kernelDepth}addTapeNode(e,t,n,a,i,s){const r={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:n,saved:i},o=mt(e);null!=o&&(a=o.gradFunc),null!=a&&(r.gradient=e=>(e=e.map((e,t)=>{if(null==e){const e=n[t],a=P(e.size,e.dtype);return this.makeTensor(a,e.shape,e.dtype)}return e}),a(e.length>1?e:e[0],i,s))),this.state.activeTape.push(r)}keep(e){return e.kept=!0,e}startTape(){0===this.state.gradientDepth&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){const t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){const t=Xt(e),n=new Set(t.map(e=>e.id));for(let e=0;e<this.state.activeScope.track.length;e++){const t=this.state.activeScope.track[e];t.kept||n.has(t.id)||t.dispose()}const a=this.state.scopeStack.pop();this.state.activeScope=0===this.state.scopeStack.length?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(e=>{e.kept||e.scopeId!==a.id||this.track(e)})}gradients(e,t,n,a=!1){if(x(t.length>0,()=>"gradients() received an empty list of xs."),null!=n&&"float32"!==n.dtype)throw new Error(`dy must have 'float32' dtype, but has '${n.dtype}'`);const i=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));x(i instanceof Ot,()=>"The result y returned by f() must be a tensor.");const s=function(e,t,n){const a={},i={};for(let e=0;e<t.length;e++)a[t[e].id]=!0;for(let n=0;n<e.length;n++){const s=e[n],r=s.inputs;for(const e in r){const n=r[e];let o=!1;for(let e=0;e<t.length;e++)if(a[n.id]){s.outputs.forEach(e=>a[e.id]=!0),o=!0,i[s.id]=!0;break}if(o)break}}const s={};s[n.id]=!0;const r={};for(let t=e.length-1;t>=0;t--){const n=e[t],a=n.inputs;for(let e=0;e<n.outputs.length;e++)if(s[n.outputs[e].id]){for(const e in a)s[a[e].id]=!0,r[n.id]=!0;break}}const o=[];for(let t=0;t<e.length;t++){const n=e[t];if(i[n.id]&&r[n.id]){const e={};for(const t in n.inputs){const i=n.inputs[t];a[i.id]&&(e[t]=i)}const t=Object.assign({},n);t.inputs=e,t.outputs=n.outputs,o.push(t)}}return o}(this.state.activeTape,t,i);if(!a&&0===s.length&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{const e={};e[i.id]=null==n?function(e){const t=O(N(e),"float32");return sn.makeTensor(t,e,"float32")}(i.shape):n,function(e,t,n,a){for(let i=t.length-1;i>=0;i--){const s=t[i],r=[];if(s.outputs.forEach(t=>{const n=e[t.id];null!=n?r.push(n):r.push(null)}),null==s.gradient)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);const o=s.gradient(r);for(const t in s.inputs){if(!(t in o))throw new Error(`Cannot backprop through input ${t}. Available gradients found: ${Object.keys(o)}.`);const i=n(()=>o[t]());if("float32"!==i.dtype)throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${t} must have 'float32' dtype, but has '${i.dtype}'`);const r=s.inputs[t];if(!I(i.shape,r.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${t}' has shape '${i.shape}', which does not match the shape of the input '${r.shape}'`);if(null==e[r.id])e[r.id]=i;else{const t=e[r.id];e[r.id]=a(t,i),t.dispose()}}}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(e,s,e=>this.tidy(e),rn);const a=t.map(t=>e[t.id]);return 0===this.state.gradientDepth&&(this.state.activeTape.forEach(e=>{for(const t of e.saved)t.dispose()}),this.state.activeTape=null),{value:i,grads:a}})}customGrad(e){return x(L(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{let n;x(t.every(e=>e instanceof Ot),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");const a={};t.forEach((e,t)=>{a[t]=e});return this.runKernelFunc({forwardFunc:(a,i)=>(n=e(...t,i),x(n.value instanceof Ot,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),x(L(n.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),n.value),backwardsFunc:(e,a)=>{const i=n.gradFunc(e,a),s=Array.isArray(i)?i:[i];x(s.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),x(s.every(e=>e instanceof Ot),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");const r={};return s.forEach((e,t)=>{r[t]=()=>e}),r},inputs:a})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){const t=St(),n=await this.backend.time(e);return n.wallMs=St()-t,n}track(e){return null!=this.state.activeScope&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new tn;for(const e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}}function an(){const e=Y();if(null==e._tfengine){const t=new K(e);e._tfengine=new nn(t)}var t;
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */return t=e._tfengine.ENV,Z=t,Rt=()=>e._tfengine,e._tfengine}nn.nextTensorId=0,nn.nextVariableId=0;const sn=an();function rn(e,t){const n={a:e,b:t};return sn.runKernel(Q,n)}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const on=H();
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ln(e,t){let n=e;if(Tt(e))return"string"===t?[]:[e.length];if(Jt(e)){const t=e.channels||"RGBA";return[e.height,e.width*t.length]}if(Zt(e))return[e.buffer.size/(null==t?4:E(t))];if(!Array.isArray(e))return[];const a=[];for(;Array.isArray(n)||Tt(n)&&"string"!==t;)a.push(n.length),n=n[0];return Array.isArray(e)&&H().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&cn(e,a,[]),a}function cn(e,t,n){if(n=n||[],!Array.isArray(e)&&!Tt(e))return void x(0===t.length,()=>`Element arr[${n.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);x(t.length>0,()=>`Element arr[${n.join("][")}] should be a primitive, but is an array of ${e.length} elements`),x(e.length===t[0],()=>`Element arr[${n.join("][")}] should have ${t[0]} elements, but has ${e.length} elements`);const a=t.slice(1);for(let t=0;t<e.length;++t)cn(e[t],a,n.concat(t))}function un(e,t,n,a){if("string_or_numeric"!==e){if(null==e)throw new Error("Expected dtype cannot be null.");if("numeric"!==e&&e!==t||"numeric"===e&&"string"===t)throw new Error(`Argument '${n}' passed to '${a}' must be ${e} tensor, but got ${t} tensor`)}}function hn(e,t,n,a="numeric"){if(e instanceof Pt())return un(a,e.dtype,t,n),e;let i=D(e);if("string"!==i&&["bool","int32","float32"].indexOf(a)>=0&&(i=a),un(a,i,t,n),null==e||!Tt(e)&&!Array.isArray(e)&&"number"!=typeof e&&"boolean"!=typeof e&&"string"!=typeof e){const a=null==e?"null":e.constructor.name;throw new Error(`Argument '${t}' passed to '${n}' must be a Tensor or TensorLike, but got '${a}'`)}const s=ln(e,i);Tt(e)||Array.isArray(e)||(e=[e]);const r="string"!==i?xt(e,i):$t(e,[],!0);return sn.makeTensor(r,s,i)}function pn(e,t,n,a="numeric"){if(!Array.isArray(e))throw new Error(`Argument ${t} passed to ${n} must be a \`Tensor[]\` or \`TensorLike[]\``);return e.map((e,i)=>hn(e,`${t}[${i}]`,n,a))}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */on.registerFlag("DEBUG",()=>!1,e=>{e&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")}),on.registerFlag("IS_BROWSER",()=>"undefined"!=typeof window&&null!=window.document||"undefined"!=typeof WorkerGlobalScope),on.registerFlag("IS_NODE",()=>"undefined"!=typeof process&&void 0!==process.versions&&void 0!==process.versions.node),on.registerFlag("IS_CHROME",()=>"undefined"!=typeof navigator&&null!=navigator&&null!=navigator.userAgent&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor)),on.registerFlag("IS_SAFARI",()=>"undefined"!=typeof navigator&&null!=navigator&&null!=navigator.userAgent&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor)),on.registerFlag("PROD",()=>!1),on.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>on.getBool("DEBUG")),on.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0),on.registerFlag("IS_TEST",()=>!1),on.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>on.getBool("DEBUG")),on.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1),on.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1),on.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function dn(e){const t=Object.keys(e);if(1!==t.length)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let n=t[0];const a=e[n];n.endsWith("_")&&(n=n.substring(0,n.length-1)),n+="__op";const i=(...e)=>{sn.startScope(n);try{const t=a(...e);return G(t)&&console.error("Cannot return a Promise inside of tidy."),sn.endScope(t),t}catch(e){throw sn.endScope(null),e}};return Object.defineProperty(i,"name",{value:n,configurable:!0}),i}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const fn=dn({complex_:function(e,t){const n=hn(e,"real","complex"),a=hn(t,"imag","complex");!function(e,t,n=""){x(I(e,t),()=>n+` Shapes ${e} and ${t} must match`)}(n.shape,a.shape,`real and imag shapes, ${n.shape} and ${a.shape}, must match in call to tf.complex().`);const i={real:n,imag:a};return sn.runKernel("Complex",i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function mn(e,t,n,a){if(null==a)a=D(e);else if("complex64"===a)throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Zt(e)||Jt(e)){if("float32"!==a&&"int32"!==a)throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${a}.`);return sn.backend.createTensorFromGPUData(e,t||n,a)}if(!Tt(e)&&!Array.isArray(e)&&"number"!=typeof e&&"boolean"!=typeof e&&"string"!=typeof e)throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(null!=t){B(t);const e=N(t),a=N(n);x(e===a,()=>`Based on the provided shape, [${t}], the tensor should have ${e} values but has ${a}`);for(let e=0;e<n.length;++e){const a=n[e],i=e!==n.length-1||a!==N(t.slice(e));x(n[e]===t[e]||!i,()=>`Error creating a new Tensor. Inferred shape (${n}) does not match the provided shape (${t}). `)}}return Tt(e)||Array.isArray(e)||(e=[e]),t=t||n,e="string"!==a?xt(e,a):$t(e,[],!0),sn.makeTensor(e,t,a)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function gn(e,t,n){return mn(e,t,ln(e,n),n)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const vn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};class yn{static join(e){return new yn(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,null==e)return;if(e instanceof Array||(e=[e]),0===(e=e.map(e=>Tt(e)?e.buffer:e)).length)return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let n=0;n<e.length;n++){const a=e[n];n!==e.length-1&&a.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);const i=t+a.byteLength;this.shards.push({buffer:a,start:t,end:i}),t=i}0===this.shards.length&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(0===this.shards.length)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),(t=Math.min(this.byteLength,t))<=e)return new ArrayBuffer(0);const n=this.findShardForByte(e);if(-1===n)throw new Error(`Could not find start shard for byte ${e}`);const a=new ArrayBuffer(t-e),i=new Uint8Array(a);let s=0;for(let a=n;a<this.shards.length;a++){const n=this.shards[a],r=e+s-n.start,o=s,l=Math.min(t,n.end)-n.start,c=new Uint8Array(n.buffer,r,l-r);if(i.set(c,o),s+=c.length,t<n.end)break}return a}findShardForByte(e){if(0===this.shards.length||e<0||e>=this.byteLength)return-1;if(null!=this.bufferUniformSize)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(t){return e<t.start?-1:e>=t.end?1:0}if(0===t(this.shards[this.previousShardIndex]))return this.previousShardIndex;const n=function(e,t){let n=0,a=e.length;for(;n<=a;){const i=Math.floor((a-n)/2)+n,s=t(e[i]);if(0===s)return i;s<0?a=i:n=i+1}return-1}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(this.shards,t);return-1===n?-1:(this.previousShardIndex=n,this.previousShardIndex)}}function bn(){return sn}function wn(){return sn.memory()}function kn(e,t){return sn.tidy(e,t)}function xn(e){Xt(e).forEach(e=>e.dispose())}function Sn(e){return sn.keep(e)}async function Nn(e,t){const n=[],a=[],i=Array.isArray(e)?e.map(e=>e.name):Object.keys(e);for(let s=0;s<i.length;++s){const r=i[s],o=Array.isArray(e)?e[s].tensor:e[r];if("float32"!==o.dtype&&"int32"!==o.dtype&&"bool"!==o.dtype&&"string"!==o.dtype&&"complex64"!==o.dtype)throw new Error(`Unsupported dtype in weight '${r}': ${o.dtype}`);const l={name:r,shape:o.shape,dtype:o.dtype};if("string"===o.dtype){const e=new Promise(async e=>{const t=await o.bytes(),n=t.reduce((e,t)=>e+t.length,0)+4*t.length,a=new Uint8Array(n);let i=0;for(let e=0;e<t.length;e++){const n=t[e],s=new Uint8Array(new Uint32Array([n.length]).buffer);a.set(s,i),i+=4,a.set(n,i),i+=n.length}e(a)});a.push(e)}else a.push(o.data());null!=t&&(l.group=t),n.push(l)}return{data:$n(await Promise.all(a)),specs:n}}function In(e,t){const n=N(e.shape);let a;if("quantization"in e){const t=e.quantization;a=vn[t.dtype]}else{if("string"===e.dtype){let e=0;for(let a=0;a<n;a++)e+=4+new Uint32Array(t(e,e+4))[0];return e}a=vn[e.dtype]}return n*a}function Tn(e,t){const n=e.name,a=e.dtype,i=e.shape,s=N(i);let r,o=0;if("quantization"in e){const i=e.quantization;if("uint8"===i.dtype||"uint16"===i.dtype){if(!("min"in i)||!("scale"in i))throw new Error(`Weight ${e.name} with quantization ${i.dtype} doesn't have corresponding metadata min and scale.`)}else{if("float16"!==i.dtype)throw new Error(`Weight ${e.name} has unknown quantization dtype ${i.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);if("float32"!==a)throw new Error(`Weight ${e.name} is quantized with ${i.dtype} which only supports weights of type float32 not ${a}.`)}const l=vn[i.dtype],c="uint8"===i.dtype?new Uint8Array(t):new Uint16Array(t);if("float32"===a)if("uint8"===i.dtype||"uint16"===i.dtype){r=new Float32Array(c.length);for(let e=0;e<c.length;e++){const t=c[e];r[e]=t*i.scale+i.min}}else{if("float16"!==i.dtype)throw new Error(`Unsupported quantization type ${i.dtype} for weight type float32.`);{const e=function(){const e=function(){const e=e=>{let t=e<<13,n=0;for(;!(8388608&t);)n-=8388608,t<<=1;return t&=-8388609,n+=947912704,t|n},t=new Uint32Array(2048);t[0]=0;for(let n=1;n<1024;n++)t[n]=e(n);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}(),t=function(){const e=new Uint32Array(64);e[0]=0,e[31]=1199570944,e[32]=2147483648,e[63]=3347054592;for(let t=1;t<31;t++)e[t]=t<<23;for(let t=33;t<63;t++)e[t]=2147483648+(t-32<<23);return e}(),n=function(){const e=new Uint32Array(64);for(let t=0;t<64;t++)e[t]=1024;return e[0]=e[32]=0,e}();return a=>{const i=new ArrayBuffer(4*a.length),s=new Uint32Array(i);for(let i=0;i<a.length;i++){const r=a[i],o=e[n[r>>10]+(1023&r)]+t[r>>10];s[i]=o}return new Float32Array(i)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */();r=e(c)}}else{if("int32"!==a)throw new Error(`Unsupported dtype in weight '${n}': ${a}`);if("uint8"!==i.dtype&&"uint16"!==i.dtype)throw new Error(`Unsupported quantization type ${i.dtype} for weight type int32.`);r=new Int32Array(c.length);for(let e=0;e<c.length;e++){const t=c[e];r[e]=Math.round(t*i.scale+i.min)}}o+=s*l}else if("string"===a){const n=N(e.shape);r=[];for(let e=0;e<n;e++){const e=new Uint32Array(t.slice(o,o+4))[0];o+=4;const n=new Uint8Array(t.slice(o,o+e));r.push(n),o+=e}}else{const e=vn[a];if("float32"===a)r=new Float32Array(t);else if("int32"===a)r=new Int32Array(t);else{if("bool"!==a){if("complex64"===a){r=new Float32Array(t);const e=new Float32Array(r.length/2),n=new Float32Array(r.length/2);for(let t=0;t<e.length;t++)e[t]=r[2*t],n[t]=r[2*t+1];const a=gn(e,i,"float32"),s=gn(n,i,"float32"),o=fn(a,s);return a.dispose(),s.dispose(),o}throw new Error(`Unsupported dtype in weight '${n}': ${a}`)}r=new Uint8Array(t)}o+=s*e}return gn(r,i,a)}function $n(e){if(null===e)throw new Error(`Invalid input value: ${JSON.stringify(e)}`);let t=0;const n=[];e.forEach(e=>{if(t+=e.byteLength,n.push(e.byteLength===e.buffer.byteLength?e:new e.constructor(e)),!(e instanceof Float32Array||e instanceof Int32Array||e instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${e.constructor.name}`)});const a=new Uint8Array(t);let i=0;return n.forEach(e=>{a.set(new Uint8Array(e.buffer),i),i+=e.byteLength}),a.buffer}const Cn="undefined"!=typeof Buffer&&("undefined"==typeof Blob||"undefined"==typeof atob||"undefined"==typeof btoa);function jn(e){return Cn?Buffer.byteLength(e,"utf8"):new Blob([e]).size}async function An(e,t){let n,a;return null!=e.weightsManifest&&([n,a]=await t(e.weightsManifest)),function(e,t,n){const a={modelTopology:e.modelTopology,format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy};if(null!=e.trainingConfig&&(a.trainingConfig=e.trainingConfig),null!=e.weightsManifest){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!n)throw new Error("modelJSON has weightsManifest but weightData is null");a.weightSpecs=t,a.weightData=n}return null!=e.signature&&(a.signature=e.signature),null!=e.userDefinedMetadata&&(a.userDefinedMetadata=e.userDefinedMetadata),null!=e.modelInitializer&&(a.modelInitializer=e.modelInitializer),null!=e.initializerSignature&&(a.initializerSignature=e.initializerSignature),a}(e,n,a)}function En(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:null==e.modelTopology?0:jn(JSON.stringify(e.modelTopology)),weightSpecsBytes:null==e.weightSpecs?0:jn(JSON.stringify(e.weightSpecs)),weightDataBytes:null==e.weightData?0:new yn(e.weightData).byteLength}}function zn(e){const t=[];for(const n of e)t.push(...n.weights);return t}class Fn{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return null==Fn.instance&&(Fn.instance=new Fn),Fn.instance}static registerSaveRouter(e){Fn.getInstance().saveRouters.push(e)}static registerLoadRouter(e){Fn.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return Fn.getHandlers(e,"save")}static getLoadHandlers(e,t){return Fn.getHandlers(e,"load",t)}static getHandlers(e,t,n){const a=[];return("load"===t?Fn.getInstance().loadRouters:Fn.getInstance().saveRouters).forEach(t=>{const i=t(e,n);null!==i&&a.push(i)}),a}}const Dn="tensorflowjs",Ln="models_store",Mn="model_info_store";function Rn(){if(!H().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");const e="undefined"==typeof window?self:window,t=e.indexedDB||e.mozIndexedDB||e.webkitIndexedDB||e.msIndexedDB||e.shimIndexedDB;if(null==t)throw new Error("The current browser does not appear to support IndexedDB.");return t}function _n(e){const t=e.result;t.createObjectStore(Ln,{keyPath:"modelPath"}),t.createObjectStore(Mn,{keyPath:"modelPath"})}class On{constructor(e){if(this.indexedDB=Rn(),null==e||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((e,n)=>{const a=this.indexedDB.open(Dn,1);a.onupgradeneeded=()=>_n(a),a.onsuccess=()=>{const i=a.result;if(null==t){const t=i.transaction(Ln,"readonly"),a=t.objectStore(Ln).get(this.modelPath);a.onsuccess=()=>{if(null==a.result)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));e(a.result.modelArtifacts)},a.onerror=e=>(i.close(),n(a.error)),t.oncomplete=()=>i.close()}else{t.weightData=yn.join(t.weightData);const a=En(t),s=i.transaction(Mn,"readwrite");let r,o,l=s.objectStore(Mn);try{r=l.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(e){return n(e)}r.onsuccess=()=>{o=i.transaction(Ln,"readwrite");const r=o.objectStore(Ln);let c;try{c=r.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:a})}catch(e){return n(e)}c.onsuccess=()=>e({modelArtifactsInfo:a}),c.onerror=e=>{l=s.objectStore(Mn);const t=l.delete(this.modelPath);t.onsuccess=()=>(i.close(),n(c.error)),t.onerror=e=>(i.close(),n(c.error))}},r.onerror=e=>(i.close(),n(r.error)),s.oncomplete=()=>{null==o?i.close():o.oncomplete=()=>i.close()}}},a.onerror=e=>n(a.error)})}}On.URL_SCHEME="indexeddb://";const Pn=e=>{return H().getBool("IS_BROWSER")&&!Array.isArray(e)&&e.startsWith(On.URL_SCHEME)?(t=e.slice(On.URL_SCHEME.length),new On(t)):null;var t};Fn.registerSaveRouter(Pn),Fn.registerLoadRouter(Pn);class Bn{constructor(){this.indexedDB=Rn()}async listModels(){return new Promise((e,t)=>{const n=this.indexedDB.open(Dn,1);n.onupgradeneeded=()=>_n(n),n.onsuccess=()=>{const a=n.result,i=a.transaction(Mn,"readonly"),s=i.objectStore(Mn).getAll();s.onsuccess=()=>{const t={};for(const e of s.result)t[e.modelPath]=e.modelArtifactsInfo;e(t)},s.onerror=e=>(a.close(),t(s.error)),i.oncomplete=()=>a.close()},n.onerror=e=>t(n.error)})}async removeModel(e){var t;return e=(t=e).startsWith(On.URL_SCHEME)?t.slice(On.URL_SCHEME.length):t,new Promise((t,n)=>{const a=this.indexedDB.open(Dn,1);a.onupgradeneeded=()=>_n(a),a.onsuccess=()=>{const i=a.result,s=i.transaction(Mn,"readwrite"),r=s.objectStore(Mn),o=r.get(e);let l;o.onsuccess=()=>{if(null==o.result)return i.close(),n(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{const a=r.delete(e),s=()=>{l=i.transaction(Ln,"readwrite");const a=l.objectStore(Ln).delete(e);a.onsuccess=()=>t(o.result.modelArtifactsInfo),a.onerror=e=>n(o.error)};a.onsuccess=s,a.onerror=e=>(s(),i.close(),n(o.error))}},o.onerror=e=>(i.close(),n(o.error)),s.oncomplete=()=>{null==l?i.close():l.oncomplete=()=>i.close()}},a.onerror=e=>n(a.error)})}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Un="/",Wn="tensorflowjs_models",Gn="info",Vn="model_topology",Kn="weight_specs",qn="weight_data",Hn="model_metadata";function Jn(e){return{info:[Wn,e,Gn].join(Un),topology:[Wn,e,Vn].join(Un),weightSpecs:[Wn,e,Kn].join(Un),weightData:[Wn,e,qn].join(Un),modelMetadata:[Wn,e,Hn].join(Un)}}function Zn(e){for(const t of Object.values(e))window.localStorage.removeItem(t)}function Yn(e){const t=e.split(Un);if(t.length<3)throw new Error(`Invalid key format: ${e}`);return t.slice(1,t.length-1).join(Un)}class Xn{constructor(e){if(!H().getBool("IS_BROWSER")||"undefined"==typeof window||void 0===window.localStorage)throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,null==e||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=Jn(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{const t=JSON.stringify(e.modelTopology),n=JSON.stringify(e.weightSpecs),a=En(e),i=yn.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(a)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,n),this.LS.setItem(this.keys.weightData,function(e){if(Cn)return Buffer.from(e).toString("base64");const t=new Uint8Array(e);let n="";for(let e=0,a=t.length;e<a;e++)n+=String.fromCharCode(t[e]);return btoa(n)}(i));const s={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:null!=e.signature?e.signature:void 0,userDefinedMetadata:null!=e.userDefinedMetadata?e.userDefinedMetadata:void 0,modelInitializer:null!=e.modelInitializer?e.modelInitializer:void 0,initializerSignature:null!=e.initializerSignature?e.initializerSignature:void 0,trainingConfig:null!=e.trainingConfig?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:a}}catch(e){throw Zn(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${a.modelTopologyBytes}, weightSpecsBytes=${a.weightSpecsBytes}, weightDataBytes=${a.weightDataBytes}.`)}}}async load(){const e=JSON.parse(this.LS.getItem(this.keys.info));if(null==e)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if("JSON"!==e.modelTopologyType)throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");const t={},n=JSON.parse(this.LS.getItem(this.keys.topology));if(null==n)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=n;const a=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(null==a)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=a;const i=this.LS.getItem(this.keys.modelMetadata);if(null!=i){const e=JSON.parse(i);t.format=e.format,t.generatedBy=e.generatedBy,t.convertedBy=e.convertedBy,null!=e.signature&&(t.signature=e.signature),null!=e.userDefinedMetadata&&(t.userDefinedMetadata=e.userDefinedMetadata),null!=e.modelInitializer&&(t.modelInitializer=e.modelInitializer),null!=e.initializerSignature&&(t.initializerSignature=e.initializerSignature),null!=e.trainingConfig&&(t.trainingConfig=e.trainingConfig)}const s=this.LS.getItem(this.keys.weightData);if(null==s)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=function(e){if(Cn){const t=Buffer.from(e,"base64");return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}const t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n.set([t.charCodeAt(e)],e);return n.buffer}(s),t}}Xn.URL_SCHEME="localstorage://";const Qn=e=>{return H().getBool("IS_BROWSER")&&!Array.isArray(e)&&e.startsWith(Xn.URL_SCHEME)?(t=e.slice(Xn.URL_SCHEME.length),new Xn(t)):null;var t};Fn.registerSaveRouter(Qn),Fn.registerLoadRouter(Qn);class ea{constructor(){x(H().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),x("undefined"==typeof window||void 0!==window.localStorage,()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){const e={},t=Wn+Un,n=Un+Gn;for(let a=0;a<this.LS.length;++a){const i=this.LS.key(a);if(i.startsWith(t)&&i.endsWith(n)){e[Yn(i)]=JSON.parse(this.LS.getItem(i))}}return e}async removeModel(e){var t;const n=Jn(e=(t=e).startsWith(Xn.URL_SCHEME)?t.slice(Xn.URL_SCHEME.length):t);if(null==this.LS.getItem(n.info))throw new Error(`Cannot find model at path '${e}'`);const a=JSON.parse(this.LS.getItem(n.info));return Zn(n),a}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class ta{constructor(){this.managers={}}static getInstance(){return null==ta.instance&&(ta.instance=new ta),ta.instance}static registerManager(e,t){x(null!=e,()=>"scheme must not be undefined or null."),e.endsWith("://")&&(e=e.slice(0,e.indexOf("://"))),x(e.length>0,()=>"scheme must not be an empty string.");const n=ta.getInstance();x(null==n.managers[e],()=>`A model store manager is already registered for scheme '${e}'.`),n.managers[e]=t}static getManager(e){const t=ta.getInstance().managers[e];if(null==t)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(ta.getInstance().managers)}}
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class na{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if("utf-8"!==t&&"utf8"!==t)throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return null==this.textEncoder&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){"undefined"!=typeof window&&H().getBool("USE_SETTIMEOUTCUSTOM")?(this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",e=>{if(e.source===window&&e.data.name===this.messageName){e.stopPropagation();(0,this.functionRefs[e.data.index])(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))):setTimeout(e,t)}isTypedArray(e){return wt(e)}}if(H().get("IS_BROWSER")){H().setPlatform("browser",new na);try{ta.registerManager(Xn.URL_SCHEME,new ea)}catch(e){}try{ta.registerManager(On.URL_SCHEME,new Bn)}catch(e){}}var aa=kt(Object.freeze({__proto__:null,default:null}));const ia=globalThis.TextEncoder,sa=globalThis.TextDecoder,ra={isFloat32Array:e=>e instanceof Float32Array,isInt32Array:e=>e instanceof Int32Array,isUint8Array:e=>e instanceof Uint8Array,isUint8ClampedArray:e=>e instanceof Uint8ClampedArray};var oa=kt(Object.freeze({__proto__:null,TextDecoder:sa,TextEncoder:ia,types:ra}));
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const la=()=>aa;let ca;class ua{constructor(){this.util=oa,this.textEncoder=new this.util.TextEncoder}fetch(e,t){return null!=H().global.fetch?H().global.fetch(e,t):(null==ca&&(ca=la()),ca(e,t))}now(){const e=process.hrtime();return 1e3*e[0]+e[1]/1e6}encode(e,t){if("utf-8"!==t&&"utf8"!==t)throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return 0===e.length?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}}
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ha(e,t="float32",n){return t=t||"float32",B(e),new Mt(e,t,n)}
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */H().get("IS_NODE")&&!H().get("IS_BROWSER")&&H().setPlatform("node",new ua);const pa=dn({cast_:function(e,t){const n=hn(e,"x","cast");if(!function(e){return"bool"===e||"complex64"===e||"float32"===e||"int32"===e||"string"===e}(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if("string"===t&&"string"!==n.dtype||"string"!==t&&"string"===n.dtype)throw new Error("Only strings can be casted to strings");const a={x:n},i={dtype:t};return sn.runKernel(se,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const da=dn({clone_:function(e){const t={x:hn(e,"x","clone","string_or_numeric")};return sn.runKernel(Se,t)}});
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
an();_t={buffer:ha,cast:pa,clone:da,print:function(e,t=!1){console.log(e.toString(t))}};const fa=dn({add_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t){let n=hn(e,"a","add"),a=hn(t,"b","add");[n,a]=Yt(n,a);const i={a:n,b:a};return sn.runKernel(Q,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ma=dn({floorDiv_:function(e,t){let n=hn(e,"a","floorDiv"),a=hn(t,"b","floorDiv");[n,a]=Yt(n,a);const i={a:n,b:a};return sn.runKernel(be,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ga=dn({div_:function(e,t){let n=hn(e,"a","div"),a=hn(t,"b","div");if([n,a]=Yt(n,a),"int32"===n.dtype&&"int32"===a.dtype)return ma(n,a);const i={a:n,b:a};return sn.runKernel(me,i,{})}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const va=dn({mul_:function(e,t){let n=hn(e,"a","mul"),a=hn(t,"b","mul");[n,a]=Yt(n,a);const i={a:n,b:a};return sn.runKernel(Ee,i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ya=dn({abs_:function(e){const t=hn(e,"x","abs");if("complex64"===t.dtype){const e={x:t};return sn.runKernel(oe,e)}{const e={x:t};return sn.runKernel("Abs",e)}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ba=dn({all_:function(e,t=null,n=!1){const a={x:hn(e,"x","all","bool")},i={axis:t,keepDims:n};return sn.runKernel("All",a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const wa=dn({any_:function(e,t=null,n=!1){const a={x:hn(e,"x","any","bool")},i={axis:t,keepDims:n};return sn.runKernel("Any",a,i)}});
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ka=dn({argMax_:function(e,t=0){const n={x:hn(e,"x","argMax")},a={axis:t};return sn.runKernel(ee,n,a)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function xa(e,t,n,a,i,s,r=!1,o="channelsLast"){let[l,c,u,h]=[-1,-1,-1,-1];if("channelsLast"===o)[l,c,u,h]=e;else{if("channelsFirst"!==o)throw new Error(`Unknown dataFormat ${o}`);[l,h,c,u]=e}const[p,d,,f]=t,[m,g]=Sa(n),[v,y]=Sa(a),b=Na(p,v),w=Na(d,y),{padInfo:k,outHeight:x,outWidth:S}=function(e,t,n,a,i,s,r,o,l){let c,u,h;if("number"==typeof e){c={top:e,bottom:e,left:e,right:e,type:0===e?"VALID":"NUMBER"};const i=function(e,t,n,a,i){null==a&&(a=function(e,t,n,a=1){const i=Na(t,a);return Math.floor((e[0]*(n-1)-n+i)/2)}(e,t,n));const s=e[0],r=e[1],o=Ia((s-t+2*a)/n+1,i),l=Ia((r-t+2*a)/n+1,i);return[o,l]}([t,n],s,a,e,o);u=i[0],h=i[1]}else if("same"===e){u=Math.ceil(t/a),h=Math.ceil(n/i);const e=Math.max(0,(u-1)*a+s-t),o=Math.max(0,(h-1)*i+r-n),l=Math.floor(e/2),p=e-l,d=Math.floor(o/2);c={top:l,bottom:p,left:d,right:o-d,type:"SAME"}}else if("valid"===e)c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/a),h=Math.ceil((n-r+1)/i);else{if("object"!=typeof e)throw Error(`Unknown padding parameter: ${e}`);{const p="channelsLast"===l?e[1][0]:e[2][0],d="channelsLast"===l?e[1][1]:e[2][1],f="channelsLast"===l?e[2][0]:e[3][0],m="channelsLast"===l?e[2][1]:e[3][1];c={top:p,bottom:d,left:f,right:m,type:0===p&&0===d&&0===f&&0===m?"VALID":"EXPLICIT"},u=Ia((t-s+p+d)/a+1,o),h=Ia((n-r+f+m)/i+1,o)}}return{padInfo:c,outHeight:u,outWidth:h}}(i,c,u,m,g,b,w,s,o),N=r?f*h:f;let I;return"channelsFirst"===o?I=[l,N,x,S]:"channelsLast"===o&&(I=[l,x,S,N]),{batchSize:l,dataFormat:o,inHeight:c,inWidth:u,inChannels:h,outHeight:x,outWidth:S,outChannels:N,padInfo:k,strideHeight:m,strideWidth:g,filterHeight:p,filterWidth:d,effectiveFilterHeight:b,effectiveFilterWidth:w,dilationHeight:v,dilationWidth:y,inShape:e,outShape:I,filterShape:t}}function Sa(e){return"number"==typeof e?[e,e,e]:2===e.length?[e[0],e[1],1]:e}function Na(e,t){return t<=1?e:e+(e-1)*(t-1)}function Ia(e,t){if(!t)return Math.trunc(e);switch(t){case"round":return Math.round(e);case"ceil":return Math.ceil(e);case"floor":return Math.floor(e);default:throw new Error(`Unknown roundingMode ${t}`)}}function Ta(e){const[t,n,a]=Sa(e);return 1===t&&1===n&&1===a}function $a(e,t){return Ta(e)||Ta(t)}function Ca(e){return Sa(e).every(e=>e>0)}function ja(e,t,n){if(null!=n){if("string"==typeof t)throw Error(`Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`);if("number"==typeof t)x(T(t),()=>`Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`);else{if("object"!=typeof t)throw Error(`Error in ${e}: Unknown padding parameter: ${t}`);t.forEach(t=>{t.forEach(t=>{x(T(t),()=>`Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`)})})}}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Aa=dn({reshape_:function(e,t){const n={x:hn(e,"x","reshape","string_or_numeric")},a={shape:t};return sn.runKernel(_e,n,a)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ea=dn({avgPool_:function(e,t,n,a,i){const s=hn(e,"x","avgPool","float32");x($a(n,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${n} and dilations '1'`);let r=s,o=!1;3===s.rank&&(o=!0,r=Aa(s,[1,s.shape[0],s.shape[1],s.shape[2]])),x(4===r.rank,()=>`Error in avgPool: x must be rank 4 but got rank ${r.rank}.`),ja("avgPool",a,i);const l={x:r},c={filterSize:t,strides:n,pad:a,dimRoundingMode:i};let u=sn.runKernel(te,l,c);return u=pa(u,s.dtype),o?Aa(u,[u.shape[1],u.shape[2],u.shape[3]]):u}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const za=dn({avgPool3d_:function(e,t,n,a,i,s="NDHWC"){const r=hn(e,"x","avgPool3d","float32");let o=r,l=!1;4===r.rank&&(l=!0,o=Aa(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]])),x(5===o.rank,()=>`Error in avgPool3d: x must be rank 5 but got rank ${o.rank}.`),x("NDHWC"===s,()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),x("number"==typeof n&&n>0||Array.isArray(n)&&n[0]>0&&n[1]>0&&n[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${n}'`),ja("avgPool3d",a,i);const c={x:o},u={filterSize:t,strides:n,pad:a,dimRoundingMode:i,dataFormat:s};let h=sn.runKernel(ne,c,u);return h=pa(h,o.dtype),l?Aa(h,[h.shape[1],h.shape[2],h.shape[3],h.shape[4]]):h}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Fa=dn({concat_:function(e,t=0){x(e.length>=1,()=>"Pass at least one tensor to concat");const n=pn(e,"tensors","concat","string_or_numeric");if("complex64"===n[0].dtype&&n.forEach(e=>{if("complex64"!==e.dtype)throw new Error(`Cannot concatenate complex64 tensors with a tensor\n          with dtype ${e.dtype}. `)}),1===n.length)return da(n[0]);const a=n,i={axis:t};return sn.runKernel(le,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Da=dn({matMul_:function(e,t,n=!1,a=!1){let i=hn(e,"a","matMul"),s=hn(t,"b","matMul");[i,s]=Yt(i,s);const r={a:i,b:s},o={transposeA:n,transposeB:a};return sn.runKernel(ae,r,o)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const La=dn({sigmoid_:function(e){const t={x:hn(e,"x","sigmoid","float32")};return sn.runKernel(Je,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ma=dn({slice_:function(e,t,n){const a=hn(e,"x","slice","string_or_numeric");if(0===a.rank)throw new Error("Slicing scalar is not possible");const i={x:a},s={begin:t,size:n};return sn.runKernel(qe,i,s)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ra=dn({tanh_:function(e){const t={x:hn(e,"x","tanh","float32")};return sn.runKernel(nt,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const _a=dn({batchToSpaceND_:function(e,t,n){const a=hn(e,"x","batchToSpaceND"),i=t.reduce((e,t)=>e*t);x(a.rank>=1+t.length,()=>`input rank is ${a.rank} but should be > than blockShape.length ${t.length}`),x(n.length===t.length,()=>`crops.length is ${n.length} but should be equal to blockShape.length  ${t.length}`),x(a.shape[0]%i===0,()=>`input tensor batch is ${a.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${i}`);const s={x:a},r={blockShape:t,crops:n};return sn.runKernel(ie,s,r)}});const Oa=dn({batchNorm_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i,s){null==s&&(s=.001);const r=hn(e,"x","batchNorm"),o=hn(t,"mean","batchNorm"),l=hn(n,"variance","batchNorm");let c,u;null!=i&&(c=hn(i,"scale","batchNorm")),null!=a&&(u=hn(a,"offset","batchNorm")),x(o.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),x(null==u||o.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),x(null==c||o.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");const h={x:function(e){let t;return t=0===e.rank||1===e.rank?Aa(e,[1,1,1,e.size]):2===e.rank?Aa(e,[1,1,e.shape[0],e.shape[1]]):3===e.rank?Aa(e,[1,e.shape[0],e.shape[1],e.shape[2]]):e,t}(r),scale:c,offset:u,mean:o,variance:l},p={varianceEpsilon:s},d=sn.runKernel(we,h,p);return Aa(d,r.shape)}});const Pa=dn({batchNorm2d_:function(e,t,n,a,i,s){const r=hn(e,"x","batchNorm"),o=hn(t,"mean","batchNorm"),l=hn(n,"variance","batchNorm");let c,u;return null!=i&&(c=hn(i,"scale","batchNorm")),null!=a&&(u=hn(a,"offset","batchNorm")),x(2===r.rank,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${r.rank}.`),x(2===o.rank||1===o.rank,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${o.rank}.`),x(2===l.rank||1===l.rank,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),null!=c&&x(2===c.rank||1===c.rank,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${c.rank}.`),null!=u&&x(2===u.rank||1===u.rank,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),Oa(r,o,l,u,c,s)}});const Ba=dn({batchNorm3d_:function(e,t,n,a,i,s){const r=hn(e,"x","batchNorm"),o=hn(t,"mean","batchNorm"),l=hn(n,"variance","batchNorm");let c,u;return null!=i&&(c=hn(i,"scale","batchNorm")),null!=a&&(u=hn(a,"offset","batchNorm")),x(3===r.rank,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${r.rank}.`),x(3===o.rank||1===o.rank,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${o.rank}.`),x(3===l.rank||1===l.rank,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),null!=c&&x(3===c.rank||1===c.rank,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${c.rank}.`),null!=u&&x(3===u.rank||1===u.rank,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),Oa(r,o,l,u,c,s)}});const Ua=dn({batchNorm4d_:function(e,t,n,a,i,s){const r=hn(e,"x","batchNorm"),o=hn(t,"mean","batchNorm"),l=hn(n,"variance","batchNorm");let c,u;return null!=i&&(c=hn(i,"scale","batchNorm")),null!=a&&(u=hn(a,"offset","batchNorm")),x(4===r.rank,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${r.rank}.`),x(4===o.rank||1===o.rank,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${o.rank}.`),x(4===l.rank||1===l.rank,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),null!=c&&x(4===c.rank||1===c.rank,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${c.rank}.`),null!=u&&x(4===u.rank||1===u.rank,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),Oa(r,o,l,u,c,s)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Wa=dn({bincount_:function(e,t,n){const a=hn(e,"x","bincount"),i=hn(t,"weights","bincount");x("int32"===a.dtype,()=>`Error in bincount: input dtype must be int32, but got ${a.dtype}`),x(n>=0,()=>`size must be non-negative, but got ${n}.`),x(i.size===a.size||0===i.size,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${a.shape}, weights shape: ${i.shape}.`);const s={x:a,weights:i},r={size:n};return sn.runKernel("Bincount",s,r)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ga=dn({broadcastTo_:function(e,t){let n=hn(e,"broadcastTo","x");const a=n.shape;if(B(t),t.length<n.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${n.rank}.`);if(t.length>n.rank){const e=n.shape.slice();for(;e.length<t.length;)e.unshift(1);n=Aa(n,e)}const i=n.shape,s=Array.from(t);for(let e=t.length-1;e>=0;e--)if(i[e]===t[e])s[e]=1;else if(1!==n.shape[e])throw new Error(`broadcastTo(): [${a}] cannot be broadcast to [${t}].`);if(0===s.map((e,t)=>e>1?t:-1).filter(e=>e>=0).length)return da(n);const r={x:n},o={reps:s};return sn.runKernel(at,r,o)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Va(e,t,n){B(e);const a={shape:e,value:t,dtype:n=n||D(t)};return sn.runKernel("Fill",{},a)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ka=dn({clipByValue_:function(e,t,n){const a=hn(e,"x","clipByValue");if(x(t<=n,()=>`Error in clip: min (${t}) must be less than or equal to max (${n}).`),t===n)return Va(a.shape,t,a.dtype);const i={x:a},s={clipValueMin:t,clipValueMax:n};return sn.runKernel(re,i,s)}});const qa=dn({concat1d_:function(e){return Fa(e,0)}});const Ha=dn({concat2d_:function(e,t){return Fa(e,t)}});const Ja=dn({concat3d_:function(e,t){return Fa(e,t)}});const Za=dn({concat4d_:function(e,t){return Fa(e,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ya=dn({conv2d_:function(e,t,n,a,i="NHWC",s=[1,1],r){const o=hn(e,"x","conv2d","float32"),l=hn(t,"filter","conv2d","float32");let c=o,u=!1;3===o.rank&&(u=!0,c=Aa(o,[1,o.shape[0],o.shape[1],o.shape[2]])),x(4===c.rank,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),x(4===l.rank,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),ja("conv2d",a,r);const h="NHWC"===i?c.shape[3]:c.shape[1];x(h===l.shape[2],()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${l.shape[2]}.`),x($a(n,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${n} and dilations '${s}'`),x(Ca(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),x(Ca(n),()=>"Error in conv2D: Strides should be larger than 0.");const p={x:c,filter:l},d={strides:n,pad:a,dataFormat:i,dilations:s,dimRoundingMode:r},f=sn.runKernel(ce,p,d);return u?Aa(f,[f.shape[1],f.shape[2],f.shape[3]]):f}});const Xa=dn({conv1d_:function(e,t,n,a,i="NWC",s=1,r){const o=hn(e,"x","conv1d"),l=hn(t,"filter","conv1d");let c=o,u=!1;2===o.rank&&(u=!0,c=Aa(o,[1,o.shape[0],o.shape[1]])),x(3===c.rank,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),x(3===l.rank,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),ja("conv1d",a,r),x(c.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${l.shape[1]}.`),x($a(n,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${n} and dilation '${s}'`),x(Ca(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),x(Ca(n),()=>"Error in conv1D: Stride should be larger than 0."),x("NWC"===i,()=>`Error in conv1d: got dataFormat of ${i} but only NWC is currently supported.`);const h=Aa(l,[1,l.shape[0],l.shape[1],l.shape[2]]),p=Aa(c,[c.shape[0],1,c.shape[1],c.shape[2]]),d=Ya(p,h,[1,n],a,"NHWC",[1,s],r);return Aa(d,u?[d.shape[2],d.shape[3]]:[d.shape[0],d.shape[2],d.shape[3]])}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Qa=dn({conv2DBackpropInput_:function(e,t,n,a,i,s="NHWC",r){x(e.length===t.rank,()=>`Length of inShape (${e.length}) and rank of dy (${t.rank}) must match`);let o=e,l=t,c=!1;3===t.rank&&(c=!0,l=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2]]),o=[1,e[0],e[1],e[2]]),x(4===o.length,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${o.length}.`),x(4===l.rank,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),x(4===n.rank,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${n.rank}`);const u="NHWC"===s?o[3]:o[1],h="NHWC"===s?l.shape[3]:l.shape[1];x(u===n.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${n.shape[2]}.`),x(h===n.shape[3],()=>`Error in conv2dDerInput: depth of output (${h}) must match output depth for filter ${n.shape[3]}.`),ja("conv2dDerInput",i,r);const p={dy:l,filter:n},d={strides:a,pad:i,dataFormat:s,dimRoundingMode:r,inputShape:o},f=sn.runKernel(ue,p,d);return c?Aa(f,[f.shape[1],f.shape[2],f.shape[3]]):f}});const ei=dn({conv2dTranspose_:function(e,t,n,a,i,s){const r=hn(e,"x","conv2dTranspose"),o=hn(t,"filter","conv2dTranspose");return Qa(n,r,o,a,i,"NHWC",s)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ti=dn({conv3d_:function(e,t,n,a,i="NDHWC",s=[1,1,1]){const r=hn(e,"x","conv3d"),o=hn(t,"filter","conv3d");let l=r,c=!1;4===r.rank&&(c=!0,l=Aa(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]])),x(5===l.rank,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),x(5===o.rank,()=>`Error in conv3d: filter must be rank 5, but got rank ${o.rank}.`),x(l.shape[4]===o.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${o.shape[3]}.`),x($a(n,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${n} and dilations '${s}'`),x("NDHWC"===i,()=>`Error in conv3d: got dataFormat of ${i} but only NDHWC is currently supported.`),x(Ca(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),x(Ca(n),()=>"Error in conv3D: Strides should be larger than 0.");const u={x:l,filter:o},h={strides:n,pad:a,dataFormat:i,dilations:s},p=sn.runKernel(he,u,h);return c?Aa(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ni=dn({conv3DBackpropInput_:function(e,t,n,a,i){x(e.length===t.rank,()=>`Length of inShape (${e.length}) and rank of dy (${t.rank}) must match`);let s=e,r=t,o=!1;4===t.rank&&(o=!0,r=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,e[0],e[1],e[2],e[3]]);const l=s[4],c=r.shape[4];x(5===s.length,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),x(5===r.rank,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${r.rank}`),x(5===n.rank,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${n.rank}`),x(l===n.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${n.shape[3]}.`),x(c===n.shape[4],()=>`Error in conv3dDerInput: depth of output (${c}) must match output depth for filter ${n.shape[4]}.`);const u={dy:r,filter:n},h={pad:i,strides:a,inputShape:s},p=sn.runKernel("Conv3DBackpropInputV2",u,h);return o?Aa(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}});const ai=dn({conv3dTranspose_:function(e,t,n,a,i){const s=hn(e,"x","conv3dTranspose"),r=hn(t,"filter","conv3dTranspose");return ni(n,s,r,a,i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ii=dn({cos_:function(e){const t={x:hn(e,"x","cos","float32")};return sn.runKernel("Cos",t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const si=dn({cosh_:function(e){const t={x:hn(e,"x","cosh","float32")};return sn.runKernel(pe,t)}});
/**
     * @license
     * Copyright 2022 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the 'License');
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an 'AS IS' BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ri=dn({cumprod_:function(e,t=0,n=!1,a=!1){const i={x:hn(e,"x","cumprod")},s={axis:t,exclusive:n,reverse:a};return sn.runKernel("Cumprod",i,s)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const oi=dn({cumsum_:function(e,t=0,n=!1,a=!1){const i={x:hn(e,"x","cumsum")},s={axis:t,exclusive:n,reverse:a};return sn.runKernel(de,i,s)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const li=dn({denseBincount_:function(e,t,n,a=!1){const i=hn(e,"x","denseBincount"),s=hn(t,"weights","denseBincount");x("int32"===i.dtype,()=>`Error in denseBincount: input dtype must be int32, but got ${i.dtype}`),x(i.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${i.rank}.`),x(n>=0,()=>`size must be non-negative, but got ${n}.`),x(s.size===i.size||0===s.size,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${i.shape}, weights shape: ${s.shape}.`);const r={x:i,weights:s},o={size:n,binaryOutput:a};return sn.runKernel("DenseBincount",r,o)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ci=dn({depthwiseConv2d_:function(e,t,n,a,i="NHWC",s=[1,1],r){const o=hn(e,"x","depthwiseConv2d","float32"),l=hn(t,"filter","depthwiseConv2d","float32");let c=o,u=!1;3===o.rank&&(u=!0,c=Aa(o,[1,o.shape[0],o.shape[1],o.shape[2]])),x(4===c.rank,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),x(4===l.rank,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);const h="NHWC"===i?c.shape[3]:c.shape[1];x(h===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${h}) must match the inChannels dimension in filter ${l.shape[2]}.`),ja("depthwiseConv2d",a,r);const p={x:c,filter:l},d={strides:n,pad:a,dataFormat:i,dilations:s,dimRoundingMode:r},f=sn.runKernel(fe,p,d);return u?Aa(f,[f.shape[1],f.shape[2],f.shape[3]]):f}});
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function ui(e,t){const n=e.length,a=[];for(let i=0;i<n;i++){const s=n-1-i,r=e[s]||1;(t[t.length-1-i]||1)>1&&1===r&&a.unshift(s)}return a}function hi(e,t){const n=[];for(let a=0;a<t.length;a++){const i=e[e.length-a-1],s=t.length-a-1,r=t[s];(null==i||1===i&&r>1)&&n.unshift(s)}return n}function pi(e,t){const n=Math.max(e.length,t.length),a=new Array(n);for(let i=0;i<n;i++){let s=e[e.length-i-1];null==s&&(s=1);let r=t[t.length-i-1];if(null==r&&(r=1),1===s)a[n-i-1]=r;else if(1===r)a[n-i-1]=s;else{if(s!==r){throw Error(`Operands could not be broadcast together with shapes ${e} and ${t}.`)}a[n-i-1]=s}}return a}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const di=dn({equal_:function(e,t){let n=hn(e,"a","equal","string_or_numeric"),a=hn(t,"b","equal","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("Equal",i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const fi=dn({where_:function(e,t,n){const a=hn(t,"a","where"),i=hn(n,"b","where"),s=hn(e,"condition","where","bool"),r=pi(pi(s.shape,a.shape),i.shape),o={condition:Ga(s,r),t:Ga(a,r),e:Ga(i,r)};return sn.runKernel(Ve,o)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const mi=dn({zerosLike_:function(e){const t={x:hn(e,"x","zerosLike")};return sn.runKernel(ot,t)}});
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const gi=dn({einsum_:function(e,...t){const n=t.map((e,t)=>hn(e,`tensors${t}`,"einsum")),a={equation:e};return sn.runKernel("Einsum",n,a)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const vi=dn({elu_:function(e){const t={x:hn(e,"x","elu","float32")};return sn.runKernel(ge,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const yi=dn({erf_:function(e){let t=hn(e,"x","erf");x("int32"===t.dtype||"float32"===t.dtype,()=>"Input dtype must be `int32` or `float32`."),"int32"===t.dtype&&(t=pa(t,"float32"));const n={x:t};return sn.runKernel("Erf",n)}});
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function bi(e,t){for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0}function wi(e,t){const n=[],a=e.length;for(let i=0;i<a;i++)-1===t.indexOf(i)&&n.push(e[i]);return[n,t.map(t=>e[t])]}function ki(e,t){return function(e,t,n){const a=e.length+t.length,i=[];let s=0,r=0;for(let o=0;o<a;o++)-1===n.indexOf(o)?i.push(e[s++]):i.push(t[r++]);return i}(e,t.map(e=>1),t)}function xi(e,t){if(bi(e,t))return null;const n=[];for(let a=0;a<t;++a)-1===e.indexOf(a)&&n.push(a);return e.forEach(e=>n.push(e)),n}function Si(e){return e.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}const Ni=dn({max_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t=null,n=!1){const a={x:hn(e,"x","max")},i={reductionIndices:t,keepDims:n};return sn.runKernel("Max",a,i)}});
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ii=dn({min_:function(e,t=null,n=!1){const a={x:hn(e,"x","min")},i={axis:t,keepDims:n};return sn.runKernel("Min",a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ti=dn({pow_:function(e,t){let n=hn(e,"base","pow"),a=hn(t,"exp","pow");[n,a]=Yt(n,a);const i={a:n,b:a};return sn.runKernel("Pow",i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function $i(e,t){if((Tt(e)&&"string"!==t||Array.isArray(e))&&"complex64"!==t)throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if("string"===t&&Tt(e)&&!(e instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return mn(e,[],[],t)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ci=dn({sqrt_:function(e){const t={x:hn(e,"x","sqrt","float32")};return sn.runKernel(Ye,t)}});
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ji=dn({square_:function(e){const t=hn(e,"x","square");return sn.runKernel("Square",{x:t},{})}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ai=dn({sum_:function(e,t=null,n=!1){let a=hn(e,"x","sum");"bool"===a.dtype&&(a=pa(a,"int32"));const i={x:a},s={axis:t,keepDims:n};return sn.runKernel(Xe,i,s)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Ei(e,t,n=null){if(0===e.rank)return ya(e);if(1!==e.rank&&null===n)return Ei(Aa(e,[-1]),t,n);if(1===e.rank||"number"==typeof n||Array.isArray(n)&&1===n.length){if(1===t)return Ai(ya(e),n);if(t===1/0)return Ni(ya(e),n);if(t===-1/0)return Ii(ya(e),n);if("euclidean"===t||2===t)return Ci(Ai(Ti(ya(e),$i(2,"int32")),n));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(n)&&2===n.length){if(1===t)return Ni(Ai(ya(e),n[0]),n[1]-1);if(t===1/0)return Ni(Ai(ya(e),n[1]),n[0]);if(t===-1/0)return Ii(Ai(ya(e),n[1]),n[0]);if("fro"===t||"euclidean"===t)return Ci(Ai(ji(e),n));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${n}`)}const zi=dn({norm_:function(e,t="euclidean",n=null,a=!1){const i=Ei(e=hn(e,"x","norm"),t,n);let s=i.shape;if(a){const t=C(n,e.shape);s=ki(i.shape,t)}return Aa(i,s)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Fi=dn({exp_:function(e){const t={x:hn(e,"x","exp")};return sn.runKernel("Exp",t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Di=dn({expandDims_:function(e,t=0){const n=hn(e,"x","expandDims","string_or_numeric");x(t<=n.rank,()=>"Axis must be <= rank of the tensor");const a={input:n},i={dim:t};return sn.runKernel(ve,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Li=dn({tile_:function(e,t){const n=hn(e,"x","tile","string_or_numeric");x(n.rank===t.length,()=>`Error in transpose: rank of input ${n.rank} must match length of reps ${t}.`);const a={x:n},i={reps:t};return sn.runKernel(at,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Mi=dn({eye_:function(e,t,n,a="float32"){null==t&&(t=e);const i=ha([e,t],a),s=e<=t?e:t;for(let e=0;e<s;++e)i.set(1,e,e);const r=Aa(i.toTensor(),[e,t]);if(null==n)return r;if(1===n.length)return Li(Di(r,0),[n[0],1,1]);if(2===n.length)return Li(Di(Di(r,0),0),[n[0],n[1],1,1]);if(3===n.length)return Li(Di(Di(Di(r,0),0),0),[n[0],n[1],n[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${n.length}D.`)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ri=dn({floor_:function(e){const t={x:hn(e,"x","floor","float32")};return sn.runKernel(ye,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const _i=dn({gather_:function(e,t,n=0,a=0){const i={x:hn(e,"x","gather"),indices:hn(t,"indices","gather","int32")},s={axis:n,batchDims:a};return sn.runKernel(ke,i,s)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Oi=dn({greater_:function(e,t){let n=hn(e,"a","greater","string_or_numeric"),a=hn(t,"b","greater","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("Greater",i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Pi=dn({greaterEqual_:function(e,t){let n=hn(e,"a","greaterEqual","string_or_numeric"),a=hn(t,"b","greaterEqual","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel(xe,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Bi=dn({imag_:function(e){const t={input:hn(e,"input","imag")};return sn.runKernel("Imag",t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ui=dn({leakyRelu_:function(e,t=.2){const n={x:hn(e,"x","leakyRelu")},a={alpha:t};return sn.runKernel(Ne,n,a)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Wi=dn({less_:function(e,t){let n=hn(e,"a","less","string_or_numeric"),a=hn(t,"b","less","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("Less",i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Gi=dn({lessEqual_:function(e,t){let n=hn(e,"a","lessEqual","string_or_numeric"),a=hn(t,"b","lessEqual","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("LessEqual",i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Vi=dn({log_:function(e){const t={x:hn(e,"x","log","float32")};return sn.runKernel("Log",t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ki=dn({log1p_:function(e){const t={x:hn(e,"x","log1p")};return sn.runKernel(Ie,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function qi(e){return sn.customGrad(e)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Hi=dn({neg_:function(e){const t={x:hn(e,"x","neg")};return sn.runKernel("Neg",t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ji=dn({softplus_:function(e){const t={x:hn(e,"x","softplus")};return sn.runKernel(Ze,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Zi=dn({sub_:function(e,t){let n=hn(e,"a","sub"),a=hn(t,"b","sub");[n,a]=Yt(n,a);const i={a:n,b:a};return sn.runKernel("Sub",i)}});
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Yi=dn({logSoftmax_:function(e,t=-1){const n=hn(e,"logits","logSoftmax");if(-1===t&&(t=n.rank-1),t!==n.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${n.rank} and axis was ${t}`);const a=qi((e,n)=>{const a=Ni(e,t,!0),i=Zi(e,a),s=Zi(pa(i,"float32"),Vi(Ai(Fi(i),t,!0)));n([s]);return{value:s,gradFunc:(e,n)=>{const[a]=n,i=Fi(a);return Zi(e,va(Ai(e,t,!0),i))}}});return a(n)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Xi=dn({logSumExp_:function(e,t=null,n=!1){const a=hn(e,"x","logSumExp"),i=C(t,a.shape),s=Ni(a,i,!0),r=Zi(a,s),o=Fi(r),l=Ai(o,i),c=Vi(l),u=fa(Aa(s,c.shape),c);if(n){const e=ki(u.shape,i);return Aa(u,e)}return u}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Qi=dn({logicalAnd_:function(e,t){const n=hn(e,"a","logicalAnd","bool"),a=hn(t,"b","logicalAnd","bool");pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("LogicalAnd",i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const es=dn({logicalNot_:function(e){const t={x:hn(e,"x","logicalNot","bool")};return sn.runKernel("LogicalNot",t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ts=dn({maxPool_:function(e,t,n,a,i){const s=hn(e,"x","maxPool");let r=s,o=!1;3===s.rank&&(o=!0,r=Aa(s,[1,s.shape[0],s.shape[1],s.shape[2]])),x(4===r.rank,()=>`Error in maxPool: input must be rank 4 but got rank ${r.rank}.`),x($a(n,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${n} and dilations '1'`),ja("maxPool",a,i);const l={x:r},c={filterSize:t,strides:n,pad:a,dimRoundingMode:i},u=sn.runKernel($e,l,c);return o?Aa(u,[u.shape[1],u.shape[2],u.shape[3]]):u}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ns=dn({maxPool3d_:function(e,t=[1,1,1],n,a,i,s="NDHWC"){const r=hn(e,"x","maxPool3d");let o=r,l=!1;4===r.rank&&(l=!0,o=Aa(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]])),x(5===o.rank,()=>`Error in maxPool3d: x must be rank 5 but got rank ${o.rank}.`),x("NDHWC"===s,()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ja("maxPool3d",a,i);const c={x:o},u={filterSize:t,strides:n,pad:a,dimRoundingMode:i,dataFormat:s},h=sn.runKernel(Ce,c,u);return l?Aa(h,[h.shape[1],h.shape[2],h.shape[3],h.shape[4]]):h}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const as=dn({maximum_:function(e,t){let n=hn(e,"a","maximum"),a=hn(t,"b","maximum");[n,a]=Yt(n,a),"bool"===n.dtype&&(n=pa(n,"int32"),a=pa(a,"int32")),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel(Te,i)}});
/**
     * @license
     * Copyright 2020 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const is=dn({mean_:function(e,t=null,n=!1){const a={x:hn(e,"x","mean")},i={axis:t,keepDims:n};return sn.runKernel(je,a,i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function ss(e,t="float32"){if(B(e),"complex64"===t){const t=ss(e,"float32"),n=ss(e,"float32");return fn(t,n)}const n=P(N(e),t);return sn.makeTensor(n,e,t)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function rs(e,t="float32"){if(B(e),"complex64"===t){const t=rs(e,"float32"),n=ss(e,"float32");return fn(t,n)}const n=O(N(e),t);return sn.makeTensor(n,e,t)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const os=dn({minimum_:function(e,t){let n=hn(e,"a","minimum"),a=hn(t,"b","minimum");[n,a]=Yt(n,a),"bool"===n.dtype&&(n=pa(n,"int32"),a=pa(a,"int32")),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel(Ae,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ls=dn({moments_:function(e,t=null,n=!1){const a=C(t,(e=hn(e,"x","moments")).shape),i=is(e,a,n);let s=i.shape;n||(s=ki(i.shape,a));const r=ji(Zi(pa(e,"float32"),Aa(i,s)));return{mean:i,variance:is(r,a,n)}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const cs=dn({notEqual_:function(e,t){let n=hn(e,"a","notEqual","string_or_numeric"),a=hn(t,"b","notEqual","string_or_numeric");[n,a]=Yt(n,a),pi(n.shape,a.shape);const i={a:n,b:a};return sn.runKernel("NotEqual",i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const us=dn({oneHot_:function(e,t,n=1,a=0,i="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);const s={indices:hn(e,"indices","oneHot","int32")},r={dtype:i,depth:t,onValue:n,offValue:a};return sn.runKernel(Fe,s,r)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const hs=dn({onesLike_:function(e){const t={x:hn(e,"x","onesLike")};return sn.runKernel(ze,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ps=dn({pad_:function(e,t,n=0){const a=hn(e,"x","pad");if(0===a.rank)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");const i={paddings:t,constantValue:n},s={x:a};return sn.runKernel(Le,s,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ds=dn({spaceToBatchND_:function(e,t,n){const a=hn(e,"x","spaceToBatchND");x(a.rank>=1+t.length,()=>`input rank ${a.rank} should be > than [blockShape] ${t.length}`),x(n.length===t.length,()=>`paddings.shape[0] ${n.length} must be equal to [blockShape] ${t.length}`),x(a.shape.reduce((e,a,i)=>i>0&&i<=t.length?e&&(a+n[i-1][0]+n[i-1][1])%t[i-1]===0:e,!0),()=>`input spatial dimensions ${a.shape.slice(1)} with paddings ${n.toString()} must be divisible by blockShapes ${t.toString()}`);const i={x:a},s={blockShape:t,paddings:n};return sn.runKernel(Qe,i,s)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const fs=dn({prelu_:function(e,t){const n={x:hn(e,"x","prelu"),alpha:hn(t,"alpha","prelu")};return sn.runKernel(Me,n)}});var ms,gs={exports:{}};function vs(){return ms||(ms=1,function(e){!function(e,t){function n(e){var t=this,n=function(){var e=4022871197,t=function(t){t=String(t);for(var n=0;n<t.length;n++){var a=.02519603282416938*(e+=t.charCodeAt(n));a-=e=a>>>0,e=(a*=e)>>>0,e+=4294967296*(a-=e)}return 2.3283064365386963e-10*(e>>>0)};return t}();t.next=function(){var e=2091639*t.s0+2.3283064365386963e-10*t.c;return t.s0=t.s1,t.s1=t.s2,t.s2=e-(t.c=0|e)},t.c=1,t.s0=n(" "),t.s1=n(" "),t.s2=n(" "),t.s0-=n(e),t.s0<0&&(t.s0+=1),t.s1-=n(e),t.s1<0&&(t.s1+=1),t.s2-=n(e),t.s2<0&&(t.s2+=1),n=null}function a(e,t){return t.c=e.c,t.s0=e.s0,t.s1=e.s1,t.s2=e.s2,t}function i(e,t){var i=new n(e),s=t&&t.state,r=i.next;return r.int32=function(){return 4294967296*i.next()|0},r.double=function(){return r()+11102230246251565e-32*(2097152*r()|0)},r.quick=r,s&&("object"==typeof s&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.alea=i}(0,e)}(gs)),gs.exports}var ys,bs={exports:{}};function ws(){return ys||(ys=1,function(e){!function(e,t){function n(e){var t=this,n="";t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var e=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^e^e>>>8},e===(0|e)?t.x=e:n+=e;for(var a=0;a<n.length+64;a++)t.x^=0|n.charCodeAt(a),t.next()}function a(e,t){return t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w,t}function i(e,t){var i=new n(e),s=t&&t.state,r=function(){return(i.next()>>>0)/4294967296};return r.double=function(){do{var e=((i.next()>>>11)+(i.next()>>>0)/4294967296)/(1<<21)}while(0===e);return e},r.int32=i.next,r.quick=r,s&&("object"==typeof s&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.xor128=i}(0,e)}(bs)),bs.exports}var ks,xs={exports:{}};function Ss(){return ks||(ks=1,function(e){!function(e,t){function n(e){var t=this,n="";t.next=function(){var e=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^e^e<<1)|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,e===(0|e)?t.x=e:n+=e;for(var a=0;a<n.length+64;a++)t.x^=0|n.charCodeAt(a),a==n.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function a(e,t){return t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w,t.v=e.v,t.d=e.d,t}function i(e,t){var i=new n(e),s=t&&t.state,r=function(){return(i.next()>>>0)/4294967296};return r.double=function(){do{var e=((i.next()>>>11)+(i.next()>>>0)/4294967296)/(1<<21)}while(0===e);return e},r.int32=i.next,r.quick=r,s&&("object"==typeof s&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.xorwow=i}(0,e)}(xs)),xs.exports}var Ns,Is={exports:{}};function Ts(){return Ns||(Ns=1,function(e){!function(e,t){function n(e){var t=this;t.next=function(){var e,n,a=t.x,i=t.i;return e=a[i],n=(e^=e>>>7)^e<<24,n^=(e=a[i+1&7])^e>>>10,n^=(e=a[i+3&7])^e>>>3,n^=(e=a[i+4&7])^e<<7,e=a[i+7&7],n^=(e^=e<<13)^e<<9,a[i]=n,t.i=i+1&7,n},function(e,t){var n,a=[];if(t===(0|t))a[0]=t;else for(t=""+t,n=0;n<t.length;++n)a[7&n]=a[7&n]<<15^t.charCodeAt(n)+a[n+1&7]<<13;for(;a.length<8;)a.push(0);for(n=0;n<8&&0===a[n];++n);for(8==n?a[7]=-1:a[n],e.x=a,e.i=0,n=256;n>0;--n)e.next()}(t,e)}function a(e,t){return t.x=e.x.slice(),t.i=e.i,t}function i(e,t){null==e&&(e=+new Date);var i=new n(e),s=t&&t.state,r=function(){return(i.next()>>>0)/4294967296};return r.double=function(){do{var e=((i.next()>>>11)+(i.next()>>>0)/4294967296)/(1<<21)}while(0===e);return e},r.int32=i.next,r.quick=r,s&&(s.x&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.xorshift7=i}(0,e)}(Is)),Is.exports}var $s,Cs={exports:{}};function js(){return $s||($s=1,function(e){!function(e,t){function n(e){var t=this;t.next=function(){var e,n,a=t.w,i=t.X,s=t.i;return t.w=a=a+1640531527|0,n=i[s+34&127],e=i[s=s+1&127],n^=n<<13,e^=e<<17,n^=n>>>15,e^=e>>>12,n=i[s]=n^e,t.i=s,n+(a^a>>>16)|0},function(e,t){var n,a,i,s,r,o=[],l=128;for(t===(0|t)?(a=t,t=null):(t+="\0",a=0,l=Math.max(l,t.length)),i=0,s=-32;s<l;++s)t&&(a^=t.charCodeAt((s+32)%t.length)),0===s&&(r=a),a^=a<<10,a^=a>>>15,a^=a<<4,a^=a>>>13,s>=0&&(r=r+1640531527|0,i=0==(n=o[127&s]^=a+r)?i+1:0);for(i>=128&&(o[127&(t&&t.length||0)]=-1),i=127,s=512;s>0;--s)a=o[i+34&127],n=o[i=i+1&127],a^=a<<13,n^=n<<17,a^=a>>>15,n^=n>>>12,o[i]=a^n;e.w=r,e.X=o,e.i=i}(t,e)}function a(e,t){return t.i=e.i,t.w=e.w,t.X=e.X.slice(),t}function i(e,t){null==e&&(e=+new Date);var i=new n(e),s=t&&t.state,r=function(){return(i.next()>>>0)/4294967296};return r.double=function(){do{var e=((i.next()>>>11)+(i.next()>>>0)/4294967296)/(1<<21)}while(0===e);return e},r.int32=i.next,r.quick=r,s&&(s.X&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.xor4096=i}(0,e)}(Cs)),Cs.exports}var As,Es={exports:{}};function zs(){return As||(As=1,function(e){!function(e,t){function n(e){var t=this,n="";t.next=function(){var e=t.b,n=t.c,a=t.d,i=t.a;return e=e<<25^e>>>7^n,n=n-a|0,a=a<<24^a>>>8^i,i=i-e|0,t.b=e=e<<20^e>>>12^n,t.c=n=n-a|0,t.d=a<<16^n>>>16^i,t.a=i-e|0},t.a=0,t.b=0,t.c=-1640531527,t.d=1367130551,e===Math.floor(e)?(t.a=e/4294967296|0,t.b=0|e):n+=e;for(var a=0;a<n.length+20;a++)t.b^=0|n.charCodeAt(a),t.next()}function a(e,t){return t.a=e.a,t.b=e.b,t.c=e.c,t.d=e.d,t}function i(e,t){var i=new n(e),s=t&&t.state,r=function(){return(i.next()>>>0)/4294967296};return r.double=function(){do{var e=((i.next()>>>11)+(i.next()>>>0)/4294967296)/(1<<21)}while(0===e);return e},r.int32=i.next,r.quick=r,s&&("object"==typeof s&&a(s,i),r.state=function(){return a(i,{})}),r}t&&t.exports?t.exports=i:this.tychei=i}(0,e)}(Es)),Es.exports}var Fs,Ds,Ls,Ms={exports:{}},Rs=Ms.exports;function _s(){return Fs||(Fs=1,function(e){!function(t,n,a){var i,s=256,r="random",o=a.pow(s,6),l=a.pow(2,52),c=2*l,u=255;function h(e,u,h){var v=[],y=m(f((u=1==u?{entropy:!0}:u||{}).entropy?[e,g(n)]:null==e?function(){try{var e;return i&&(e=i.randomBytes)?e=e(s):(e=new Uint8Array(s),(t.crypto||t.msCrypto).getRandomValues(e)),g(e)}catch(e){var a=t.navigator,r=a&&a.plugins;return[+new Date,t,r,t.screen,g(n)]}}():e,3),v),b=new p(v),w=function(){for(var e=b.g(6),t=o,n=0;e<l;)e=(e+n)*s,t*=s,n=b.g(1);for(;e>=c;)e/=2,t/=2,n>>>=1;return(e+n)/t};return w.int32=function(){return 0|b.g(4)},w.quick=function(){return b.g(4)/4294967296},w.double=w,m(g(b.S),n),(u.pass||h||function(e,t,n,i){return i&&(i.S&&d(i,b),e.state=function(){return d(b,{})}),n?(a[r]=e,t):e})(w,y,"global"in u?u.global:this==a,u.state)}function p(e){var t,n=e.length,a=this,i=0,r=a.i=a.j=0,o=a.S=[];for(n||(e=[n++]);i<s;)o[i]=i++;for(i=0;i<s;i++)o[i]=o[r=u&r+e[i%n]+(t=o[i])],o[r]=t;(a.g=function(e){for(var t,n=0,i=a.i,r=a.j,o=a.S;e--;)t=o[i=u&i+1],n=n*s+o[u&(o[i]=o[r=u&r+t])+(o[r]=t)];return a.i=i,a.j=r,n})(s)}function d(e,t){return t.i=e.i,t.j=e.j,t.S=e.S.slice(),t}function f(e,t){var n,a=[],i=typeof e;if(t&&"object"==i)for(n in e)try{a.push(f(e[n],t-1))}catch(e){}return a.length?a:"string"==i?e:e+"\0"}function m(e,t){for(var n,a=e+"",i=0;i<a.length;)t[u&i]=u&(n^=19*t[u&i])+a.charCodeAt(i++);return g(t)}function g(e){return String.fromCharCode.apply(0,e)}if(m(a.random(),n),e.exports){e.exports=h;try{i=aa}catch(e){}}else a["seed"+r]=h}("undefined"!=typeof self?self:Rs,[],Math)}(Ms)),Ms.exports}var Os=function(){if(Ls)return Ds;Ls=1;var e=vs(),t=ws(),n=Ss(),a=Ts(),i=js(),s=zs(),r=_s();return r.alea=e,r.xor128=t,r.xorwow=n,r.xorshift7=a,r.xor4096=i,r.tychei=s,Ds=r}();
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class Ps{constructor(e,t,n,a,i){this.mean=e,this.stdDev=t,this.dtype=n,this.nextVal=NaN,this.truncated=a,this.truncated&&(this.upper=this.mean+2*this.stdDev,this.lower=this.mean-2*this.stdDev);const s=i||Math.random();this.random=Os.alea(s.toString())}nextValue(){if(!isNaN(this.nextVal)){const e=this.nextVal;return this.nextVal=NaN,e}let e,t,n=!1;for(;!n;){let a,i,s;do{a=2*this.random()-1,i=2*this.random()-1,s=a*a+i*i}while(s>=1||0===s);const r=Math.sqrt(-2*Math.log(s)/s);e=this.mean+this.stdDev*a*r,t=this.mean+this.stdDev*i*r,this.truncated&&!this.isValidTruncated(e)||(n=!0)}return this.truncated&&!this.isValidTruncated(t)||(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return null==this.dtype||"float32"===this.dtype?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}}class Bs{constructor(e=0,t=1,n,a){if(this.canReturnFloat=()=>null==this.dtype||"float32"===this.dtype,this.min=e,this.range=t-e,this.dtype=n,null==a&&(a=Math.random()),"number"==typeof a&&(a=a.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=Os.alea(a)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Us=dn({randomNormal_:function(e,t=0,n=1,a,i){if(B(e),null!=a&&"bool"===a)throw new Error(`Unsupported data type ${a}`);const s=new Ps(t,n,a,!1,i),r=ha(e,a);for(let e=0;e<r.values.length;e++)r.values[e]=s.nextValue();return r.toTensor()}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ws=dn({randomUniform_:function(e,t=0,n=1,a="float32",i){B(e);const s=ha(e,a),r=new Bs(t,n,null,i);for(let e=0;e<s.values.length;e++)s.values[e]=r.nextValue();return s.toTensor()}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Gs(e,t,n=1,a="float32"){if(0===n)throw new Error("Cannot have a step of zero");const i={start:e,stop:t,step:n,dtype:a};return sn.runKernel("Range",{},i)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Vs=dn({real_:function(e){const t={input:hn(e,"input","real")};return sn.runKernel("Real",t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ks=dn({relu_:function(e){const t={x:hn(e,"x","relu")};return sn.runKernel(Re,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const qs=dn({relu6_:function(e){const t={x:hn(e,"x","relu6")};return sn.runKernel(Be,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Hs=dn({reverse_:function(e,t){const n={x:hn(e,"x","reverse")},a={dims:t};return sn.runKernel(Ue,n,a)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Js=dn({round_:function(e){const t={x:hn(e,"x","round")};return sn.runKernel(We,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Zs=dn({rsqrt_:function(e){const t={x:hn(e,"x","rsqrt","float32")};return sn.runKernel(Ge,t)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ys=dn({selu_:function(e){const t={x:hn(e,"x","selu")};return sn.runKernel(Ke,t)}});const Xs=dn({separableConv2d_:function(e,t,n,a,i,s=[1,1],r="NHWC"){const o=hn(e,"x","separableConv2d"),l=hn(t,"depthwiseFilter","separableConv2d"),c=hn(n,"pointwiseFilter","separableConv2d");let u=o,h=!1;if(3===o.rank&&(h=!0,u=Aa(o,[1,o.shape[0],o.shape[1],o.shape[2]])),"NCHW"===r)throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");x(4===u.rank,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),x(4===l.rank,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),x(4===c.rank,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),x(1===c.shape[0],()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),x(1===c.shape[1],()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);const p=l.shape[2],d=l.shape[3];x(c.shape[2]===p*d,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${p*d}, but got ${c.shape[2]}.`);const f=ci(u,l,a,i,r,s),m=Ya(f,c,1,"valid",r);return h?Aa(m,[m.shape[1],m.shape[2],m.shape[3]]):m}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Qs=dn({sin_:function(e){const t={x:hn(e,"x","sin","float32")};return sn.runKernel("Sin",t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const er=dn({sinh_:function(e){const t={x:hn(e,"x","sinh")};return sn.runKernel(He,t)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const tr=dn({slice1d_:function(e,t,n){const a=hn(e,"x","slice1d");return x(1===a.rank,()=>`slice1d expects a rank-1 tensor, but got a rank-${a.rank} tensor`),Ma(a,[t],[n])}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const nr=dn({slice2d_:function(e,t,n){const a=hn(e,"x","slice2d");return x(2===a.rank,()=>`slice2d expects a rank-2 tensor, but got a rank-${a.rank} tensor`),Ma(a,t,n)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ar=dn({slice3d_:function(e,t,n){const a=hn(e,"x","slice3d");return x(3===a.rank,()=>`slice3d expects a rank-3 tensor, but got a rank-${a.rank} tensor`),Ma(a,t,n)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const ir=dn({slice4d_:function(e,t,n){const a=hn(e,"x","slice4d");return x(4===a.rank,()=>`slice4d expects a rank-4 tensor, but got a rank-${a.rank} tensor`),Ma(a,t,n)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const sr=dn({softmax_:function(e,t=-1){const n=hn(e,"logits","softmax","float32");if(-1===t&&(t=n.rank-1),t!==n.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${n.rank} and dim was ${t}`);const a={logits:n},i={dim:t};return sn.runKernel(tt,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const rr=dn({split_:function(e,t,n=0){const a={x:hn(e,"x","split")},i={numOrSizeSplits:t,axis:n};return sn.runKernel(et,a,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const or=dn({squeeze_:function(e,t){const n=hn(e,"x","squeeze","string_or_numeric");return Aa(n,function(e,t){const n=[],a=[],i=null!=t&&Array.isArray(t)&&0===t.length,s=null==t||i?null:C(t,e).sort();let r=0;for(let t=0;t<e.length;++t){if(null!=s){if(s[r]===t&&1!==e[t])throw new Error(`Can't squeeze axis ${t} since its dim '${e[t]}' is not 1`);(null==s[r]||s[r]>t)&&1===e[t]&&(n.push(e[t]),a.push(t)),s[r]<=t&&r++}1!==e[t]&&(n.push(e[t]),a.push(t))}return{newShape:n,keptDims:a}}(n.shape,t).newShape)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const lr=dn({stack_:function(e,t=0){const n=pn(e,"tensors","stack","string_or_numeric");x(n.length>=1,()=>"Pass at least one tensor to tf.stack"),n.length>0&&x(t<=n[0].rank,()=>"Axis must be <= rank of the tensor");const a=n,i={axis:t};return sn.runKernel(De,a,i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const cr=dn({step_:function(e,t=0){const n={x:hn(e,"x","step")},a={alpha:t};return sn.runKernel(lt,n,a)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function ur(e,t){S(e);const n=ln(e,t);if(1!==n.length)throw new Error("tensor1d() requires values to be a flat/TypedArray");return mn(e,null,n,t)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function hr(e,t,n){if(S(e),null!=t&&2!==t.length)throw new Error("tensor2d() requires shape to have two numbers");const a=ln(e,n);if(2!==a.length&&1!==a.length)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(1===a.length&&null==t)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return mn(e,t,a,n)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const pr=dn({truncatedNormal_:function(e,t=0,n=1,a,i){if(B(e),null!=a&&"bool"===a)throw new Error("Unsupported data type $ { dtype }");const s=new Ps(t,n,a,!0,i),r=ha(e,a);for(let e=0;e<r.values.length;e++)r.values[e]=s.nextValue();return r.toTensor()}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const dr=dn({unsortedSegmentSum_:function(e,t,n){const a=hn(e,"x","unsortedSegmentSum"),i=hn(t,"segmentIds","unsortedSegmentSum","int32");x(T(n),()=>"numSegments must be of dtype int");const s={x:a,segmentIds:i},r={numSegments:n};return sn.runKernel(rt,s,r)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const fr=dn({unstack_:function(e,t=0){const n=hn(e,"x","unstack","string_or_numeric");x(t>=-n.shape.length&&t<n.shape.length,()=>`Axis = ${t} is not in [-${n.shape.length}, ${n.shape.length})`);const a={value:n},i={axis:t};return sn.runKernel(st,a,i)}});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const mr=dn({transpose_:
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n){const a=hn(e,"x","transpose");if(null==t&&(t=a.shape.map((e,t)=>t).reverse()),x(a.rank===t.length,()=>`Error in transpose: rank of input ${a.rank} must match length of perm ${t}.`),t.forEach(e=>{x(e>=0&&e<a.rank,()=>"All entries in 'perm' must be between 0 and "+(a.rank-1)+` but got ${t}`)}),a.rank<=1)return a.clone();const i={x:a},s={perm:t};return"complex64"===a.dtype?kn(()=>{let e=Vs(a),t=Bi(a);return e=sn.runKernel(it,{x:e},s),t=sn.runKernel(it,{x:t},s),n&&(t=Hi(t)),fn(e,t)}):sn.runKernel(it,i,s)}});
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const gr=dn({dropout_:
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a){const i=hn(e,"x","dropout");if(x("float32"===i.dtype,()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${i.dtype} tensor instead.`),x(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),0===t)return e instanceof Ot?i.clone():i;const s=function(e,t){if(null==t)return e.shape.slice();if(I(e.shape,t))return t;if(e.shape.length===t.length){const n=[];for(let a=0;a<e.shape.length;a++)null==t[a]&&null!=e.shape[a]?n.push(e.shape[a]):n.push(t[a]);return n}return t}(i,n),r=1-t,o=ga(Ri(fa(Ws(s,0,1,"float32",a),r)),r);return va(i,o)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const vr=dn({conv2DBackpropFilter_:function(e,t,n,a,i,s="NHWC",r){let o=e;3===e.rank&&(o=Aa(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let l=t;3===l.rank&&(l=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2]])),x(4===o.rank,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${o.shape}.`),x(4===l.rank,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),x(4===n.length,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${n}.`);const c="NHWC"===s?o.shape[3]:o.shape[1],u="NHWC"===s?l.shape[3]:l.shape[1];x(c===n[2],()=>`Error in conv2dDerFilter: depth of input ${c}) must match input depth in filter (${n[2]}.`),x(u===n[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${n[3]}).`),ja("conv2dDerFilter",i,r);const h={x:o,dy:l},p={strides:a,pad:i,dataFormat:s,dimRoundingMode:r,filterShape:n};return sn.runKernel("Conv2DBackpropFilter",h,p)}});
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function yr(e,t,n){if(null==n||"linear"===n)return e;if("relu"===n)return va(e,cr(t));throw new Error(`Cannot compute gradient for fused activation ${n}.`)}function br(e,t){let n=t;const a=hi(e.shape,t.shape);return a.length>0&&(n=Ai(n,a)),Aa(n,e.shape)}function wr(e,t,n,a){if("linear"===t)return e;if("relu"===t)return Ks(e);if("elu"===t)return vi(e);if("relu6"===t)return qs(e);if("prelu"===t)return fs(e,n);if("leakyrelu"===t)return Ui(e,a);if("sigmoid"===t)return La(e);throw new Error(`Unknown fused activation ${t}.`)}const kr=(e,t)=>!(e>0)||"linear"===t;
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const xr=dn({fusedConv2d_:function({x:e,filter:t,strides:n,pad:a,dataFormat:i="NHWC",dilations:s=[1,1],dimRoundingMode:r,bias:o,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(l=l||"linear",!1===kr(sn.state.gradientDepth,l)){x("NHWC"===i,()=>`Error in fused conv2d: got dataFormat of ${i} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let h=Ya(e,t,n,a,i,s,r);return null!=o&&(h=fa(h,o)),wr(h,l,c,u)}const h=hn(e,"x","conv2d","float32"),p=hn(t,"filter","conv2d","float32");let d=h,f=!1;3===h.rank&&(f=!0,d=Aa(h,[1,h.shape[0],h.shape[1],h.shape[2]])),x(4===d.rank,()=>`Error in fused conv2d: input must be rank 4, but got rank ${d.rank}.`),x(4===p.rank,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${p.rank}.`),ja("fused conv2d",a,r);const m="NHWC"===i?d.shape[3]:d.shape[1];x(p.shape[2]===m,()=>`Error in conv2d: depth of input (${m}) must match input depth for filter ${p.shape[2]}.`),x($a(n,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${n} and dilations '${s}'`);const g=xa(d.shape,p.shape,n,s,a,r);let v,y;if(null!=o&&(v=hn(o,"bias","fused conv2d"),[v]=Yt(v,h),"NHWC"===i?pi(g.outShape,v.shape):(x(v.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${v.shape.length}.`),x(0===v.shape.length||v.shape[0]===g.outChannels||1===v.shape[0],()=>`Error in fused conv2d: bias shape (${v.shape}) is not compatible with the number of output channels (${g.outChannels})`))),null!=c){const e=c.shape;if(x(e.length<=1||3===e.length,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${e.length}.`),1===e.length)x(1===e[0]||e[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${e}) is not compatible with the number of output channels (${g.outChannels}).`);else if(3===e.length)try{pi(e,g.outShape)}catch(t){const n=`Error in fused conv2d: PReLU activation weights (${e}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(n)}y=hn(c,"prelu weights","fused conv2d")}const b=(e,t)=>{x("NHWC"===i,()=>`Error in gradient of fused conv2D: got dataFormat of ${i} but only NHWC is currently supported.`);const[r,o,c,u]=t,h=yr(e,c,l);x(Ta(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);const p=[Qa(o.shape,h,r,n,a),vr(o,h,r.shape,n,a)];if(null!=u){const e=br(u,h);p.push(e)}return p},w={x:d,filter:p,bias:v,preluActivationWeights:y},k={strides:n,pad:a,dataFormat:i,dilations:s,dimRoundingMode:r,activation:l,leakyreluAlpha:u};if(null==o){const e=qi((e,t,n)=>{let a=sn.runKernel(ut,w,k);return n([t,e,a]),f&&(a=Aa(a,[a.shape[1],a.shape[2],a.shape[3]])),{value:a,gradFunc:b}});return e(d,p)}{const e=qi((e,t,n,a)=>{let i=sn.runKernel(ut,w,k);return a([t,e,i,n]),f&&(i=Aa(i,[i.shape[1],i.shape[2],i.shape[3]])),{value:i,gradFunc:b}});return e(d,p,v)}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Sr=dn({depthwiseConv2dNativeBackpropFilter_:function(e,t,n,a,i,s=[1,1],r){let o=e;3===e.rank&&(o=Aa(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let l=t;3===l.rank&&(l=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2]]));const c={x:o,dy:l},u={strides:a,pad:i,dimRoundingMode:r,dilations:s,filterShape:n};return sn.runKernel("DepthwiseConv2dNativeBackpropFilter",c,u)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Nr=dn({depthwiseConv2dNativeBackpropInput_:function(e,t,n,a,i,s=[1,1],r){let o=t,l=!1;3===t.rank&&(l=!0,o=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2]]));const c={dy:o,filter:n},u={strides:a,pad:i,dimRoundingMode:r,dilations:s,inputShape:e},h=sn.runKernel("DepthwiseConv2dNativeBackpropInput",c,u);return l?Aa(h,[h.shape[1],h.shape[2],h.shape[3]]):h}});
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ir=dn({fusedMatMul_:function({a:e,b:t,transposeA:n=!1,transposeB:a=!1,bias:i,activation:s="linear",preluActivationWeights:r,leakyreluAlpha:o=.2}){if(!1===kr(sn.state.gradientDepth,s)){let l=Da(e,t,n,a);return null!=i&&(l=fa(l,i)),wr(l,s,r,o)}let l=hn(e,"a","fused matMul"),c=hn(t,"b","fused matMul");[l,c]=Yt(l,c);const u=n?l.shape[l.rank-2]:l.shape[l.rank-1],h=a?c.shape[c.rank-1]:c.shape[c.rank-2],p=n?l.shape[l.rank-1]:l.shape[l.rank-2],d=a?c.shape[c.rank-2]:c.shape[c.rank-1],f=l.shape.slice(0,-2),m=c.shape.slice(0,-2),g=N(f),v=N(m);x(u===h,()=>`Error in fused matMul: inner shapes (${u}) and (${h}) of Tensors with shapes ${l.shape} and ${c.shape} and transposeA=${n} and transposeB=${a} must match.`);const y=pi(l.shape.slice(0,-2),c.shape.slice(0,-2)).concat([p,d]),b=Aa(l,n?[g,u,p]:[g,p,u]),w=Aa(c,a?[v,d,h]:[v,h,d]);let k,S;null!=i&&(k=hn(i,"bias","fused matMul"),[k]=Yt(k,l),pi(y,k.shape)),null!=r&&(S=hn(r,"prelu weights","fused matMul"));const I=(e,t)=>{const[r,o,l,c]=t,u=yr(Aa(e,l.shape),l,s);let h,p;if(n||a?!n&&a?(h=Da(u,o,!1,!1),p=Da(u,r,!0,!1)):n&&!a?(h=Da(o,u,!1,!0),p=Da(r,u,!1,!1)):(h=Da(o,u,!0,!0),p=Da(u,r,!0,!0)):(h=Da(u,o,!1,!0),p=Da(r,u,!0,!1)),null!=i){return[h,p,br(c,u)]}return[h,p]},T={a:b,b:w,bias:k,preluActivationWeights:S},$={transposeA:n,transposeB:a,activation:s,leakyreluAlpha:o};if(null==i){const e=qi((e,t,n)=>{const a=sn.runKernel(ct,T,$);return n([e,t,a]),{value:Aa(a,y),gradFunc:I}});return e(b,w)}{const e=qi((e,t,n,a)=>{const i=sn.runKernel(ct,T,$);return a([e,t,i,n]),{value:Aa(i,y),gradFunc:I}});return e(b,w,k)}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Tr=dn({cropAndResize_:function(e,t,n,a,i="bilinear",s=0){const r=hn(e,"image","cropAndResize"),o=hn(t,"boxes","cropAndResize","float32"),l=hn(n,"boxInd","cropAndResize","int32"),c=o.shape[0];x(4===r.rank,()=>`Error in cropAndResize: image must be rank 4,but got rank ${r.rank}.`),x(2===o.rank&&4===o.shape[1],()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${o.shape}.`),x(1===l.rank&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${o.shape}.`),x(2===a.length,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${a.length}.`),x(a[0]>=1&&a[1]>=1,()=>`cropSize must be atleast [1,1], but was ${a}`),x("bilinear"===i||"nearest"===i,()=>`method must be bilinear or nearest, but was ${i}`);const u={image:r,boxes:o,boxInd:l},h={method:i,extrapolationValue:s,cropSize:a};return sn.runKernel("CropAndResize",u,h)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const $r=dn({flipLeftRight_:function(e){const t=hn(e,"image","flipLeftRight","float32");x(4===t.rank,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);const n={image:t};return sn.runKernel("FlipLeftRight",n,{})}});
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Cr=dn({grayscaleToRGB_:function(e){const t=hn(e,"image","grayscaleToRGB"),n=t.rank-1,a=t.shape[n];x(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),x(1===a,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${a}.`);const i=new Array(t.rank);return i.fill(1,0,n),i[n]=3,Li(t,i)}});
/**
     * @license
     * Copyright 2023 Google LLC.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const jr=dn({rgbToGrayscale_:function(e){const t=hn(e,"image","RGBToGrayscale"),n=t.rank-1,a=t.shape[n];x(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),x(3===a,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${a}.`);const i=t.dtype,s=pa(t,"float32"),r=ur([.2989,.587,.114]);let o;switch(t.rank){case 2:o=gi("ij,j->i",s,r);break;case 3:o=gi("ijk,k->ij",s,r);break;case 4:o=gi("ijkl,l->ijk",s,r);break;case 5:o=gi("ijklm,m->ijkl",s,r);break;case 6:o=gi("ijklmn,n->ijklm",s,r);break;default:throw new Error("Not a valid tensor rank.")}return o=Di(o,-1),pa(o,i)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ar=dn({rotateWithOffset_:function(e,t,n=0,a=.5){const i=hn(e,"image","rotateWithOffset","float32");x(4===i.rank,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${i.rank}.`);const s={image:i},r={radians:t,fillValue:n,center:a};return sn.runKernel("RotateWithOffset",s,r)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Er(e,t,n,a,i,s){null==a&&(a=.5),null==i&&(i=Number.NEGATIVE_INFINITY),null==s&&(s=0);const r=e.shape[0];return n=Math.min(n,r),x(0<=a&&a<=1,()=>`iouThreshold must be in [0, 1], but was '${a}'`),x(2===e.rank,()=>`boxes must be a 2D tensor, but was of rank '${e.rank}'`),x(4===e.shape[1],()=>`boxes must have 4 columns, but 2nd dimension was ${e.shape[1]}`),x(1===t.rank,()=>"scores must be a 1D tensor"),x(t.shape[0]===r,()=>`scores has incompatible shape with boxes. Expected ${r}, but was ${t.shape[0]}`),x(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:n,iouThreshold:a,scoreThreshold:i,softNmsSigma:s}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const zr=dn({nonMaxSuppression_:function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY){const s=hn(e,"boxes","nonMaxSuppression","float32"),r=hn(t,"scores","nonMaxSuppression","float32"),o=Er(s,r,n,a,i),l={maxOutputSize:n=o.maxOutputSize,iouThreshold:a=o.iouThreshold,scoreThreshold:i=o.scoreThreshold};return sn.runKernel("NonMaxSuppressionV3",{boxes:s,scores:r},l)}});
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Fr(e,t,n){const a=function(e,t,n){return function(e,t,n){let a=0,i=e.length,s=0,r=!1;for(;a<i;){s=a+(i-a>>>1);const o=n(t,e[s]);o>0?a=s+1:(i=s,r=!o)}return r?a:-a-1}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(e,t,n||Dr)}(e,t,n),i=a<0?-(a+1):a;e.splice(i,0,t)}function Dr(e,t){return e>t?1:e<t?-1:0}function Lr(e,t,n,a,i,s,r=!1,o=!1,l=!1){const c=[];for(let e=0;e<t.length;e++)t[e]>i&&c.push({score:t[e],boxIndex:e,suppressBeginIndex:0});c.sort(_r);const u=s>0?-.5/s:0,h=[],p=[];for(;h.length<n&&c.length>0;){const t=c.pop(),{score:n,boxIndex:s,suppressBeginIndex:r}=t;if(n<i)break;let o=!1;for(let n=h.length-1;n>=r;--n){const r=Mr(e,s,h[n]);if(r>=a){o=!0;break}if(t.score=t.score*Rr(a,u,r),t.score<=i)break}t.suppressBeginIndex=h.length,o||(t.score===n?(h.push(s),p.push(t.score)):t.score>i&&Fr(c,t,_r))}const d=h.length,f=n-d;o&&f>0&&(h.push(...new Array(f).fill(0)),p.push(...new Array(f).fill(0)));const m={selectedIndices:h};return r&&(m.selectedScores=p),l&&(m.validOutputs=d),m}function Mr(e,t,n){const a=e.subarray(4*t,4*t+4),i=e.subarray(4*n,4*n+4),s=Math.min(a[0],a[2]),r=Math.min(a[1],a[3]),o=Math.max(a[0],a[2]),l=Math.max(a[1],a[3]),c=Math.min(i[0],i[2]),u=Math.min(i[1],i[3]),h=Math.max(i[0],i[2]),p=Math.max(i[1],i[3]),d=(o-s)*(l-r),f=(h-c)*(p-u);if(d<=0||f<=0)return 0;const m=Math.max(s,c),g=Math.max(r,u),v=Math.min(o,h),y=Math.min(l,p),b=Math.max(v-m,0)*Math.max(y-g,0);return b/(d+f-b)}function Rr(e,t,n){const a=Math.exp(t*n*n);return n<=e?a:0}function _r(e,t){return e.score-t.score||e.score===t.score&&t.boxIndex-e.boxIndex}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Or=async function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY){const s=hn(e,"boxes","nonMaxSuppressionAsync"),r=hn(t,"scores","nonMaxSuppressionAsync"),o=Er(s,r,n,a,i);n=o.maxOutputSize,a=o.iouThreshold,i=o.scoreThreshold;const l=await Promise.all([s.data(),r.data()]),c=l[0],u=l[1],{selectedIndices:h}=function(e,t,n,a,i){return Lr(e,t,n,a,i,0)}(c,u,n,a,i);return s!==e&&s.dispose(),r!==t&&r.dispose(),ur(h,"int32")};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Pr=dn({nonMaxSuppressionWithScore_:function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY,s=0){const r=hn(e,"boxes","nonMaxSuppression"),o=hn(t,"scores","nonMaxSuppression"),l=Er(r,o,n,a,i,s),c={boxes:r,scores:o},u={maxOutputSize:n=l.maxOutputSize,iouThreshold:a=l.iouThreshold,scoreThreshold:i=l.scoreThreshold,softNmsSigma:s=l.softNmsSigma},h=sn.runKernel("NonMaxSuppressionV5",c,u);return{selectedIndices:h[0],selectedScores:h[1]}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Br=async function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY,s=0){const r=hn(e,"boxes","nonMaxSuppressionAsync"),o=hn(t,"scores","nonMaxSuppressionAsync"),l=Er(r,o,n,a,i,s);n=l.maxOutputSize,a=l.iouThreshold,i=l.scoreThreshold,s=l.softNmsSigma;const c=await Promise.all([r.data(),o.data()]),u=c[0],h=c[1],{selectedIndices:p,selectedScores:d}=function(e,t,n,a,i,s){return Lr(e,t,n,a,i,s,!0)}(u,h,n,a,i,s);return r!==e&&r.dispose(),o!==t&&o.dispose(),{selectedIndices:ur(p,"int32"),selectedScores:ur(d)}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Ur=dn({nonMaxSuppressionPadded_:function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY,s=!1){const r=hn(e,"boxes","nonMaxSuppression"),o=hn(t,"scores","nonMaxSuppression"),l=Er(r,o,n,a,i,null),c={boxes:r,scores:o},u={maxOutputSize:l.maxOutputSize,iouThreshold:l.iouThreshold,scoreThreshold:l.scoreThreshold,padToMaxOutputSize:s},h=sn.runKernel("NonMaxSuppressionV4",c,u);return{selectedIndices:h[0],validOutputs:h[1]}}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Wr=async function(e,t,n,a=.5,i=Number.NEGATIVE_INFINITY,s=!1){const r=hn(e,"boxes","nonMaxSuppressionAsync"),o=hn(t,"scores","nonMaxSuppressionAsync"),l=Er(r,o,n,a,i,null),c=l.maxOutputSize,u=l.iouThreshold,h=l.scoreThreshold,[p,d]=await Promise.all([r.data(),o.data()]),{selectedIndices:f,validOutputs:m}=function(e,t,n,a,i,s){return Lr(e,t,n,a,i,0,!1,s,!0)}(p,d,c,u,h,s);return r!==e&&r.dispose(),o!==t&&o.dispose(),{selectedIndices:ur(f,"int32"),validOutputs:$i(m,"int32")}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Gr=dn({resizeBilinear_:function(e,t,n=!1,a=!1){const i=hn(e,"images","resizeBilinear");x(3===i.rank||4===i.rank,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${i.rank}.`),x(2===t.length,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),x(!1===a||!1===n,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=i,r=!1;3===i.rank&&(r=!0,s=Aa(i,[1,i.shape[0],i.shape[1],i.shape[2]]));const o={images:s},l={alignCorners:n,halfPixelCenters:a,size:t},c=sn.runKernel(Pe,o,l);return r?Aa(c,[c.shape[1],c.shape[2],c.shape[3]]):c}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Vr=dn({resizeNearestNeighbor_:function(e,t,n=!1,a=!1){const i=hn(e,"images","resizeNearestNeighbor");x(3===i.rank||4===i.rank,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${i.rank}.`),x(2===t.length,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),x("float32"===i.dtype||"int32"===i.dtype,()=>"`images` must have `int32` or `float32` as dtype"),x(!1===a||!1===n,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=i,r=!1;3===i.rank&&(r=!0,s=Aa(i,[1,i.shape[0],i.shape[1],i.shape[2]]));const o={images:s},l={alignCorners:n,halfPixelCenters:a,size:t},c=sn.runKernel(Oe,o,l);return r?Aa(c,[c.shape[1],c.shape[2],c.shape[3]]):c}});
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * https://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Kr=dn({threshold_:function(e,t="binary",n=!1,a=.5){const i=hn(e,"image","threshold"),s=i.shape[0]*i.shape[1];let r,o,l,c,u=va(ur([a]),255);if(x(3===i.rank,()=>`Error in threshold: image must be rank 3,but got rank ${i.rank}.`),x(3===i.shape[2]||1===i.shape[2],()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${i.shape[2]}.`),x("int32"===i.dtype||"float32"===i.dtype,()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${i.dtype}.`),x("otsu"===t||"binary"===t,()=>`Method must be binary or otsu, but was ${t}`),3===i.shape[2]){[r,o,l]=rr(i,[1,1,1],-1);const e=va(r,.2989),t=va(o,.587),n=va(l,.114);c=fa(fa(e,t),n)}else c=e;if("otsu"===t){u=function(e,t){let n,a,i,s,r,o,l=ur([-1]),c=ur([0]),u=ur([0]);for(let h=0;h<e.size-1;h++){n=Ma(e,0,h+1),a=Ma(e,h+1),r=ga(Ai(n),t),o=ga(Ai(a),t);const p=Ai(va(n,Gs(0,n.size)));i=ga(p,Ai(n));const d=Va(a.shape,n.size),f=fa(Gs(0,a.size),d),m=va(a,f);s=ga(Ai(m),Ai(a));const g=Zi(i,s),v=Zi(i,s),y=va(r,o);u=va(va(y,g),v);const b=Oi(u,c);c=fi(b,u,c),l=fi(b,ur([h]),l)}return l}(Wa(pa(Js(c),"int32"),gn([]),256),s)}const h=n?Gi(c,u):Oi(c,u);return pa(va(h,255),"int32")}});
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const qr=dn({transform_:function(e,t,n="nearest",a="constant",i=0,s){const r=hn(e,"image","transform","float32"),o=hn(t,"transforms","transform","float32");x(4===r.rank,()=>`Error in transform: image must be rank 4,but got rank ${r.rank}.`),x(2===o.rank&&(o.shape[0]===r.shape[0]||1===o.shape[0])&&8===o.shape[1],()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),x(null==s||2===s.length,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);const l={image:r,transforms:o},c={interpolation:n,fillMode:a,fillValue:i,outputShape:s};return sn.runKernel("Transform",l,c)}});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Hr(e,t=!1){return sn.tidy(()=>{x(2===e.shape.length,()=>`qr2d() requires a 2D Tensor, but got a ${e.shape.length}D Tensor.`);const n=e.shape[0],a=e.shape[1];let i=Mi(n),s=da(e);const r=hr([[1]],[1,1]);let o=da(r);const l=n>=a?a:n;for(let e=0;e<l;++e){const t=s,l=o,c=i;[o,s,i]=sn.tidy(()=>{const t=Ma(s,[e,e],[n-e,1]),l=zi(t),c=Ma(s,[e,e],[1,1]),u=fi(Oi(c,0),hr([[-1]]),hr([[1]])),h=Zi(c,va(u,l)),p=ga(t,h);o=1===p.shape[0]?da(r):Fa([r,Ma(p,[1,0],[p.shape[0]-1,p.shape[1]])],0);const d=Hi(ga(Da(u,h),l)),f=Ma(s,[e,0],[n-e,a]),m=va(d,o),g=mr(o);if(0===e)s=Zi(f,Da(m,Da(g,f)));else{const t=Zi(f,Da(m,Da(g,f)));s=Fa([Ma(s,[0,0],[e,a]),t],0)}const v=mr(m),y=Ma(i,[0,e],[n,i.shape[1]-e]);if(0===e)i=Zi(y,Da(Da(y,o),v));else{const t=Zi(y,Da(Da(y,o),v));i=Fa([Ma(i,[0,0],[n,e]),t],1)}return[o,s,i]}),xn([t,l,c])}return!t&&n>a&&(i=Ma(i,[0,0],[n,a]),s=Ma(s,[0,0],[a,a])),[i,s]})}const Jr={flipLeftRight:$r,grayscaleToRGB:Cr,resizeNearestNeighbor:Vr,resizeBilinear:Gr,rgbToGrayscale:jr,rotateWithOffset:Ar,cropAndResize:Tr,nonMaxSuppression:zr,nonMaxSuppressionAsync:Or,nonMaxSuppressionWithScore:Pr,nonMaxSuppressionWithScoreAsync:Br,nonMaxSuppressionPadded:Ur,nonMaxSuppressionPaddedAsync:Wr,threshold:Kr,transform:qr},Zr={bandPart:dn({bandPart_:function(e,t,n){const a=hn(e,"a","bandPart");x(a.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${a.rank}.`);const i=a.shape,[s,r]=a.shape.slice(-2);let o,l;"number"==typeof t?(x(t%1==0,()=>`bandPart(): numLower must be an integer, got ${t}.`),x(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),o=hn(t<0?s:t,"numLower","bandPart")):(x("int32"===t.dtype,()=>"bandPart(): numLower's dtype must be an int32."),o=fi(Wi(t,0),s,os(t,s))),"number"==typeof n?(x(n%1==0,()=>`bandPart(): numUpper must be an integer, got ${n}.`),x(n<=r,()=>`bandPart(): numUpper (${n}) must not be greater than the number of columns (${r}).`),l=hn(n<0?r:n,"numUpper","bandPart")):(x("int32"===n.dtype,()=>"bandPart(): numUpper's dtype must be an int32."),l=fi(Wi(n,0),r,os(n,r)));const c=Aa(Gs(0,s,1,"int32"),[-1,1]),u=Gs(0,r,1,"int32"),h=Zi(c,u),p=Qi(Gi(h,o),Pi(h,Hi(l))),d=ss([s,r],a.dtype);return Aa(lr(fr(Aa(a,[-1,s,r])).map(e=>fi(p,e,d))),i)}}),gramSchmidt:dn({gramSchmidt_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e){let t;if(Array.isArray(e)){t=!1,x(null!=e&&e.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");const n=e[0].shape[0];for(let t=1;t<e.length;++t)x(e[t].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${e[t].shape[0]} vs. ${n})`)}else t=!0,e=rr(e,e.shape[0],0).map(e=>or(e,[0]));x(e.length<=e[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${e.length}) exceeds number of dimensions (${e[0].shape[0]}).`);const n=[],a=e;for(let t=0;t<e.length;++t)n.push(sn.tidy(()=>{let e=a[t];if(t>0)for(let a=0;a<t;++a){const t=va(Ai(va(n[a],e)),n[a]);e=Zi(e,t)}return ga(e,zi(e,"euclidean"))}));return t?lr(n,0):n}}),qr:dn({qr_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t=!1){if(x(e.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${e.rank}`),2===e.rank)return Hr(e,t);{const n=e.shape.slice(0,e.shape.length-2).reduce((e,t)=>e*t),a=fr(Aa(e,[n,e.shape[e.shape.length-2],e.shape[e.shape.length-1]]),0),i=[],s=[];a.forEach(e=>{const[n,a]=Hr(e,t);i.push(n),s.push(a)});return[Aa(lr(i,0),e.shape),Aa(lr(s,0),e.shape)]}}})},Yr=new Map,Xr=new Map;
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class Qr{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}}class eo{constructor(){this.classNameMap={}}static getMap(){return null==eo.instance&&(eo.instance=new eo),eo.instance}static register(e){eo.getMap().classNameMap[e.className]=[e,e.fromConfig]}}function to(e,t,n){x(null!=e.className,()=>"Class being registered does not have the static className property defined."),x("string"==typeof e.className,()=>"className is required to be a string, but got type "+typeof e.className),x(e.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),void 0===t&&(t="Custom"),void 0===n&&(n=e.className);const a=t+">"+n;return eo.register(e),Yr.set(a,e),Xr.set(e,a),e}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class no extends Qr{minimize(e,t=!1,n){const{value:a,grads:i}=this.computeGradients(e,n);if(null!=n){const e=n.map(e=>({name:e.name,tensor:i[e.name]}));this.applyGradients(e)}else this.applyGradients(i);return xn(i),t?a:(a.dispose(),null)}get iterations(){return null==this.iterations_&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return function(e,t){x(L(e),()=>"The f passed in variableGrads(f) must be a function"),x(null==t||Array.isArray(t)&&t.every(e=>e instanceof Bt),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");const n=null!=t;if(!n){t=[];for(const e in sn.registeredVariables)t.push(sn.registeredVariables[e])}const a=n?t.filter(e=>!e.trainable):null,i=t.length;t=t.filter(e=>e.trainable),x(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${i} variables is trainable.`);const{value:s,grads:r}=sn.gradients(e,t,null,!0);x(r.some(e=>null!=e),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),x(0===s.rank,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${s.rank} tensor`);const o={};return t.forEach((e,t)=>{null!=r[t]&&(o[e.name]=r[t])}),null!=a&&a.forEach(e=>o[e.name]=null),{value:s,grads:o}}(e,t)}dispose(){null!=this.iterations_&&xn(this.iterations_)}async saveIterations(){return null==this.iterations_&&(this.iterations_=0),{name:"iter",tensor:$i(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}}Object.defineProperty(no,Symbol.hasInstance,{value:e=>null!=e.minimize&&null!=e.computeGradients&&null!=e.applyGradients});
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
class ao extends no{static get className(){return"Adadelta"}constructor(e,t,n=null){super(),this.learningRate=e,this.rho=t,this.epsilon=n,this.accumulatedGrads=[],this.accumulatedUpdates=[],null==n&&(this.epsilon=sn.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(e=>e.name):Object.keys(e)).forEach((t,n)=>{const a=sn.registeredVariables[t],i=!1;null==this.accumulatedGrads[n]&&(this.accumulatedGrads[n]={originalName:`${t}/accum_grad`,variable:kn(()=>mi(a).variable(i))}),null==this.accumulatedUpdates[n]&&(this.accumulatedUpdates[n]={originalName:`${t}/accum_var`,variable:kn(()=>mi(a).variable(i))});const s=Array.isArray(e)?e[n].tensor:e[t];if(null==s)return;const r=this.accumulatedGrads[n].variable,o=this.accumulatedUpdates[n].variable;kn(()=>{const e=fa(va(r,this.rho),va(ji(s),1-this.rho)),t=va(ga(Ci(fa(o,this.epsilon)),Ci(fa(r,this.epsilon))),s),n=fa(va(o,this.rho),va(ji(t),1-this.rho));r.assign(e),o.assign(n);const i=fa(va(t,-this.learningRate),a);a.assign(i)})}),this.incrementIterations()}dispose(){null!=this.accumulatedUpdates&&(xn(this.accumulatedGrads.map(e=>e.variable)),xn(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){const e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){const t=(e=await this.extractIterations(e)).length/2,n=!1;this.accumulatedGrads=e.slice(0,t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)})),this.accumulatedUpdates=e.slice(t,2*t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class io extends no{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(e=>e.name):Object.keys(e)).forEach((t,n)=>{const a=sn.registeredVariables[t];if(null==this.accumulatedGrads[n]){const e=!1;this.accumulatedGrads[n]={originalName:`${t}/accumulator`,variable:kn(()=>Va(a.shape,this.initialAccumulatorValue).variable(e))}}const i=Array.isArray(e)?e[n].tensor:e[t];if(null==i)return;const s=this.accumulatedGrads[n].variable;kn(()=>{const e=fa(s,ji(i));s.assign(e);const t=fa(va(ga(i,Ci(fa(e,sn.backend.epsilon()))),-this.learningRate),a);a.assign(t)})}),this.incrementIterations()}dispose(){null!=this.accumulatedGrads&&xn(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);this.accumulatedGrads=e.map(e=>({originalName:e.name,variable:e.tensor.variable(false)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class so extends no{static get className(){return"Adam"}constructor(e,t,n,a=null){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=a,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],kn(()=>{this.accBeta1=$i(t).variable(),this.accBeta2=$i(n).variable()}),null==a&&(this.epsilon=sn.backend.epsilon())}applyGradients(e){const t=Array.isArray(e)?e.map(e=>e.name):Object.keys(e);kn(()=>{const n=Zi(1,this.accBeta1),a=Zi(1,this.accBeta2);t.forEach((t,i)=>{const s=sn.registeredVariables[t],r=!1;null==this.accumulatedFirstMoment[i]&&(this.accumulatedFirstMoment[i]={originalName:`${t}/m`,variable:kn(()=>mi(s).variable(r))}),null==this.accumulatedSecondMoment[i]&&(this.accumulatedSecondMoment[i]={originalName:`${t}/v`,variable:kn(()=>mi(s).variable(r))});const o=Array.isArray(e)?e[i].tensor:e[t];if(null==o)return;const l=this.accumulatedFirstMoment[i].variable,c=this.accumulatedSecondMoment[i].variable,u=fa(va(l,this.beta1),va(o,1-this.beta1)),h=fa(va(c,this.beta2),va(ji(o),1-this.beta2)),p=ga(u,n),d=ga(h,a);l.assign(u),c.assign(h);const f=fa(va(ga(p,fa(Ci(d),this.epsilon)),-this.learningRate),s);s.assign(f)}),this.accBeta1.assign(va(this.accBeta1,this.beta1)),this.accBeta2.assign(va(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),null!=this.accumulatedFirstMoment&&xn(this.accumulatedFirstMoment.map(e=>e.variable)),null!=this.accumulatedSecondMoment&&xn(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){const e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e),kn(()=>{this.accBeta1.assign(Ti(this.beta1,this.iterations_+1)),this.accBeta2.assign(Ti(this.beta2,this.iterations_+1))});const t=e.length/2,n=!1;this.accumulatedFirstMoment=e.slice(0,t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)})),this.accumulatedSecondMoment=e.slice(t,2*t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class ro extends no{static get className(){return"Adamax"}constructor(e,t,n,a=null,i=0){super(),this.learningRate=e,this.beta1=t,this.beta2=n,this.epsilon=a,this.decay=i,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],kn(()=>{this.iteration=$i(0).variable(),this.accBeta1=$i(t).variable()}),null==a&&(this.epsilon=sn.backend.epsilon())}applyGradients(e){const t=Array.isArray(e)?e.map(e=>e.name):Object.keys(e);kn(()=>{const n=Zi(1,this.accBeta1),a=ga(-this.learningRate,fa(va(this.iteration,this.decay),1));t.forEach((t,i)=>{const s=sn.registeredVariables[t],r=!1;null==this.accumulatedFirstMoment[i]&&(this.accumulatedFirstMoment[i]={originalName:`${t}/m`,variable:mi(s).variable(r)}),null==this.accumulatedWeightedInfNorm[i]&&(this.accumulatedWeightedInfNorm[i]={originalName:`${t}/v`,variable:mi(s).variable(r)});const o=Array.isArray(e)?e[i].tensor:e[t];if(null==o)return;const l=this.accumulatedFirstMoment[i].variable,c=this.accumulatedWeightedInfNorm[i].variable,u=fa(va(l,this.beta1),va(o,1-this.beta1)),h=va(c,this.beta2),p=ya(o),d=as(h,p);l.assign(u),c.assign(d);const f=fa(va(ga(a,n),ga(u,fa(d,this.epsilon))),s);s.assign(f)}),this.iteration.assign(fa(this.iteration,1)),this.accBeta1.assign(va(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),null!=this.accumulatedFirstMoment&&xn(this.accumulatedFirstMoment.map(e=>e.variable)),null!=this.accumulatedWeightedInfNorm&&xn(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class oo extends no{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(e=>e.name):Object.keys(e)).forEach((t,n)=>{const a=Array.isArray(e)?e[n].tensor:e[t];if(null==a)return;const i=sn.registeredVariables[t];kn(()=>{const e=fa(va(this.c,a),i);i.assign(e)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,null!=this.c&&this.c.dispose(),this.c=Sn($i(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(0!==(e=await this.extractIterations(e)).length)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class lo extends oo{static get className(){return"Momentum"}constructor(e,t,n=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=n,this.accumulations=[],this.m=$i(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(e=>e.name):Object.keys(e)).forEach((t,n)=>{const a=sn.registeredVariables[t];if(null==this.accumulations[n]){const e=!1;this.accumulations[n]={originalName:`${t}/momentum`,variable:kn(()=>mi(a).variable(e))}}const i=this.accumulations[n].variable,s=Array.isArray(e)?e[n].tensor:e[t];null!=s&&kn(()=>{let e;const t=fa(va(this.m,i),s);e=this.useNesterov?fa(va(this.c,fa(s,va(t,this.m))),a):fa(va(this.c,t),a),i.assign(t),a.assign(e)})}),this.incrementIterations()}dispose(){this.m.dispose(),null!=this.accumulations&&xn(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);this.accumulations=e.map(e=>({originalName:e.name,variable:e.tensor.variable(false)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class co extends no{static get className(){return"RMSProp"}constructor(e,t=.9,n=0,a=null,i=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=n,this.epsilon=a,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=i,null==a&&(this.epsilon=sn.backend.epsilon()),null==e)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(e=>e.name):Object.keys(e)).forEach((t,n)=>{const a=sn.registeredVariables[t],i=!1;null==this.accumulatedMeanSquares[n]&&(this.accumulatedMeanSquares[n]={originalName:`${t}/rms`,variable:kn(()=>mi(a).variable(i))}),null==this.accumulatedMoments[n]&&(this.accumulatedMoments[n]={originalName:`${t}/momentum`,variable:kn(()=>mi(a).variable(i))}),null==this.accumulatedMeanGrads[n]&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${t}/mg`,variable:kn(()=>mi(a).variable(i))});const s=Array.isArray(e)?e[n].tensor:e[t];if(null==s)return;const r=this.accumulatedMeanSquares[n].variable,o=this.accumulatedMoments[n].variable;kn(()=>{const e=fa(va(r,this.decay),va(ji(s),1-this.decay));if(this.centered){const t=this.accumulatedMeanGrads[n].variable,i=fa(va(t,this.decay),va(s,1-this.decay)),l=ga(va(s,this.learningRate),Ci(Zi(e,fa(ji(i),this.epsilon)))),c=fa(va(o,this.momentum),l);r.assign(e),t.assign(i),o.assign(c);const u=Zi(a,c);a.assign(u)}else{const e=fa(va(r,this.decay),va(ji(s),1-this.decay)),t=fa(va(o,this.momentum),ga(va(s,this.learningRate),Ci(fa(e,this.epsilon))));r.assign(e),o.assign(t);const n=Zi(a,t);a.assign(n)}})}),this.incrementIterations()}dispose(){null!=this.accumulatedMeanSquares&&xn(this.accumulatedMeanSquares.map(e=>e.variable)),null!=this.accumulatedMeanGrads&&this.centered&&xn(this.accumulatedMeanGrads.map(e=>e.variable)),null!=this.accumulatedMoments&&xn(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){const e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);const t=this.centered?e.length/3:e.length/2,n=!1;this.accumulatedMeanSquares=e.slice(0,t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)})),this.accumulatedMoments=e.slice(t,2*t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)})),this.centered&&(this.accumulatedMeanGrads=e.slice(2*t,3*t).map(e=>({originalName:e.name,variable:e.tensor.variable(n)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}}
/**
     * @license
     * Copyright 2022 Google LLC.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const uo=[ao,io,so,ro,lo,co,oo];
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ho(e,t,n,a){!function(e){x(null!=e&&Array.isArray(e)&&e.length>0,()=>"promises must be a none empty array")}(e),function(e,t){x(e>=0&&e<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${e}`),x(t>=0&&t<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${t}`),x(t>=e,()=>`startFraction must be no more than endFraction, but got startFraction ${e} and endFraction ${t}`)}(n=null==n?0:n,a=null==a?1:a);let i=0;return Promise.all(e.map(s=>(s.then(s=>{const r=n+ ++i/e.length*(a-n);return t(r),s}),s)))}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */class po{constructor(e,t){if(this.DEFAULT_METHOD="POST",null==t&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,null!=t.fetchFunc?(x("function"==typeof t.fetchFunc,()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=H().platform.fetch,x(null!=e&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&x(2===e.length,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,null!=t.requestInit&&null!=t.requestInit.body)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");const t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;const n=function(e,t){const n={modelTopology:e.modelTopology,format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,weightsManifest:t};return null!=e.signature&&(n.signature=e.signature),null!=e.userDefinedMetadata&&(n.userDefinedMetadata=e.userDefinedMetadata),null!=e.modelInitializer&&(n.modelInitializer=e.modelInitializer),null!=e.initializerSignature&&(n.initializerSignature=e.initializerSignature),null!=e.trainingConfig&&(n.trainingConfig=e.trainingConfig),n}(e,[{paths:["./model.weights.bin"],weights:e.weightSpecs}]);if(t.body.append("model.json",new Blob([JSON.stringify(n)],{type:"application/json"}),"model.json"),null!=e.weightData){const n=yn.join(e.weightData);t.body.append("model.weights.bin",new Blob([n],{type:"application/octet-stream"}),"model.weights.bin")}const a=await this.fetch(this.path,t);if(a.ok)return{modelArtifactsInfo:En(e),responses:[a]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${a.status}.`)}async loadModelJSON(){const e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch(e){let t=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?t+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":t+=" Please make sure the server is serving valid JSON for this request.",new Error(t)}const n=t.modelTopology,a=t.weightsManifest;if(null==n&&null==a)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();return An(await this.loadModelJSON(),e=>this.loadWeights(e))}async loadStream(){const e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=zn(e.weightsManifest);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:()=>function(e,t){var n;const a=null==t.fetchFunc?H().platform.fetch:t.fetchFunc;let i,s=0;return null===(n=t.onProgress)||void 0===n||n.call(t,0),new ReadableStream({pull:async n=>{for(var r;s<e.length;){if(!i){const n=(await a(e[s],t.requestInit,{isBinary:!0})).body;i=n.getReader()}const{done:o,value:l}=await i.read();if(!o)return void n.enqueue(l);s++,i=void 0,null===(r=t.onProgress)||void 0===r||r.call(t,s/e.length)}n.close()}})}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(t,this.loadOptions)})}async getWeightUrls(e){const t=Array.isArray(this.path)?this.path[1]:this.path,[n,a]=function(e){const t=e.lastIndexOf("/"),n=e.lastIndexOf("?"),a=e.substring(0,t),i=n>t?e.substring(n):"";return[a+"/",i]}(t),i=this.weightPathPrefix||n,s=[],r=[];for(const t of e)for(const e of t.paths)null!=this.weightUrlConverter?r.push(this.weightUrlConverter(e)):s.push(i+e+a);return this.weightUrlConverter&&s.push(...await Promise.all(r)),s}async loadWeights(e){const t=await this.getWeightUrls(e),n=zn(e),a=await async function(e,t){null==t&&(t={});const n=null==t.fetchFunc?H().platform.fetch:t.fetchFunc,a=e.map(e=>n(e,t.requestInit,{isBinary:!0})),i=(null==t.onProgress?await Promise.all(a):await ho(a,t.onProgress,0,.5)).map(e=>e.arrayBuffer());return null==t.onProgress?await Promise.all(i):await ho(i,t.onProgress,.5,1)}(t,this.loadOptions);return[n,a]}}function fo(e){return null!=e.match(po.URL_SCHEME_REGEX)}po.URL_SCHEME_REGEX=/^https?:\/\//;const mo=(e,t)=>{if("undefined"==typeof fetch&&(null==t||null==t.fetchFunc))return null;{let n=!0;if(n=Array.isArray(e)?e.every(e=>fo(e)):fo(e),n)return go(e,t)}return null};function go(e,t){return new po(e,t)}function vo(e,t,n){let a;const i=e.shape.length;let s;return a="number"==typeof t?[t,...new Array(i-1).fill(0)]:t.length<i?t.concat(new Array(i-t.length).fill(0)):t.slice(),a.forEach(e=>{x(-1!==e,()=>"slice() does not support negative begin indexing.")}),s=null==n?new Array(i).fill(-1):"number"==typeof n?[n,...new Array(i-1).fill(-1)]:n.length<i?n.concat(new Array(i-n.length).fill(-1)):n,s=s.map((t,n)=>t>=0?t:(x(-1===t,()=>`Negative size values should be exactly -1 but got ${t} for the slice() size at index ${n}.`),e.shape[n]-a[n])),[a,s]}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */Fn.registerSaveRouter(mo),Fn.registerLoadRouter(mo);
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const yo=class{static sgd(e){return new oo(e)}static momentum(e,t,n=!1){return new lo(e,t,n)}static rmsprop(e,t=.9,n=0,a=null,i=!1){return new co(e,t,n,a,i)}static adam(e=.001,t=.9,n=.999,a=null){return new so(e,t,n,a)}static adadelta(e=.001,t=.95,n=null){return new ao(e,t,n)}static adamax(e=.002,t=.9,n=.999,a=null,i=0){return new ro(e,t,n,a,i)}static adagrad(e,t=.1){return new io(e,t)}},bo="undefined"!=typeof requestAnimationFrame?requestAnimationFrame:"undefined"!=typeof setImmediate?setImmediate:e=>e();
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function wo(){return new Promise(e=>bo(()=>e()))}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ko(e,t){if(e.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${e.length}, imag: ${t.length}.`);const n=new Float32Array(2*e.length);for(let a=0;a<n.length;a+=2)n[a]=e[a/2],n[a+1]=t[a/2];return n}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function xo(e){try{return e.map(e=>It(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}
/**
     * @license
     * Copyright 2017 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
!function(){for(const e of uo)to(e)}();
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class So extends Error{constructor(e){super(e),Object.setPrototypeOf(this,So.prototype)}}class No extends Error{constructor(e){super(e),Object.setPrototypeOf(this,No.prototype)}}class Io extends Error{constructor(e){super(e),Object.setPrototypeOf(this,Io.prototype)}}class To extends Error{constructor(e){super(e),Object.setPrototypeOf(this,To.prototype)}}class $o extends Error{constructor(e){super(e),Object.setPrototypeOf(this,$o.prototype)}}
/**
     * @license
     * Copyright 2022 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */class Co{constructor(e){this.maxEntries=e||100,this.cache=new Map}get(e){let t;return this.cache.has(e)&&(t=this.cache.get(e),this.cache.delete(e),this.cache.set(e,t)),t}put(e,t){if(this.cache.has(e))this.cache.delete(e);else if(this.cache.size>=this.maxEntries){const e=this.cache.keys().next().value;this.cache.delete(e)}this.cache.set(e,t)}getMaxEntries(){return this.maxEntries}setMaxEntries(e){if(e<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${e}.`);if(this.maxEntries>e)for(let t=0;t<this.maxEntries-e;t++){const e=this.cache.keys().next().value;this.cache.delete(e)}this.maxEntries=e}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function jo(e,t){if(Array.isArray(e)){let n=[];for(let a=0;a<t;a++)n=n.concat(e);return n}{const n=new Array(t);return n.fill(e),n}}function Ao(e,t){if(!e)throw new $o(t)}function Eo(e,t){let n=0;for(const a of e)a===t&&n++;return n}function zo(e){return 1===e.length?e[0]:e}function Fo(e){return Array.isArray(e)?e:[e]}function Do(e){const t=e.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return"_"!==t[0]?t:"private"+t}function Lo(e){return e.length<=1||-1===e.indexOf("_")?e:e.replace(/[_]+(\w|$)/g,(e,t)=>t.toUpperCase())}let Mo={};function Ro(e){if(null==e)return null;const t={};return t.className=e.getClassName(),t.config=e.getConfig(),t}function _o(e){if(null!=e&&"object"==typeof e)if(Array.isArray(e))e.forEach(e=>_o(e));else{const t=Object.keys(e);for(const n of t){const t=e[n];null!=t&&"object"==typeof t&&(Array.isArray(t)||"ndarray"!==t.type||"number"!=typeof t.value?_o(t):e[n]=t.value)}}}function Oo(e,t={},n={},a="object",i=!1){if("string"==typeof e){const i=e;let s;if(i in n)s=n[i];else if(i in Mo)s=Mo[i];else if(s=t[i],null==s)throw new Io(`Unknown ${a}: ${e}. This may be due to one of the following reasons:\n1. The ${a} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.\n2. The custom ${a} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return s}{const s=e;if(null==s.className||null==s.config)throw new Io(`${a}: Improper config format: ${JSON.stringify(s)}.\n'className' and 'config' must set.`);const r=s.className;let o,l;if(r in n?[o,l]=n[r]:r in Mo?[o,l]=Mo.className:r in t&&([o,l]=t[r]),null==o)throw new Io(`Unknown ${a}: ${r}. This may be due to one of the following reasons:\n1. The ${a} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.\n2. The custom ${a} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(null!=l){const e={};for(const t of Object.keys(Mo))e[t]=Mo[t];for(const t of Object.keys(n))e[t]=n[t];s.config.customObjects=e;const t=Object.assign({},Mo);for(const e of Object.keys(n))Mo[e]=n[e];_o(s.config);const a=l(o,s.config,n,i);return Mo=Object.assign({},t),a}{const e=Object.assign({},Mo);for(const e of Object.keys(n))Mo[e]=n[e];const t=new o(s.config);return Mo=Object.assign({},e),t}}}function Po(e,t){return-1*function(e,t){return e<t?-1:e>t?1:0}(e,t)}function Bo(e){if(null==e)return e;const t=[];for(const n of e)-1===t.indexOf(n)&&t.push(n);return t}function Uo(e){if(null==e)throw new Io(`Invalid value in obj: ${JSON.stringify(e)}`);for(const t in e)if(e.hasOwnProperty(t))return!1;return!0}function Wo(e,t,n){if(null!=n&&e.indexOf(n)<0)throw new Io(`${n} is not a valid ${t}.  Valid values are ${e} or null/undefined.`)}function Go(e,t,n=0,a=1/0){return Ao(n>=0),Ao(a>=n),Array.isArray(e)&&e.length>=n&&e.length<=a&&e.every(e=>typeof e===t)}function Vo(e,t){Array.isArray(e)?(x(e.length>0,()=>`${t} is unexpectedly an empty array.`),e.forEach((e,n)=>Vo(e,`element ${n+1} of ${t}`))):x(Number.isInteger(e)&&e>0,()=>`Expected ${t} to be a positive integer, but got ${Ko(e)}.`)}function Ko(e){return null===e?"null":Array.isArray(e)?"["+e.map(e=>Ko(e)).join(",")+"]":"string"==typeof e?`"${e}"`:`${e}`}function qo(e){return"relu"===e?"relu":"linear"===e?"linear":"elu"===e?"elu":null}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */let Ho=0;function Jo(){return Ho++}const Zo={};function Yo(e=""){return e in Zo||(Zo[e]=0),Zo[e]+=1,e+Zo[e].toString()}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */const Xo=["channelsFirst","channelsLast"],Qo=["nearest","bilinear"],el=["valid","same","causal"],tl=["max","avg"],nl=["sum","mul","concat","ave"],al=new Map;function il(e){Wo(Xo,"DataFormat",e)}function sl(e){Wo(el,"PaddingMode",e)}function rl(e){Wo(tl,"PoolMode",e)}const ol=[];function ll(e,t){ol.push(e);try{const e=t();return ol.pop(),e}catch(e){throw ol.pop(),e}}function cl(e){if(!pl(e))throw new Error("Not a valid tensor name: '"+e+"'");return(0===ol.length?"":ol.join("/")+"/")+e}function ul(e){if(!pl(e))throw new Error("Not a valid tensor name: '"+e+"'");al.has(e)||al.set(e,0);const t=al.get(e);if(al.set(e,al.get(e)+1),t>0){const n=`${e}_${t}`;return al.set(n,1),n}return e}const hl=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function pl(e){return!!e.match(hl)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function dl(e){return e===parseInt(e.toString(),10)}function fl(e,t,n){null==t&&(t=0),null==n&&(n=e.length);let a=1;for(let i=t;i<n;++i)a*=e[i];return a}function ml(e){if(0===e.length)return Number.NaN;let t=Number.POSITIVE_INFINITY;for(let n=0;n<e.length;n++){const a=e[n];a<t&&(t=a)}return t}function gl(e){if(0===e.length)return Number.NaN;let t=Number.NEGATIVE_INFINITY;for(let n=0;n<e.length;n++){const a=e[n];a>t&&(t=a)}return t}function vl(e,t){if(t<e)throw new Io(`end (${t}) < begin (${e}) is forbidden.`);const n=[];for(let a=e;a<t;++a)n.push(a);return n}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */let yl;function bl(){return null==yl&&(yl=sn.backend.epsilon()),yl}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function wl(e,t){return pa(e,t)}function kl(e,t=-1){const n=e.shape.slice();return t<0&&(t=n.length+t+1),n.splice(t,0,1),Aa(e,n)}function xl(e,t,n){return kn(()=>{switch(e.rank){case 1:return tr(e,t,n);case 2:return nr(e,[t,0],[n,e.shape[1]]);case 3:return ar(e,[t,0,0],[n,e.shape[1],e.shape[2]]);case 4:return ir(e,[t,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3]]);case 5:return Ma(e,[t,0,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3],e.shape[4]]);case 6:return Ma(e,[t,0,0,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3],e.shape[4],e.shape[5]]);default:throw new Io(`sliceAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}})}function Sl(e,t,n){return kn(()=>{switch(e.rank){case 1:return tr(e,t,n);case 2:return nr(e,[0,t],[e.shape[0],n]);case 3:return ar(e,[0,0,t],[e.shape[0],e.shape[1],n]);case 4:return ir(e,[0,0,0,t],[e.shape[0],e.shape[1],e.shape[2],n]);default:throw new Io(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function Nl(e,t,n,a){return kn(()=>{switch(e.rank){case 1:return tr(e,t,n);case 2:switch(a){case 1:return xl(e,t,n);case 2:return Sl(e,t,n);default:throw new Io(`The axis is not within the rank of the tensor ${a}`)}case 3:switch(a){case 1:return xl(e,t,n);case 2:return ar(e,[0,t,0],[e.shape[0],n,e.shape[2]]);case 3:return Sl(e,t,n);default:throw new Io(`The axis is not within the rank of the tensor ${a}`)}case 4:switch(a){case 1:return xl(e,t,n);case 2:return ir(e,[0,t,0,0],[e.shape[0],n,e.shape[2],e.shape[3]]);case 3:return ir(e,[0,0,t,0],[e.shape[0],e.shape[1],n,e.shape[3]]);case 4:return Sl(e,t,n);default:throw new Io(`The axis is not within the rank of the tensor ${a}`)}default:throw new Io(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function Il(e,t=-1){let n;return t<0&&(n=e[0].rank,t=0!==n?n:0),t===e[0].rank&&(t=-1),Fa(e,t)}function Tl(e,t){switch(e.rank){case 1:return qa([e,t]);case 2:return Ha([e,t],0);case 3:return Ja([e,t],0);case 4:return Za([e,t],0);default:throw new Io(`concatAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}}function $l(e,t){if(Array.isArray(t)||(t=[t]),e.rank!==t.length)throw new Io(`The length of input n (${t.length}) does not match the number of dimensions in input x (${e.rank})`);return Li(e,t)}function Cl(e,t=0,n=1,a,i){return Us(e,t,n,a,i)}function jl(e,t,n,a){if(e.rank<2||t.rank<2)throw new To(`dot requires both inputs to be rank >= 2 but got x shape = ${e.shape} and y shape = ${t.shape}`);if(t.rank>=3){if(e.shape.slice(-1)[0]!==t.shape.slice(-2)[0])throw new To(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${e.shape} and  y shape = ${t.shape}`)}if(2===e.rank&&2===t.rank){return Ir({a:e,b:t,transposeA:!1,transposeB:!1,bias:a?zl(e.rank,a,"channelsLast"):null,activation:n})}{const i=e.shape.slice(),s=i.pop();e=Aa(e,[-1,s]);const r=t.shape.slice(),o=r.pop(),l=r.pop(),c=[...r,o],u=Array.from({length:t.rank},(e,n)=>0===n?t.rank-2:n<=t.rank-2?n-1:n);t=Aa(mr(t,u),[l,-1]);const h=[...i,...c];return Aa(Ir({a:e,b:t,transposeA:!1,transposeB:!1,bias:a?zl(e.rank,a,"channelsLast"):null,activation:n}),h)}}function Al(e,t,n){return kn(()=>(t=Array.isArray(t)?ur(t,"int32"):pa(t,"int32"),_i(e,t,n)))}function El(e){return va(e,e)}function zl(e,t,n){const a=t.shape;if(1!==t.rank&&t.rank!==e)throw new Io(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${e}`);if(5===e){if("channelsFirst"===n)return 1===a.length?Aa(t,[1,a[0],1,1,1]):Aa(t,[1,a[3],a[0],a[1],a[2]]);if("channelsLast"===n)return 1===a.length?Aa(t,[1,1,1,1,a[0]]):Aa(t,[1].concat(a))}else if(4===e){if("channelsFirst"===n)return 1===a.length?Aa(t,[1,a[0],1,1]):Aa(t,[1,a[2],a[0],a[1]]);if("channelsLast"===n)return 1===a.length?Aa(t,[1,1,1,a[0]]):Aa(t,[1].concat(a))}else if(3===e){if("channelsFirst"===n)return 1===a.length?Aa(t,[1,a[0],1]):Aa(t,[1,a[1],a[0]]);if("channelsLast"===n)return 1===a.length?Aa(t,[1,1,a[0]]):Aa(t,[1].concat(a))}else if(e<3)return t;throw new Io(`Unsupported input rank by biasAdd: ${t.rank}`)}function Fl(e,t,n){return kn(()=>(null==n&&(n="channelsLast"),il(n),fa(e,zl(e.rank,t,n))))}function Dl(e,t,n,a){return kn(()=>gr(e,t,n,a))}function Ll(e,t,n=!1){return n?e():t()}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */const Ml=["fanIn","fanOut","fanAvg"],Rl=["normal","uniform","truncatedNormal"];class _l extends Qr{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}}class Ol extends _l{apply(e,t){return ss(e,t)}}Ol.className="Zeros",to(Ol);class Pl extends _l{apply(e,t){return rs(e,t)}}Pl.className="Ones",to(Pl);class Bl extends _l{constructor(e){if(super(),"object"!=typeof e)throw new Io(`Expected argument of type ConstantConfig but got ${e}`);if(void 0===e.value)throw new Io(`config must have value set but got ${e}`);this.value=e.value}apply(e,t){return kn(()=>va($i(this.value),rs(e,t)))}getConfig(){return{value:this.value}}}Bl.className="Constant",to(Bl);class Ul extends _l{constructor(e){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=e.minval||this.DEFAULT_MINVAL,this.maxval=e.maxval||this.DEFAULT_MAXVAL,this.seed=e.seed}apply(e,t){return Ws(e,this.minval,this.maxval,t,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}}Ul.className="RandomUniform",to(Ul);class Wl extends _l{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if("float32"!==(t=t||"float32")&&"int32"!==t)throw new To(`randomNormal does not support dType ${t}.`);return Cl(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}Wl.className="RandomNormal",to(Wl);class Gl extends _l{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if("float32"!==(t=t||"float32")&&"int32"!==t)throw new To(`truncatedNormal does not support dType ${t}.`);return pr(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}Gl.className="TruncatedNormal",to(Gl);class Vl extends _l{constructor(e){super(),this.gain=null!=e.gain?e.gain:1}apply(e,t){return kn(()=>{if(2!==e.length||e[0]!==e[1])throw new Io("Identity matrix initializer can only be used for 2D square matrices.");return va(this.gain,Mi(e[0]))})}getConfig(){return{gain:this.gain}}}Vl.className="Identity",to(Vl);class Kl extends _l{constructor(e){if(super(),e.scale<0)throw new Io(`scale must be a positive float. Got: ${e.scale}`);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
var t;this.scale=null==e.scale?1:e.scale,this.mode=null==e.mode?"fanIn":e.mode,t=this.mode,Wo(Ml,"FanMode",t),this.distribution=null==e.distribution?"normal":e.distribution,function(e){Wo(Rl,"Distribution",e)}(this.distribution),this.seed=e.seed}apply(e,t){const n=function(e,t="channelsLast"){let n,a;if(il(t),2===e.length)n=e[0],a=e[1];else if(-1!==[3,4,5].indexOf(e.length)){if("channelsFirst"===t){const t=fl(e,2);n=e[1]*t,a=e[0]*t}else if("channelsLast"===t){const t=fl(e,0,e.length-2);n=e[e.length-2]*t,a=e[e.length-1]*t}}else{const t=fl(e);n=Math.sqrt(t),a=Math.sqrt(t)}return[n,a]}(e),a=n[0],i=n[1];let s=this.scale;if("fanIn"===this.mode?s/=Math.max(1,a):"fanOut"===this.mode?s/=Math.max(1,i):s/=Math.max(1,(a+i)/2),"normal"===this.distribution){const n=Math.sqrt(s);if("float32"!==(t=t||"float32")&&"int32"!==t)throw new To(`${this.getClassName()} does not support dType ${t}.`);return pr(e,0,n,t,this.seed)}{const n=Math.sqrt(3*s);return Ws(e,-n,n,t,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}}Kl.className="VarianceScaling",to(Kl);class ql extends Kl{constructor(e){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}ql.className="GlorotUniform",to(ql);class Hl extends Kl{constructor(e){super({scale:1,mode:"fanAvg",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}Hl.className="GlorotNormal",to(Hl);class Jl extends Kl{constructor(e){super({scale:2,mode:"fanIn",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}Jl.className="HeNormal",to(Jl);class Zl extends Kl{constructor(e){super({scale:2,mode:"fanIn",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}Zl.className="HeUniform",to(Zl);class Yl extends Kl{constructor(e){super({scale:1,mode:"fanIn",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}Yl.className="LeCunNormal",to(Yl);class Xl extends Kl{constructor(e){super({scale:1,mode:"fanIn",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return Kl.className}}Xl.className="LeCunUniform",to(Xl);class Ql extends _l{constructor(e){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=null==e.gain?this.DEFAULT_GAIN:e.gain,this.seed=e.seed}apply(e,t){return kn(()=>{if(e.length<2)throw new To("Shape must be at least 2D.");if("int32"!==t&&"float32"!==t&&void 0!==t)throw new TypeError(`Unsupported data type ${t}.`);const n=N(e.slice(0,-1)),a=e[e.length-1],i=n*a;i>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${i}) elements: Slowness may result.`);const s=Cl([Math.max(a,n),Math.min(a,n)],0,1,t,this.seed),r=Zr.qr(s,!1);let o=r[0];const l=r[1].flatten().stridedSlice([0],[Math.min(a,n)*Math.min(a,n)],[Math.min(a,n)+1]);return o=va(o,l.sign()),n<a&&(o=o.transpose()),va($i(this.gain),o.reshape(e))})}getConfig(){return{gain:this.gain,seed:this.seed}}}Ql.className="Orthogonal",to(Ql);const ec={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function tc(e,t={}){return Oo(e,eo.getMap().classNameMap,t,"initializer")}function nc(e){return Ro(e)}function ac(e){if("string"==typeof e){const t=e in ec?ec[e]:e;if("GlorotNormal"===t)return new Hl;if("GlorotUniform"===t)return new ql;if("HeNormal"===t)return new Jl;if("HeUniform"===t)return new Zl;if("LeCunNormal"===t)return new Yl;if("LeCunUniform"===t)return new Xl;{const e={};return e.className=t,e.config={},tc(e)}}return e instanceof _l?e:tc(e)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function ic(e){return Array.isArray(e)&&Array.isArray(e[0])}function sc(e){return 0===e.length?[]:Array.isArray(e[0])?e:[e]}function rc(e){let t;if(Array.isArray(e)){if(1!==e.length)throw new Io(`Expected Tensor length to be 1; got ${e.length}`);t=e[0]}else t=e;return t}function oc(e){if(Array.isArray(e)&&Array.isArray(e[0])){if(1===e.length)return e[0];throw new Io(`Expected exactly 1 Shape; got ${e.length}`)}return e}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function lc(e){let t=0;for(const n of e)0===n.shape.length?t+=1:t+=n.shape.reduce((e,t)=>e*t);return t}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */const cc="Variable";class uc{constructor(e,t="float32",n=cc,a=!0,i=null){this.dtype=null==t?"float32":t,this.shape=e.shape,this.id=Jo(),n=null==n?cc:n,this.originalName=cl(n),this.name=ul(this.originalName),this.trainable_=a,this.constraint=i,this.val=function(e,t=!0,n,a){return sn.makeVariable(e,t,n,a)}
/**
     * @license
     * Copyright 2018 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(e,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(e){return this.assertNotDisposed(),function(e,t){if(e.shape.toString()!==t.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(e.shape)+" vs. "+JSON.stringify(t.shape))}(this.val,e),this.val.id!==e.id&&(this.val.assign(e),null!=this.constraint&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(e){this.trainable_=e,this.val.trainable=e}}function hc(e){return e.map(e=>e.read())}function pc(e){e.forEach(e=>{e[0].write(e[1])})}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */class dc{constructor(e){this.dtype=e.dtype,this.shape=e.shape,null!=e.shape?this.ndim=e.shape.length:this.ndim=e.ndim,this.maxNDim=e.maxNDim,this.minNDim=e.minNDim,this.axes=e.axes||{}}}class fc{constructor(e,t,n,a,i,s,r){this.dtype=e,this.shape=t,this.sourceLayer=n,this.inputs=a,this.callArgs=i,this.outputTensorIndex=r,this.id=Jo(),null!=s&&(this.originalName=cl(s),this.name=ul(this.originalName)),this.rank=t.length}}let mc=0;class gc{constructor(e,t){this.callArgs=t,this.id=mc++,this.outboundLayer=e.outboundLayer,this.inboundLayers=e.inboundLayers,this.nodeIndices=e.nodeIndices,this.tensorIndices=e.tensorIndices,this.inputTensors=e.inputTensors,this.outputTensors=e.outputTensors,this.inputMasks=e.inputMasks,this.outputMasks=e.outputMasks,this.inputShapes=e.inputShapes,this.outputShapes=e.outputShapes;for(const t of e.inboundLayers)null!=t&&t.outboundNodes.push(this);e.outboundLayer.inboundNodes.push(this)}getConfig(){const e=[];for(const t of this.inboundLayers)null!=t?e.push(t.name):e.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:e,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}}let vc=0;class yc extends Qr{constructor(e={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=vc++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let t=e.name;if(!t){const e=this.getClassName();t=Do(e)+"_"+Yo(e)}if(this.name=t,this.trainable_=null==e.trainable||e.trainable,null!=e.inputShape||null!=e.batchInputShape){let t;if(null!=e.batchInputShape)t=e.batchInputShape;else if(null!=e.inputShape){let n=null;null!=e.batchSize&&(n=e.batchSize),t=[n].concat(e.inputShape)}this.batchInputShape=t;let n=e.dtype;null==n&&(n=e.inputDType),null==n&&(n="float32"),this.dtype=n}null!=e.weights?this.initialWeights=e.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(e,t){return e.name+"_ib-"+t.toString()}getNodeAtIndex(e,t){if(0===this.inboundNodes.length)throw new No(`The layer has never been called and thus has no defined ${t}.`);if(this.inboundNodes.length<=e)throw new Io(`Asked to get ${t} at node ${e}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[e]}getInputAt(e){return zo(this.getNodeAtIndex(e,"input").inputTensors)}getOutputAt(e){return zo(this.getNodeAtIndex(e,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new So(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(0===this.inboundNodes.length)throw new So(`Layer ${this.name} is not connected, no input to return.`);return zo(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(0===this.inboundNodes.length)throw new So(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new So(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return zo(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(e=>e())}get updates(){return this._updates}get built(){return this._built}set built(e){this._built=e}get trainable(){return this.trainable_}set trainable(e){this._trainableWeights.forEach(t=>t.trainable=e),this.trainable_=e}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(e=>e.trainable):[]}set trainableWeights(e){this._trainableWeights=e}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(e=>!e.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(e){this._nonTrainableWeights=e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(e){const t=Fo(e);if(null==this.inputSpec||0===this.inputSpec.length)return;const n=Fo(this.inputSpec);if(t.length!==n.length)throw new Io(`Layer ${this.name} expects ${n.length} inputs, but it received ${t.length} input tensors. Input received: ${e}`);for(let e=0;e<t.length;e++){const a=t[e],i=n[e];if(null==i)continue;const s=a.rank;if(null!=i.ndim&&s!==i.ndim)throw new Io(`Input ${e} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${s}`);if(null!=i.maxNDim&&s>i.maxNDim)throw new Io(`Input ${e} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${s}`);if(null!=i.minNDim&&s<i.minNDim)throw new Io(`Input ${e} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${s}.`);if(null!=i.dtype&&a.dtype!==i.dtype)throw new Io(`Input ${e} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${a.dtype}.`);if(i.axes){const t=a.shape;for(const n in i.axes){const a=Number(n),s=i.axes[n],r=a>=0?t[a]:t[t.length+a];if(null!=s&&-1===[s,null].indexOf(r))throw new Io(`Input ${e} is incompatible with layer ${this.name}: expected axis ${a} of input shape to have value ${s} but got shape ${t}.`)}}if(null!=i.shape)for(let t=0;t<i.shape.length;++t){const n=i.shape[t],s=a.shape[t];if(null!=n&&null!=s&&n!==s)throw new Io(`Input ${e} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${a.shape}.`)}}}call(e,t){return e}invokeCallHook(e,t){null!=this._callHook&&this._callHook(e,t)}setCallHook(e){this._callHook=e}clearCallHook(){this._callHook=null}apply(e,t){t=t||{},this.assertNotDisposed();const n=Fo(e),a=function(e){let t=!0;for(const n of Fo(e))if(!(n instanceof fc)){t=!1;break}return t}(e),i=function(e){let t=!0;for(const n of Fo(e))if(n instanceof fc){t=!1;break}return t}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */(e);if(a===i)throw new Io("Arguments to apply() must be all SymbolicTensors or all Tensors");return ll(this.name,()=>{if(!this.built){this.assertInputCompatibility(e);const t=[];for(const n of Fo(e))t.push(n.shape);this.build(zo(t)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),null===this._refCount&&i&&(this._refCount=1)}if(this.assertInputCompatibility(e),i){let a=this.call(e,t);this.supportsMasking&&this.setMaskMetadata(e,a);const i=Fo(a),s=[];for(let e of i)-1!==n.indexOf(e)&&(e=e.clone()),s.push(e);if(a=zo(s),null!=this.activityRegularizer)throw new To("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return a}{const n=function(e){e=Fo(e);const t=[];for(const n of e)t.push(n.shape);return zo(t)}(e),a=this.computeOutputShape(n);let i;const s="float32";if(this.warnOnIncompatibleInputShape(Array.isArray(e)?n[0]:n),i=null!=a&&a.length>0&&Array.isArray(a[0])?a.map((n,a)=>new fc(s,n,this,Fo(e),t,this.name,a)):new fc(s,a,this,Fo(e),t,this.name),this.addInboundNode(e,i,null,null,n,a,t),this._refCount++,null!=this.activityRegularizer)throw new To("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return i}})}warnOnIncompatibleInputShape(e){if(null!=this.batchInputShape)if(e.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(e)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let t=!1;this.batchInputShape.forEach((n,a)=>{null!=n&&null!=e[a]&&e[a]!==n&&(t=!0)}),t&&console.warn(`The shape of the input tensor (${JSON.stringify(e)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(null==this.inboundNodes||0===this.inboundNodes.length)throw new So(`The layer ${this.name} has never been called and thus has no defined output shape.`);const e=[];for(const t of this.inboundNodes){const n=JSON.stringify(t.outputShapes);-1===e.indexOf(n)&&e.push(n)}if(1===e.length){const e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&1===e.length?e[0]:e}throw new So(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new No(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return lc(this.weights)}build(e){this.built=!0}getWeights(e=!1){return hc(e?this.trainableWeights:this.weights)}setWeights(e){kn(()=>{const t=this.weights;if(t.length!==e.length)throw new Io(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${e.length}, but the layer was expecting ${t.length} weights. Provided weights: ${e}...`);if(0===t.length)return;const n=[],a=hc(t);for(let i=0;i<a.length;++i){const s=a[i],r=t[i],o=e[i];if(!I(s.shape,o.shape))throw new Io(`Layer weight shape ${s.shape} not compatible with provided weight shape ${o.shape}`);n.push([r,o])}pc(n)})}addWeight(e,t,n,a,i,s,r,o){if(-1!==this._addedWeightNames.indexOf(e))throw new Io(`Duplicate weight name ${e} for layer ${this.name}`);this._addedWeightNames.push(e),null==n&&(n="float32"),this.fastWeightInitDuringBuild&&(a=null!=o?o():ac("zeros"));const l=a.apply(t,n),c=new uc(l,n,e,s,r);return l.dispose(),null!=i&&this.addLoss(()=>i.apply(c.read())),null==s&&(s=!0),s?this._trainableWeights.push(c):this._nonTrainableWeights.push(c),c}setFastWeightInitDuringBuild(e){this.fastWeightInitDuringBuild=e}addLoss(e){null==e||Array.isArray(e)&&0===e.length||(e=Fo(e),void 0!==this._losses&&null!==this._losses&&this.losses.push(...e))}computeOutputShape(e){return e}computeMask(e,t){if(!this.supportsMasking){if(null!=t){if(!Array.isArray(t))throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);t.forEach(e=>{if(null!=e)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)})}return null}return t}setMaskMetadata(e,t,n){if(!this.supportsMasking)return;const a=this.computeMask(e,n),i=Fo(t),s=Fo(a);if(i.length!==s.length)throw new Error(`${this.name} outputs ${i.length} tensors but ${i.length} masks for those tensors`);for(let e=0;e<i.length;e++)i[e].kerasMask=s[e]}addInboundNode(e,t,n,a,i,s,r=null){const o=Fo(e);t=Fo(t),n=Fo(n),a=Fo(a),i=sc(i),s=sc(s);const l=[],c=[],u=[];for(const e of o)l.push(e.sourceLayer),c.push(e.nodeIndex),u.push(e.tensorIndex);new gc({outboundLayer:this,inboundLayers:l,nodeIndices:c,tensorIndices:u,inputTensors:o,outputTensors:t,inputMasks:n,outputMasks:a,inputShapes:i,outputShapes:s},r);for(let e=0;e<t.length;e++)t[e].sourceLayer=this,t[e].nodeIndex=this.inboundNodes.length-1,t[e].tensorIndex=e}getConfig(){const e={name:this.name,trainable:this.trainable};return null!=this.batchInputShape&&(e.batchInputShape=this.batchInputShape),null!=this.dtype&&(e.dtype=this.dtype),e}disposeWeights(){return this.weights.forEach(e=>e.dispose()),this.weights.length}assertNotDisposed(){if(0===this._refCount)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(null===this._refCount)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let e=0;return 0===--this._refCount&&(e=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:e}}}function bc(e,t,n){if((null==t||null!=n&&n>0)&&(t=e.sourceLayer,n=e.nodeIndex),0===t.inboundNodes.length)return[e];{const e=t.inboundNodes[n];if(0===e.inboundLayers.length)return e.inputTensors;{const t=[];for(let n=0;n<e.inboundLayers.length;n++){const a=bc(e.inputTensors[n],e.inboundLayers[n],e.nodeIndices[n]);for(const e of a)-1===t.indexOf(e)&&t.push(e)}return t}}}class wc extends yc{constructor(e){if(super({dtype:e.dtype,name:null!=e.name?e.name:Yo("input").toString()}),null==e.batchSize&&(e.batchSize=null),null==e.sparse&&(e.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=e.sparse,null!=e.inputShape&&null!=e.batchInputShape)throw new Io("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let t=e.batchInputShape;if(null==t){if(null==e.inputShape)throw new Io("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");t=[e.batchSize].concat(e.inputShape)}else if(null!=e.batchSize)throw new Io("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");const n=e.dtype||"float32";this.batchInputShape=t,this.dtype=n,this.inputSpec=[{shape:t}];const a=new fc(this.dtype,this.batchInputShape,this,[],{},this.name);a.nodeIndex=0,a.tensorIndex=0,new gc({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[a],outputTensors:[a],inputMasks:[null],outputMasks:[null],inputShapes:[t],outputShapes:[t]})}apply(e,t){throw new Io(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}}wc.className="InputLayer",to(wc);class kc{constructor(e){if(this.id2Value={},this.id2Mask={},this.name2Id={},e instanceof kc)for(const t in e.id2Value)this.id2Value[t]=e.id2Value[t],t in e.id2Mask&&(this.id2Mask[t]=e.id2Mask[t]);else{if(null==e)return;for(const t of e)this.add(t.key,t.value)}}add(e,t,n){if(null!=this.id2Value[e.id])throw new Io(`Duplicate key: name=${e.name}, id=${e.id}`);return this.id2Value[e.id]=
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function(e,t){if(null==e.dtype||e.dtype===t.dtype)return t;try{return pa(t,e.dtype)}catch(n){throw new Io(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${e.name}' (${e.dtype}).`)}}(e,t),this.name2Id[e.name]=e.id,null!=n&&(this.id2Mask[e.id]=n),this}addFeed(e){this.add(e.key,e.value)}hasKey(e){return null!=this.id2Value[e.id]}names(){return Object.keys(this.name2Id)}getValue(e){if(e instanceof fc){if(null==this.id2Value[e.id])throw new Io(`Nonexistent key: ${e.name}`);return this.id2Value[e.id]}{const t=this.name2Id[e];if(null==t)throw new Io(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Value[t]}}getMask(e){if(e instanceof fc){if(null==this.id2Value[e.id])throw new Io(`Nonexistent key: ${e.name}`);return this.id2Mask[e.id]}{const t=this.name2Id[e];if(null==t)throw new Io(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Mask[t]}}disposeMasks(){null!=this.id2Mask&&xn(this.id2Mask)}}const xc=new Co,Sc=new Co;function Nc(e,t,n,a){const i=null!=n&&n.training,s=Array.isArray(e),r=s?e:[e],o=r.map(e=>e.name),l=[],c=t.names();for(const e of o)-1!==c.indexOf(e)?l.push(t.getValue(e)):l.push(null);const u=o.join(",")+"|"+t.names().sort().join(",");let h,p=xc.get(u);if(null==p){const e=function(e,t){x(null!=e&&e.length>0,()=>"Expected at least one fetch, got none");let n=[],a={};if(1===e.length){const i=Tc(e[0],t);n=i.sorted,a=i.recipientMap}else{const i=new Set;for(const s of e){const{sorted:e,recipientMap:r}=Tc(s,t);for(const t of e)i.has(t.name)||(n.push(t),i.add(t.name));for(const e in r)null==a[e]&&(a[e]=new Set),r[e].forEach(t=>a[e].add(t))}}return{sorted:n,recipientCounts:Ic(a)}}(r,t);p=e.sorted,h=e.recipientCounts,xc.put(u,p),Sc.put(u,h)}h={},i||Object.assign(h,Sc.get(u));const d=new kc(t);for(let e=0;e<p.length;++e){const a=p[e],s=a.sourceLayer;if(s instanceof wc)continue;const r=[],c=[],u=[];let f=!1;for(const e of a.inputs){const n=d.getValue(e),a=d.getMask(e);r.push(n),c.push(a),null!=a&&(f=!0),i||(h[e.name]--,0!==h[e.name]||t.hasKey(e)||-1!==o.indexOf(e.name)||n.isDisposed||!0===e.sourceLayer.stateful||u.push(n))}f&&((n=n||{}).mask=c[0]);const m=Fo(s.apply(r,n));let g=null;s.supportsMasking&&(g=s.computeMask(r,c));const v=$c(a),y=Array.isArray(v)?v:[v];for(let e=0;e<y.length;++e){d.hasKey(y[e])||d.add(y[e],m[e],Array.isArray(g)?g[0]:g);const t=o.indexOf(y[e].name);-1!==t&&(l[t]=m[e])}i||xn(u)}return d.disposeMasks(),s?l:l[0]}function Ic(e){const t={};for(const n in e)t[n]=e[n].size;return t}function Tc(e,t){const n=new Set,a=[],i={};for(const e of t.names())n.add(e);const s=[],r=[];for(s.push(e);s.length>0;){const e=s[s.length-1];if(n.has(e.name)){s.pop();continue}const t=r[r.length-1]===s.length-1;if(0===e.inputs.length||t)s.pop(),a.push(e),n.add(e.name),t&&r.pop();else{r.push(s.length-1);for(const t of e.inputs)null==i[t.name]&&(i[t.name]=new Set),i[t.name].add(e.name),n.has(t.name)||s.push(t)}}return{sorted:a,recipientMap:i}}function $c(e){let t;if(1===e.sourceLayer.inboundNodes.length)t=e.sourceLayer.output;else{let n=null;for(let t=0;t<e.sourceLayer.inboundNodes.length;++t)for(const a of e.sourceLayer.inboundNodes[t].outputTensors)if(a.id===e.id){n=t;break}t=e.sourceLayer.getOutputAt(n)}return t}
/**
     * @license
     * Copyright 2022 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */H().registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,function(e){null!=xc&&xc.setMaxEntries(e),null!=Sc&&Sc.setMaxEntries(e)});
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const Cc={kernelName:"Abs",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,cr(pa(n,"float32"),-1))}}},jc={kernelName:"Acos",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>{const t=ji(pa(n,"float32")),a=Ci(Zi($i(1),t));return Hi(ga(e,a))}}}},Ac={kernelName:"Acosh",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>{const t=Ci(Zi(ji(pa(n,"float32")),1));return ga(e,t)}}}},Ec={kernelName:Q,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{let t=e;const a=hi(n.shape,i);return a.length>0&&(t=Ai(t,a)),Aa(t,n.shape)},b:()=>{let t=e;const n=hi(a.shape,i);return n.length>0&&(t=Ai(t,n)),Aa(t,a.shape)}}}},zc={kernelName:"AddN",saveAllInputs:!0,gradFunc:(e,t)=>{const n={};return t.forEach((t,a)=>{n[a]=()=>e.clone()}),n}},Fc={kernelName:ee,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>mi(n)}}},Dc={kernelName:"ArgMin",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>mi(n)}}},Lc={kernelName:"Asin",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,Ci(Zi($i(1),ji(pa(n,"float32")))))}}},Mc={kernelName:"Asinh",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>{const t=Ci(fa($i(1),ji(pa(n,"float32"))));return ga(e,t)}}}},Rc={kernelName:"Atan2",inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{const t=fa(ji(n),ji(a));let s=va(e,ga(a,t));const r=hi(n.shape,i);return r.length>0&&(s=Ai(s,r)),Aa(s,n.shape)},b:()=>{const t=fa(ji(n),ji(a));let s=Hi(va(e,ga(n,t)));const r=hi(a.shape,i);return r.length>0&&(s=Ai(s,r)),Aa(s,a.shape)}}}},_c={kernelName:"Atan",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,fa(ji(pa(n,"float32")),1))}}},Oc={kernelName:"Atanh",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,Zi($i(1),ji(pa(n,"float32"))))}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Pc=dn({avgPool3dGrad_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i,s){const r=hn(e,"dy","avgPool3dGrad"),o=hn(t,"input","avgPool3dGrad");let l=r,c=o,u=!1;4===o.rank&&(u=!0,l=Aa(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]]),c=Aa(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),x(5===l.rank,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),x(5===c.rank,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${c.rank}.`),ja("avgPool3dGrad",i,s);const h={dy:l,input:c},p={filterSize:n,strides:a,pad:i,dimRoundingMode:s},d=sn.runKernel("AvgPool3DGrad",h,p);return u?Aa(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}}),Bc={kernelName:ne,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{filterSize:i,strides:s,pad:r,dimRoundingMode:o}=n;return{x:()=>Pc(e,a,i,s,r,o)}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Uc=dn({avgPoolGrad_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i){const s=hn(e,"dy","avgPoolGrad"),r=hn(t,"input","avgPoolGrad");x(r.rank===s.rank,()=>`Rank of input (${r.rank}) does not match rank of dy (${s.rank})`);let o=r,l=s,c=!1;3===r.rank&&(c=!0,o=Aa(r,[1,r.shape[0],r.shape[1],r.shape[2]]),l=Aa(s,[1,s.shape[0],s.shape[1],s.shape[2]])),x(4===l.rank,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),x(4===o.rank,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${o.rank}.`);const u={dy:l,input:o},h={filterSize:n,strides:a,pad:i},p=sn.runKernel("AvgPoolGrad",u,h);return c?Aa(p,[p.shape[1],p.shape[2],p.shape[3]]):p}}),Wc={kernelName:te,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{filterSize:i,strides:s,pad:r}=n;return{x:()=>Uc(e,a,i,s,r)}}},Gc={kernelName:ae,inputsToSave:["a","b"],gradFunc:(e,t,n)=>{const[a,i]=t,{transposeA:s,transposeB:r}=n;return s||r?!s&&r?{a:()=>Da(e,i,!1,!1),b:()=>Da(e,a,!0,!1)}:s&&!r?{a:()=>Da(i,e,!1,!0),b:()=>Da(a,e,!1,!1)}:{a:()=>Da(i,e,!0,!0),b:()=>Da(e,a,!0,!0)}:{a:()=>Da(e,i,!1,!0),b:()=>Da(a,e,!0,!1)}}},Vc={kernelName:ie,gradFunc:(e,t,n)=>{const{blockShape:a,crops:i}=n;return{x:()=>ds(e,a,i)}}},Kc={kernelName:"BroadcastTo",gradFunc:(e,t,n)=>{const a=n,i=a.inputShape,s=a.shape,r=Array.from(s);for(let e=i.length-1;e>=0;e--)if(i[e]===s[e])r[e]=1;else if(1!==i[e])throw new Error(`broadcastTo(): [${i}] cannot be broadcast to [${s}].`);const o=[];for(let e=0;e<r.length;e++)r[e]>1&&o.push(e);return{x:()=>Ai(e,o,!0)}}},qc={kernelName:se,gradFunc:e=>({x:()=>e.clone()})},Hc={kernelName:"Ceil",gradFunc:e=>({x:()=>mi(e)})},Jc={kernelName:re,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{clipValueMin:i,clipValueMax:s}=n;return{x:()=>fi(Qi(Pi(a,i),Gi(a,s)),e,mi(e))}}},Zc={kernelName:oe,inputsToSave:["x"],gradFunc:Cc.gradFunc},Yc={kernelName:le,saveAllInputs:!0,gradFunc:(e,t,n)=>{const a=t.map(e=>e.shape),{axis:i}=n,s=C(i,t[0].shape)[0],r=a.map(e=>e[s]);return rr(e,r,s).map(e=>()=>e)}},Xc={kernelName:ce,inputsToSave:["x","filter"],gradFunc:(e,t,n)=>{const[a,i]=t,{dilations:s,strides:r,pad:o,dataFormat:l}=n;return x(Ta(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>Qa(a.shape,e,i,r,o,l),filter:()=>vr(a,e,i.shape,r,o,l)}}},Qc={kernelName:ue,inputsToSave:["dy","filter"],gradFunc:(e,t,n)=>{const[a,i]=t,{strides:s,pad:r,dataFormat:o,dimRoundingMode:l}=n;return{dy:()=>Ya(e,i,s,r,o,1,l),filter:()=>vr(e,a,i.shape,s,r,o,l)}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const eu=dn({conv3DBackpropFilter_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i){let s=e;4===e.rank&&(s=Aa(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]));let r=t;4===r.rank&&(r=Aa(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),x(5===s.rank,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),x(5===r.rank,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${r.shape}.`),x(5===n.length,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${n}.`),x(s.shape[4]===n[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${n[3]}.`),x(r.shape[4]===n[4],()=>`Error in conv3dDerFilter: depth of dy (${r.shape[4]}) must match output depth for filter (${n[4]}).`);const o={x:s,dy:r},l={strides:a,pad:i,filterShape:n};return sn.runKernel("Conv3DBackpropFilterV2",o,l)}}),tu={kernelName:he,inputsToSave:["x","filter"],gradFunc:(e,t,n)=>{const{dilations:a,strides:i,pad:s}=n;x(Ta(a),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${a}'`);const[r,o]=t;return{x:()=>ni(r.shape,e,o,i,s),filter:()=>eu(r,e,o.shape,i,s)}}},nu={kernelName:"Cos",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(Hi(Qs(pa(n,"float32"))),e)}}},au={kernelName:pe,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(er(pa(n,"float32")),e)}}},iu={kernelName:de,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{axis:i,exclusive:s,reverse:r}=n;return{x:()=>{const t=xi([i],a.rank);let n=oi(e,i,s,!r);return null!=t&&(n=mr(n,t)),n}}}},su={kernelName:fe,inputsToSave:["x","filter"],gradFunc:(e,t,n)=>{const{dilations:a,strides:i,pad:s,dimRoundingMode:r}=n,o=null==a?[1,1]:a;x(Ta(o),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${o}'`);const[l,c]=t;return x(4===l.rank,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),x(4===c.rank,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${c.rank}.`),x(l.shape[3]===c.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${c.shape[2]}.`),x($a(i,o),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${i} and dilations '${o}'.`),ja("depthwiseConv2d",s,r),{x:()=>Nr(l.shape,e,c,i,s,o,r),filter:()=>Sr(l,e,c.shape,i,s,o,r)}}},ru={kernelName:"Dilation2D",inputsToSave:["x","filter"],gradFunc:(e,t,n)=>{const[a,i]=t,s={x:a,filter:i,dy:e},r={x:a,filter:i,dy:e};return{x:()=>sn.runKernel("Dilation2DBackpropInput",s,n),filter:()=>sn.runKernel("Dilation2DBackpropFilter",r,n)}}},ou={kernelName:ge,outputsToSave:[!0],gradFunc:(e,t)=>{const[n]=t,a={dy:e,y:n};return{x:()=>sn.runKernel("EluGrad",a)}}},lu={kernelName:"Erf",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t,a=va(Fi(Hi(ji(n))),2/Math.sqrt(Math.PI));return{x:()=>va(e,a)}}},cu={kernelName:"Exp",outputsToSave:[!0],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,n)}}},uu={kernelName:ve,inputsToSave:["input"],gradFunc:(e,t)=>{const[n]=t;return{input:()=>Aa(e,n.shape)}}},hu={kernelName:"Expm1",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,Fi(n))}}},pu={kernelName:ye,gradFunc:e=>({x:()=>mi(e)})},du={kernelName:be,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{const t=ga(e,pa(a,"float32")),s=hi(n.shape,i);return s.length>0?Aa(Ai(t,s),n.shape):t},b:()=>{let t=va(e,pa(n,"float32"));const s=hi(a.shape,i);s.length>0&&(t=Aa(Ai(t,s),a.shape));const r=ji(a);return Hi(ga(t,pa(r,"float32")))}}}},fu={kernelName:we,inputsToSave:["x","mean","variance","scale"],gradFunc:(e,t,n)=>{const{varianceEpsilon:a}=n,[i,s,r,o]=t,l=null==o?$i(1):o,c=hi(s.shape,i.shape),u=[];if(1===s.rank){for(let e=0;e<i.shape.length-1;++e)u.push(i.shape[e]);u.push(1)}const h=Zi(i,s),p=va(e,l),d=Zs(fa(r,$i(a))),f=va(va(va(d,d),d),$i(-.5));return{x:()=>1===s.rank?Aa(va(va(e,Li(Aa(d,[1,1,1,s.shape[0]]),u)),l),i.shape):Aa(va(va(e,d),l),i.shape),mean:()=>{let e=va(va(d,$i(-1)),p);return 1===s.rank&&(e=Ai(e,c)),Aa(e,s.shape)},variance:()=>{let e=va(va(f,h),p);return 1===s.rank&&(e=Ai(e,c)),Aa(e,s.shape)},scale:()=>{const t=va(h,d);let n=va(e,t);return 1===s.rank&&(n=Ai(n,c)),Aa(n,s.shape)},offset:()=>{let t=e;return 1===s.rank&&(t=Ai(t,c)),Aa(t,s.shape)}}}},mu={kernelName:ke,inputsToSave:["x","indices"],gradFunc:(e,t,n)=>{const[a,i]=t,{axis:s,batchDims:r}=n,o=C(s,a.shape)[0],l=(e,t,n)=>()=>{const a=e.shape,i=t.size,r=a.slice(0,o),l=r.length,c=a.slice(s,a.length).slice(1),u=c.length,h=gu(0,l),p=gu(l+1,l+1+u),d=vu([r,[i],c]),f=Aa(n,d),m=Aa(t,[i]),g=vu([[l],h,p]),v=mr(f,g);let y=dr(v,m,e.shape[o]);const b=Si(g);return y=mr(y,b),y};if(1===r){const t=a.shape[0],n=a.split(t,0);return{x:()=>{const t=lr(n.map((t,n)=>l(t,i.slice(n,1),e.slice(n,1))()));return t.reshape(a.shape)},indices:()=>i}}return{x:l(a,i,e),indices:()=>i}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function gu(e,t){const n=[];for(let a=e;a<t;++a)n.push(a);return n}function vu(e){const t=[];for(let n=0;n<e.length;++n)for(let a=0;a<e[n].length;++a)t.push(e[n][a]);return t}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const yu={kernelName:xe,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t;return{a:()=>mi(n),b:()=>mi(a)}}},bu={kernelName:Se,gradFunc:e=>({x:()=>pa(e,"float32")})},wu={kernelName:"IsFinite",gradFunc:e=>({x:()=>mi(e)})},ku={kernelName:"IsInf",gradFunc:e=>({x:()=>mi(e)})},xu={kernelName:"IsNan",gradFunc:e=>({x:()=>mi(e)})},Su={kernelName:Ne,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{alpha:i}=n,s=Oi(a,0);return{x:()=>fi(s,e,va(e,i))}}},Nu={kernelName:Ie,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,fa(n,1))}}},Iu={kernelName:"Log",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,pa(n,"float32"))}}},Tu={kernelName:"LogSoftmax",inputsToSave:[],outputsToSave:[!0],gradFunc:(e,t,n)=>{const[a]=t,{axis:i}=n;return{logits:()=>{const t=Fi(a);return Zi(e,va(Ai(e,i,!0),t))}}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const $u=dn({localResponseNormalizationBackprop_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a=5,i=1,s=1,r=.5){const o={x:e,y:t,dy:n},l={depthRadius:a,bias:i,alpha:s,beta:r};return sn.runKernel("LRNGrad",o,l)}}),Cu={kernelName:"LRN",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,n)=>{const[a,i]=t,{depthRadius:s,bias:r,alpha:o,beta:l}=n;return{x:()=>$u(a,i,e,s,r,o,l)}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function ju(e,t,n,a){return t.rank<n.rank&&(t=Aa(t,ki(t.shape,a))),e.rank<n.rank&&(e=Aa(e,ki(e.shape,a))),{x:()=>va(e,pa(di(n,t),e.dtype))}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Au={kernelName:"Max",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,n)=>{const a=n,{reductionIndices:i}=a,s=t[0],r=ju(e,t[1],s,C(i,s.shape));return{x:()=>r.x()}}},Eu={kernelName:Te,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t;return{a:()=>va(e,pa(Pi(n,a),"float32")),b:()=>va(e,pa(Wi(n,a),"float32"))}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const zu=dn({maxPool3dGrad_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i,s,r){const o=hn(e,"dy","maxPool3dGrad"),l=hn(t,"input","maxPool3dGrad"),c=hn(n,"output","maxPool3dGrad");let u=o,h=l,p=c,d=!1;4===l.rank&&(d=!0,u=Aa(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]]),h=Aa(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),p=Aa(c,[1,c.shape[0],c.shape[1],c.shape[2],c.shape[3]])),x(5===u.rank,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${u.rank}.`),x(5===h.rank,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${h.rank}.`),x(5===p.rank,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${p.rank}.`),ja("maxPool3dGrad",s,r);const f={dy:u,input:h,output:p},m={filterSize:a,strides:i,pad:s,dimRoundingMode:r},g=sn.runKernel("MaxPool3DGrad",f,m);return d?Aa(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}}),Fu={kernelName:Ce,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,n)=>{const[a,i]=t,{filterSize:s,strides:r,pad:o,dimRoundingMode:l}=n;return{x:()=>zu(e,a,i,s,r,o,l)}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Du=dn({maxPoolGrad_:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i,s,r){const o=hn(e,"dy","maxPoolGrad"),l=hn(t,"input","maxPoolGrad"),c=hn(n,"output","maxPoolGrad");x(l.rank===o.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${o.rank})`),x(4===o.rank,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${o.rank}.`),x(4===l.rank,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),ja("maxPoolGrad",s,r);const u={dy:o,input:l,output:c},h={filterSize:a,strides:i,pad:s,dimRoundingMode:r};return sn.runKernel("MaxPoolGrad",u,h)}}),Lu={kernelName:$e,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,n)=>{const[a,i]=t,{filterSize:s,strides:r,pad:o}=n;return{x:()=>Du(e,a,i,s,r,o)}}},Mu={kernelName:Le,inputsToSave:["x"],gradFunc:(e,t,n)=>{const a=t[0],{paddings:i}=n,s=i.map(e=>e[0]);return{x:()=>Ma(e,s,a.shape)}}},Ru={kernelName:"Pow",inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(e,t)=>{const[n,a,i]=t,s=n,r=a,o=pi(s.shape,r.shape);return{a:()=>{const t=pa(r,"float32");let n=va(e,va(t,Ti(s,Zi(t,$i(1)))));const a=hi(s.shape,o);return a.length>0&&(n=Ai(n,a)),Aa(n,s.shape)},b:()=>{const t=Oi(s,0),n=fi(t,Vi(s),mi(s));let a=va(e,va(i,n));const l=hi(r.shape,o);return l.length>0&&(a=Ai(a,l)),Aa(a,r.shape)}}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function _u(e,t,n){const a=e.shape.length,i=a-n.length,s=xi(n,a);let r=e;null!=s&&(r=mr(e,s));const o=r.shape.slice(),l=o.splice(a-n.length,n.length).reduce((e,t)=>e*t,1);o.push(l);let c=
/**
     * @license
     * Copyright 2022 Google Inc. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n){const a=e.shape.slice();a[n]=1;const i=Aa(t,a),s=ri(e,n,!0,!1),r=ri(e,n,!0,!0),o=va(s,r);return va(i,o)}(r.reshape(o),t,i);if(c=c.reshape(r.shape),null!=s){const e=Si(s);c=mr(c,e)}return c}const Ou={kernelName:Qe,gradFunc:(e,t,n)=>{const{blockShape:a,paddings:i}=n;return{x:()=>_a(e,a,i)}}},Pu={kernelName:et,gradFunc:(e,t,n)=>{const{axis:a}=n;return{x:()=>Fa(e,a)}}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const Bu=[Cc,jc,Ac,Ec,zc,Fc,Dc,Lc,Mc,Rc,_c,Oc,Bc,Wc,Gc,Vc,Kc,qc,Hc,Jc,Zc,Yc,Qc,Xc,tu,nu,au,iu,su,ru,{kernelName:me,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{const t=ga(e,pa(a,"float32")),s=hi(n.shape,i);return s.length>0?Aa(Ai(t,s),n.shape):t},b:()=>{let t=va(e,pa(n,"float32"));const s=hi(a.shape,i);s.length>0&&(t=Aa(Ai(t,s),a.shape));const r=ji(a);return Hi(ga(t,pa(r,"float32")))}}}},ou,lu,cu,uu,hu,du,pu,fu,mu,yu,bu,wu,ku,xu,Su,Nu,Iu,Tu,Cu,Au,Au,Eu,Fu,Lu,{kernelName:je,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{axis:i}=n,s=C(i,a.shape),r=N(wi(a.shape,s)[1]);return{x:()=>{const t=a.shape.slice();s.forEach(e=>{t[e]=1});const n=Aa(e,t);return ga(va(n,rs(a.shape,"float32")),r)}}}},{kernelName:"Min",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,n)=>{const a=n,{axis:i}=a,[s,r]=t,o=ju(e,r,s,C(i,s.shape));return{x:()=>o.x()}}},{kernelName:Ae,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t;return{a:()=>va(e,pa(Gi(n,a),"float32")),b:()=>va(e,pa(Oi(n,a),"float32"))}}},{kernelName:"MirrorPad",inputsToSave:["x"],gradFunc:(e,t,n)=>{const a=t[0],{paddings:i}=n,s=i.map(e=>e[0]);return{x:()=>Ma(e,s,a.shape)}}},{kernelName:"Mod",inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{const t=hi(n.shape,i);return t.length>0?Aa(Ai(e,t),n.shape):e},b:()=>{const t=va(e,Hi(Ri(ga(n,a)))),s=hi(a.shape,i);return s.length>0?Aa(Ai(t,s),a.shape):t}}}},{kernelName:Ee,inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{const t=va(e,pa(a,"float32")),s=hi(n.shape,i);return s.length>0?Aa(Ai(t,s),n.shape):t},b:()=>{const t=va(e,pa(n,"float32")),s=hi(a.shape,i);return s.length>0?Aa(Ai(t,s),a.shape):t}}}},{kernelName:"Neg",gradFunc:e=>({x:()=>Hi(e)})},{kernelName:Fe,inputsToSave:["indices"],gradFunc:(e,t)=>{const n=t[0];return{indices:()=>ss(n.shape,"float32")}}},{kernelName:ze,gradFunc:e=>({x:()=>mi(e)})},{kernelName:De,saveAllInputs:!0,gradFunc:(e,t,n)=>{const{axis:a}=n;return fr(e,a).map(e=>()=>e)}},Mu,Mu,Ru,{kernelName:Me,inputsToSave:["x","alpha"],gradFunc:(e,t)=>{const[n,a]=t,i=Oi(n,0);return{x:()=>fi(i,e,va(e,a)),alpha:()=>{let t=fi(i,mi(e),va(e,n));const s=hi(a.shape,e.shape);return s.length>0&&(t=Ai(t,s)),Aa(t,a.shape)}}}},{kernelName:"Prod",inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{axis:i}=n;let s=[];return s=null==i?a.shape.map((e,t)=>t):"number"==typeof i?[i]:i,{x:()=>_u(a,e,s)}}},{kernelName:"Reciprocal",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,Hi(ji(n)))}}},{kernelName:Be,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t,a=va(Gi(n,6),cr(n));return{x:()=>va(e,pa(a,"float32"))}}},{kernelName:Re,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,pa(cr(n),"float32"))}}},{kernelName:_e,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>Aa(e,n.shape)}}},{kernelName:Pe,inputsToSave:["images"],gradFunc:(e,t,n)=>{const[a]=t,i={dy:e,images:a};return{images:()=>sn.runKernel("ResizeBilinearGrad",i,n)}}},{kernelName:Oe,inputsToSave:["images"],gradFunc:(e,t,n)=>{const[a]=t,i={dy:e,images:a};return{images:()=>sn.runKernel("ResizeNearestNeighborGrad",i,n)}}},{kernelName:Ue,gradFunc:(e,t,n)=>{const{dims:a}=n,i=C(a,e.shape);return{x:()=>Hs(e,i)}}},{kernelName:We,gradFunc:e=>({x:()=>mi(e)})},{kernelName:Ge,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>Hi(ga(e,va(Ti(n,1.5),2)))}}},{kernelName:Ve,inputsToSave:["condition"],gradFunc:(e,t)=>{const[n]=t;return{condition:()=>pa(mi(n),"float32"),t:()=>va(e,pa(n,e.dtype)),e:()=>va(e,pa(es(n),e.dtype))}}},{kernelName:Ke,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>{const t=Oi(n,$i(0)),a=$i(1.7580993408473768),i=$i(1.0507009873554805),s=va(e,i),r=va(va(e,a),Fi(pa(n,"float32")));return fi(t,s,r)}}}},{kernelName:Je,outputsToSave:[!0],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,va(n,Zi($i(1),n)))}}},{kernelName:"Sign",gradFunc:e=>({x:()=>mi(e)})},{kernelName:"Sin",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(ii(pa(n,"float32")),e)}}},{kernelName:He,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(si(pa(n,"float32")),e)}}},{kernelName:qe,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{begin:i,size:s}=n,r=a.shape,[o,l]=vo(a,i,s),c=[];for(let t=0;t<e.rank;t++)c.push([o[t],r[t]-o[t]-l[t]]);return{x:()=>ps(e,c)}}},{kernelName:tt,outputsToSave:[!0],gradFunc:(e,t,n)=>{const[a]=t,{dim:i}=n,s=va(e,a);return{logits:()=>Zi(s,va(Ai(s,[i],true),a))}}},{kernelName:Ze,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,La(n))}}},Ou,Ou,Pu,Pu,{kernelName:Ye,inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,va(Ci(pa(n,"float32")),2))}}},{kernelName:"SquaredDifference",inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=$i(2);return{a:()=>va(e,va(i,Zi(n,a))),b:()=>va(e,va(i,Zi(a,n)))}}},{kernelName:"Square",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(e,va(pa(n,"float32"),2))}}},{kernelName:lt,gradFunc:e=>({x:()=>mi(e)})},{kernelName:"Sub",inputsToSave:["a","b"],gradFunc:(e,t)=>{const[n,a]=t,i=pi(n.shape,a.shape);return{a:()=>{let t=e;const a=hi(n.shape,i);return a.length>0&&(t=Ai(t,a)),Aa(t,n.shape)},b:()=>{let t=e;const n=hi(a.shape,i);return n.length>0&&(t=Ai(t,n)),Aa(Hi(t),a.shape)}}}},{kernelName:Xe,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,i=a.shape.slice(),{axis:s}=n;C(s,a.shape).forEach(e=>{i[e]=1});const r=Aa(e,i),o=va(r,rs(a.shape,"float32"));return{x:()=>o}}},{kernelName:"Tan",inputsToSave:["x"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>ga(e,ji(ii(n)))}}},{kernelName:nt,outputsToSave:[!0],gradFunc:(e,t)=>{const[n]=t;return{x:()=>va(Zi($i(1),ji(n)),e)}}},{kernelName:at,inputsToSave:["x"],gradFunc:(e,t,n)=>{const[a]=t,{reps:i}=n;return{x:()=>{let t=mi(a);if(1===a.rank)for(let n=0;n<i[0];++n)t=fa(t,Ma(e,[n*a.shape[0]],[a.shape[0]]));else if(2===a.rank)for(let n=0;n<i[0];++n)for(let s=0;s<i[1];++s)t=fa(t,Ma(e,[n*a.shape[0],s*a.shape[1]],[a.shape[0],a.shape[1]]));else if(3===a.rank)for(let n=0;n<i[0];++n)for(let s=0;s<i[1];++s)for(let r=0;r<i[2];++r)t=fa(t,Ma(e,[n*a.shape[0],s*a.shape[1],r*a.shape[2]],[a.shape[0],a.shape[1],a.shape[2]]));else{if(4!==a.rank)throw new Error(`Gradient for tile operation is not implemented for rank-${a.rank} tensors yet.`);for(let n=0;n<i[0];++n)for(let s=0;s<i[1];++s)for(let r=0;r<i[2];++r)for(let o=0;o<i[3];++o)t=fa(t,Ma(e,[n*a.shape[0],s*a.shape[1],r*a.shape[2],o*a.shape[3]],[a.shape[0],a.shape[1],a.shape[2],a.shape[3]]))}return t}}}},{kernelName:it,gradFunc:(e,t,n)=>{const a=n,{perm:i}=a,s=Si(i);return{x:()=>mr(e,s)}}},{kernelName:st,gradFunc:(e,t,n)=>{const a=n,{axis:i}=a;return{value:()=>lr(e,i)}}},{kernelName:rt,inputsToSave:["segmentIds"],gradFunc:(e,t)=>{const[n]=t;return{x:()=>function(e,t){const n=as(t,mi(t)),a=_i(e,n);let i=Pi(t,$i(0,"int32"));const s=a.rank-i.rank;for(let e=0;e<s;++e)i=Di(i,e+1);i=Qi(i,rs(a.shape,"bool"));const r=mi(a);return fi(i,a,r)}(e,n)}}},{kernelName:ot,gradFunc:e=>({x:()=>mi(e)})}];
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */for(const e of Bu)yt(e);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function Uu(e,t){return kn(()=>Ci(Ai(va(e,e),t,!0)))}class Wu extends Qr{getConfig(){return{}}}class Gu extends Wu{constructor(e){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=null!=e.maxValue?e.maxValue:this.defaultMaxValue,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return kn(()=>{const t=Uu(e,this.axis),n=Ka(t,0,this.maxValue);return va(e,ga(n,fa(bl(),t)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}}Gu.className="MaxNorm",to(Gu);class Vu extends Wu{constructor(e){super(),this.defaultAxis=0,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return kn(()=>ga(e,fa(bl(),Uu(e,this.axis))))}getConfig(){return{axis:this.axis}}}Vu.className="UnitNorm",to(Vu);class Ku extends Wu{apply(e){return Ks(e)}}Ku.className="NonNeg",to(Ku);class qu extends Wu{constructor(e){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=null!=e.minValue?e.minValue:this.defaultMinValue,this.maxValue=null!=e.maxValue?e.maxValue:this.defaultMaxValue,this.rate=null!=e.rate?e.rate:this.defaultRate,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return kn(()=>{const t=Uu(e,this.axis),n=fa(va(this.rate,Ka(t,this.minValue,this.maxValue)),va(1-this.rate,t));return va(e,ga(n,fa(bl(),t)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}}qu.className="MinMaxNorm",to(qu);const Hu={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function Ju(e){return Ro(e)}function Zu(e,t={}){return Oo(e,eo.getMap().classNameMap,t,"constraint")}function Yu(e){if(null==e)return null;if("string"==typeof e){return Zu({className:e in Hu?Hu[e]:e,config:{}})}return e instanceof Wu?e:Zu(e)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */async function Xu(e){if(null==e)return;const t=[],n=[],a=[];for(const i in e){const s=e[i];if("number"!=typeof s){const e=s;t.push(e.data()),n.push(i),a.push(e)}}if(t.length>0){const i=await Promise.all(t);for(let t=0;t<i.length;++t)e[n[t]]=i[t][0];xn(a)}}function Qu(e){if(null!=e)for(const t in e){const n=e[t];"number"!=typeof n&&n.dispose()}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */var eh;!function(e){e[e.SILENT=0]="SILENT",e[e.VERBOSE=1]="VERBOSE"}(eh||(eh={}));class th{constructor(){this.validationData=null}setParams(e){this.params=e}async onEpochBegin(e,t){}async onEpochEnd(e,t){}async onBatchBegin(e,t){}async onBatchEnd(e,t){}async onTrainBegin(e){}async onTrainEnd(e){}setModel(e){}}class nh{constructor(e,t=10){null==e&&(e=[]),this.callbacks=e,this.queueLength=t}append(e){this.callbacks.push(e)}setParams(e){for(const t of this.callbacks)t.setParams(e)}setModel(e){for(const t of this.callbacks)t.setModel(e)}async onEpochBegin(e,t){null==t&&(t={});for(const n of this.callbacks)await n.onEpochBegin(e,t)}async onEpochEnd(e,t){null==t&&(t={});for(const n of this.callbacks)await n.onEpochEnd(e,t)}async onBatchBegin(e,t){null==t&&(t={});for(const n of this.callbacks)await n.onBatchBegin(e,t)}async onBatchEnd(e,t){null==t&&(t={});for(const n of this.callbacks)await n.onBatchEnd(e,t)}async onTrainBegin(e){null==e&&(e={});for(const t of this.callbacks)await t.onTrainBegin(e)}async onTrainEnd(e){null==e&&(e={});for(const t of this.callbacks)await t.onTrainEnd(e)}}class ah extends th{constructor(){super()}async onEpochBegin(e){this.seen=0,this.totals={}}async onBatchEnd(e,t){null==t&&(t={});const n=null==t.size?0:t.size;this.seen+=n;for(const e in t){const a=t[e];if("number"==typeof a)this.totals.hasOwnProperty(e)||(this.totals[e]=0),this.totals[e]=this.totals[e]+a*n;else{let t;e in this.totals?t=this.totals[e]:this.totals[e]=0;const i=kn(()=>fa(this.totals[e],va(a,n)));this.totals[e]=i,null!=t&&t.dispose()}}}async onEpochEnd(e,t){if(null!=t)for(const e of this.params.metrics)null!=this.totals[e]&&("number"==typeof this.totals[e]?t[e]=this.totals[e]/this.seen:kn(()=>{const n=va(ga(1,this.seen),this.totals[e]);t[e]=n,this.totals[e].dispose(),Sn(t[e])}))}}class ih extends th{async onTrainBegin(e){this.epoch=[],this.history={}}async onEpochEnd(e,t){null==t&&(t={}),this.epoch.push(e);for(const e in t)null==this.history[e]&&(this.history[e]=[]),this.history[e].push(t[e])}async syncData(){const e=[],t=[],n=[];for(const a in this.history){const i=this.history[a];for(let s=0;s<i.length;++s)if("number"!=typeof i[s]){const r=i[s];e.push(r.data()),t.push(a),n.push(s)}}const a=await Promise.all(e);for(let e=0;e<a.length;++e){this.history[t[e]][n[e]].dispose(),this.history[t[e]][n[e]]=a[e][0]}}}class sh extends th{constructor(e,t){if(super(),this.currentEpoch=0,this.nowFunc=e.nowFunc,this.nextFrameFunc=e.nextFrameFunc||wo,this.yieldEvery=t||"auto","auto"===this.yieldEvery&&(this.yieldEvery=125),"never"===this.yieldEvery&&null!=e.onYield)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");F(this.yieldEvery)&&(this.maybeWait=function(e,t,n){let a,i=null!=n?n():St();return(...s)=>{const r=null!=n?n():St();return r-i<t||(i=r,a=e(...s)),a}}(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=e.onTrainBegin,this.trainEnd=e.onTrainEnd,this.epochBegin=e.onEpochBegin,this.epochEnd=e.onEpochEnd,this.batchBegin=e.onBatchBegin,this.batchEnd=e.onBatchEnd,this.yield=e.onYield}async maybeWait(e,t,n){const a=[];null!=this.yield&&(await Xu(n),a.push(this.yield(e,t,n))),a.push(this.nextFrameFunc()),await Promise.all(a)}async onEpochBegin(e,t){this.currentEpoch=e,null!=this.epochBegin&&(await Xu(t),await this.epochBegin(e,t))}async onEpochEnd(e,t){const n=[];null!=this.epochEnd&&(await Xu(t),n.push(this.epochEnd(e,t))),"epoch"===this.yieldEvery&&n.push(this.nextFrameFunc()),await Promise.all(n)}async onBatchBegin(e,t){null!=this.batchBegin&&(await Xu(t),await this.batchBegin(e,t))}async onBatchEnd(e,t){const n=[];null!=this.batchEnd&&(await Xu(t),n.push(this.batchEnd(e,t))),"batch"===this.yieldEvery?n.push(this.nextFrameFunc()):F(this.yieldEvery)&&n.push(this.maybeWait(this.currentEpoch,e,t)),await Promise.all(n)}async onTrainBegin(e){null!=this.trainBegin&&(await Xu(e),await this.trainBegin(e))}async onTrainEnd(e){null!=this.trainEnd&&(await Xu(e),await this.trainEnd(e))}}function rh(e,t){if(null==e&&(e={}),e instanceof th)return[e];if(Array.isArray(e)&&e[0]instanceof th)return e;return Fo(e).map(e=>new sh(e,t))}class oh{constructor(){}static registerCallbackConstructor(e,t){x(e>=0&&Number.isInteger(e),()=>`Verbosity level is expected to be an integer >= 0, but got ${e}`),oh.checkForDuplicate(t),null==oh.constructors[e]&&(oh.constructors[e]=[]),oh.constructors[e].push(t)}static checkForDuplicate(e){for(const t in oh.constructors){oh.constructors[+t].forEach(t=>{if(t===e)throw new Io("Duplicate callback constructor.")})}}static clear(){oh.constructors={}}static createCallbacks(e){const t=[];for(const n in oh.constructors){const a=+n;e>=a&&t.push(...oh.constructors[a])}return t.map(e=>new e)}}function lh(e,t,n,a,i,s,r,o,l){const c=new ih,u=[new ah,...oh.createCallbacks(t)];null!=e&&u.push(...e),u.push(c);const h=new nh(u);return h.setParams({epochs:n,initialEpoch:a,samples:i,steps:s,batchSize:r,verbose:t,doValidation:o,metrics:l}),{callbackList:h,history:c}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function ch(e,t={},n=!1){return Oo(e,eo.getMap().classNameMap,t,"layer",n)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function uh(e,t){return kn(()=>{"float32"!==e.dtype&&(e=pa(e,"float32"));const n=Ai(El(e),t,!0),a=Va(n.shape,bl()),i=Ci(as(n,a));return ga(e,i)})}function hh(e,t){return kn(()=>is(El(Zi(t,e)),-1))}function ph(e,t){return kn(()=>is(ya(Zi(t,e)),-1))}function dh(e,t){return kn(()=>{const n=Zi(e,t),a=Ka(ya(e),bl(),Number.MAX_VALUE),i=ya(ga(n,a));return va(100,is(i,-1))})}function fh(e,t,n=!1){return kn(()=>{if(n)t=sr(t);else{const e=Ai(t,t.shape.length-1,!0);t=ga(t,e)}return t=Ka(t,bl(),1-bl()),Hi(Ai(va(pa(e,"float32"),Vi(t)),t.shape.length-1))})}function mh(e,t,n=!1){return kn(()=>{const a=pa(Ri(function(e){const t=[fl(e.shape)];return Aa(e,t)}(e)),"int32"),i=(t=Ka(t,bl(),1-bl())).shape;return fh(Aa(us(a,i[i.length-1]),i),t,n)})}function gh(e,t){return kn(()=>{let n;return n=Ka(t,bl(),1-bl()),n=Vi(ga(n,Zi(1,n))),is(function(e,t){if(!I(e.shape,t.shape))throw new Io(`logits and labels must have the same shape, but got shapes ${JSON.stringify(e.shape)} and ${JSON.stringify(t.shape)}`);return kn(()=>{const n=Ks(t),a=Hi(ya(t));return fa(Zi(n,va(t,e)),Ki(Fi(a)))})}(e,n),-1)})}function vh(e,t){return kn(()=>{const n=uh(e,-1),a=uh(t,-1),i=va(n,a);return Hi(Ai(i,-1))})}oh.constructors={};const yh={meanSquaredError:hh,meanAbsoluteError:ph,meanAbsolutePercentageError:dh,meanSquaredLogarithmicError:function(e,t){return kn(()=>{const n=Ka(t,bl(),Number.MAX_VALUE),a=Vi(fa(1,n)),i=Ka(e,bl(),Number.MAX_VALUE),s=Vi(fa(1,i));return is(El(Zi(a,s)),-1)})},squaredHinge:function(e,t){return kn(()=>{const n=as(0,Zi(1,va(e,t)));return is(El(n),-1)})},hinge:function(e,t){return kn(()=>{const n=as(0,Zi(1,va(e,t)));return is(n,-1)})},categoricalHinge:function(e,t){return kn(()=>{const n=Ai(va(e,t),-1),a=Ni(va(Zi(1,e),t),-1);return as(0,fa(1,Zi(a,n)))})},logcosh:function(e,t){return kn(()=>{const n=Math.log(2),a=Zi(t,e),i=Zi(fa(a,Ji(va(-2,a))),n);return is(i,-1)})},categoricalCrossentropy:fh,sparseCategoricalCrossentropy:mh,binaryCrossentropy:gh,kullbackLeiblerDivergence:function(e,t){return kn(()=>{const n=Ka(e,bl(),1),a=Ka(t,bl(),1);return Ai(va(e,Vi(ga(n,a))),-1)})},poisson:function(e,t){return kn(()=>{const n=Vi(fa(bl(),t));return is(Zi(t,va(e,n)),-1)})},cosineProximity:vh};function bh(e){if("string"==typeof e){if(e in yh)return yh[e];let t=`Unknown loss ${e}`;throw e.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${e}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new Io(t)}return e}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function wh(e,t){return kn(()=>{const n=va(.5,hs(t)),a=wl(Oi(t,n),e.dtype);return is(di(e,a),-1)})}function kh(e,t){return kn(()=>wl(di(ka(e,-1),ka(t,-1)),"float32"))}function xh(e,t){return gh(e,t)}function Sh(e,t){return e.rank===t.rank&&(e=or(e,[e.rank-1])),(t=ka(t,-1)).dtype!==e.dtype&&(t=pa(t,e.dtype)),pa(di(e,t),"float32")}const Nh=fh,Ih=mh,Th={binaryAccuracy:wh,categoricalAccuracy:kh,precision:function(e,t){return kn(()=>{const n=function(e,t){return kn(()=>pa(Ai(Qi(di(e,1),di(t,1))),"float32"))}(e,t),a=function(e,t){return kn(()=>pa(Ai(Qi(di(e,0),di(t,1))),"float32"))}(e,t),i=fa(n,a);return pa(fi(Oi(i,0),ga(n,i),0),"float32")})},categoricalCrossentropy:Nh,sparseCategoricalCrossentropy:Ih,mse:hh,MSE:hh,mae:ph,MAE:ph,mape:dh,MAPE:dh,cosine:vh};function $h(e){if("string"==typeof e&&e in Th)return Th[e];if("string"!=typeof e&&null!=e)return e;throw new Io(`Unknown metric ${e}`)}function Ch(e){if(Ao(null!==e,`Unknown LossOrMetricFn ${e}`),"string"==typeof e)return e;{let t;for(const n of Object.keys(yh))if(yh[n]===e){t=n;break}if(void 0!==t)return t;for(const n of Object.keys(Th))if(Th[n]===e){t=n;break}return void 0!==t?t:e.name}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2019 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
const jh=1048576;function Ah(e,t,n=!1){if(null==e||"object"!=typeof e||Object.getPrototypeOf(e)!==Object.prototype||!Eh(e))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(n){const n=JSON.stringify(e);n.length>jh&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${n.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= 1048576.`)}}function Eh(e){if(null===e)return!0;if("object"==typeof e){if(Object.getPrototypeOf(e)===Object.prototype){const t=Object.keys(e);for(const n of t){if("string"!=typeof n)return!1;if(!Eh(e[n]))return!1}return!0}if(Array.isArray(e)){for(const t of e)if(!Eh(t))return!1;return!0}return!1}{const t=typeof e;return"string"===t||"number"===t||"boolean"===t}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function zh(e,t,n,a=console.log){const i=function(e){let t=!0;const n=[],a=[];for(const t in e.nodesByDepth)n.push(e.nodesByDepth[t]);for(const e of n){if(e.length>1||1===e.length&&e[0].inboundLayers.length>1){t=!1;break}a.push(...e)}if(t)for(const n of e.layers){let e=!1;for(const i of n.inboundNodes)if(-1!==a.indexOf(i)){if(e){t=!1;break}e=!0}if(!t)break}return t}(e),s=["Layer (type)","Input Shape","Output shape","Param #"];let r;if(i?(t=t||90,n=n||[.32,.61,.89,1]):(t=t||115,n=n||[.24,.48,.7,.8,1]),n[n.length-1]<=1&&(n=n.map(e=>Math.floor(t*e))),!i){s.push("Receives inputs"),r=[];for(const t in e.nodesByDepth)r.push(...e.nodesByDepth[t])}a("_".repeat(t)),Fh(s,n,a),a("=".repeat(t));const o=e.layers;for(let e=0;e<o.length;++e)i?Dh(o[e],n,a):Lh(o[e],n,r,a),a((e===o.length-1?"=":"_").repeat(t));e.checkTrainableWeightsConsistency();const l=function(e){let t;t=null!=e.collectedTrainableWeights?lc(e.collectedTrainableWeights):lc(e.trainableWeights);return t}(e),c=lc(e.nonTrainableWeights);a(`Total params: ${l+c}`),a(`Trainable params: ${l}`),a(`Non-trainable params: ${c}`),a("_".repeat(t))}function Fh(e,t,n=console.log){let a="";for(let n=0;n<e.length;++n)n>0&&(a=a.slice(0,a.length-1)+" "),a+=e[n],a=a.slice(0,t[n]),a+=" ".repeat(t[n]-a.length);n(a)}function Dh(e,t,n){let a,i;try{i=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(",")}catch(e){i="multiple"}try{a=JSON.stringify(e.outputShape)}catch(e){a="multiple"}Fh([`${e.name} (${e.getClassName()})`,i,a,e.countParams().toString()],t,n)}function Lh(e,t,n,a){let i,s;try{s=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(",")}catch(e){s="multiple"}try{i=JSON.stringify(e.outputShape)}catch(e){i="multiple"}const r=[];for(const t of e.inboundNodes)if(!(null!=n&&n.length>0&&-1===n.indexOf(t)))for(let e=0;e<t.inboundLayers.length;++e){const n=t.inboundLayers[e].name,a=t.nodeIndices[e],i=t.tensorIndices[e];r.push(`${n}[${a}][${i}]`)}const o=e.name,l=e.getClassName(),c=0===r.length?"":r[0];Fh([`${o} (${l})`,s,i,e.countParams().toString(),c],t,a);for(let e=1;e<r.length;++e)Fh(["","","","",r[e]],t,a)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function Mh(e,t,n){return("inboundNodes"===e||"outputLayers"===e||"inputLayers"===e)&&0===t&&"string"==typeof n}function Rh(e,t){if(null===e)return null;if("string"==typeof e)return Lo(e);if("number"==typeof e||"boolean"==typeof e)return e;if(e instanceof Array){const n=[],a=e.length;for(let i=0;i<a;++i){const a=e[i];Mh(t,i,a)?n.push(a):n.push(Rh(a,t))}return n}{const t={};for(const n of Object.keys(e)){const a=e[n];if("name"===n&&"string"==typeof a)t[n]=a;else{const e=Lo(n);t[e]=Rh(a,e)}}return t}}function _h(e,t){if(null==e)return null;if("string"==typeof e)return Do(e);if("number"==typeof e||"boolean"==typeof e)return e;if(e instanceof Array){const n=[],a=e.length;for(let i=0;i<a;++i){const a=e[i];Mh(t,i,a)?n.push(a):n.push(_h(a,t))}return n}{const t={};for(const n of Object.keys(e)){const a=e[n],i=Do(n);t[i]="name"!==n&&"className"!==n||"string"!=typeof a?_h(a,n):a}return t}}
/** @license See the LICENSE file. */const Oh="4.22.0";
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */class Ph extends yc{constructor(e){if(super({}),this.containerNodes=new Set,this.name=e.name,null==this.name){const e=this.getClassName().toLowerCase();this.name=Yo(e)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(e.inputs)?this.inputs=e.inputs.slice():this.inputs=[e.inputs],Array.isArray(e.outputs)?this.outputs=e.outputs.slice():this.outputs=[e.outputs],Bo(this.inputs).length!==this.inputs.length)throw new Io(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(e=>e.name)}`);Bo(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(e=>e.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(const e of this.outputs){const t=e.sourceLayer,n=e.nodeIndex,a=e.tensorIndex;this.outputLayers.push(t),this.outputLayersNodeIndices.push(n),this.outputLayersTensorIndices.push(a)}for(const e of this.inputs){const t=e.sourceLayer,n=e.nodeIndex,a=e.tensorIndex;Ao(0===n,"input layer has >1 nodes"),Ao(0===a,"input layer has >1 tensors"),this.inputLayers.push(t),this.inputLayersNodeIndices.push(n),this.inputLayersTensorIndices.push(a)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let t=0;t<this.inputLayers.length;t++){const n=this.inputLayers[t];if(!(n instanceof wc))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${e.inputs}. Input ${t} (0-based) originates from layer type ${n.getClassName()}.`);this.inputNames.push(n.name),this.feedInputShapes.push(n.batchInputShape),this.feedInputNames.push(n.name)}for(const e of this.outputLayers)this.outputNames.push(e.name);this.internalInputShapes=this.inputs.map(e=>e.shape),this.internalOutputShapes=this.outputs.map(e=>e.shape);const t={},n={},a={},i={},s={},r=[],o=(e,t,n,a,i,l)=>{null!=a&&null!=i&&null!=l||(a=e.sourceLayer,i=e.nodeIndex,l=e.tensorIndex);const c=a.inboundNodes[i];if(-1!==n.indexOf(c))throw new No(`The tensor ${e.name} at layer "${a.name}" is part of a cycle.`);if(-1!==t.indexOf(c))return;this.containerNodes.add(Ph.nodeKey(a,i)),a.id in s||(s[a.id]=Object.keys(s).length),-1===n.indexOf(c)&&n.push(c);const u=c.inboundLayers.length;for(let e=0;e<u;e++){const a=c.inputTensors[e],i=c.inboundLayers[e],s=c.nodeIndices[e],r=c.tensorIndices[e];o(a,t,n,i,s,r)}for(t.push(c);n.indexOf(c)>=0;)n.splice(n.indexOf(c),1);r.push(c)},l=[],c=[];for(const e of this.outputs)o(e,l,c);const u=r.slice().reverse();for(const e of u){n[e.id]=e,e.id in t||(t[e.id]=0);let s=t[e.id];const r=null==a[e.outboundLayer.id]?0:a[e.outboundLayer.id];s=Math.max(s,r),a[e.outboundLayer.id]=s,i[e.outboundLayer.id]=e.outboundLayer,t[e.id]=s;for(let a=0;a<e.inboundLayers.length;a++){const i=e.inboundLayers[a],r=e.nodeIndices[a],o=i.inboundNodes[r],l=null==t[o.id]?0:t[o.id];t[o.id]=Math.max(s+1,l),n[o.id]=o}}const h={};for(const e in t){const a=t[e];a in h||(h[a]=[]),h[a].push(n[e])}const p={};for(const e in a){const t=a[e];t in p||(p[t]=[]),p[t].push(i[e])}let d=Object.keys(p).map(e=>parseInt(e,10)).sort(Po);this.layers=[];for(const e of d){const t=p[e];t.sort((e,t)=>{const n=s[e.id],a=s[t.id];return n<a?-1:n>a?1:0});for(const e of t)e instanceof Ph&&this.internalContainerRefs.push(e),this.layers.push(e)}this.layersByDepth=p,d=Object.keys(h).map(e=>parseInt(e,10)).sort(Po);const f=this.inputs.slice(),m=[];for(const e of d)for(const t of h[e]){const e=t.outboundLayer;if(null!=e){for(const n of t.inputTensors)if(-1===f.indexOf(n))throw new No(`Graph disconnected: cannot obtain value for tensor ${n} at layer "${e.name}". The following previous layers were accessed without issue: ${m}`);for(const e of t.outputTensors)f.push(e);m.push(e.name)}}this.nodesByDepth=h;const g=this.layers.map(e=>e.name);for(const e of g){const t=g.filter(t=>t===e).length;if(1!==t)throw new No(`The name "${e}" is used ${t} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(g))}this.outboundNodes=[],this.inboundNodes=[],new gc({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(e=>null),outputMasks:this.outputs.map(e=>null),inputShapes:this.inputs.map(e=>e.shape),outputShapes:this.outputs.map(e=>e.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(0===this._refCount)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();const e={refCountAfterDispose:null,numDisposedVariables:0};if(0===--this._refCount){for(const t of this.layers)e.numDisposedVariables+=t.dispose().numDisposedVariables;for(const t of this.internalContainerRefs)e.numDisposedVariables+=t.dispose().numDisposedVariables}return e.refCountAfterDispose=this._refCount,e}get trainable(){return this.trainable_}set trainable(e){this.layers.forEach(t=>{t._trainableWeights.forEach(t=>t.trainable=e)}),this.trainable_=e}get trainableWeights(){if(this._trainableWeights.length>0)throw new Io("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let e=[];for(const t of this.layers)e=e.concat(t.trainableWeights);return e}get nonTrainableWeights(){const e=[];for(const t of this.layers)e.push(...t.nonTrainableWeights);if(!this.trainable){const t=[];for(const e of this.layers)t.push(...e.trainableWeights);return t.concat(e)}return e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(e,t=!0){const n={};let a=0;const i=(e=>{const t=Object.keys(e);if(0===t.length)return!1;const n=t[0].split("/");return!isNaN(parseInt(n[n.length-1],10))})(e);i&&this.parseWeights(e);for(const e of this.layers)for(const[t,s]of e.weights.entries()){const e=i?`${s.name.split("/").slice(0,-1).join("/")+"/"}${t}`:s.originalName;if(null!=n[e])throw new Io(`Duplicate weight name: ${e}`);n[e]=s,a++}const s=[];for(const a in e){let i=a;if(null==n[a]){const e=a.split("/");i=e.slice(0,-2).concat([e[e.length-1]]).join("/")}if(null!=n[i])s.push([n[i],e[a]]);else if(t)throw new Io(`Provided weight data has no target variable: ${a}`);delete n[i]}if(t){const e=[];for(const t in n)e.push(t);if(e.length>0)throw new Io(`${e.length} of ${a} weights are not set: ${e}`)}pc(s)}parseWeights(e){for(const t in Object.keys(e)){const n=t.split("/"),a=["vars","layer_checkpoint_dependencies"],i=n.map(e=>e.startsWith("_")?e.slice(1):e).filter(e=>!a.includes(e)).join("/");i!==t&&(e[i]=e[t],delete e[t])}}updatedConfig(){const e=this.getConfig(),t={};return t.className=this.getClassName(),t.config=e,t.kerasVersion=`tfjs-layers ${Oh}`,t.backend="TensorFlow.js",t}toJSON(e,t=!0){const n=_h(this.updatedConfig());return t?JSON.stringify(n):n}call(e,t){return kn(()=>{e=Fo(e);const n=new kc;for(let t=0;t<this.inputs.length;++t)n.add(this.inputs[t],e[t]);return Nc(this.outputs,n,t)})}computeMask(e,t){return kn(()=>{let n;return e=Fo(e),n=null==t?jo(null,e.length):Fo(t),this.runInternalGraph(e,n)[1]})}computeOutputShape(e){const t=sc(e);if(t.length!==this.inputLayers.length)throw new Io(`Invalid inputShape argument ${e}: model has ${this.inputLayers.length} tensor inputs.`);const n={};for(let e=0;e<t.length;e++){const a=this.inputLayers[e],i=t[e];n[a.name+"_0_0"]=i}const a=Object.keys(this.nodesByDepth).map(e=>parseInt(e,10)).sort(Po);if(a.length>1)for(const e of a){const t=this.nodesByDepth[e];for(const e of t){const t=e.outboundLayer;if(-1!==this.inputLayers.map(e=>e.id).indexOf(t.id))continue;const a=[];for(let t=0;t<e.inboundLayers.length;t++){const i=e.inboundLayers[t],s=e.nodeIndices[t],r=e.tensorIndices[t],o=n[`${i.name}_${s}_${r}`];a.push(o)}const i=sc(t.computeOutputShape(zo(a))),s=t.inboundNodes.indexOf(e);for(let e=0;e<i.length;e++){n[`${t.name}_${s}_${e}`]=i[e]}}}const i=[],s=[];for(let e=0;e<this.outputLayers.length;e++){const t=this.outputLayers[e],n=this.outputLayersNodeIndices[e],a=this.outputLayersTensorIndices[e],i=`${t.name}_${n}_${a}`;s.push(i)}for(let e=0;e<s.length;e++){const t=s[e];Ao(t in n),i.push(n[t])}return zo(i)}runInternalGraph(e,t){null==t&&(t=jo(null,e.length));const n={};for(let a=0;a<this.inputs.length;++a){const i=this.inputs[a],s=e[a],r=t[a];n[i.id]=[s,r]}const a=Object.keys(this.nodesByDepth).map(e=>parseInt(e,10)).sort(Po);for(const e of a){const t=this.nodesByDepth[e];for(const e of t){const t=e.outboundLayer,a=e.inputTensors,i=e.outputTensors,s=new Array;for(const e of a)e.id in n&&s.push(n[e.id]);if(s.length===a.length){let a,r,o,l,c={};if(null!=e.callArgs&&(c=e.callArgs),1===s.length){const[e,n]=s[0];null==c.mask&&(c.mask=n),o=Fo(t.call(e,c)),l=Fo(t.computeMask(e,n)),a=[e],r=[n]}else a=s.map(e=>e[0]),r=s.map(e=>e[1]),null==c.mask&&(c.mask=r),o=Fo(t.call(a,c)),l=Fo(t.computeMask(a,r));if(t.activityRegularizer)throw new To("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let e=0;e<i.length;++e){const t=i[e],a=o[e],s=l[e];n[t.id]=[a,s]}}}}const i=[],s=[],r=[];for(const e of this.outputs){Ao(e.id in n,`Could not compute output ${e.name} : ${e.id}`);const[t,a]=n[e.id];r.push(t.shape),i.push(t),s.push(a)}return[i,s,r]}buildNodeConversionMap(e){const t={};let n;for(const e of this.layers){n=e instanceof Ph?1:0;for(let a=0;a<e.inboundNodes.length;a++){const i=Ph.nodeKey(e,a);this.containerNodes.has(i)&&(t[i]=n,n+=1)}}return t}getLayer(e,t){if(null!=t)return this.findLayer(t);if(null==e)throw new Io("Provide either a layer name or layer index");if("number"==typeof e)return this.findLayer(e);for(const t of this.layers)if(t.name===e)return t;throw new Io(`No such layer: ${e}`)}findLayer(e){if(this.layers.length<=e)throw new Io(`Was asked to retrieve layer at index ${e}, but model only has ${this.layers.length} layer(s).`);return this.layers[e]}calculateLosses(){return kn(()=>{const e=[];for(const t of this.layers)for(let n=0;n<t.inboundNodes.length;++n){const a=Ph.nodeKey(t,n);this.containerNodes.has(a)&&e.push(...t.calculateLosses())}return e})}getConfig(){const e={name:this.name},t=this.buildNodeConversionMap(this.layers),n=[];for(const e of this.layers){const a=e.getClassName(),i=e.getConfig(),s=[];for(let n=0;n<e.inboundNodes.length;n++){const a=e.inboundNodes[n],i=Ph.nodeKey(e,n);let r={};if(this.containerNodes.has(i)){if(a.callArgs)try{JSON.stringify(a.callArgs),r=a.callArgs}catch(t){console.warn(`Layer ${e.name} was passed non-serializable keyword arguments: ${a.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),r={}}if(a.inboundLayers.length>0){const e=[];for(let n=0;n<a.inboundLayers.length;n++){const i=a.inboundLayers[n],s=a.nodeIndices[n],o=a.tensorIndices[n];let l=t[Ph.nodeKey(i,s)];null==l&&(l=0),e.push([i.name,l,o,r])}s.push(e)}}}const r={};r.name=e.name,r.className=a,r.config=i,r.inboundNodes=s,n.push(r)}e.layers=n;const a=[];for(let e=0;e<this.inputLayers.length;e++){const n=this.inputLayers[e],i=this.inputLayersNodeIndices[e],s=Ph.nodeKey(n,i);if(!this.containerNodes.has(s))continue;let r=t[s];null==r&&(r=0);const o=this.inputLayersTensorIndices[e];a.push([n.name,r,o])}e.inputLayers=a;const i=[];for(let e=0;e<this.outputLayers.length;e++){const n=this.outputLayers[e],a=this.outputLayersNodeIndices[e],s=Ph.nodeKey(n,a);if(!this.containerNodes.has(s))continue;let r=t[s];null==r&&(r=0);const o=this.outputLayersTensorIndices[e];i.push([n.name,r,o])}return e.outputLayers=i,e}static fromConfig(e,t,n={},a=!1){const i={},s={};function r(e,t){e.name in s?s[e.name].push(t):s[e.name]=[t]}function o(e,t){const n=[];let a;for(const s of t){const o=s[0],l=s[1],c=s[2];if(a=null==s[3]?{}:s[3],!(o in i))return void r(e,t);const u=i[o];if(u.inboundNodes.length<=l)return void r(e,t);const h=u.inboundNodes[l];n.push(h.outputTensors[c])}n.length>0&&e.apply(zo(n),a)}function l(e){const n=e.name,s=ch(e,null!=t.customObjects?t.customObjects:{});s.setFastWeightInitDuringBuild(a),i[n]=s;e.inboundNodes.forEach(e=>{if(!(e instanceof Array))throw new Io(`Corrupted configuration, expected array for nodeData: ${e}`);r(s,e)})}const c=t.name,u=t.layers;for(const e of u)l(e);for(;!Uo(s);)for(const e of u){const t=i[e.name];if(t.name in s){const e=s[t.name];delete s[t.name];for(const n of e)o(t,n)}}const h=[],p=[],d=t.inputLayers;for(const e of d){const t=e[0],n=e[1],a=e[2];Ao(t in i);const s=i[t].inboundNodes[n].outputTensors;h.push(s[a])}const f=t.outputLayers;for(const e of f){const t=e[0],n=e[1],a=e[2];Ao(t in i);const s=i[t].inboundNodes[n].outputTensors;p.push(s[a])}return new e({inputs:h,outputs:p,name:c})}get stateful(){if(this._stateful)throw new Io("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(const e of this.layers)if(e.stateful)return!0;return!1}resetStates(){kn(()=>{this.layers.forEach(e=>{e.stateful&&e.resetStates()})})}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function Bh(e,t){return function(e,t,n){const a=t.length;if(null==e||Array.isArray(e)&&0===e.length)return t.map(e=>null);if(1===a)return Array.isArray(e)&&1===e.length?e:"object"==typeof e&&t[0]in e?[e[t[0]]]:[e];if(Array.isArray(e)){if(e.length!==a)throw new Error(`Provided ${n} is an array of ${e.length} element(s), but the model has ${a} outputs. Make sure a set of weights is provided for each model output.`);return e}if("object"==typeof e&&Object.keys(e).length>0&&"object"==typeof e[Object.keys(e)[0]]){const n=[];return t.forEach(t=>{t in e?n.push(e[t]):n.push(null)}),n}throw new Error(`The model has multiple (${a}) outputs, so ${n} must be either an array with ${a} elements or an object with ${t} keys. Provided ${n} not understood: ${JSON.stringify(e)}`)}(e,t,"classWeight")}async function Uh(e,t,n,a){if(null!=n){const t=kn(()=>{if(1===e.shape.length)return da(e);if(2===e.shape.length){if(e.shape[1]>1){return ka(e,1)}if(1===e.shape[1])return Aa(e,[e.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${e.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}throw new Error(`Unexpected rank of target (y) tensor (${e.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),a=Array.from(await t.data());xn(t);const i=[];return a.forEach(e=>{if(null==n[e])throw new Error(`classWeight must contain all classes in the training data. The class ${e} exists in the data but not in classWeight`);i.push(n[e])}),ur(i,"float32")}return null}function Wh(e,t){return va(e,t)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function Gh(e,t){let n,a;const i=t;n=i.xs,a=i.ys,x(null!=n&&null!=a,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);const s=Vh("input",e.inputNames,n),r=Vh("output",e.outputNames,a),o=s[0].shape[0];x(s.length===e.inputs.length,()=>`LayersModel has ${e.inputs.length} inputs, but the dataset provides ${s.length} inputs.  (Expected input keys: ${JSON.stringify(e.inputNames)})`),x(r.length===e.outputs.length,()=>`LayersModel has ${e.outputs.length} outputs, but the dataset provides ${r.length} outputs.  (Expected output keys: ${JSON.stringify(e.outputNames)})`);for(let t=0;t<s.length;t++)x(s[t].shape[0]===o,()=>`Batch size mismatch: input ${e.inputNames[t]} has ${s[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);for(let t=0;t<r.length;t++)x(r[t].shape[0]===o,()=>`Batch size mismatch: output ${e.outputNames[t]} has ${r[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);return{xs:s,ys:r}}function Vh(e,t,n){if(n instanceof Ot)return[n];if(Array.isArray(n))return x(n.length===t.length,()=>`Received an array of ${n.length} Tensors, but expected ${t.length} to match the ${e} keys ${t}.`),n;{const a=[];for(const i of t){if(null==n[i])throw new Io(`The feature data generated by the dataset lacks the required ${e} key '${i}'.`);a.push(n[i])}return a}}async function Kh(e,t,n){const a=null!=n.batchesPerEpoch;if(x(null!=e.optimizer,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),x(null!=n,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),x(null!=n.epochs&&n.epochs>0&&Number.isInteger(n.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${n.epochs}`),x(!a||n.batchesPerEpoch>0&&Number.isInteger(n.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${n.batchesPerEpoch}`),x(null==n.validationSplit,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),e.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");e.isTraining=!0;try{const i=null!=n.validationData;let s,r;if(i)if(qh(n.validationData))x(null==n.validationBatches||n.validationBatches>0&&Number.isInteger(n.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${n.validationBatches}`);else{const e=function(e){if(3===e.length)throw new To("Validation with sample weights is not implemented yet.");return{xs:e[0],ys:e[1]}}(n.validationData);s=e.xs,r=e.ys}const o=e.makeTrainFunction(),l=e.getDedupedMetricsNames();let c;c=i?l.slice().concat(l.map(e=>"val_"+e)):l.slice();const u=rh(n.callbacks,n.yieldEvery),h=null==n.verbose?1:n.verbose,{callbackList:p,history:d}=lh(u,h,n.epochs,null,null,function(e,t){let n=null;null!=t.batchesPerEpoch?n=t.batchesPerEpoch:Number.isFinite(e.size)&&(n=e.size);return n}(t,n),null,i,c);p.setModel(e),e.history=d,await p.onTrainBegin(),e.stopTraining_=!1;let f=null==n.initialEpoch?0:n.initialEpoch,m=await t.iterator();for(;f<n.epochs;){const c={};await p.onEpochBegin(f);let u=0,h=0;for(a||(m=await t.iterator());!a||u<n.batchesPerEpoch;){const t=await m.next();if(a&&t.done){console.warn(`You provided \`batchesPerEpoch\` as ${n.batchesPerEpoch}, but your dataset iterator ran out of data after ${u} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, `+n.batchesPerEpoch*n.epochs+" batches). You may need to use the repeat() function when building your dataset.");break}if(null!=t.value){const{xs:a,ys:i}=Gh(e,t.value),s={};s.batch=h,s.size=a[0].shape[0],await p.onBatchBegin(h,s);const r=[];if(null!=n.classWeight){const t=Bh(n.classWeight,e.outputNames);for(let e=0;e<t.length;++e)r.push(await Uh(i[e],0,t[e]))}const c=a.concat(i).concat(r),d=o(c);xn(c);for(let e=0;e<l.length;++e){const t=l[e],n=d[e];s[t]=n,Sn(n)}await p.onBatchEnd(h,s),Qu(s),h++,u++}if(a?u>=n.batchesPerEpoch:t.done){if(i){let t;t=qh(n.validationData)?Fo(await e.evaluateDataset(n.validationData,{batches:n.validationBatches})):Fo(e.evaluate(s,r,{batchSize:null==n.validationBatchSize?32:n.validationBatchSize,verbose:0}));for(let n=0;n<e.metricsNames.length;++n)c[`val_${e.metricsNames[n]}`]=t[n]}break}if(e.stopTraining_)break}if(await p.onEpochEnd(f,c),f++,e.stopTraining_)break}return await p.onTrainEnd(),await e.history.syncData(),e.history}finally{e.isTraining=!1}}function qh(e){return"function"==typeof e.iterator}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function Hh(e){x(e>0&&Number.isInteger(e),()=>`batchSize is required to be a positive integer, but got ${e}`)}function Jh(e,t,n){return null==e?[null]:Array.isArray(e)?e.map(e=>xl(e,t,n-t)):xl(e,t,n-t)}function Zh(e,t){return kn(()=>null==e?null:Array.isArray(e)?e.map(e=>Zh(e,t)):Al(e,"int32"===t.dtype?t:pa(t,"int32")))}function Yh(e,t){const n=[];let a=0,i=null;for(;a<e;)i=a+t,i>=e&&(i=e),n.push([a,i]),a=i;return n}function Xh(e){const t=[];e instanceof Ot&&(e=[e]);for(let n=0;n<e.length;++n){const a=e[n];if(1===a.rank)t.push(kl(a,1));else{if(0===a.rank)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");t.push(a)}}return t}function Qh(e,t){if(null==e)return;const n=[];if(t instanceof Ot)n.push(t.id);else if(Array.isArray(t))t.forEach(e=>n.push(e.id));else if(null!=t)for(const e in t){const a=t[e];n.push(a.id)}const a=[];if(e instanceof Ot)-1===n.indexOf(e.id)&&a.push(e);else if(Array.isArray(e))e.forEach(e=>{-1===n.indexOf(e.id)&&a.push(e)});else if(null!=e)for(const t in e){const i=e[t];-1===n.indexOf(i.id)&&a.push(i)}a.forEach(e=>{e.isDisposed||e.dispose()})}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function ep(e){return Array.isArray(e)}function tp(e){return!function(e){return e instanceof Ot}(e)&&!ep(e)}function np(e,t,n,a=!0,i=""){if(null==t||0===t.length){if(null!=e){let t=!1;if(ep(e)&&e.length>0)t=!0;else if(tp(e)){for(const n in e)if(e.hasOwnProperty(n)){t=!0;break}}else t=!0;if(t)throw new Io(`Error when checking model ${i} expected no data, but got ${e}`)}return[]}if(null==e)return t.map(e=>null);let s;if(tp(e)){s=[];for(const n of t){if(null==e[n])throw new Io(`No data provided for "${n}". Need data for each key in: ${t}`);s.push(e[n])}}else if(ep(e)){if(e.length!==t.length)throw new Io(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${e}`);s=e}else{if(t.length>1)throw new Io(`The model ${i} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${e.shape}`);s=[e]}if(s=Xh(s),null!=n)for(let e=0;e<t.length;++e){if(null==n[e])continue;const r=s[e];if(r.shape.length!==n[e].length)throw new Io(`Error when checking ${i}: expected ${t[e]} to have ${n[e].length} dimension(s). but got array with shape ${r.shape}`);for(let t=0;t<n[e].length;++t){if(0===t&&!a)continue;const s=r.shape[t],o=n[e][t];if(null!=o&&o>=0&&s!==o)throw new Io(`${i} expected a batch of elements where each example has shape [${n[e].slice(1,n[e].length)}] (i.e.,tensor shape [*,${n[e].slice(1,n[e].length)}]) but the ${i} received an input with ${r.shape[0]} examples, each with shape [${r.shape.slice(1,r.shape.length)}] (tensor shape [${r.shape}])`)}}return s}function ap(e,t,n,a=!0,i=""){let s;if(Array.isArray(e)){if(e.length!==t.length)throw new Io(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${e.length} Tensors(s).`);s=e}else{if(t.length>1)throw new Io(`The model expects ${t.length} ${i} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(e.shape)}.`);s=[e]}if(null!=n)for(let e=0;e<t.length;++e){if(null==n[e])continue;const r=s[e];if(r.shape.length!==n[e].length)throw new Io(`Error when checking ${i}: expected ${t[e]} to have ${n[e].length} dimension(s), but got array with shape ${JSON.stringify(r.shape)}`);for(let s=0;s<n[e].length;++s){if(0===s&&!a)continue;const o=r.shape[s],l=n[e][s];if(null!=l&&l!==o)throw new Io(`Error when checking ${i}: expected ${t[e]} to have shape ${JSON.stringify(n[e])} but got array with shape ${JSON.stringify(r.shape)}.`)}}}class ip extends Ph{constructor(e){super(e),this.isTraining=!1}summary(e,t,n=console.log){if(!this.built)throw new Io("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");zh(this,e,t,n)}compile(e){if(null==e.loss&&(e.loss=[]),this.loss=e.loss,"string"==typeof e.optimizer)this.optimizer_=function(e){const t={Adagrad:()=>yo.adagrad(.01),Adadelta:()=>yo.adadelta(1,.95,bl()),Adam:()=>yo.adam(.001,.9,.999,bl()),Adamax:()=>yo.adamax(.002,.9,.999,bl(),0),RMSProp:()=>yo.rmsprop(.001,.9,0,bl()),SGD:()=>yo.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,e in t)return t[e]();throw new Io(`Unknown Optimizer ${e}`)}(e.optimizer),this.isOptimizerOwned=!0;else{if(!(e.optimizer instanceof no))throw new Io("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=e.optimizer,this.isOptimizerOwned=!1}let t=[];if(Array.isArray(e.loss)||"string"==typeof e.loss||"function"==typeof e.loss)if(Array.isArray(e.loss)){if(e.loss.length!==this.outputs.length)throw new Io(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${e.loss}.`);const n=e.loss;t=n.map(e=>bh(e))}else{const n=bh(e.loss);this.outputs.forEach(e=>{t.push(n)})}else{e.loss=e.loss;for(const t in e.loss)if(-1===this.outputNames.indexOf(t))throw new Io(`Unknown entry in loss dictionary: "${t}". Only expected the following keys: ${this.outputNames}`);for(const n of this.outputNames)null==e.loss[n]&&console.warn(`Output "${n}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${n} during training`),t.push(bh(e.loss[n]))}this.lossFunctions=t,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let e=0;e<this.outputs.length;++e){const t=this.internalOutputShapes[e],n=this.outputNames[e];this.feedOutputNames.push(n),this.feedOutputShapes.push(t),this.feedLossFns.push(this.lossFunctions[e])}const n=[];this.metrics=e.metrics,this.metricsNames=["loss"],this.metricsTensors=[],ll("loss",()=>{for(let e=0;e<this.outputs.length;++e){if(-1!==n.indexOf(e))continue;const t=this.lossFunctions[e];this.outputs.length>1&&(this.metricsTensors.push([t,e]),this.metricsNames.push(this.outputNames[e]+"_loss"))}});const a=function(e,t){if(null==e||Array.isArray(e)&&0===e.length)return t.map(e=>[]);let n;if("string"==typeof e||"function"==typeof e)n=[e];else{if(!Array.isArray(e)&&"object"!=typeof e)throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${e}`);n=e}if(Array.isArray(n))return t.map(e=>n);{const e=[];for(const a of t){let t=n.hasOwnProperty(a)?n[a]:[];Array.isArray(t)||(t=[t]),e.push(t)}return e}}(e.metrics,this.outputNames),i=(e,t,n)=>{this.outputNames.length>1&&(t=this.outputNames[e]+"_"+t),this.metricsNames.push(t),this.metricsTensors.push([n,e])};ll("metric",()=>{for(let e=0;e<this.outputs.length;++e){if(-1!==n.indexOf(e))continue;(t=>{let n,a,s;for(const r of t){if("string"==typeof r&&-1!==["accuracy","acc","crossentropy","ce"].indexOf(r)){const t=this.internalOutputShapes[e];let i;1===t[t.length-1]||this.lossFunctions[e]===gh?-1!==["accuracy","acc"].indexOf(r)?a=wh:-1!==["crossentropy","ce"].indexOf(r)&&(a=xh):this.lossFunctions[e]===mh?-1!==["accuracy","acc"].indexOf(r)?a=Sh:-1!==["crossentropy","ce"].indexOf(r)&&(a=Ih):-1!==["accuracy","acc"].indexOf(r)?a=kh:-1!==["crossentropy","ce"].indexOf(r)&&(a=Nh),-1!==["accuracy","acc"].indexOf(r)?i="acc":-1!==["crossentropy","ce"].indexOf(r)&&(i="ce"),s=a,n=""+i}else{const e=$h(r);s=e,n=""+Ch(r)}let t;ll(n,()=>{t=s}),i(e,n,t)}})(a[e])}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){null!=this.collectedTrainableWeights&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(e,t,n={}){const a=null==n.batchSize?32:n.batchSize;Hh(a);const i=this.standardizeUserDataXY(e,t,!0,a);try{const e=i[0].concat(i[1]);this.makeTestFunction();const t=this.testFunction;return zo(this.testLoop(t,e,a,n.verbose,n.steps))}finally{Qh(i[0],e),Qh(i[1],t)}}async evaluateDataset(e,t){return this.makeTestFunction(),async function(e,t,n){const a=null!=(n=n||{}).batches,i=e.testFunction;let s=[];if(n.verbose>0)throw new To("Verbose mode is not implemented yet.");x(!a||n.batches>0&&Number.isInteger(n.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(n.batches)}`);const r="function"==typeof t.next?t:await t.iterator();let o=0,l=0;for(;!a||l<n.batches;){const t=await r.next();if(s=kn(()=>{if(t.value){const{xs:n,ys:a}=Gh(e,t.value),r=n.concat(a),c=kn(()=>i(r));if(xn(r),0===l)for(let e=0;e<c.length;++e)s.push($i(0));const u=r[0].shape[0];for(let e=0;e<c.length;++e){const t=c[e],n=s[e];s[e]=kn(()=>fa(s[e],va(u,t))),l>0&&xn(n)}xn(c),o+=u,++l}return s}),t.done){a&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${n.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let e=0;e<s.length;++e){const t=s[e];s[e]=ga(s[e],o),xn(t)}return zo(s)}(this,e,t)}checkNumSamples(e,t,n,a="steps"){let i;if(null!=n){if(i=null,null!=t)throw new Io(`If ${a} is set, batchSize must be null or undefined.Got batchSize = ${t}`)}else{if(null==e)throw new Io(`Either the input data should have a defined shape, or ${a} shoud be specified.`);i=Array.isArray(e)?e[0].shape[0]:e.shape[0]}return i}execute(e,t){if(Array.isArray(t)&&0===t.length)throw new Io("`outputs` is an empty Array, which is not allowed.");const n=Array.isArray(t),a=n?t:[t],i=this.retrieveSymbolicTensors(a),s=new kc;if(e instanceof Ot&&(e=[e]),Array.isArray(e)){if(e.length!==this.inputs.length)throw new Io(`The number of inputs provided (${e.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let t=0;t<this.inputs.length;++t)s.add(this.inputs[t],e[t])}else for(const t of this.inputs){const n=e[t.name];if(null==n)throw new Io(`No value is provided for the model's input ${t.name}`);s.add(t,n)}const r=Nc(i,s);return n?r:r[0]}retrieveSymbolicTensors(e){const t=jo(null,e.length);let n=e.length;for(const a of this.layers){const i=Array.isArray(a.output)?a.output:[a.output],s=i.map(e=>e.name);for(let a=0;a<e.length;++a){const r=s.indexOf(e[a]);if(-1!==r&&(t[a]=i[r],n--),0===n)break}if(0===n)break}if(n>0){const n=[];throw t.forEach((t,a)=>{null==t&&n.push(e[a])}),new Io(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(n)}`)}return t}predictLoop(e,t=32,n=!1){return kn(()=>{const a=this.checkNumSamples(e);if(n)throw new To("Verbose predictLoop() is not implemented yet.");const i=Yh(a,t),s=this.outputs.map(e=>[]);for(let t=0;t<i.length;++t){kn(()=>{const n=i[t][0],a=i[t][1],s=Jh(e,n,a),r=[];if(Array.isArray(s))for(let e=0;e<s.length;++e)r.push({key:this.inputs[e],value:s[e]});else r.push({key:this.inputs[0],value:s});const o=new kc(r);return Nc(this.outputs,o)}).forEach((e,t)=>s[t].push(e))}return zo(s.map(e=>Fa(e,0)))})}predict(e,t={}){const n=Xh(e);ap(n,this.inputNames,this.feedInputShapes,!1);try{const e=null==t.batchSize?32:t.batchSize;return Hh(e),this.predictLoop(n,e)}finally{Qh(n,e)}}predictOnBatch(e){ap(e,this.inputNames,this.feedInputShapes,!0);const t=(Array.isArray(e)?e[0]:e).shape[0];return this.predictLoop(e,t)}standardizeUserDataXY(e,t,n=!0,a){if(null==this.optimizer_)throw new No("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");const i=[];for(let e=0;e<this.feedOutputShapes.length;++e){const t=this.feedOutputShapes[e];this.feedLossFns[e]===mh?i.push(t.slice(0,t.length-1).concat([1])):i.push(t)}if(function(e,t){const n=Bo(e.map(e=>e.shape[0]));n.sort();const a=Bo(t.map(e=>e.shape[0]));if(a.sort(),n.length>1)throw new Io(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(e.map(e=>e.shape))}`);if(a.length>1)throw new Io(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(e=>e.shape))}`);if(n.length>0&&a.length>0&&!I(n,a))throw new Io(`Input Tensors should have the same number of samples as target Tensors. Found ${n[0]} input sample(s) and ${a[0]} target sample(s).`)}(e=np(e,this.feedInputNames,this.feedInputShapes,!1,"input"),t=np(t,this.feedOutputNames,i,!1,"target")),function(e,t,n){const a=[hh,gh,fh];for(let i=0;i<e.length;++i){const s=e[i],r=t[i],o=n[i];if(null!=r){if(r===fh&&1===s.shape[s.shape.length-1])throw new Io(`You are passing a target array of shape ${s.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(-1!==a.indexOf(r)){const e=s.shape.slice(1),t=o.slice(1);for(let n=0;n<e.length;++n){const a=e[n],i=t[n];if(null!=i&&a!==i)throw new Io(`A target Tensor with shape ${s.shape} was passed for an output of shape ${o}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}(t,this.feedLossFns,this.feedOutputShapes),this.stateful&&null!=a&&a>0&&e[0].shape[0]%a!==0)throw new Io(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${a}. Found: ${e[0].shape[0]} sample(s).`);return[e,t]}async standardizeUserData(e,t,n,a,i=!0,s){const[r,o]=this.standardizeUserDataXY(e,t,i,s);if(null!=n)throw new Error("sample weight is not supported yet.");let l=null;if(null!=a){const e=Bh(a,this.outputNames);l=[];for(let t=0;t<e.length;++t)l.push(await Uh(o[t],0,e[t]))}return[r,o,l]}testLoop(e,t,n,a=0,i){return kn(()=>{const s=this.checkNumSamples(t,n,i,"steps"),r=[];if(a>0)throw new To("Verbose mode is not implemented yet.");if(null!=i)throw new To("steps mode in testLoop() is not implemented yet");{const a=Yh(s,n),i=ur(vl(0,s));for(let n=0;n<a.length;++n){const s=a[n][0],o=a[n][1],l=xl(i,s,o-s),c=Zh(t,l),u=e(c);if(0===n)for(let e=0;e<u.length;++e)r.push($i(0));for(let e=0;e<u.length;++e){const t=u[e];r[e]=fa(r[e],va(o-s,t))}}for(let e=0;e<r.length;++e)r[e]=ga(r[e],s)}return r})}getDedupedMetricsNames(){const e=this.metricsNames,t=[];for(let n=0;n<e.length;++n){const a=e[n];let i=a;if(Eo(e,a)>1){i+=`_${Eo(e.slice(0,n),a)}`}t.push(i)}return t}makeTrainFunction(){return e=>{const t=[],n=e.slice(0,this.inputs.length),a=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=e.slice(this.inputs.length+this.outputs.length,this.inputs.length+2*this.outputs.length),s=[],r=this.collectedTrainableWeights.map(e=>e.read());return[this.optimizer_.minimize(()=>{const e=[];for(let t=0;t<this.inputs.length;++t)e.push({key:this.inputs[t],value:n[t]});const r=new kc(e),o=Nc(this.outputs,r,{training:!0});let l;for(let e=0;e<this.lossFunctions.length;++e){let n=(0,this.lossFunctions[e])(a[e],o[e]);null!=i[e]&&(n=Wh(n,i[e]));const s=is(n);t.push(s),l=0===e?n:fa(l,n)}for(let e=0;e<this.metricsTensors.length;++e){let n;if(this.outputs.length>1&&e<this.outputs.length)n=t[e];else{const t=this.metricsTensors[e][0],i=this.metricsTensors[e][1];n=is(t(a[i],o[i]))}Sn(n),s.push(n)}return l=is(l),this.calculateLosses().forEach(e=>{l=fa(l,e)}),l},!0,r)].concat(s)}}makeTestFunction(){this.testFunction=e=>kn(()=>{const t=[];let n;const a=e.slice(0,this.inputs.length),i=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),s=[];for(let e=0;e<this.inputs.length;++e)s.push({key:this.inputs[e],value:a[e]});const r=new kc(s),o=Nc(this.outputs,r);for(let e=0;e<this.lossFunctions.length;++e){const a=this.lossFunctions[e],s=is(a(i[e],o[e]));n=0===e?s:fa(n,s),t.push(n)}for(let e=0;e<this.metricsTensors.length;++e){const n=this.metricsTensors[e][0],a=this.metricsTensors[e][1],s=is(n(i[a],o[a]));t.push(s)}return t})}async fit(e,t,n={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");let a,i,s,r,o,l,c,u,h;this.isTraining=!0;try{const p=null==n.batchSize?32:n.batchSize;Hh(p);const d=!1,f=await this.standardizeUserData(e,t,n.sampleWeight,n.classWeight,d,p);a=f[0],i=f[1],h=f[2];let m,g=!1;if(null!=n.validationData&&n.validationData.length>0){if(g=!0,2!==n.validationData.length)throw 3===n.validationData.length?new To("validationData including sample weights is not supported yet."):new Io(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${n.validationData} is invalid.`);o=n.validationData[0],l=n.validationData[1];const e=!0,t=await this.standardizeUserData(o,l,null,null,e,p);c=t[0],u=t[1],m=c.concat(u)}else if(null!=n.validationSplit&&n.validationSplit>0&&n.validationSplit<1){g=!0;const e=Math.floor(a[0].shape[0]*(1-n.validationSplit)),t=a[0].shape[0];c=Jh(a,e,t),s=a,a=Jh(a,0,e),u=Jh(i,e,t),r=i,i=Jh(i,0,e),m=c.concat(u)}else null!=n.validationSteps&&(g=!0);const v=a.concat(i).concat(h);this.checkTrainableWeightsConsistency();const y=this.makeTrainFunction(),b=this.getDedupedMetricsNames();let w,k;g?(this.makeTestFunction(),w=this.testFunction,k=b.slice().concat(b.map(e=>"val_"+e))):(w=null,m=[],k=b.slice());const x=rh(n.callbacks,n.yieldEvery);return await this.fitLoop(y,v,b,p,n.epochs,n.verbose,x,w,m,n.shuffle,k,n.initialEpoch,null,null)}finally{this.isTraining=!1,Qh(a,e),Qh(i,t),Qh(s,e),Qh(r,t),Qh(c,o),Qh(u,l),null!=h&&xn(h)}}async fitLoop(e,t,n,a,i,s,r,o,l,c,u,h,p,d){null==a&&(a=32),null==i&&(i=1),null==c&&(c=!0),null==h&&(h=0);let f=!1;if(null!=o&&null!=l&&(f=!0),null!=d&&(f=!0,null==p))throw new Io("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");const m=this.checkNumSamples(t,a,p,"steps_per_epoch");let g;null!=m&&(g=vl(0,m)),null==s&&(s=1);const{callbackList:v,history:y}=lh(r,s,i,h,m,p,a,f,u);v.setModel(this),this.history=y,await v.onTrainBegin(),this.stopTraining_=!1;for(let s=h;s<i;++s){await v.onEpochBegin(s);const i={};if(null!=p)throw new To("stepsPerEpoch mode is not implemented yet.");{if("batch"===c)throw new To("batch shuffling is not implemneted yet");c&&w(g);const s=ur(g),r=Yh(m,a);for(let c=0;c<r.length;++c){const u={};if(await v.onBatchBegin(c,u),kn(()=>{const h=r[c][0],p=r[c][1],d=xl(s,h,p-h);u.batch=c,u.size=p-h;const m=Zh(t,d),g=e(m);for(let e=0;e<n.length;++e){const t=n[e],a=g[e];u[t]=a,Sn(a)}if(c===r.length-1&&f){const e=this.testLoop(o,l,a);for(let t=0;t<n.length;++t){const a=n[t],s=e[t];Sn(s),i["val_"+a]=s}}}),await v.onBatchEnd(c,u),Qu(u),this.stopTraining_)break}s.dispose()}if(await v.onEpochEnd(s,i),this.stopTraining_)break}return await v.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(e,t){return Kh(this,e,t)}async trainOnBatch(e,t){const n=await this.standardizeUserData(e,t),a=n[0],i=n[1],s=this.makeTrainFunction()(a.concat(i)),r=[];for(const e of s){const t=await e.data();r.push(t[0])}return xn(s),Qh(n[0],e),Qh(n[1],t),zo(r)}getNamedWeights(e){const t=[],n=null!=e&&e.trainableOnly,a=n?this.trainableWeights:this.weights,i=this.getWeights(n);for(let e=0;e<a.length;++e)n&&!a[e].trainable||t.push({name:a[e].originalName,tensor:i[e]});return t}set stopTraining(e){this.stopTraining_=e}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(e){this.optimizer_!==e&&(this.optimizer_=e,this.isOptimizerOwned=!1)}dispose(){const e=super.dispose();if(0===e.refCountAfterDispose&&null!=this.optimizer&&this.isOptimizerOwned){const t=wn().numTensors;this.optimizer_.dispose(),e.numDisposedVariables+=t-wn().numTensors}return e}getLossIdentifiers(){let e;if("string"==typeof this.loss)e=Do(this.loss);else if(Array.isArray(this.loss)){for(const e of this.loss)if("string"!=typeof e)throw new Error("Serialization of non-string loss is not supported.");e=this.loss.map(e=>Do(e))}else{const t=Object.keys(this.loss);e={};const n=this.loss;for(const a of t){if("string"!=typeof n[a])throw new Error("Serialization of non-string loss is not supported.");e[a]=Do(n[a])}}return e}getMetricIdentifiers(){if("string"==typeof this.metrics||"function"==typeof this.metrics)return[Do(Ch(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(e=>Do(Ch(e)));{const e={};for(const t in this.metrics)e[t]=Do(Ch(this.metrics[t]));return e}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(e){if(null!=e.weighted_metrics)throw new Error("Loading weight_metrics is not supported yet.");if(null!=e.loss_weights)throw new Error("Loading loss_weights is not supported yet.");if(null!=e.sample_weight_mode)throw new Error("Loading sample_weight_mode is not supported yet.");const t=ch(Rh(e.optimizer_config));let n,a;if("string"==typeof e.loss)n=Lo(e.loss);else if(Array.isArray(e.loss))n=e.loss.map(e=>Lo(e));else if(null!=e.loss){n={};for(const t in e.loss)n[t]=Lo(e.loss[t])}if(Array.isArray(e.metrics))a=e.metrics.map(e=>Lo(e));else if(null!=e.metrics){a={};for(const t in e.metrics)a[t]=Lo(e.metrics[t])}this.compile({loss:n,metrics:a,optimizer:t})}async save(e,t){if("string"==typeof e){const t=(n=e,Fn.getSaveHandlers(n));if(0===t.length)throw new Io(`Cannot find any save handlers for URL '${e}'`);if(t.length>1)throw new Io(`Found more than one (${t.length}) save handlers for URL '${e}'`);e=t[0]}var n;if(null==e.save)throw new Io("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");const a=await Nn(this.getNamedWeights(t)),i={modelTopology:this.toJSON(null,!1),format:"layers-model",generatedBy:`TensorFlow.js tfjs-layers v${Oh}`,convertedBy:null};if(null!=t&&t.includeOptimizer&&null!=this.optimizer){i.trainingConfig=this.getTrainingConfig();const e="optimizer",{data:t,specs:n}=await Nn(await this.optimizer.getWeights(),e);a.specs.push(...n),a.data=(s=[a.data,t],yn.join(s))}var s;if(null!=this.userDefinedMetadata){const e=!0;Ah(this.userDefinedMetadata,this.name,e),i.userDefinedMetadata=this.userDefinedMetadata}return i.weightData=a.data,i.weightSpecs=a.specs,e.save(i)}setUserDefinedMetadata(e){Ah(e,this.name),this.userDefinedMetadata=e}getUserDefinedMetadata(){return this.userDefinedMetadata}}ip.className="Model",to(ip);class sp extends ip{}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
async function rp(e,t){if(null==t&&(t={}),"string"==typeof e){const i=(n=e,a=t,Fn.getLoadHandlers(n,a));if(0===i.length)i.push(function(e,t){return go(e,t)}
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(e,t));else if(i.length>1)throw new Io(`Found more than one (${i.length}) load handlers for URL '${e}'`);e=i[0]}var n,a;return async function(e,t,n){null==n&&(n={});if(null==e.load)throw new Io("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");const a=await e.load();let i=a.modelTopology;null!=i.model_config&&(i=i.model_config);const s=null==n.strict||n.strict,r=null!=a.weightData&&null!=a.weightSpecs&&s,o=ch(Rh(i),t,r),l=a.trainingConfig;null!=l&&o.loadTrainingConfig(l);null!=a.userDefinedMetadata&&o.setUserDefinedMetadata(a.userDefinedMetadata);if(null!=a.weightData){if(null==a.weightSpecs)throw new Io("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");const{modelWeights:e,optimizerWeights:t}=function(e,t){const n=function(e,t){const n=new yn(e),a={};let i=0;for(const e of t){const t=In(e,(e,t)=>n.slice(i+e,i+t));a[e.name]=Tn(e,n.slice(i,i+t)),i+=t}return a}(e,t),a={},i=[];return t.forEach(e=>{"optimizer"===e.group?i.push({name:e.name,tensor:n[e.name]}):a[e.name]=n[e.name]}),{modelWeights:a,optimizerWeights:i}}(a.weightData,a.weightSpecs);o.loadWeights(e,s),null!=o.optimizer&&t.length>0&&await o.optimizer.setWeights(t),xn(e),xn(t.map(e=>e.tensor))}return o}(e,void 0,t)}sp.className="Functional",to(sp);class op extends ip{constructor(e){if(super({inputs:[],outputs:[]}),e=e||{},this.trainable=!0,this.built=!1,this.name=null!=e.name?e.name:Yo("sequential_"),null!=e.layers)for(const t of e.layers)this.add(t)}checkShape(e){if(e.inboundNodes[0].outputTensors[0].shape.some(e=>e<0))throw new Io(`Negative dimension size caused by adding layer ${e.name} with input shape [${e.inboundNodes[0].inputTensors[0].shape}]`)}add(e){const t=e instanceof op||e instanceof ip;let n;if(t){if(n=e,1!==n.outputs.length)throw new Io("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(1!==n.inputs.length)throw new Io("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(0===this.outputs.length){if(0===e.inboundNodes.length){if(null==e.batchInputShape)throw new Io("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");const t=function(e){if(null==e.batchShape&&null==e.shape)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(null!=e.batchShape&&null!=e.shape)throw new Io("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=e.batchShape;null!=e.shape&&null==t&&(t=[null].concat(e.shape));let n=e.dtype;return null==n&&(n="float32"),new wc({batchInputShape:t,name:e.name,dtype:n,sparse:e.sparse}).inboundNodes[0].outputTensors[0]}({batchShape:e.batchInputShape,dtype:e.dtype,name:e.name+"_input"});e.apply(t)}if(t)this.outputs=n.outputs,this.inputs=n.inputs;else{if(1!==e.inboundNodes.length)throw new Io(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${e.name} which has ${e.inboundNodes.length} pre-existing inbound connections.`);if(1!==e.inboundNodes[0].outputTensors.length)throw new Io("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[e.inboundNodes[0].outputTensors[0]],this.inputs=bc(this.outputs[0])}this.inboundNodes=[],new gc({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:jo(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(e=>e.shape),outputShapes:this.outputs[0].shape})}else{const t=e.apply(this.outputs[0]);if(Array.isArray(t))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[t],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(e),this.built=!1}pop(){if(0===this.layers.length)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),0===this.layers.length)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{const e=this.layers.length-1;this.layers[e].outboundNodes=[],this.outputs=[this.layers[e].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(e,t){return null==this.model&&this.build(),this.model.call(e,t)}build(e){if(oc(e),0===this.inputs.length||0===this.outputs.length)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new ip({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(e,t,n=console.log){this.built||this.build(),super.summary(e,t,n)}setWeights(e){null==this.model&&this.build(),this.model.setWeights(e)}evaluate(e,t,n={}){if(!this.built)throw new No("The model needs to be compiled before being used.");return this.model.evaluate(e,t,n)}async evaluateDataset(e,t){if(!this.built)throw new No("The model needs to be compiled before being used.");return this.model.evaluateDataset(e,t)}predict(e,t={}){return null==this.model&&this.build(),this.model.predict(e,t)}predictOnBatch(e){return null==this.model&&this.build(),this.model.predictOnBatch(e)}compile(e){this.build(),this.model.compile(e),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return null==this.model?void 0:this.model.optimizer}set optimizer(e){this.model.optimizer=e}async fit(e,t,n={}){if(!this.built)throw new No("The model needs to be compiled before being used.");return this.model.fit(e,t,n)}async fitDataset(e,t){if(!this.built)throw new No("The model needs to be compiled before being used.");return this.model.fitDataset(e,t)}async trainOnBatch(e,t){return this.model.trainOnBatch(e,t)}static fromConfig(e,t,n={},a=!1){let i,s={};if(t instanceof Array){if(null==t[0].className||"Merge"===t[0].className)throw new Io("Legacy serialization format not supported yet.");i=t}else x(null!=t.layers,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),i=t.layers,delete t.layers,s=t;const r=new e(s);if(!(r instanceof op))throw new To(`Sequential.fromConfig called on non-Sequential input: ${r}`);for(const e of i){const t=ch(e,void 0,a);a&&t.setFastWeightInitDuringBuild(!0),r.add(t)}return r}set stopTraining(e){if(null==this.model)throw new Io("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=e}get stopTraining(){if(null==this.model)throw new Io("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){const e=[];for(const t of this.layers){const n={};n.className=t.getClassName(),n.config=t.getConfig(),e.push(n)}return{name:this.name,layers:e}}}op.className="Sequential",to(op);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
let lp=class extends Qr{getConfig(){return{}}};class cp extends lp{apply(e,t=1){return function(e,t=1){if(1!==t)throw new To(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return vi(e)}(e,t)}}cp.className="elu",to(cp);class up extends lp{apply(e){return Ys(e)}}up.className="selu",to(up);class hp extends lp{apply(e){return Ks(e)}}hp.className="relu",to(hp);class pp extends lp{apply(e){return kn(()=>os(6,Ks(e)))}}pp.className="relu6",to(pp);class dp extends lp{apply(e){return e}}dp.className="linear",to(dp);class fp extends lp{apply(e){return La(e)}}fp.className="sigmoid",to(fp);class mp extends lp{apply(e){return function(e){return kn(()=>{const t=fa(.5,va(.2,e));return Ka(t,0,1)})}(e)}}mp.className="hardSigmoid",to(mp);class gp extends lp{apply(e){return Ji(e)}}gp.className="softplus",to(gp);class vp extends lp{apply(e){return function(e){return kn(()=>ga(e,fa(ya(e),1)))}(e)}}vp.className="softsign",to(vp);class yp extends lp{apply(e){return Ra(e)}}yp.className="tanh",to(yp);let bp=class extends lp{apply(e,t=-1){return sr(e,t)}};bp.className="softmax",to(bp);class wp extends lp{apply(e,t=-1){return Yi(e,t)}}wp.className="logSoftmax",to(wp);class kp extends lp{apply(e){return kn(()=>kn(()=>{const t=Math.sqrt(2),n=va(.5,fa(1,yi(ga(e,t))));return va(e,n)}))}}kp.className="gelu",to(kp);class xp extends lp{apply(e){return kn(()=>va(.5,va(e,fa(1,Ra(va(Ci(ga(2,Math.PI)),fa(e,va(.044715,Ti(e,3)))))))))}}xp.className="gelu_new",to(xp);class Sp extends lp{apply(e){return kn(()=>va(e,Ra(Ji(e))))}}Sp.className="mish",to(Sp);class Np extends lp{apply(e,t=1){return kn(()=>va(La(va(e,t)),e))}}function Ip(e){return e.getClassName()}function Tp(e,t={}){return Oo(e,eo.getMap().classNameMap,t,"activation")}function $p(e){if(null==e){const e={className:"linear",config:{}};return Tp(e)}if("string"==typeof e){const t={};return t.className=e,t.config={},Tp(t)}return e instanceof lp?e:Tp(e)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */Np.className="swish",to(Np);class Cp extends Qr{}class jp extends Cp{constructor(e){super(),function(e){if(null!=e&&"object"!=typeof e)throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${e}`)}(e),this.l1=null==e||null==e.l1?.01:e.l1,this.l2=null==e||null==e.l2?.01:e.l2,this.hasL1=0!==this.l1,this.hasL2=0!==this.l2}apply(e){return kn(()=>{let t=ss([1]);return this.hasL1&&(t=fa(t,Ai(va(this.l1,ya(e))))),this.hasL2&&(t=fa(t,Ai(va(this.l2,El(e))))),Aa(t,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(e,t){return new e({l1:t.l1,l2:t.l2})}}jp.className="L1L2",to(jp);const Ap={l1l2:"L1L2"};function Ep(e){return Ro(e)}function zp(e,t={}){return Oo(e,eo.getMap().classNameMap,t,"regularizer")}function Fp(e){if(null==e)return null;if("string"==typeof e){return zp({className:e in Ap?Ap[e]:e,config:{}})}return e instanceof Cp?e:zp(e)}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */class Dp extends yc{constructor(e){super(null==e?{}:e),this.supportsMasking=!0,null!=e&&(this.maxValue=e.maxValue)}call(e,t){e=rc(e);let n=Ks(e);return null!=this.maxValue&&(n=Ka(n,0,this.maxValue)),n}computeOutputShape(e){return e}getConfig(){const e={maxValue:this.maxValue},t=super.getConfig();return Object.assign(e,t),e}}Dp.className="ReLU",to(Dp);class Lp extends yc{constructor(e){super(null==e?{}:e),this.DEFAULT_ALPHA=.3,null==e&&(e={}),this.alpha=null==e.alpha?this.DEFAULT_ALPHA:e.alpha}call(e,t){const n=rc(e);return Ui(n,this.alpha)}computeOutputShape(e){return e}getConfig(){const e={alpha:this.alpha},t=super.getConfig();return Object.assign(e,t),e}}Lp.className="LeakyReLU",to(Lp);class Mp extends yc{constructor(e){if(super(null==e?{}:e),this.DEFAULT_ALPHA_INITIALIZER="zeros",null==e&&(e={}),this.supportsMasking=!0,this.alphaInitializer=ac(e.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=Fp(e.alphaRegularizer),this.alphaConstraint=Yu(e.alphaConstraint),null==e.sharedAxes)this.sharedAxes=null;else if(Array.isArray(e.sharedAxes))this.sharedAxes=e.sharedAxes;else{if("number"!=typeof e.sharedAxes)throw new Io(`Expected sharedAxes to be a number or an array of numbers, but got ${e.sharedAxes}`);this.sharedAxes=[e.sharedAxes]}}build(e){const t=(e=oc(e)).slice(1);if(null!=this.sharedAxes)for(const e of this.sharedAxes)t[e-1]=1;this.alpha=this.addWeight("alpha",t,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);const n={};if(null!=this.sharedAxes)for(let t=1;t<e.length;++t)n[t]=e[t];this.inputSpec=[new dc({ndim:e.length,axes:n})],this.built=!0}call(e,t){return e=rc(e),fs(e,this.alpha.read())}getConfig(){const e={alphaInitializer:nc(this.alphaInitializer),alphaRegularizer:Ep(this.alphaRegularizer),alphaConstraint:Ju(this.alphaConstraint),sharedAxes:this.sharedAxes},t=super.getConfig();return Object.assign(e,t),e}}Mp.className="PReLU",to(Mp);class Rp extends yc{constructor(e){if(super(null==e?{}:e),this.DEFAULT_ALPHA=1,null==e&&(e={}),null!=e.alpha&&e.alpha!==this.DEFAULT_ALPHA)throw new To(`Non-default alpha value (${e.alpha}) is not supported by the ELU layer yet.`);this.alpha=null==e.alpha?this.DEFAULT_ALPHA:e.alpha}call(e,t){const n=rc(e);return vi(n)}computeOutputShape(e){return e}getConfig(){const e={alpha:this.alpha},t=super.getConfig();return Object.assign(e,t),e}}Rp.className="ELU",to(Rp);class _p extends yc{constructor(e){super(null==e?{}:e),this.DEFAULT_THETA=1,null==e&&(e={}),this.theta=null==e.theta?this.DEFAULT_THETA:e.theta}call(e,t){const n=rc(e);return va(n,pa(Oi(n,this.theta),"float32"))}computeOutputShape(e){return e}getConfig(){const e={theta:this.theta},t=super.getConfig();return Object.assign(e,t),e}}_p.className="ThresholdedReLU",to(_p);class Op extends yc{constructor(e){super(null==e?{}:e),this.DEFAULT_AXIS=1,null==e&&(e={}),this.softmax=(new bp).apply,this.axis=null==e.axis?this.DEFAULT_AXIS:e.axis}call(e,t){return kn(()=>{let n=rc(e);const a=t.mask;if(null!=a){const e=va(Zi(rs(n.shape),pa(a,n.dtype)),$i(-1e9));n=fa(n,e)}return this.axis instanceof Array?this.axis.length>1?Fi(Zi(n,Xi(n,this.axis,!0))):this.softmax(n,this.axis[0]):this.softmax(n,this.axis)})}computeOutputShape(e){return e}getConfig(){const e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function Pp(e,t,n){if("number"==typeof e)return jo(e,t);if(e.length!==t)throw new Io(`The ${n} argument must be an integer or tuple of ${t} integers. Received: ${e.length} elements.`);for(let a=0;a<t;++a){const i=e[a];if(!dl(i))throw new Io(`The ${n} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(e)} including a non-integer number ${i}`)}return e}function Bp(e,t,n,a,i=1){if(null==e)return e;let s;return s="same"===n?e:e-(t+(t-1)*(i-1))+1,Math.floor((s+a-1)/a)}function Up(e,t,n,a){if(null==e)return null;if("valid"===a)e=e*t+gl([n-t,0]);else{if("same"!==a)throw new Io(`Unsupport padding mode: ${a}.`);e*=t}return e}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */function Wp(e,t){return kn(()=>(il(t),"channelsFirst"===t?mr(e,[0,2,3,1]):e))}function Gp(e,t){return kn(()=>(il(t),"channelsFirst"===t?mr(e,[0,2,3,4,1]):e))}function Vp(e,t,n,a=[1,1],i="valid",s,r,o=null){return kn(()=>{if(null==s&&(s="channelsLast"),il(s),3!==e.rank&&4!==e.rank)throw new Io(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${e.rank}.`);if(3!==t.rank&&4!==t.rank)throw new Io(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${e.rank}.`);let l=Wp(e,s);if("causal"===i)throw new To("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=xr({x:l,filter:t,strides:a,pad:"same"===i?"same":"valid",dilations:r,dataFormat:"NHWC",bias:n,activation:o}),"channelsFirst"===s&&(l=mr(l,[0,3,1,2])),l})}Op.className="Softmax",to(Op);class Kp extends yc{constructor(e,t){if(super(t),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",Kp.verifyArgs(t),this.rank=e,Vo(this.rank,"rank"),1!==this.rank&&2!==this.rank&&3!==this.rank)throw new To(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=Pp(t.kernelSize,e,"kernelSize"),this.strides=Pp(null==t.strides?1:t.strides,e,"strides"),this.padding=null==t.padding?"valid":t.padding,sl(this.padding),this.dataFormat=null==t.dataFormat?"channelsLast":t.dataFormat,il(this.dataFormat),this.activation=$p(t.activation),this.useBias=null==t.useBias||t.useBias,this.biasInitializer=ac(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=Yu(t.biasConstraint),this.biasRegularizer=Fp(t.biasRegularizer),this.activityRegularizer=Fp(t.activityRegularizer),this.dilationRate=Pp(null==t.dilationRate?1:t.dilationRate,e,"dilationRate"),1===this.rank&&Array.isArray(this.dilationRate)&&1!==this.dilationRate.length)throw new Io(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(2===this.rank){if("number"==typeof this.dilationRate)this.dilationRate=[this.dilationRate,this.dilationRate];else if(2!==this.dilationRate.length)throw new Io(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(3===this.rank)if("number"==typeof this.dilationRate)this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(3!==this.dilationRate.length)throw new Io(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}static verifyArgs(e){if(Ao("kernelSize"in e,"required key 'kernelSize' not in config"),"number"!=typeof e.kernelSize&&!Go(e.kernelSize,"number",1,3))throw new Io(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(e.kernelSize)}.`)}getConfig(){const e={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:Ip(this.activation),useBias:this.useBias,biasInitializer:nc(this.biasInitializer),biasRegularizer:Ep(this.biasRegularizer),activityRegularizer:Ep(this.activityRegularizer),biasConstraint:Ju(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}}class qp extends Kp{constructor(e,t){super(e,t),this.kernel=null,qp.verifyArgs(t),this.filters=t.filters,Vo(this.filters,"filters"),this.kernelInitializer=ac(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=Yu(t.kernelConstraint),this.kernelRegularizer=Fp(t.kernelRegularizer)}build(e){e=oc(e);const t="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[t])throw new Io(`The channel dimension of the input should be defined. Found ${e[t]}`);const n=e[t],a=this.kernelSize.concat([n,this.filters]);this.kernel=this.addWeight("kernel",a,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[t]:n}}],this.built=!0}call(e,t){return kn(()=>{let t;e=rc(e);const n=null==this.bias?null:this.bias.read(),a=qo(this.activation.getClassName());if(null!=a&&2===this.rank)t=Vp(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate,a);else{if(1===this.rank)t=function(e,t,n,a=1,i="valid",s,r=1){return kn(()=>{if(null==s&&(s="channelsLast"),il(s),3!==e.shape.length)throw new Io(`The input of a conv1dWithBias operation should be 3, but is ${e.shape.length} instead.`);if(3!==t.shape.length)throw new Io(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(null!=n&&1!==n.shape.length)throw new Io(`The bias for a conv1dWithBias operation should be 1, but is ${n.shape.length} instead`);if("channelsFirst"===s&&(e=mr(e,[0,2,1])),"causal"===i)throw new To("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let o=Xa(e,t,a,"same"===i?"same":"valid","NWC",r);return null!=n&&(o=Fl(o,n)),o})}(e,this.kernel.read(),n,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(2===this.rank)t=Vp(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else{if(3!==this.rank)throw new To("convolutions greater than 3D are not implemented yet.");t=function(e,t,n,a=[1,1,1],i="valid",s,r){return kn(()=>{if(null==s&&(s="channelsLast"),il(s),4!==e.rank&&5!==e.rank)throw new Io(`conv3dWithBias expects input to be of rank 4 or 5, but received ${e.rank}.`);if(4!==t.rank&&5!==t.rank)throw new Io(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${e.rank}.`);let o=Gp(e,s);if("causal"===i)throw new To("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return o=ti(o,t,a,"same"===i?"same":"valid","NDHWC",r),null!=n&&(o=Fl(o,n)),"channelsFirst"===s&&(o=mr(o,[0,4,1,2,3])),o})}(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate)}null!=this.activation&&(t=this.activation.apply(t))}return t})}computeOutputShape(e){e=oc(e);const t=[],n="channelsLast"===this.dataFormat?e.slice(1,e.length-1):e.slice(2);for(let e=0;e<n.length;++e){const a=Bp(n[e],this.kernelSize[e],this.padding,this.strides[e],"number"==typeof this.dilationRate?this.dilationRate:this.dilationRate[e]);t.push(a)}let a=[e[0]];return"channelsLast"===this.dataFormat?(a=a.concat(t),a.push(this.filters)):(a.push(this.filters),a=a.concat(t)),a}getConfig(){const e={filters:this.filters,kernelInitializer:nc(this.kernelInitializer),kernelRegularizer:Ep(this.kernelRegularizer),kernelConstraint:Ju(this.kernelConstraint)},t=super.getConfig();return Object.assign(e,t),e}static verifyArgs(e){if(!("filters"in e)||"number"!=typeof e.filters||e.filters<1)throw new Io(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(e.filters)}`)}}class Hp extends qp{constructor(e){super(2,e),Hp.verifyArgs(e)}getConfig(){const e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if("number"!=typeof e.kernelSize&&!Go(e.kernelSize,"number",1,2))throw new Io(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(e.kernelSize)}.`)}}Hp.className="Conv2D",to(Hp);class Jp extends qp{constructor(e){super(3,e),Jp.verifyArgs(e)}getConfig(){const e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if("number"!=typeof e.kernelSize&&(!Array.isArray(e.kernelSize)||1!==e.kernelSize.length&&3!==e.kernelSize.length))throw new Io(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(e.kernelSize)}.`)}}Jp.className="Conv3D",to(Jp);class Zp extends Hp{constructor(e){if(super(e),this.inputSpec=[new dc({ndim:4})],"same"!==this.padding&&"valid"!==this.padding)throw new Io(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if(4!==(e=oc(e)).length)throw new Io("Input should have rank 4; Received input shape: "+JSON.stringify(e));const t="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[t])throw new Io("The channel dimension of the inputs should be defined. Found `None`.");const n=e[t],a=this.kernelSize.concat([this.filters,n]);this.kernel=this.addWeight("kernel",a,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new dc({ndim:4,axes:{[t]:n}})],this.built=!0}call(e,t){return kn(()=>{let t=rc(e);if(4!==t.shape.length)throw new Io(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${t.shape.length}`);const n=t.shape,a=n[0];let i,s;"channelsFirst"===this.dataFormat?(i=2,s=3):(i=1,s=2);const r=n[i],o=n[s],l=this.kernelSize[0],c=this.kernelSize[1],u=this.strides[0],h=this.strides[1],p=[a,Up(r,u,l,this.padding),Up(o,h,c,this.padding),this.filters];"channelsLast"!==this.dataFormat&&(t=mr(t,[0,2,3,1]));let d=ei(t,this.kernel.read(),p,this.strides,this.padding);return"channelsLast"!==this.dataFormat&&(d=mr(d,[0,3,1,2])),null!=this.bias&&(d=Fl(d,this.bias.read(),this.dataFormat)),null!=this.activation&&(d=this.activation.apply(d)),d})}computeOutputShape(e){const t=(e=oc(e)).slice();let n,a,i;"channelsFirst"===this.dataFormat?(n=1,a=2,i=3):(n=3,a=1,i=2);const s=this.kernelSize[0],r=this.kernelSize[1],o=this.strides[0],l=this.strides[1];return t[n]=this.filters,t[a]=Up(t[a],o,s,this.padding),t[i]=Up(t[i],l,r,this.padding),t}getConfig(){const e=super.getConfig();return delete e.dilationRate,e}}Zp.className="Conv2DTranspose",to(Zp);class Yp extends Jp{constructor(e){if(super(e),this.inputSpec=[new dc({ndim:5})],"same"!==this.padding&&"valid"!==this.padding)throw new Io(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if(5!==(e=oc(e)).length)throw new Io("Input should have rank 5; Received input shape: "+JSON.stringify(e));const t="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[t])throw new Io("The channel dimension of the inputs should be defined. Found `None`.");const n=e[t],a=this.kernelSize.concat([this.filters,n]);this.kernel=this.addWeight("kernel",a,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new dc({ndim:5,axes:{[t]:n}})],this.built=!0}call(e,t){return kn(()=>{let t=rc(e);if(5!==t.shape.length)throw new Io(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${t.shape.length}`);const n=t.shape,a=n[0];let i,s,r;"channelsFirst"===this.dataFormat?(r=2,i=3,s=4):(r=1,i=2,s=3);const o=n[r],l=n[i],c=n[s],u=this.kernelSize[0],h=this.kernelSize[1],p=this.kernelSize[2],d=this.strides[0],f=this.strides[1],m=this.strides[2],g=[a,Up(o,d,u,this.padding),Up(l,f,h,this.padding),Up(c,m,p,this.padding),this.filters];"channelsLast"!==this.dataFormat&&(t=mr(t,[0,2,3,4,1]));let v=ai(t,this.kernel.read(),g,this.strides,this.padding);return"channelsLast"!==this.dataFormat&&(v=mr(v,[0,4,1,2,3])),null!==this.bias&&(v=Fl(v,this.bias.read(),this.dataFormat)),null!==this.activation&&(v=this.activation.apply(v)),v})}computeOutputShape(e){const t=(e=oc(e)).slice();let n,a,i,s;"channelsFirst"===this.dataFormat?(n=1,a=2,i=3,s=4):(n=4,a=1,i=2,s=3);const r=this.kernelSize[0],o=this.kernelSize[1],l=this.kernelSize[2],c=this.strides[0],u=this.strides[1],h=this.strides[2];return t[n]=this.filters,t[a]=Up(t[a],c,r,this.padding),t[i]=Up(t[i],u,o,this.padding),t[s]=Up(t[s],h,l,this.padding),t}getConfig(){const e=super.getConfig();return delete e.dilationRate,e}}Yp.className="Conv3DTranspose",to(Yp);class Xp extends qp{constructor(e,t){if(super(e,t),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,null==t.filters)throw new Io("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(null!=t.kernelInitializer||null!=t.kernelRegularizer||null!=t.kernelConstraint)throw new Io("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(null!=t.padding&&"same"!==t.padding&&"valid"!==t.padding)throw new Io(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(t.padding)}`);this.depthMultiplier=null==t.depthMultiplier?1:t.depthMultiplier,this.depthwiseInitializer=ac(t.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=Fp(t.depthwiseRegularizer),this.depthwiseConstraint=Yu(t.depthwiseConstraint),this.pointwiseInitializer=ac(t.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=Fp(t.pointwiseRegularizer),this.pointwiseConstraint=Yu(t.pointwiseConstraint)}build(e){if((e=oc(e)).length<this.rank+2)throw new Io(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(e)}`);const t="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[t]||e[t]<0)throw new Io(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(e[t])}`);const n=e[t],a=this.kernelSize.concat([n,this.depthMultiplier]),i=[];for(let e=0;e<this.rank;++e)i.push(1);i.push(n*this.depthMultiplier,this.filters);const s=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",a,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,s,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",i,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,s,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,s,this.biasConstraint):this.bias=null,this.inputSpec=[new dc({ndim:this.rank+2,axes:{[t]:n}})],this.built=!0}call(e,t){return kn(()=>{let t;if(e=rc(e),1===this.rank)throw new To("1D separable convolution is not implemented yet.");return 2===this.rank&&("channelsFirst"===this.dataFormat&&(e=mr(e,[0,2,3,1])),t=Xs(e,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(t=Fl(t,this.bias.read(),this.dataFormat)),null!=this.activation&&(t=this.activation.apply(t)),"channelsFirst"===this.dataFormat&&(t=mr(t,[0,3,1,2])),t})}getConfig(){const e=super.getConfig();return delete e.rank,delete e.kernelInitializer,delete e.kernelRegularizer,delete e.kernelConstraint,e.depthwiseInitializer=nc(this.depthwiseInitializer),e.pointwiseInitializer=nc(this.pointwiseInitializer),e.depthwiseRegularizer=Ep(this.depthwiseRegularizer),e.pointwiseRegularizer=Ep(this.pointwiseRegularizer),e.depthwiseConstraint=Ju(this.depthwiseConstraint),e.pointwiseConstraint=Ju(this.pointwiseConstraint),e}}Xp.className="SeparableConv";class Qp extends Xp{constructor(e){super(2,e)}}Qp.className="SeparableConv2D",to(Qp);class ed extends qp{constructor(e){super(1,e),ed.verifyArgs(e),this.inputSpec=[{ndim:3}]}getConfig(){const e=super.getConfig();return delete e.rank,delete e.dataFormat,e}static verifyArgs(e){if("number"!=typeof e.kernelSize&&!Go(e.kernelSize,"number",1,1))throw new Io(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(e.kernelSize)}.`)}}ed.className="Conv1D",to(ed);class td extends yc{constructor(e){super(e),"number"==typeof e.cropping?this.cropping=[[e.cropping,e.cropping],[e.cropping,e.cropping]]:"number"==typeof e.cropping[0]?this.cropping=[[e.cropping[0],e.cropping[0]],[e.cropping[1],e.cropping[1]]]:this.cropping=e.cropping,this.dataFormat=void 0===e.dataFormat?"channelsLast":e.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(e){return"channelsFirst"===this.dataFormat?[e[0],e[1],e[2]-this.cropping[0][0]-this.cropping[0][1],e[3]-this.cropping[1][0]-this.cropping[1][1]]:[e[0],e[1]-this.cropping[0][0]-this.cropping[0][1],e[2]-this.cropping[1][0]-this.cropping[1][1],e[3]]}call(e,t){return kn(()=>{if(e=rc(e),"channelsLast"===this.dataFormat){const t=Nl(e,this.cropping[0][0],e.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return Nl(t,this.cropping[1][0],e.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}{const t=Nl(e,this.cropping[0][0],e.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return Nl(t,this.cropping[1][0],e.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){const e={cropping:this.cropping,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}}td.className="Cropping2D",to(td);class nd extends yc{constructor(e){var t;super(e),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=null==e.size?this.DEFAULT_SIZE:e.size,this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,il(this.dataFormat),this.interpolation=null==e.interpolation?"nearest":e.interpolation,t=this.interpolation,Wo(Qo,"InterpolationFormat",t)}computeOutputShape(e){if("channelsFirst"===this.dataFormat){const t=null==e[2]?null:this.size[0]*e[2],n=null==e[3]?null:this.size[1]*e[3];return[e[0],e[1],t,n]}{const t=null==e[1]?null:this.size[0]*e[1],n=null==e[2]?null:this.size[1]*e[2];return[e[0],t,n,e[3]]}}call(e,t){return kn(()=>{let t=rc(e);const n=t.shape;if("channelsFirst"===this.dataFormat){t=mr(t,[0,2,3,1]);const e=this.size[0]*n[2],a=this.size[1]*n[3],i="nearest"===this.interpolation?Jr.resizeNearestNeighbor(t,[e,a]):Jr.resizeBilinear(t,[e,a]);return mr(i,[0,3,1,2])}{const e=this.size[0]*n[1],a=this.size[1]*n[2];return"nearest"===this.interpolation?Jr.resizeNearestNeighbor(t,[e,a]):Jr.resizeBilinear(t,[e,a])}})}getConfig(){const e={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}}nd.className="UpSampling2D",to(nd);class ad extends Kp{constructor(e){super(2,e),this.depthwiseKernel=null,this.depthMultiplier=null==e.depthMultiplier?1:e.depthMultiplier,this.depthwiseInitializer=ac(e.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=Yu(e.depthwiseConstraint),this.depthwiseRegularizer=Fp(e.depthwiseRegularizer)}build(e){if((e=oc(e)).length<4)throw new Io(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(e)}.`);const t="channelsFirst"===this.dataFormat?1:3;if(null==e[t]||e[t]<0)throw new Io(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${e[t]}).`);const n=e[t],a=[this.kernelSize[0],this.kernelSize[1],n,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",a,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[n*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return kn(()=>{let t=
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function(e,t,n=[1,1],a="valid",i,s){return kn(()=>{null==i&&(i="channelsLast"),il(i);let r=Wp(e,i);if(4!==e.rank)throw new Io(`Input for depthwiseConv2d is required to be 4-D, but is instead ${e.rank}-D`);if(4!==t.rank)throw new Io(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return r=ci(r,t,n,"same"===a?"same":"valid","NHWC",s),"channelsFirst"===i&&(r=mr(r,[0,3,1,2])),r})}(e=rc(e),this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(t=Fl(t,this.bias.read(),this.dataFormat)),null!=this.activation&&(t=this.activation.apply(t)),t})}computeOutputShape(e){e=oc(e);const t="channelsFirst"===this.dataFormat?e[2]:e[1],n="channelsFirst"===this.dataFormat?e[3]:e[2],a="channelsFirst"===this.dataFormat?e[1]*this.depthMultiplier:e[3]*this.depthMultiplier,i=Bp(t,this.kernelSize[0],this.padding,this.strides[0]),s=Bp(n,this.kernelSize[1],this.padding,this.strides[1]);return"channelsFirst"===this.dataFormat?[e[0],a,i,s]:[e[0],i,s,a]}getConfig(){const e=super.getConfig();return e.depthMultiplier=this.depthMultiplier,e.depthwiseInitializer=nc(this.depthwiseInitializer),e.depthwiseRegularizer=Ep(this.depthwiseRegularizer),e.depthwiseConstraint=Ju(this.depthwiseRegularizer),e}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function id(e,t,n,a){if(Array.isArray(e)){if(null!=t||null!=n)throw new Io("When inputs is an array, neither initialState or constants should be provided");null!=a&&(n=e.slice(e.length-a,e.length),e=e.slice(0,e.length-a)),e.length>1&&(t=e.slice(1,e.length)),e=e[0]}function i(e){return null==e||Array.isArray(e)?e:[e]}return{inputs:e,initialState:t=i(t),constants:n=i(n)}}function sd(e,t,n,a=!1,i,s,r=!1,o=!1){return kn(()=>{const s=t.shape.length;if(s<3)throw new Io(`Input should be at least 3D, but is ${s}D.`);const l=[1,0].concat(vl(2,s));t=mr(t,l),r&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),null!=i&&((i=pa(pa(i,"bool"),"float32")).rank===s-1&&(i=Di(i,-1)),i=mr(i,l)),a&&(t=Hs(t,0),null!=i&&(i=Hs(i,0)));const c=[];let u,h=n;const p=t.shape[0],d=fr(t);let f,m;null!=i&&(f=fr(i));for(let t=0;t<p;++t){const n=d[t],a=kn(()=>e(n,h));if(null==i)u=a[0],h=a[1];else{const e=kn(()=>{const e=f[t],n=Zi(hs(e),e);return{output:fa(va(a[0],e),va(h[0],n)),newStates:h.map((t,i)=>fa(va(a[1][i],e),va(t,n)))}});u=e.output,h=e.newStates}o&&c.push(u)}if(o){m=lr(c,1)}return[u,m,h]})}ad.className="DepthwiseConv2D",to(ad);class rd extends yc{constructor(e){let t;if(super(e),null==e.cell)throw new Io("cell property is missing for the constructor of RNN.");if(t=Array.isArray(e.cell)?new fd({cells:e.cell}):e.cell,null==t.stateSize)throw new Io("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=t,this.returnSequences=null!=e.returnSequences&&e.returnSequences,this.returnState=null!=e.returnState&&e.returnState,this.goBackwards=null!=e.goBackwards&&e.goBackwards,this._stateful=null!=e.stateful&&e.stateful,this.unroll=null!=e.unroll&&e.unroll,this.supportsMasking=!0,this.inputSpec=[new dc({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(null==this.states_){return vl(0,Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1).map(e=>null)}return this.states_}setStates(e){this.states_=e}computeOutputShape(e){ic(e)&&(e=e[0]);let t=this.cell.stateSize;Array.isArray(t)||(t=[t]);const n=t[0];let a;if(a=this.returnSequences?[e[0],e[1],n]:[e[0],n],this.returnState){const n=[];for(const a of t)n.push([e[0],a]);return[a].concat(n)}return a}computeMask(e,t){return kn(()=>{Array.isArray(t)&&(t=t[0]);const e=this.returnSequences?t:null;if(this.returnState){const t=this.states.map(e=>null);return[e].concat(t)}return e})}get states(){if(null==this.states_){const e=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,t=[];for(let n=0;n<e;++n)t.push(null);return t}return this.states_}set states(e){this.states_=e}build(e){if(null!=this.numConstants)throw new To("Constants support is not implemented in RNN yet.");ic(e)&&(e=e[0]);const t=this.stateful?e[0]:null,n=e.slice(2);this.inputSpec[0]=new dc({shape:[t,null,...n]});const a=[e[0]].concat(e.slice(2));let i;if(this.cell.build(a),i=Array.isArray(this.cell.stateSize)?this.cell.stateSize:[this.cell.stateSize],null!=this.stateSpec){if(!I(this.stateSpec.map(e=>e.shape[e.shape.length-1]),i))throw new Io(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=i.map(e=>new dc({shape:[null,e]}));this.stateful&&this.resetStates()}resetStates(e,t=!1){kn(()=>{if(!this.stateful)throw new So("Cannot call resetStates() on an RNN Layer that is not stateful.");const n=this.inputSpec[0].shape[0];if(null==n)throw new Io("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(null==this.states_)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(e=>ss([n,e])):this.states_=[ss([n,this.cell.stateSize])];else if(null==e)xn(this.states_),null!=this.keptStates&&(xn(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(e=>ss([n,e])):this.states_[0]=ss([n,this.cell.stateSize]);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new Io(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);!0===t?this.keptStates.push(this.states_.slice()):xn(this.states_);for(let t=0;t<this.states_.length;++t){const a=e[t],i=Array.isArray(this.cell.stateSize)?this.cell.stateSize[t]:this.cell.stateSize,s=[n,i];if(!I(a.shape,s))throw new Io(`State ${t} is incompatible with layer ${this.name}: expected shape=${s}, received shape=${a.shape}`);this.states_[t]=a}}this.states_=this.states_.map(e=>Sn(e.clone()))})}apply(e,t){let n=null==t?null:t.initialState,a=null==t?null:t.constants;null==t&&(t={});const i=id(e,n,a,this.numConstants);e=i.inputs,n=i.initialState,a=i.constants;let s=[],r=[];if(null!=n){t.initialState=n,s=s.concat(n),this.stateSpec=[];for(const e of n)this.stateSpec.push(new dc({shape:e.shape}));r=r.concat(this.stateSpec)}null!=a&&(t.constants=a,s=s.concat(a),this.numConstants=a.length);if(s[0]instanceof fc){const n=[e].concat(s),a=this.inputSpec.concat(r),i=this.inputSpec;this.inputSpec=a;const o=super.apply(n,t);return this.inputSpec=i,o}return super.apply(e,t)}call(e,t){return kn(()=>{const n=null==t?null:t.mask,a=null==t?null:t.training;let i=null==t?null:t.initialState;e=rc(e),null==i&&(i=this.stateful?this.states_:this.getInitialState(e));const s=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(i.length!==s)throw new Io(`RNN Layer has ${s} state(s) but was passed ${i.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");const r={training:a},o=sd((e,t)=>{const n=this.cell.call([e].concat(t),r);return[n[0],n.slice(1)]},e,i,this.goBackwards,n,0,this.unroll,this.returnSequences),l=o[0],c=o[1],u=o[2];this.stateful&&this.resetStates(u,a);const h=this.returnSequences?c:l;return this.returnState?[h].concat(u):h})}getInitialState(e){return kn(()=>{let t=ss(e.shape);return t=Ai(t,[1,2]),t=kl(t),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(e=>e>1?$l(t,[1,e]):t):this.cell.stateSize>1?[$l(t,[1,this.cell.stateSize])]:[t]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),null!=this.cell&&this.cell.setFastWeightInitDuringBuild(e)}getConfig(){const e=super.getConfig(),t={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};null!=this.numConstants&&(t.numConstants=this.numConstants);const n=this.cell.getConfig();return this.getClassName()===rd.className&&(t.cell={className:this.cell.getClassName(),config:n}),Object.assign(Object.assign(Object.assign({},n),e),t)}static fromConfig(e,t,n={}){const a=ch(t.cell,n);return new e(Object.assign(t,{cell:a}))}}rd.className="RNN",to(rd);class od extends yc{}class ld extends od{constructor(e){super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=e.units,Vo(this.units,"units"),this.activation=$p(null==e.activation?this.DEFAULT_ACTIVATION:e.activation),this.useBias=null==e.useBias||e.useBias,this.kernelInitializer=ac(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=ac(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=ac(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Fp(e.kernelRegularizer),this.recurrentRegularizer=Fp(e.recurrentRegularizer),this.biasRegularizer=Fp(e.biasRegularizer),this.kernelConstraint=Yu(e.kernelConstraint),this.recurrentConstraint=Yu(e.recurrentConstraint),this.biasConstraint=Yu(e.biasConstraint),this.dropout=ml([1,gl([0,null==e.dropout?0:e.dropout])]),this.recurrentDropout=ml([1,gl([0,null==e.recurrentDropout?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){e=oc(e),this.kernel=this.addWeight("kernel",[e[e.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return kn(()=>{if(2!==e.length)throw new Io(`SimpleRNNCell expects 2 input Tensors, got ${e.length}.`);let n=e[1];e=e[0];const a=null!=t.training&&t.training;let i;0<this.dropout&&this.dropout<1&&null==this.dropoutMask&&(this.dropoutMask=md({ones:()=>hs(e),rate:this.dropout,training:a,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&null==this.recurrentDropoutMask&&(this.recurrentDropoutMask=md({ones:()=>hs(n),rate:this.recurrentDropout,training:a,dropoutFunc:this.dropoutFunc}));const s=this.dropoutMask,r=this.recurrentDropoutMask;i=jl(null!=s?va(e,s):e,this.kernel.read()),null!=this.bias&&(i=Fl(i,this.bias.read())),null!=r&&(n=va(n,r));let o=fa(i,jl(n,this.recurrentKernel.read()));return null!=this.activation&&(o=this.activation.apply(o)),[o,o]})}getConfig(){const e=super.getConfig(),t={units:this.units,activation:Ip(this.activation),useBias:this.useBias,kernelInitializer:nc(this.kernelInitializer),recurrentInitializer:nc(this.recurrentInitializer),biasInitializer:nc(this.biasInitializer),kernelRegularizer:Ep(this.kernelRegularizer),recurrentRegularizer:Ep(this.recurrentRegularizer),biasRegularizer:Ep(this.biasRegularizer),activityRegularizer:Ep(this.activityRegularizer),kernelConstraint:Ju(this.kernelConstraint),recurrentConstraint:Ju(this.recurrentConstraint),biasConstraint:Ju(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},e),t)}}ld.className="SimpleRNNCell",to(ld);class cd extends rd{constructor(e){e.cell=new ld(e),super(e)}call(e,t){return kn(()=>{null!=this.cell.dropoutMask&&(xn(this.cell.dropoutMask),this.cell.dropoutMask=null),null!=this.cell.recurrentDropoutMask&&(xn(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const n=null==t?null:t.mask,a=null==t?null:t.training,i=null==t?null:t.initialState;return super.call(e,{mask:n,training:a,initialState:i})})}static fromConfig(e,t){return new e(t)}}cd.className="SimpleRNN",to(cd);class ud extends od{constructor(e){if(super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",e.resetAfter)throw new Io("GRUCell does not support reset_after parameter set to true.");this.units=e.units,Vo(this.units,"units"),this.activation=$p(void 0===e.activation?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=$p(void 0===e.recurrentActivation?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=null==e.useBias||e.useBias,this.kernelInitializer=ac(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=ac(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=ac(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Fp(e.kernelRegularizer),this.recurrentRegularizer=Fp(e.recurrentRegularizer),this.biasRegularizer=Fp(e.biasRegularizer),this.kernelConstraint=Yu(e.kernelConstraint),this.recurrentConstraint=Yu(e.recurrentConstraint),this.biasConstraint=Yu(e.biasConstraint),this.dropout=ml([1,gl([0,null==e.dropout?0:e.dropout])]),this.recurrentDropout=ml([1,gl([0,null==e.recurrentDropout?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){const t=(e=oc(e))[e.length-1];this.kernel=this.addWeight("kernel",[t,3*this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,3*this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[3*this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return kn(()=>{if(2!==e.length)throw new Io(`GRUCell expects 2 input Tensors (inputs, h, c), got ${e.length}.`);const n=null!=t.training&&t.training;let a=e[1];e=e[0],0<this.dropout&&this.dropout<1&&null==this.dropoutMask&&(this.dropoutMask=md({ones:()=>hs(e),rate:this.dropout,training:n,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&null==this.recurrentDropoutMask&&(this.recurrentDropoutMask=md({ones:()=>hs(a),rate:this.recurrentDropout,training:n,count:3,dropoutFunc:this.dropoutFunc}));const i=this.dropoutMask,s=this.recurrentDropoutMask;let r,o,l;0<this.dropout&&this.dropout<1&&(e=va(e,i[0]));let c=jl(e,this.kernel.read());this.useBias&&(c=Fl(c,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(a=va(a,s[0]));const u=this.recurrentKernel.read(),[h,p]=rr(u,[2*this.units,this.units],u.rank-1),d=jl(a,h),[f,m,g]=rr(c,3,c.rank-1),[v,y]=rr(d,2,d.rank-1);r=this.recurrentActivation.apply(fa(f,v)),o=this.recurrentActivation.apply(fa(m,y));const b=jl(va(o,a),p);l=this.activation.apply(fa(g,b));const w=fa(va(r,a),va(fa(1,Hi(r)),l));return[w,w]})}getConfig(){const e=super.getConfig(),t={units:this.units,activation:Ip(this.activation),recurrentActivation:Ip(this.recurrentActivation),useBias:this.useBias,kernelInitializer:nc(this.kernelInitializer),recurrentInitializer:nc(this.recurrentInitializer),biasInitializer:nc(this.biasInitializer),kernelRegularizer:Ep(this.kernelRegularizer),recurrentRegularizer:Ep(this.recurrentRegularizer),biasRegularizer:Ep(this.biasRegularizer),activityRegularizer:Ep(this.activityRegularizer),kernelConstraint:Ju(this.kernelConstraint),recurrentConstraint:Ju(this.recurrentConstraint),biasConstraint:Ju(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},e),t)}}ud.className="GRUCell",to(ud);class hd extends rd{constructor(e){0===e.implementation&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new ud(e),super(e)}call(e,t){return kn(()=>{null!=this.cell.dropoutMask&&(xn(this.cell.dropoutMask),this.cell.dropoutMask=null),null!=this.cell.recurrentDropoutMask&&(xn(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const n=null==t?null:t.mask,a=null==t?null:t.training,i=null==t?null:t.initialState;return super.call(e,{mask:n,training:a,initialState:i})})}static fromConfig(e,t){return 0===t.implmentation&&(t.implementation=1),new e(t)}}hd.className="GRU",to(hd);class pd extends od{constructor(e){super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=e.units,Vo(this.units,"units"),this.activation=$p(void 0===e.activation?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=$p(void 0===e.recurrentActivation?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=null==e.useBias||e.useBias,this.kernelInitializer=ac(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=ac(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=ac(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=e.unitForgetBias,this.kernelRegularizer=Fp(e.kernelRegularizer),this.recurrentRegularizer=Fp(e.recurrentRegularizer),this.biasRegularizer=Fp(e.biasRegularizer),this.kernelConstraint=Yu(e.kernelConstraint),this.recurrentConstraint=Yu(e.recurrentConstraint),this.biasConstraint=Yu(e.biasConstraint),this.dropout=ml([1,gl([0,null==e.dropout?0:e.dropout])]),this.recurrentDropout=ml([1,gl([0,null==e.recurrentDropout?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){var t;const n=(e=oc(e))[e.length-1];let a;if(this.kernel=this.addWeight("kernel",[n,4*this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,4*this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){if(this.unitForgetBias){const e=this.biasInitializer,n=this.units;a=new((t=class extends _l{apply(t,a){const i=e.apply([n]),s=(new Pl).apply([n]),r=e.apply([2*n]);return Tl(Tl(i,s),r)}}).className="CustomInit",t)}else a=this.biasInitializer;this.bias=this.addWeight("bias",[4*this.units],null,a,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(e,t){return kn(()=>{const n=null!=t.training&&t.training;if(3!==e.length)throw new Io(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let a=e[1];const i=e[2];e=e[0],0<this.dropout&&this.dropout<1&&null==this.dropoutMask&&(this.dropoutMask=md({ones:()=>hs(e),rate:this.dropout,training:n,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&null==this.recurrentDropoutMask&&(this.recurrentDropoutMask=md({ones:()=>hs(a),rate:this.recurrentDropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));const s=this.dropoutMask,r=this.recurrentDropoutMask;let o,l,c,u;0<this.dropout&&this.dropout<1&&(e=va(e,s[0]));let h=jl(e,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(a=va(a,r[0])),h=fa(h,jl(a,this.recurrentKernel.read())),this.useBias&&(h=Fl(h,this.bias.read()));const[p,d,f,m]=rr(h,4,h.rank-1);o=this.recurrentActivation.apply(p),l=this.recurrentActivation.apply(d),c=fa(va(l,i),va(o,this.activation.apply(f))),u=this.recurrentActivation.apply(m);const g=va(u,this.activation.apply(c));return[g,g,c]})}getConfig(){const e=super.getConfig(),t={units:this.units,activation:Ip(this.activation),recurrentActivation:Ip(this.recurrentActivation),useBias:this.useBias,kernelInitializer:nc(this.kernelInitializer),recurrentInitializer:nc(this.recurrentInitializer),biasInitializer:nc(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:Ep(this.kernelRegularizer),recurrentRegularizer:Ep(this.recurrentRegularizer),biasRegularizer:Ep(this.biasRegularizer),activityRegularizer:Ep(this.activityRegularizer),kernelConstraint:Ju(this.kernelConstraint),recurrentConstraint:Ju(this.recurrentConstraint),biasConstraint:Ju(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},e),t)}}pd.className="LSTMCell",to(pd);class dd extends rd{constructor(e){0===e.implementation&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new pd(e),super(e)}call(e,t){return kn(()=>{null!=this.cell.dropoutMask&&(xn(this.cell.dropoutMask),this.cell.dropoutMask=null),null!=this.cell.recurrentDropoutMask&&(xn(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const n=null==t?null:t.mask,a=null==t?null:t.training,i=null==t?null:t.initialState;return super.call(e,{mask:n,training:a,initialState:i})})}static fromConfig(e,t){return 0===t.implmentation&&(t.implementation=1),new e(t)}}dd.className="LSTM",to(dd);class fd extends od{constructor(e){super(e),this.cells=e.cells}get stateSize(){const e=[];for(const t of this.cells.slice().reverse())Array.isArray(t.stateSize)?e.push(...t.stateSize):e.push(t.stateSize);return e}call(e,t){return kn(()=>{let n=e.slice(1);const a=[];for(const e of this.cells.slice().reverse())Array.isArray(e.stateSize)?a.push(n.splice(0,e.stateSize.length)):a.push(n.splice(0,1));a.reverse();const i=[];let s;for(let r=0;r<this.cells.length;++r){const o=this.cells[r];n=a[r],s=0===r?[e[0]].concat(n):[s[0]].concat(n),s=o.call(s,t),i.push(s.slice(1))}n=[];for(const e of i.slice().reverse())n.push(...e);return[s[0]].concat(n)})}build(e){let t;ic(e)&&(e=e[0]),this.cells.forEach((n,a)=>{ll(`RNNCell_${a}`,()=>{n.build(e),t=Array.isArray(n.stateSize)?n.stateSize[0]:n.stateSize,e=[e[0],t]})}),this.built=!0}getConfig(){const e=super.getConfig(),t={cells:this.cells.map(e=>({className:e.getClassName(),config:e.getConfig()}))};return Object.assign(Object.assign({},e),t)}static fromConfig(e,t,n={}){const a=[];for(const e of t.cells)a.push(ch(e,n));return new e({cells:a})}get trainableWeights(){if(!this.trainable)return[];const e=[];for(const t of this.cells)e.push(...t.trainableWeights);return e}get nonTrainableWeights(){const e=[];for(const t of this.cells)e.push(...t.nonTrainableWeights);if(!this.trainable){const t=[];for(const e of this.cells)t.push(...e.trainableWeights);return t.concat(e)}return e}getWeights(){const e=[];for(const t of this.cells)e.push(...t.weights);return hc(e)}setWeights(e){const t=[];for(const n of this.cells){const a=n.weights.length,i=e.splice(a);for(let e=0;e<n.weights.length;++e)t.push([n.weights[e],i[e]])}pc(t)}}function md(e){const{ones:t,rate:n,training:a=!1,count:i=1,dropoutFunc:s}=e,r=()=>null!=s?s(t(),n):Dl(t(),n),o=()=>Ll(r,t,a);if(!i||i<=1)return Sn(o().clone());return Array(i).fill(void 0).map(o).map(e=>Sn(e.clone()))}
/**
     * @license
     * Copyright 2020 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */fd.className="StackedRNNCells",to(fd);var gd=function(e,t){var n={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&t.indexOf(a)<0&&(n[a]=e[a]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(a=Object.getOwnPropertySymbols(e);i<a.length;i++)t.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(e,a[i])&&(n[a[i]]=e[a[i]])}return n};class vd extends rd{constructor(e){if(e.unroll)throw new To("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(e.cell))throw new To("It is not possible at the moment to stack convolutional cells.");super(e),this.inputSpec=[new dc({ndim:5})]}call(e,t){return kn(()=>{if(null!=this.cell.dropoutMask&&(xn(this.cell.dropoutMask),this.cell.dropoutMask=null),null!=this.cell.recurrentDropoutMask&&(xn(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),t&&t.constants)throw new Io("ConvRNN2D cell does not support constants");const n=null==t?null:t.mask,a=null==t?null:t.training,i=null==t?null:t.initialState;return super.call(e,{mask:n,training:a,initialState:i})})}computeOutputShape(e){let t=this.computeSingleOutputShape(e);return this.returnSequences||(t=[t[0],...t.slice(2)]),this.returnState&&(t=[t,...Array(2).fill([e[0],...t.slice(-3)])]),t}getInitialState(e){return kn(()=>{const{stateSize:t}=this.cell,n=e.shape,a=this.computeSingleOutputShape(n),i=ss([a[0],...a.slice(2)]);return Array.isArray(t)?Array(t.length).fill(i):[i]})}resetStates(e,t=!1){kn(()=>{if(!this.stateful)throw new So("Cannot call resetStates() on an RNN Layer that is not stateful.");const n=this.inputSpec[0].shape,a=this.computeSingleOutputShape(n),i=[a[0],...a.slice(2)];if(null==n[0])throw new Io("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(null==this.getStates())Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ss(i)):this.states_=[ss(i)];else if(null==e)xn(this.states_),null!=this.keptStates&&(xn(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ss(i)):this.states_[0]=ss(i);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new Io(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t?this.keptStates.push(this.states_.slice()):xn(this.states_);for(let t=0;t<this.states_.length;++t){const n=e[t],a=i;if(!I(n.shape,a))throw new Io(`State ${t} is incompatible with layer ${this.name}: expected shape=${a}, received shape=${n.shape}`);this.states_[t]=n}}this.states_=this.states_.map(e=>Sn(e.clone()))})}computeSingleOutputShape(e){const{dataFormat:t,filters:n,kernelSize:a,padding:i,strides:s,dilationRate:r}=this.cell,o="channelsFirst"===t,l=e[o?3:2],c=e[o?4:3],u=Bp(l,a[0],i,s[0],r[0]),h=Bp(c,a[1],i,s[1],r[1]);return[...e.slice(0,2),...o?[n,u,h]:[u,h,n]]}}vd.className="ConvRNN2D";class yd extends pd{constructor(e){const{filters:t,kernelSize:n,strides:a,padding:i,dataFormat:s,dilationRate:r}=e;super(Object.assign(Object.assign({},e),{units:t})),this.filters=t,Vo(this.filters,"filters"),this.kernelSize=Pp(n,2,"kernelSize"),this.kernelSize.forEach(e=>Vo(e,"kernelSize")),this.strides=Pp(a||1,2,"strides"),this.strides.forEach(e=>Vo(e,"strides")),this.padding=i||"valid",sl(this.padding),this.dataFormat=s||"channelsLast",il(this.dataFormat),this.dilationRate=Pp(r||1,2,"dilationRate"),this.dilationRate.forEach(e=>Vo(e,"dilationRate"))}build(e){var t;e=oc(e);const n="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[n])throw new Io(`The channel dimension of the input should be defined. Found ${e[n]}`);const a=e[n],i=this.kernelSize.concat([a,4*this.filters]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);const s=this.kernelSize.concat([this.filters,4*this.filters]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",s,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let e;if(this.unitForgetBias){const n=this.biasInitializer,a=this.filters;e=new((t=class extends _l{apply(e,t){return Il([n.apply([a]),rs([a]),n.apply([2*a])])}}).className="CustomInit",t)}else e=this.biasInitializer;this.bias=this.addWeight("bias",[4*this.filters],null,e,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(e,t){return kn(()=>{if(3!==e.length)throw new Io(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);const n=t.training||!1,a=e[0],i=e[1],s=e[2];0<this.dropout&&this.dropout<1&&null==this.dropoutMask&&(this.dropoutMask=md({ones:()=>hs(a),rate:this.dropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));const r=this.dropoutMask,o=(e,t,n)=>t&&t[n]?va(t[n],e):e;let l=o(a,r,0),c=o(a,r,1),u=o(a,r,2),h=o(a,r,3);0<this.recurrentDropout&&this.recurrentDropout<1&&null==this.recurrentDropoutMask&&(this.recurrentDropoutMask=md({ones:()=>hs(i),rate:this.recurrentDropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));const p=this.recurrentDropoutMask;let d=o(i,p,0),f=o(i,p,1),m=o(i,p,2),g=o(i,p,3);const[v,y,b,w]=rr(this.kernel.read(),4,3),[k,x,S,N]=this.useBias?rr(this.bias.read(),4):[null,null,null,null];l=this.inputConv(l,v,k,this.padding),c=this.inputConv(c,y,x,this.padding),u=this.inputConv(u,b,S,this.padding),h=this.inputConv(h,w,N,this.padding);const[I,T,$,C]=rr(this.recurrentKernel.read(),4,3);d=this.recurrentConv(d,I),f=this.recurrentConv(f,T),m=this.recurrentConv(m,$),g=this.recurrentConv(g,C);const j=this.recurrentActivation.apply(fa(l,d)),A=this.recurrentActivation.apply(fa(c,f)),E=fa(va(A,s),va(j,this.activation.apply(fa(u,m)))),z=va(this.recurrentActivation.apply(fa(h,g)),this.activation.apply(E));return[z,z,E]})}getConfig(){const e=super.getConfig(),{units:t}=e,n=gd(e,["units"]),a={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},n),a)}inputConv(e,t,n,a){const i=Ya(e,t,this.strides,a||"valid","channelsFirst"===this.dataFormat?"NCHW":"NHWC",this.dilationRate);return n?Fl(i,n,this.dataFormat):i}recurrentConv(e,t){return Ya(e,t,1,"same","channelsFirst"===this.dataFormat?"NCHW":"NHWC")}}yd.className="ConvLSTM2DCell",to(yd);class bd extends vd{constructor(e){const t=new yd(e);super(Object.assign(Object.assign({},e),{cell:t}))}static fromConfig(e,t){return new e(t)}}bd.className="ConvLSTM2D",to(bd);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class wd extends yc{constructor(e){super(e),this.rate=Math.max(Math.min(e.rate,1),0),this.noiseShape=e.noiseShape,this.seed=e.seed,this.supportsMasking=!0}getNoiseShape(e){if(null==this.noiseShape)return this.noiseShape;const t=e.shape,n=[];for(let e=0;e<this.noiseShape.length;++e)n.push(null==this.noiseShape[e]?t[e]:this.noiseShape[e]);return n}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e);if(0<this.rate&&this.rate<1){const e=null!=t.training&&t.training,a=this.getNoiseShape(n);return Ll(()=>Dl(n,this.rate,a,this.seed),()=>n,e)}return e})}getConfig(){const e={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},t=super.getConfig();return Object.assign(e,t),e}dispose(){return super.dispose()}}wd.className="Dropout",to(wd);class kd extends wd{constructor(e){super(e),this.inputSpec=[{ndim:3}]}getNoiseShape(e){const t=e.shape;return[t[0],1,t[2]]}}kd.className="SpatialDropout1D",to(kd);class xd extends yc{constructor(e){if(super(e),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",null==e.batchInputShape&&null==e.inputShape&&null!=e.inputDim){let t=null;null!=e.batchSize&&(t=e.batchSize),this.batchInputShape=[t,e.inputDim]}this.units=e.units,Vo(this.units,"units"),this.activation=$p(e.activation),null!=e.useBias&&(this.useBias=e.useBias),this.kernelInitializer=ac(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=ac(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=Yu(e.kernelConstraint),this.biasConstraint=Yu(e.biasConstraint),this.kernelRegularizer=Fp(e.kernelRegularizer),this.biasRegularizer=Fp(e.biasRegularizer),this.activityRegularizer=Fp(e.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(e){const t=(e=oc(e))[e.length-1];null==this.kernel&&(this.kernel=this.addWeight("kernel",[t,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:t}}],this.built=!0}computeOutputShape(e){const t=(e=oc(e)).slice();return t[t.length-1]=this.units,t}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e),a=qo(this.activation.getClassName());let i;return null!=a?i=jl(n,this.kernel.read(),a,this.bias?this.bias.read():null):(i=jl(n,this.kernel.read()),null!=this.bias&&(i=Fl(i,this.bias.read())),null!=this.activation&&(i=this.activation.apply(i))),i})}getConfig(){const e={units:this.units,activation:Ip(this.activation),useBias:this.useBias,kernelInitializer:nc(this.kernelInitializer),biasInitializer:nc(this.biasInitializer),kernelRegularizer:Ep(this.kernelRegularizer),biasRegularizer:Ep(this.biasRegularizer),activityRegularizer:Ep(this.activityRegularizer),kernelConstraint:Ju(this.kernelConstraint),biasConstraint:Ju(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}}xd.className="Dense",to(xd);class Sd extends yc{constructor(e){super(e=e||{}),this.inputSpec=[{minNDim:3}],this.dataFormat=e.dataFormat}computeOutputShape(e){e=oc(e);for(const t of e.slice(1))if(null==t)throw new Io(`The shape of the input to "Flatten" is not fully defined (got ${e.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[e[0],fl(e,1)]}call(e,t){return kn(()=>{this.invokeCallHook(e,t);let n=rc(e);if("channelsFirst"===this.dataFormat&&n.rank>1){const e=[0];for(let t=2;t<n.rank;++t)e.push(t);e.push(1),n=mr(n,e)}return function(e){if(e.rank<=1)throw new Io(`batchFlatten requires a minimum rank of 2. Got rank: ${e.rank}.`);const t=[e.shape[0],fl(e.shape,1)];return Aa(e,t)}(n)})}getConfig(){const e={};null!=this.dataFormat&&(e.dataFormat=this.dataFormat);const t=super.getConfig();return Object.assign(e,t),e}}Sd.className="Flatten",to(Sd);class Nd extends yc{constructor(e){super(e),this.supportsMasking=!0,this.activation=$p(e.activation)}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e);return this.activation.apply(n)})}getConfig(){const e={activation:Ip(this.activation)},t=super.getConfig();return Object.assign(e,t),e}}Nd.className="Activation",to(Nd);class Id extends yc{constructor(e){super(e),this.n=e.n,this.inputSpec=[{ndim:2}]}computeOutputShape(e){return[e[0],this.n,e[1]]}call(e,t){return kn(()=>{return e=rc(e),t=e,n=this.n,kn(()=>{if(2!==t.shape.length)throw new Io(`repeat() expects a rank-2 tensor, but received a rank-${t.shape.length} tensor.`);return $l(kl(t,1),[1,n,1])});var t,n})}getConfig(){const e={n:this.n},t=super.getConfig();return Object.assign(e,t),e}}Id.className="RepeatVector",to(Id);class Td extends yc{constructor(e){super(e),this.targetShape=e.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(e){return e<0||null==e}fixUnknownDimension(e,t){const n="Total size of new array must be unchanged.",a=t.slice();let i=1,s=null;for(let e=0;e<a.length;++e){const t=a[e];if(this.isUnknown(t)){if(null!==s)throw new Io("Can only specifiy one unknown dimension.");s=e}else i*=t}const r=fl(e);if(null!==s){if(0===i||r%i!==0)throw new Io(n);a[s]=r/i}else if(r!==i)throw new Io(n);return a}computeOutputShape(e){let t=!1;for(let n=0;n<e.length;++n)if(this.isUnknown(e[n])){t=!0;break}return t?e.slice(0,1).concat(this.targetShape):e.slice(0,1).concat(this.fixUnknownDimension(e.slice(1),this.targetShape))}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e),a=n.shape,i=a.slice(0,1).concat(this.fixUnknownDimension(a.slice(1),this.targetShape));return Aa(n,i)})}getConfig(){const e={targetShape:this.targetShape},t=super.getConfig();return Object.assign(e,t),e}}Td.className="Reshape",to(Td);class $d extends yc{constructor(e){if(super(e),null==e.dims)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(e.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${e.dims} instead.`);const t=vl(1,e.dims.length+1);if(!I(e.dims.slice().sort(),t))throw new Error("Invalid permutation `dims`: "+JSON.stringify(e.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=e.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new dc({ndim:this.dims.length+1})]}computeOutputShape(e){const t=(e=oc(e)).slice();return this.dims.forEach((n,a)=>{t[a+1]=e[n]}),t}call(e,t){return mr(rc(e),this.dimsIncludingBatch)}getConfig(){const e={dims:this.dims},t=super.getConfig();return Object.assign(e,t),e}}$d.className="Permute",to($d);class Cd extends yc{constructor(e){super(null==e?{}:e),this.supportsMasking=!0,this.maskValue=null!=e?null==e.maskValue?0:e.maskValue:0}computeOutputShape(e){return e}getConfig(){const e=super.getConfig(),t={maskValue:this.maskValue};return Object.assign(t,e),t}computeMask(e,t){const n=rc(e);return wa(cs(n,this.maskValue),-1)}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e),a=wa(cs(n,this.maskValue),-1,!0);return va(n,pa(a,n.dtype))})}}Cd.className="Masking",to(Cd);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class jd extends yc{constructor(e){if(super(e),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",null==e.batchInputShape&&null==e.inputShape){let t=null;null!=e.batchSize&&(t=e.batchSize),null==e.inputLength?this.batchInputShape=[t,null]:this.batchInputShape=[t].concat(Fo(e.inputLength))}this.inputDim=e.inputDim,Vo(this.inputDim,"inputDim"),this.outputDim=e.outputDim,Vo(this.outputDim,"outputDim"),this.embeddingsInitializer=ac(e.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=Fp(e.embeddingsRegularizer),this.activityRegularizer=Fp(e.activityRegularizer),this.embeddingsConstraint=Yu(e.embeddingsConstraint),this.maskZero=e.maskZero,this.supportsMasking=e.maskZero,this.inputLength=e.inputLength}build(e){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(e){}computeMask(e,t){return kn(()=>this.maskZero?(e=rc(e),cs(e,mi(e))):null)}computeOutputShape(e){if(e=oc(e),null==this.inputLength)return[...e,this.outputDim];const t=Fo(this.inputLength);if(t.length!==e.length-1)throw new Io(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);{let n=0;for(let a=0;a<t.length;++a){const i=t[a],s=e[a+1];if(null!=i&&null!=s&&i!==s)throw new Io(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);null==i&&(t[n]=s),n++}}return[e[0],...t,this.outputDim]}call(e,t){return kn(()=>{this.invokeCallHook(e,t);let n=rc(e);"int32"!==n.dtype&&(n=wl(n,"int32"));const a=Al(this.embeddings.read(),Aa(n,[n.size]));return Aa(a,oc(this.computeOutputShape(n.shape)))})}getConfig(){const e={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:nc(this.embeddingsInitializer),embeddingsRegularizer:Ep(this.embeddingsRegularizer),activityRegularizer:Ep(this.activityRegularizer),embeddingsConstraint:Ju(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},t=super.getConfig();return Object.assign(e,t),e}}jd.className="Embedding",to(jd);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class Ad extends yc{constructor(e){super(e||{}),this.supportsMasking=!0}mergeFunction(e){throw new To}computeElementwiseOpOutputShape(e,t){if(null==e||null==t)return null;if(e.length<t.length)return this.computeElementwiseOpOutputShape(t,e);if(0===t.length)return e;const n=e.slice(0,e.length-t.length);for(let a=0;a<t.length;++a){const i=e[e.length-t.length+a],s=t[a];if(null==i||null==s||i<0||s<0)n.push(null);else if(1===i)n.push(s);else if(1===s)n.push(i);else{if(i!==s)throw new Io("Operands could not be broadcast together with shapes "+JSON.stringify(e)+" "+JSON.stringify(t));n.push(i)}}return n}build(e){if(Array.isArray(e)&&!Array.isArray(e[0])&&(e=[oc(e)]),e.length<2)throw new Io(`A merge layer should be called on an Array of at least 2 inputs. Got ${e.length} input(s).`);let t=[];for(const n of e)null!=n&&null!==n[0]&&t.push(n[0]);if(t=Bo(t),t.length>1)throw new Io(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(e)}.`);let n=null==e[0]?null:e[0].slice(1);for(let t=1;t<e.length;++t){const a=null==e[t]?null:e[t].slice(1);n=this.computeElementwiseOpOutputShape(n,a)}const a=e.map(e=>e.length);-1===e.indexOf(null)&&1===Bo(a).length?this.reshapeRequired=!1:this.reshapeRequired=!0}call(e,t){return kn(()=>{if(this.reshapeRequired){const t=[],n=e.map(e=>e.rank);if(-1===n.indexOf(null)){const a=gl(n);for(let n of e){const e=n.rank;for(let t=0;t<a-e;++t)n=kl(n,1);t.push(n)}return this.mergeFunction(t)}{let n=!1;for(const a of e){const e=a.rank;if(null==e){const e=a.shape,i=e[0],s=e.slice(1).concat([i]);let r=Aa(a,[i].concat(fl(e.slice(1))));r=mr(r,[1,0]),r=Aa(r,s),t.push(r),n=!0}else if(e>1){const i=vl(1,e).concat([0]);t.push(mr(a,i)),n=!0}else t.push(a)}let a=this.mergeFunction(t);const i=a.rank;if(n)if(null==i){const e=a.shape,t=e[e.length-1],n=[t].concat(e.slice(0,e.length-1));a=Aa(mr(Aa(a,[-1,t]),[1,0]),n)}else if(i>1){const e=[i-1].concat(vl(0,i-1));a=mr(a,e)}return a}}return this.mergeFunction(e)})}computeOutputShape(e){let t;t=null==e[0]?null:e[0].slice(1);for(let n=1;n<e.length;++n){const a=null==e[n]?null:e[n].slice(1);t=this.computeElementwiseOpOutputShape(t,a)}let n=[];for(const t of e)null!=t&&null!==t[0]&&n.push(t[0]);return n=Bo(n),t=1===n.length?n.concat(t):[null].concat(t),t}computeMask(e,t){return kn(()=>{if(null==t)return null;if(!Array.isArray(t))throw new Io("`mask` should be an Array");if(!Array.isArray(e))throw new Io("`inputs` should be an Array");if(t.length!==e.length)throw new Io(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${e.length} vs ${t.length})`);if(t.every(e=>null==e))return null;let n=(t=t.map(e=>null==e?e:Di(e,0)))[0];for(let e=1;e<t.length-1;++e)n=Qi(n,t[e]);return n})}}class Ed extends Ad{constructor(e){super(e)}mergeFunction(e){return kn(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=fa(t,e[n]);return t})}}Ed.className="Add",to(Ed);class zd extends Ad{constructor(e){super(e)}mergeFunction(e){return kn(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=va(t,e[n]);return t})}}zd.className="Multiply",to(zd);class Fd extends Ad{constructor(e){super(e)}mergeFunction(e){return kn(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=fa(t,e[n]);return va(1/e.length,t)})}}Fd.className="Average",to(Fd);class Dd extends Ad{constructor(e){super(e)}mergeFunction(e){return kn(()=>{let t=e[0];for(let n=1;n<e.length;++n)t=as(t,e[n]);return t})}}Dd.className="Maximum",to(Dd);class Ld extends Ad{constructor(e){super(e)}mergeFunction(e){return kn(()=>{let t=e[0];for(let n=1;n<e.length;++n)t=os(t,e[n]);return t})}}Ld.className="Minimum",to(Ld);class Md extends Ad{constructor(e){super(e),this.DEFAULT_AXIS=-1,null==e&&(e={}),this.axis=null==e.axis?this.DEFAULT_AXIS:e.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){if(!Array.isArray(e)||!Array.isArray(e[0])||1===e.length)throw new Io("A `Concatenate` layer should be called on a list of at least 2 inputs");let t=!0;for(const n of e)if(null!=n){t=!1;break}if(t)return;const n=[];for(let t=0;t<e.length;++t){const a=e[t].slice();a.splice(this.axis,1);let i=!1;for(const e of n)if(I(e,a)){i=!0;break}i||n.push(a)}if(n.length>1)throw new Io("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(e))}mergeFunction(e){return kn(()=>Il(e,this.axis))}computeOutputShape(e){if(!Array.isArray(e)||!Array.isArray(e[0]))throw new Io("A `Concatenate` layer should be called on a list of inputs.");const t=e,n=t[0].slice(),a=this.axis<0?n.length+this.axis:this.axis;for(const e of t.slice(1)){if(null==n[a]||null==e[a]){n[a]=null;break}n[a]+=e[a]}return n}computeMask(e,t){if(null==t)return null;if(!Array.isArray(t))throw new Io("`mask` should be an array for Concatenate");if(!Array.isArray(e))throw new Io("`inputs` should be an array for Concatenate");if(t.length!==e.length)throw new Io(`Mismatch in the length of mask (${t.length}) and the legnth of inputs (${e.length})`);return kn(()=>{let n=!0;if(t.forEach(e=>{null==e||(n=!1)}),n)return null;const a=[];for(let n=0;n<e.length;++n)null==t[n]?a.push(pa(hs(e[n]),"bool")):t[n].rank<e[n].rank?a.push(Di(t[n],-1)):a.push(t[n]);const i=Fa(a,this.axis);return ba(i,-1,!1)})}getConfig(){const e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}}function Rd(e,t){for(;e<0;)e+=t;return e}Md.className="Concatenate",to(Md);class _d extends Ad{constructor(e){super(e),this.axes=e.axes,this.normalize=null!=e.normalize&&e.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){x(Array.isArray(e)&&2===e.length&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");const t=e[0],n=e[1];if(t.length>3||n.length>3)throw new To("Dot layer does not support tensors of 4D or higher rank yet.");const a=this.interpretAxes(t,n);if(t[a[0]]!==n[a[1]])throw new Io(`Dimension incompatibility: ${t[a[0]]} !== ${n[a[1]]}`)}mergeFunction(e){if(2!==e.length)throw new Io(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${e.length} input(s).`);let t,n=e[0],a=e[1];return t=Array.isArray(this.axes)?this.axes.map((t,n)=>Rd(t,e[n].shape.length)):[Rd(this.axes,n.shape.length),Rd(this.axes,a.shape.length)],this.normalize&&(n=uh(n,t[0]),a=uh(a,t[1])),function(e,t,n){if(e.shape.length>3||t.shape.length>3)throw new To("batchDot is not implemented for tensors of 4D or higher rank yet");if(x(e.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${e.shape.length}`),x(e.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),"number"==typeof n&&(n=[n,n]),"complex64"===e.dtype||"complex64"===t.dtype)throw new To("batchDot is not implemented for complex64-type Tensors yet.");const a=e.shape.length,i=t.shape.length;null==n&&(n=[a-1,i-2]);const s=n;return kn(()=>{let n,r;if(a>i){n=a-i;const e=[];for(let t=0;t<n;++t)e.push(1);t=Aa(t,t.shape.concat(e))}else if(i>a){n=i-a;const t=[];for(let e=0;e<n;++e)t.push(1);e=Aa(e,e.shape.concat(t))}else n=0;if(2===e.shape.length&&2===t.shape.length)r=s[0]===s[1]?Ai(va(e,t),s[0]):Ai(va(mr(e,[1,0]),t),s[1]);else{const n=s[0]!==e.shape.length-1,a=s[1]===t.shape.length-1;r=Da(e,t,n,a)}if(n>0){let e;e=a>i?a+i-3:a-1;const t=[];for(let a=e;a<e+n;++a)t.push(a);r=or(r,t)}return 1===r.shape.length&&(r=Di(r,1)),r})}(n,a,t)}interpretAxes(e,t){let n;return n=Array.isArray(this.axes)?this.axes:[Rd(this.axes,e.length),Rd(this.axes,t.length)],n}computeOutputShape(e){x(Array.isArray(e)&&2===e.length&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");const t=e[0].slice(),n=e[1].slice();if(t.length>3||n.length>3)throw new To("Dot layer does not support tensors of 4D or higher rank yet.");const a=this.interpretAxes(t,n);t.splice(a[0],1),n.splice(a[1],1),n.splice(0,1);const i=t.concat(n);return 1===i.length&&i.push(1),i}computeMask(e,t){return null}getConfig(){const e={axes:this.axes,normalize:this.normalize},t=super.getConfig();return Object.assign(e,t),e}}_d.className="Dot",to(_d);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class Od extends yc{constructor(e){super(e),this.supportsMasking=!0,this.stddev=e.stddev}computeOutputShape(e){return e}getConfig(){const e=super.getConfig(),t={stddev:this.stddev};return Object.assign(t,e),t}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e);return Ll(()=>fa(Cl(n.shape,0,this.stddev),n),()=>n,t.training||!1)})}}Od.className="GaussianNoise",to(Od);class Pd extends yc{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate}computeOutputShape(e){return e}getConfig(){const e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return kn(()=>{this.invokeCallHook(e,t);const n=rc(e);if(this.rate>0&&this.rate<1){return Ll(()=>{const e=Math.sqrt(this.rate/(1-this.rate));return va(n,Cl(n.shape,1,e))},()=>n,t.training||!1)}return n})}}Pd.className="GaussianDropout",to(Pd);class Bd extends yc{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate,this.noiseShape=e.noiseShape}_getNoiseShape(e){return this.noiseShape||rc(e).shape}computeOutputShape(e){return e}getConfig(){const e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return kn(()=>{if(this.rate<1&&this.rate>0){const n=this._getNoiseShape(e);return Ll(()=>{const t=rc(e),a=-1.7580993408473766;let i=Pi(Ws(n),this.rate);i=wl(i,"float32");const s=((1-this.rate)*(1+this.rate*a**2))**-.5,r=-s*a*this.rate,o=fa(va(t,i),va(fa(i,-1),a));return fa(va(o,s),r)},()=>rc(e),t.training||!1)}return e})}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function Ud(e,t,n,a,i,s=.001){let r;if(2===e.rank)r=Pa(e,t,n,a,i,s);else if(3===e.rank)r=Ba(e,t,n,a,i,s);else{if(4!==e.rank)throw new To(`batchNormalization is not implemented for array of rank ${e.rank} yet`);r=Ua(e,t,n,a,i,s)}return r}function Wd(e,t,n,a,i=.001){return I(a.slice().sort(),vl(0,e.rank-1))?function(e,t,n,a,i=.001){return kn(()=>{const s=ls(e,a),r=s.mean,o=s.variance;return[Ud(e,r,o,n,t,i),r,o]})}(e,t,n,a,i):function(e,t,n,a,i=.001){return kn(()=>{const s=ls(e,a),r=s.mean,o=s.variance,l=[];for(const t of vl(0,e.rank))-1!==a.indexOf(t)?l.push(1):l.push(e.shape[t]);const c=Aa(r,l),u=Aa(o,l),h=null==t?null:Aa(t,l),p=null==n?null:Aa(n,l);return[Ud(e,c,u,p,h,i),r,o]})}(e,t,n,a,i)}Bd.className="AlphaDropout",to(Bd);class Gd extends yc{constructor(e){null==e&&(e={}),super(e),this.supportsMasking=!0,this.axis=null==e.axis?-1:e.axis,this.momentum=null==e.momentum?.99:e.momentum,this.epsilon=null==e.epsilon?.001:e.epsilon,this.center=null==e.center||e.center,this.scale=null==e.scale||e.scale,this.betaInitializer=ac(e.betaInitializer||"zeros"),this.gammaInitializer=ac(e.gammaInitializer||"ones"),this.movingMeanInitializer=ac(e.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=ac(e.movingVarianceInitializer||"ones"),this.betaConstraint=Yu(e.betaConstraint),this.gammaConstraint=Yu(e.gammaConstraint),this.betaRegularizer=Fp(e.betaRegularizer),this.gammaRegularizer=Fp(e.gammaRegularizer)}build(e){e=oc(e);const t=this.axis>=0?this.axis:this.axis+e.length,n=e[t];if(null==n)throw new Io(`Axis ${t} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(e)}.`);this.inputSpec=[new dc({ndim:e.length,axes:{[t]:n}})];const a=[n];this.scale&&(this.gamma=this.addWeight("gamma",a,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",a,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",a,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",a,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(e,t){return kn(()=>{const n=null!=t.training&&t.training,a=rc(e),i=a.shape,s=i.length,r=vl(0,s),o=this.axis>=0?this.axis:this.axis+s;r.splice(o,1);const l=jo(1,s);l[o]=i[o];const c=r.slice();c.sort();const u=!I(c,vl(0,s).slice(0,s-1));if(!n)return(()=>{if(u){const e=Aa(this.movingMean.read(),l),t=Aa(this.movingVariance.read(),l),n=this.center?Aa(this.beta.read(),l):null,i=this.scale?Aa(this.gamma.read(),l):null;return Ud(a,e,t,n,i,this.epsilon)}return Ud(a,this.movingMean.read(),this.movingVariance.read(),null==this.beta?null:this.beta.read(),null==this.gamma?null:this.gamma.read(),this.epsilon)})();const[h,p,d]=Wd(a,this.gamma.read(),this.beta.read(),r,this.epsilon),f=(e,t,n)=>{kn(()=>{const a=1-n,i=e.read(),s=va(Zi(i,t),a);e.write(Zi(i,s))})};return(()=>{f(this.movingMean,p,this.momentum),f(this.movingVariance,d,this.momentum)})(),h})}getConfig(){const e={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:nc(this.betaInitializer),gammaInitializer:nc(this.gammaInitializer),movingMeanInitializer:nc(this.movingMeanInitializer),movingVarianceInitializer:nc(this.movingVarianceInitializer),betaRegularizer:Ep(this.betaRegularizer),gammaRegularizer:Ep(this.gammaRegularizer),betaConstraint:Ju(this.betaConstraint),gammaConstraint:Ju(this.gammaConstraint)},t=super.getConfig();return Object.assign(e,t),e}}Gd.className="BatchNormalization",to(Gd);class Vd extends yc{constructor(e){if(null==e&&(e={}),super(e),this.axis=null==e.axis?-1:e.axis,"number"==typeof this.axis){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else{if(!Array.isArray(this.axis))throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);for(const e of this.axis)if(!Number.isInteger(e))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}this.epsilon=null==e.epsilon?.001:e.epsilon,this.center=null==e.center||e.center,this.scale=null==e.scale||e.scale,this.betaInitializer=ac(e.betaInitializer||"zeros"),this.gammaInitializer=ac(e.gammaInitializer||"ones"),this.betaRegularizer=Fp(e.betaRegularizer),this.gammaRegularizer=Fp(e.gammaRegularizer),this.supportsMasking=!0}build(e){const t=(e=oc(e)).length;"number"==typeof this.axis&&(this.axis=[this.axis]);for(let e=0;e<this.axis.length;++e)this.axis[e]<0&&(this.axis[e]+=t);for(const e of this.axis)if(e<0||e>=t)throw new Error(`Invalid axis: ${e}`);if(this.axis.length!==Bo(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);const n=this.axis.map(t=>e[t]),a=!0;this.scale?this.gamma=this.addWeight("gamma",n,"float32",this.gammaInitializer,this.gammaRegularizer,a):this.gamma=null,this.center?this.beta=this.addWeight("beta",n,"float32",this.betaInitializer,this.betaRegularizer,a):this.beta=null,this.built=!0}call(e,t){const n=rc(e),a=n.shape,i=a.length;return kn(()=>{let{mean:e,variance:t}=ls(n,this.axis,!0);const s=jo(1,i);for(const e of this.axis)s[e]=a[e];const r=e=>null!=e&&e.shape.length!==i?Aa(e,s):e;let o=this.scale?r(this.gamma.read()):null,l=this.center?r(this.beta.read()):null;const c=[],u=[];for(let e=0;e<i;++e)-1!==this.axis.indexOf(e)?(c.push(a[e]),u.push(1)):(c.push(1),u.push(a[e]));return e=Li(e,c),t=Li(t,c),null!=o&&(o=Li(o,u)),null!=l&&(l=Li(l,u)),Ud(n,e,t,l,o,this.epsilon)})}getConfig(){const e={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:nc(this.betaInitializer),gammaInitializer:nc(this.gammaInitializer),betaRegularizer:Ep(this.betaRegularizer),gammaRegularizer:Ep(this.gammaRegularizer)},t=super.getConfig();return Object.assign(e,t),e}}Vd.className="LayerNormalization",to(Vd);class Kd extends yc{constructor(e){if(null==e&&(e={}),super(e),this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,null==e.padding)this.padding=[[1,1],[1,1]];else if("number"==typeof e.padding)this.padding=[[e.padding,e.padding],[e.padding,e.padding]];else{if(e.padding=e.padding,2!==e.padding.length)throw new Io(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${e.padding.length} array.`);let t,n;if("number"==typeof e.padding[0])t=[e.padding[0],e.padding[0]],n=[e.padding[1],e.padding[1]];else{if(e.padding=e.padding,2!==e.padding[0].length)throw new Io(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${e.padding[0].length} array.`);if(t=e.padding[0],2!==e.padding[1].length)throw new Io(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${e.padding[1].length} array.`);n=e.padding[1]}this.padding=[t,n]}this.inputSpec=[new dc({ndim:4})]}computeOutputShape(e){let t,n;return e=oc(e),"channelsFirst"===this.dataFormat?(t=null!=e[2]&&e[2]>=0?e[2]+this.padding[0][0]+this.padding[0][1]:null,n=null!=e[3]&&e[3]>=0?e[3]+this.padding[1][0]+this.padding[1][1]:null,[e[0],e[1],t,n]):(t=null!=e[1]&&e[1]>=0?e[1]+this.padding[0][0]+this.padding[0][1]:null,n=null!=e[2]&&e[2]>=0?e[2]+this.padding[1][0]+this.padding[1][1]:null,[e[0],t,n,e[3]])}call(e,t){return kn(()=>{return t=rc(e),n=this.padding,a=this.dataFormat,kn(()=>{if(4!==t.rank)throw new Io(`temporalPadding expects input tensor to be 4-D, but received a ${t.rank}-D tensor.`);if(null==n&&(n=[[1,1],[1,1]]),2!==n.length||2!==n[0].length||2!==n[1].length)throw new Io("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(null==a&&(a="channelsLast"),"channelsLast"!==a&&"channelsFirst"!==a)throw new Io(`Unknown data format: ${a}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let e;return e="channelsFirst"===a?[[0,0],[0,0],n[0],n[1]]:[[0,0],n[0],n[1],[0,0]],ps(t,e)});
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
var t,n,a})}getConfig(){const e={padding:this.padding,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}}
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
function qd(e,t,n,a,i,s){return kn(()=>{let r;il(i),rl(s),sl(a),null==n&&(n=[1,1]),null==a&&(a="valid"),null==i&&(i="channelsLast"),null==s&&(s="max"),e=Wp(e,i);const o="same"===a?"same":"valid";return r="max"===s?ts(e,t,n,o):Ea(e,t,n,o),"channelsFirst"===i&&(r=mr(r,[0,3,1,2])),r})}function Hd(e,t,n,a,i,s){return kn(()=>{let r;il(i),rl(s),sl(a),null==n&&(n=[1,1,1]),null==a&&(a="valid"),null==i&&(i="channelsLast"),null==s&&(s="max"),e=Gp(e,i);const o="same"===a?"same":"valid";return r="max"===s?ns(e,t,n,o):za(e,t,n,o),"channelsFirst"===i&&(r=mr(r,[0,4,1,2,3])),r})}Kd.className="ZeroPadding2D",to(Kd);class Jd extends yc{constructor(e){if(null==e.poolSize&&(e.poolSize=2),super(e),"number"==typeof e.poolSize)this.poolSize=[e.poolSize];else{if(!Array.isArray(e.poolSize)||1!==e.poolSize.length||"number"!=typeof e.poolSize[0])throw new Io(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.poolSize)}`);this.poolSize=e.poolSize}if(Vo(this.poolSize,"poolSize"),null==e.strides)this.strides=this.poolSize;else if("number"==typeof e.strides)this.strides=[e.strides];else{if(!Array.isArray(e.strides)||1!==e.strides.length||"number"!=typeof e.strides[0])throw new Io(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.strides)}`);this.strides=e.strides}Vo(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,sl(this.padding),this.inputSpec=[new dc({ndim:3})]}computeOutputShape(e){const t=Bp((e=oc(e))[1],this.poolSize[0],this.padding,this.strides[0]);return[e[0],t,e[2]]}call(e,t){return kn(()=>{this.invokeCallHook(e,t),e=kl(rc(e),2);const n=this.poolingFunction(rc(e),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return or(n,[2])})}getConfig(){const e={poolSize:this.poolSize,padding:this.padding,strides:this.strides},t=super.getConfig();return Object.assign(e,t),e}}class Zd extends Jd{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),qd(e,t,n,a,i,"max")}}Zd.className="MaxPooling1D",to(Zd);class Yd extends Jd{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),qd(e,t,n,a,i,"avg")}}Yd.className="AveragePooling1D",to(Yd);class Xd extends yc{constructor(e){if(null==e.poolSize&&(e.poolSize=[2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize],null==e.strides)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(2!==e.strides.length)throw new Io(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides];Vo(this.poolSize,"poolSize"),Vo(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,il(this.dataFormat),sl(this.padding),this.inputSpec=[new dc({ndim:4})]}computeOutputShape(e){e=oc(e);let t="channelsFirst"===this.dataFormat?e[2]:e[1],n="channelsFirst"===this.dataFormat?e[3]:e[2];return t=Bp(t,this.poolSize[0],this.padding,this.strides[0]),n=Bp(n,this.poolSize[1],this.padding,this.strides[1]),"channelsFirst"===this.dataFormat?[e[0],e[1],t,n]:[e[0],t,n,e[3]]}call(e,t){return kn(()=>(this.invokeCallHook(e,t),this.poolingFunction(rc(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){const e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}}class Qd extends Xd{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),qd(e,t,n,a,i,"max")}}Qd.className="MaxPooling2D",to(Qd);class ef extends Xd{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),qd(e,t,n,a,i,"avg")}}ef.className="AveragePooling2D",to(ef);class tf extends yc{constructor(e){if(null==e.poolSize&&(e.poolSize=[2,2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize,e.poolSize],null==e.strides)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(3!==e.strides.length)throw new Io(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides,e.strides];Vo(this.poolSize,"poolSize"),Vo(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,il(this.dataFormat),sl(this.padding),this.inputSpec=[new dc({ndim:5})]}computeOutputShape(e){e=oc(e);let t="channelsFirst"===this.dataFormat?e[2]:e[1],n="channelsFirst"===this.dataFormat?e[3]:e[2],a="channelsFirst"===this.dataFormat?e[4]:e[3];return t=Bp(t,this.poolSize[0],this.padding,this.strides[0]),n=Bp(n,this.poolSize[1],this.padding,this.strides[1]),a=Bp(a,this.poolSize[2],this.padding,this.strides[2]),"channelsFirst"===this.dataFormat?[e[0],e[1],t,n,a]:[e[0],t,n,a,e[4]]}call(e,t){return kn(()=>(this.invokeCallHook(e,t),this.poolingFunction(rc(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){const e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}}class nf extends tf{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),Hd(e,t,n,a,i,"max")}}nf.className="MaxPooling3D",to(nf);class af extends tf{constructor(e){super(e)}poolingFunction(e,t,n,a,i){return il(i),sl(a),Hd(e,t,n,a,i,"avg")}}af.className="AveragePooling3D",to(af);class sf extends yc{constructor(e){super(e),this.inputSpec=[new dc({ndim:3})]}computeOutputShape(e){return[e[0],e[2]]}call(e,t){throw new To}}class rf extends sf{constructor(e){super(e||{})}call(e,t){return kn(()=>{const t=rc(e);return is(t,1)})}}rf.className="GlobalAveragePooling1D",to(rf);class of extends sf{constructor(e){super(e||{})}call(e,t){return kn(()=>{const t=rc(e);return Ni(t,1)})}}of.className="GlobalMaxPooling1D",to(of);class lf extends yc{constructor(e){super(e),this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,il(this.dataFormat),this.inputSpec=[new dc({ndim:4})]}computeOutputShape(e){return"channelsLast"===this.dataFormat?[e[0],e[3]]:[e[0],e[1]]}call(e,t){throw new To}getConfig(){const e={dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}}class cf extends lf{call(e,t){return kn(()=>{const t=rc(e);return"channelsLast"===this.dataFormat?is(t,[1,2]):is(t,[2,3])})}}cf.className="GlobalAveragePooling2D",to(cf);class uf extends lf{call(e,t){return kn(()=>{const t=rc(e);return"channelsLast"===this.dataFormat?Ni(t,[1,2]):Ni(t,[2,3])})}}uf.className="GlobalMaxPooling2D",to(uf);
/**
     * @license
     * Copyright 2018 Google LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class hf extends yc{constructor(e){super(e),this.layer=e.layer}build(e){this.built=!0}get trainable(){return null!=this.layer&&this.layer.trainable}set trainable(e){null!=this.layer&&(this.layer.trainable=e)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(e){this.layer.setWeights(e)}getConfig(){const e={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},t=super.getConfig();return Object.assign(e,t),e}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),null!=this.layer&&this.layer.setFastWeightInitDuringBuild(e)}static fromConfig(e,t,n={}){const a=ch(t.layer,n);delete t.layer;const i={layer:a};return Object.assign(i,t),new e(i)}}class pf extends hf{constructor(e){super(e),this.supportsMasking=!0}build(e){if((e=oc(e)).length<3)throw new Io(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(e)}`);this.inputSpec=[{shape:e}];const t=[e[0]].concat(e.slice(2));this.layer.built||(this.layer.build(t),this.layer.built=!0),super.build(e)}computeOutputShape(e){const t=[(e=oc(e))[0]].concat(e.slice(2)),n=this.layer.computeOutputShape(t),a=e[1];return[n[0],a].concat(n.slice(1))}call(e,t){return kn(()=>sd((e,n)=>[rc(this.layer.call(e,t)),[]],e=rc(e),[],!1,null,0,!1,!0)[1])}}pf.className="TimeDistributed",to(pf);class df extends hf{constructor(e){super(e);const t=e.layer.getConfig(),n={};n.className=e.layer.getClassName(),n.config=t,this.forwardLayer=ch(n),t.goBackwards=!0!==t.goBackwards;const a={};var i;if(a.className=e.layer.getClassName(),a.config=t,this.backwardLayer=ch(a),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=void 0===e.mergeMode?"concat":e.mergeMode,i=this.mergeMode,Wo(nl,"BidirectionalMergeMode",i),e.weights)throw new To("weights support is not implemented for Bidirectional layer yet.");this._stateful=e.layer.stateful,this.returnSequences=e.layer.returnSequences,this.returnState=e.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=e.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(e){this._trainable=e,null!=this.forwardLayer&&(this.forwardLayer.trainable=e),null!=this.backwardLayer&&(this.backwardLayer.trainable=e)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(e){const t=e.length,n=Math.floor(t/2);this.forwardLayer.setWeights(e.slice(0,n)),this.backwardLayer.setWeights(e.slice(n))}computeOutputShape(e){let t,n,a,i=this.forwardLayer.computeOutputShape(e);return Array.isArray(i)&&Array.isArray(i[0])||(i=[i]),this.returnState?(a=i.slice(1),t=i[0]):t=i[0],"concat"===this.mergeMode?(t[t.length-1]*=2,n=[t]):n=null==this.mergeMode?[t,t.slice()]:[t],this.returnState?null==this.mergeMode?n.concat(a).concat(a.slice()):[t].concat(a).concat(a.slice()):zo(n)}apply(e,t){let n=null==t?null:t.initialState,a=null==t?null:t.constants;null==t&&(t={});const i=id(e,n,a,this.numConstants);if(e=i.inputs,n=i.initialState,a=i.constants,Array.isArray(e)&&(n=e.slice(1),e=e[0]),(null==n||0===n.length)&&null==a)return super.apply(e,t);const s=[],r=[];if(null!=n){const e=n.length;if(e%2>0)throw new Io("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");t.initialState=n,s.push(...n);const a=n.map(e=>new dc({shape:e.shape}));this.forwardLayer.stateSpec=a.slice(0,e/2),this.backwardLayer.stateSpec=a.slice(e/2),r.push(...a)}if(null!=a)throw new To("Support for constants in Bidirectional layers is not implemented yet.");const o=s[0]instanceof fc;for(const e of s)if(e instanceof fc!==o)throw new Io("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(o){const n=[e].concat(s),a=this.inputSpec.concat(r),i=this.inputSpec;this.inputSpec=a;const o=super.apply(n,t);return this.inputSpec=i,o}return super.apply(e,t)}call(e,t){return kn(()=>{const n=t.initialState;let a,i,s,r;if(null==n)a=this.forwardLayer.call(e,t),i=this.backwardLayer.call(e,t);else{const s=n.slice(0,n.length/2),r=n.slice(n.length/2);a=this.forwardLayer.call(e,Object.assign(t,{initialState:s})),i=this.backwardLayer.call(e,Object.assign(t,{initialState:r}))}return this.returnState&&(Array.isArray(a)&&(s=a.slice(1).concat(i.slice(1))),a=a[0],i=i[0]),this.returnSequences&&(i=Hs(i,1)),"concat"===this.mergeMode?r=Il([a,i]):"sum"===this.mergeMode?r=fa(a,i):"ave"===this.mergeMode?r=va(.5,fa(a,i)):"mul"===this.mergeMode?r=va(a,i):null==this.mergeMode&&(r=[a,i]),this.returnState?null==this.mergeMode?r.concat(s):[r].concat(s):r})}resetStates(e){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(e){ll(this.forwardLayer.name,()=>{this.forwardLayer.build(e)}),ll(this.backwardLayer.name,()=>{this.backwardLayer.build(e)}),this.built=!0}computeMask(e,t){let n;if(Array.isArray(t)&&(t=t[0]),n=this.returnSequences?null==this.mergeMode?[t,t]:t:null==this.mergeMode?[null,null]:null,this.returnState){const e=this.forwardLayer.states.map(e=>null);return Array.isArray(n)?n.concat(e).concat(e):[n].concat(e).concat(e)}return n}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),null!=this.forwardLayer&&this.forwardLayer.setFastWeightInitDuringBuild(e),null!=this.backwardLayer&&this.backwardLayer.setFastWeightInitDuringBuild(e)}getConfig(){const e={mergeMode:this.mergeMode},t=super.getConfig();return Object.assign(e,t),e}static fromConfig(e,t){const n=ch(t.layer);if(delete t.layer,null!=t.numConstants)throw new To("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");const a=t;return a.layer=n,new e(a)}}df.className="Bidirectional",to(df);
/**
     * @license
     * Copyright 2022 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class ff extends yc{constructor(e){super(e),this.scale=e.scale,e.offset?this.offset=e.offset:this.offset=0}getConfig(){const e={scale:this.scale,offset:this.offset},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return kn(()=>("float32"!==(e=rc(e)).dtype&&(e=wl(e,"float32")),fa(va(e,this.scale),this.offset)))}}ff.className="Rescaling",to(ff);
/**
     * @license
     * Copyright 2022 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
const{resizeBilinear:mf,cropAndResize:gf}=Jr;class vf extends yc{constructor(e){super(e),this.height=e.height,this.width=e.width}centerCrop(e,t,n,a,i,s,r,o){return kn(()=>{let l,c=!1;const u=[t/s,n/r,(a+t)/s,(i+n)/r],h=[];3===e.rank?(c=!0,l=lr([e])):l=e;for(let e=0;e<l.shape[0];e++)h.push(u);const p=gn(h,[h.length,4]),d=Gs(0,h.length,1,"int32"),f=gf(l,p,d,[a,i],"nearest");return wl(c?rc(fr(f)):f,o)})}upsize(e,t,n,a){return kn(()=>wl(mf(e,[t,n]),a))}call(e,t){return kn(()=>{const t=rc(e),n=t.dtype,a=t.shape,i=a[a.length-3],s=a[a.length-2];let r=0;i!==this.height&&(r=Math.floor((i-this.height)/2));let o=0;return s!==this.width&&(o=Math.floor((s-this.width)/2),0===o&&(o=1)),r>=0&&o>=0?this.centerCrop(t,r,o,this.height,this.width,i,s,n):this.upsize(e,this.height,this.width,n)})}getConfig(){const e={height:this.height,width:this.width},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){const t=(e=oc(e)).length-3,n=e.length-2;return e[t]=this.height,e[n]=this.width,e}}vf.className="CenterCrop",to(vf);
/**
     * @license
     * Copyright 2022 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class yf extends yc{constructor(e){super(e),this.numTokens=e.numTokens,e.outputMode?this.outputMode=e.outputMode:this.outputMode="multiHot"}getConfig(){const e={numTokens:this.numTokens,outputMode:this.outputMode},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){return null==(e=oc(e))?[this.numTokens]:"oneHot"===this.outputMode&&1!==e[e.length-1]?(e.push(this.numTokens),e):(e[e.length-1]=this.numTokens,e)}call(e,t){return kn(()=>{let n;if("int32"!==(e=rc(e)).dtype&&(e=wl(e,"int32")),void 0!==t.countWeights){if("count"!==this.outputMode)throw new Io(`countWeights is not used when outputMode !== count.\n              Received countWeights=${t.countWeights}`);n=rc(t.countWeights)}const a=Ni(e),i=Ii(e),s=Oi(this.numTokens,a).bufferSync().get(0),r=Pi(i,0).bufferSync().get(0);if(!s||!r)throw new Io(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);
/**
     * @license
     * Copyright 2022 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
return function(e,t,n,a){let i=rc(e);if("int32"!==i.dtype&&(i=wl(i,"int32")),"int"===t)return i;const s=i.shape;if(0===i.rank&&(i=Di(i,-1)),"oneHot"===t&&1!==i.shape[i.shape.length-1]&&(i=Di(i,-1)),i.rank>2)throw new Io(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${s} which would result in output rank ${i.rank}.`);const r=["multiHot","oneHot"].includes(t);let o;if(o=li(i,void 0!==a&&"count"===t?a:[],n,r),"tfIdf"!==t)return o;if(a)return va(o,a);throw new Io("When outputMode is 'tfIdf', weights must be provided.")}(e,this.outputMode,this.numTokens,n)})}}yf.className="CategoryEncoding",to(yf);
/**
     * @license
     * Copyright 2022 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
const bf=new Set(["bilinear","nearest"]);class wf extends yc{constructor(e){if(super(e),this.height=e.height,this.width=e.width,e.interpolation){if(!bf.has(e.interpolation))throw new Io(`Invalid interpolation parameter: ${e.interpolation} is not implemented`);this.interpolation=e.interpolation}else this.interpolation="bilinear";this.cropToAspectRatio=Boolean(e.cropToAspectRatio)}computeOutputShape(e){const t=(e=oc(e))[2];return[this.height,this.width,t]}getConfig(){const e={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return kn(()=>{const t=[this.height,this.width];if("bilinear"===this.interpolation)return Jr.resizeBilinear(e,t,!this.cropToAspectRatio);if("nearest"===this.interpolation)return Jr.resizeNearestNeighbor(e,t,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...bf]} are supported`)})}}wf.className="Resizing",to(wf);
/**
     * @license
     * Copyright 2023 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class kf{constructor(e){this.seed=e}next(){if(void 0!==this.seed)return this.seed++}}kf.className="RandomSeed";
/**
     * @license
     * Copyright 2023 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
class xf extends yc{constructor(e){super(e),this.randomGenerator=new kf(e.seed)}getConfig(){const e={seed:this.randomGenerator.seed},t=super.getConfig();return Object.assign(e,t),e}}xf.className="BaseRandomLayer";
/**
     * @license
     * Copyright 2023 CodeSmith LLC
     *
     * Use of this source code is governed by an MIT-style
     * license that can be found in the LICENSE file or at
     * https://opensource.org/licenses/MIT.
     * =============================================================================
     */
const Sf=new Set(["bilinear","nearest"]);class Nf extends xf{constructor(e){super(e);const{factor:t,interpolation:n="bilinear"}=e;if(this.factor=t,Array.isArray(this.factor)&&2===this.factor.length)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else{if(Array.isArray(this.factor)||!(this.factor>0))throw new Io(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);this.widthLower=-this.factor,this.widthUpper=this.factor}if(this.widthLower<-1||this.widthUpper<-1)throw new Io(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new Io(`factor cannot have upper bound less than lower bound.\n        Got upper bound: ${this.widthUpper}.\n        Got lower bound: ${this.widthLower}\n      `);if(n){if(!Sf.has(n))throw new Io(`Invalid interpolation parameter: ${n} is not implemented`);this.interpolation=n}}getConfig(){const e={factor:this.factor,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){const t=(e=oc(e))[2];return[this.imgHeight,-1,t]}call(e,t){return kn(()=>{const t=rc(e);this.imgHeight=t.shape[t.shape.length-3];const n=t.shape[t.shape.length-2];this.widthFactor=Ws([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let a=this.widthFactor.dataSync()[0]*n;a=Math.round(a);const i=[this.imgHeight,a];switch(this.interpolation){case"bilinear":return Jr.resizeBilinear(e,i);case"nearest":return Jr.resizeNearestNeighbor(e,i);default:throw new Error(`Interpolation is ${this.interpolation}\n          but only ${[...Sf]} are supported`)}})}}
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function If(e,t){Array.isArray(e)||(e=[e]),e.forEach(e=>{null!=e&&x("complex64"!==e.dtype,()=>`${t} does not support complex64 tensors in the CPU backend.`)})}
/**
     * @license
     * Copyright 2021 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */Nf.className="RandomWidth",to(Nf);const Tf=function(e,t){const n=[];for(let e=0;e<t.length;e++)t[e]&&n.push(e);const a=ha(e,"int32"),i=ha([n.length,e.length],"int32");for(let t=0;t<n.length;t++){const s=a.indexToLoc(n[t]),r=t*e.length;i.values.set(s,r)}return i.toTensor()};class $f extends y{nextDataId(){return $f.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new v(this,bn())}write(e,t,n){this.firstUse&&(this.firstUse=!1,H().get("IS_NODE")&&ht("\n============================\nHi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. \n============================"));const a={id:this.nextDataId()};return this.data.set(a,{values:e,dtype:n,refCount:1}),a}makeTensorInfo(e,t,n){let a;if("string"===t&&null!=n&&n.length>0&&z(n[0])){const i=n.map(e=>Nt(e));a=this.write(i,e,t)}else a=this.write(n,e,t);return{dataId:a,shape:e,dtype:t}}refCount(e){if(this.data.has(e)){return this.data.get(e).refCount}return 0}incRef(e){this.data.get(e).refCount++}decRef(e){if(this.data.has(e)){this.data.get(e).refCount--}}move(e,t,n,a,i){this.data.set(e,{values:t,dtype:a,refCount:i})}numDataIds(){return this.data.numDataIds()}async read(e){return this.readSync(e)}readSync(e){const{dtype:t,complexTensorInfos:n}=this.data.get(e);if("complex64"===t){return ko(this.readSync(n.real.dataId),this.readSync(n.imag.dataId))}return function(e,t){if(Array.isArray(e))return e;if("float32"===t)return e instanceof Float32Array?e:new Float32Array(e);if("int32"===t)return e instanceof Int32Array?e:new Int32Array(e);if("bool"===t||"string"===t)return Uint8Array.from(new Int32Array(e));throw new Error(`Unknown dtype ${t}`)}(this.data.get(e).values,t)}bufferSync(e){const t=this.readSync(e.dataId);if("string"===e.dtype)try{const n=t.map(e=>It(e));return ha(e.shape,e.dtype,n)}catch(e){throw new Error("Failed to decode encoded string bytes into utf-8")}return ha(e.shape,e.dtype,t)}makeOutput(e,t,n){return bn().makeTensorFromTensorInfo(this.makeTensorInfo(t,n,e),this)}disposeData(e,t=!1){if(this.data.has(e)){if(this.data.get(e).refCount--,!t&&this.data.get(e).refCount>0)return!1;const{complexTensorInfos:n}=this.data.get(e);null!=n&&(this.disposeData(n.real.dataId,!0),this.disposeData(n.imag.dataId,!0)),this.data.delete(e)}return!0}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}async time(e){const t=St();e();return{kernelMs:St()-t}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(e){If([e],"where");const t=this.readSync(e.dataId);return Tf(e.shape,t)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function Cf(e){return(t,n,a,i,s)=>{const r=pi(t,n),o=r.length,l=M(r),c=j(s,N(r)),u=t.length,h=n.length,p=M(t),d=M(n),f=ui(t,r),m=ui(n,r);if(f.length+m.length===0)for(let t=0;t<c.length;++t)c[t]=e(a[t%a.length],i[t%i.length]);else for(let t=0;t<c.length;++t){const n=W(t,o,l),s=n.slice(-u);f.forEach(e=>s[e]=0);const r=U(s,u,p),g=n.slice(-h);m.forEach(e=>g[e]=0);const v=U(g,h,d);c[t]=e(a[r],i[v])}return[c,r]}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function jf(e){const{inputs:t,backend:n}=e,{real:a,imag:i}=t,s=n.data.get(a.dataId).values,r=n.data.get(i.dataId).values,o=n.makeTensorInfo(a.shape,"complex64");return n.data.get(o.dataId).complexTensorInfos={real:n.makeTensorInfo(a.shape,"float32",s),imag:n.makeTensorInfo(i.shape,"float32",r)},o}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Af(e,t,n="float32"){if("complex64"===n){return jf({inputs:{real:Af(e,t,"float32"),imag:Af(e,t,"float32")},backend:e})}const a=P(N(t),n);return e.makeTensorInfo(t,n,a)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Ef(e){const{inputs:t,backend:n}=e,{x:a}=t;return n.incRef(a.dataId),{dataId:a.dataId,shape:a.shape,dtype:a.dtype}}$f.nextDataId=0;const zf={kernelName:Se,backendName:"cpu",kernelFunc:Ef};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */function Ff(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{dtype:s}=a;if("complex64"===s){if("complex64"===i.dtype)return Ef({inputs:{x:i},backend:n});const e=Af(n,i.shape,i.dtype),t=Ff({inputs:{x:i},backend:n,attrs:{dtype:"float32"}}),a=jf({inputs:{real:t,imag:e},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),a}if("complex64"===i.dtype){const e=function(e){const{inputs:t,backend:n}=e,{input:a}=t,i=n.data.get(a.dataId).complexTensorInfos.real,s=n.data.get(i.dataId).values;return n.makeTensorInfo(i.shape,i.dtype,s)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */({inputs:{input:i},backend:n}),t=Ff({inputs:{x:e},backend:n,attrs:{dtype:s}});return n.disposeIntermediateTensorInfo(e),t}if(r=i.dtype,"complex64"===(o=s)||"float32"===o&&"complex64"!==r||"int32"===o&&"float32"!==r&&"complex64"!==r||"bool"===o&&"bool"===r){const e=Ef({inputs:{x:i},backend:n});return{dataId:e.dataId,shape:e.shape,dtype:s}}var r,o;const l=n.data.get(i.dataId).values,[c,u,h]=function(e,t,n,a){if("int32"===a)return[t,"int32",Int32Array.from(e)];if("bool"===a){const a=xt([0],n),[i,s]=Cf((e,t)=>e!==t?1:0)(t,[],e,a,"bool");return[s,"bool",i]}throw new Error(`Error in Cast: failed to cast ${n} to ${a}`)}(l,i.shape,i.dtype,s);return n.makeTensorInfo(c,u,h)}const Df={kernelName:se,backendName:"cpu",kernelFunc:Ff};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const Lf=Cf((e,t)=>e+t),Mf=function(e){return(t,n,a,i,s,r)=>{const o=pi(t,n),l=N(o),c=o.length,u=M(o),h=j("float32",l),p=j("float32",l),d=ui(t,o),f=ui(n,o),m=ko(a,i),g=ko(s,r),v=t.length,y=M(t),b=n.length,w=M(n);if(d.length+f.length===0)for(let t=0;t<h.length;t++){const n=t%m.length,a=t%g.length,i=e(m[2*n],m[2*n+1],g[2*a],g[2*a+1]);h[t]=i.real,p[t]=i.imag}else for(let t=0;t<h.length;t++){const n=W(t,c,u),a=n.slice(-v);d.forEach(e=>a[e]=0);const i=U(a,v,y),s=n.slice(-b);f.forEach(e=>s[e]=0);const r=U(s,b,w),o=e(m[2*i],m[2*i+1],g[2*r],g[2*r+1]);h[t]=o.real,p[t]=o.imag}return[h,p,o]}}((e,t,n,a)=>({real:e+n,imag:t+a})),Rf=(_f=Q,Of=Lf,null==(Pf=Mf)?({inputs:e,backend:t})=>{const{a:n,b:a}=e,i=t;If([n,a],_f);const s=i.data.get(n.dataId).values,r=i.data.get(a.dataId).values,o="string"===n.dtype?xo(s):s,l="string"===n.dtype?xo(r):r,c=n.dtype,[u,h]=Of(n.shape,a.shape,o,l,c);return i.makeTensorInfo(h,c,u)}:({inputs:e,backend:t})=>{const{a:n,b:a}=e,i=t;if("complex64"===n.dtype||"complex64"===a.dtype){const e=Ff({inputs:{x:n},backend:i,attrs:{dtype:"complex64"}}),t=i.data.get(e.dataId),s=t.complexTensorInfos.real,r=t.complexTensorInfos.imag,o=i.data.get(s.dataId).values,l=i.data.get(r.dataId).values,c=Ff({inputs:{x:a},backend:i,attrs:{dtype:"complex64"}}),u=i.data.get(c.dataId),h=u.complexTensorInfos.real,p=u.complexTensorInfos.imag,d=i.data.get(h.dataId).values,f=i.data.get(p.dataId).values,[m,g,v]=Pf(n.shape,a.shape,o,l,d,f),y=i.makeTensorInfo(v,"float32",m),b=i.makeTensorInfo(v,"float32",g),w=jf({inputs:{real:y,imag:b},backend:i});return i.disposeIntermediateTensorInfo(e),i.disposeIntermediateTensorInfo(c),i.disposeIntermediateTensorInfo(y),i.disposeIntermediateTensorInfo(b),w}{const e=i.data.get(n.dataId).values,t=i.data.get(a.dataId).values,s=n.dtype,[r,o]=Of(n.shape,a.shape,e,t,s);return i.makeTensorInfo(o,s,r)}});var _f,Of,Pf;const Bf={kernelName:Q,backendName:"cpu",kernelFunc:Rf};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function Uf(e,t,n){const a=function(e){return(t,n,a)=>{const i=A(n,t.length);for(let n=0;n<t.length;++n)i[n]=e(t[n],a);return i}}(t);return function(e,t){return({inputs:n,attrs:a,backend:i})=>{const{x:s}=n;If(s,e);const r=i,o=r.data.get(s.dataId).values;let l;if("string"===s.dtype){if(!Array.isArray(o))throw new Error("String tensor's value was not an instance of Array");l=xo(o)}else l=o;const c=s.dtype,u=t(l,c,a);return r.makeTensorInfo(s.shape,c,u)}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(e,a)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function Wf(e){const{inputs:t,attrs:n,backend:a}=e,{x:i}=t,{perm:s}=n;If(i,"transpose");const r=i.shape.length,o=new Array(r);for(let e=0;e<o.length;e++)o[e]=i.shape[s[e]];const l=
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e,t,n,a,i){const s=t.length,r=N(t),o=M(t),l=M(i),c=j(n,N(i));for(let t=0;t<r;++t){const n=W(t,s,o),i=new Array(n.length);for(let e=0;e<i.length;e++)i[e]=n[a[e]];c[U(i,s,l)]=e[t]}return c}(a.data.get(i.dataId).values,i.shape,i.dtype,s,o);return{dataId:a.write(l,o,i.dtype),shape:o,dtype:i.dtype}}const Gf={kernelName:it,backendName:"cpu",kernelFunc:Wf},Vf=Uf(Je,e=>1/(1+Math.exp(-e))),Kf={kernelName:Je,backendName:"cpu",kernelFunc:Vf};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function qf(e,t,n,a,i){const s=function(e,t,n){let a=n.length;for(let e=0;e<n.length;e++)if(n[e]>1){a=e;break}for(let i=a+1;i<n.length;i++)if(t[i]>0||n[i]!==e[i])return!1;return!0}(a,t,n),r=N(n),o=M(a);if(s){const n=function(e,t){let n=e.length>0?e[e.length-1]:1;for(let a=0;a<e.length-1;a++)n+=e[a]*t[a];return n}(t,o);return"string"===i?e.slice(n,n+r):e.subarray(n,n+r)}const l=ha(a,i,"string"===i?xo(e):e),c=ha(n,i);for(let e=0;e<c.size;++e){const n=c.indexToLoc(e),a=n.map((e,n)=>e+t[n]);c.set(l.get(...a),...n)}return"string"===i?c.values.map(e=>Nt(e)):c.values}function Hf(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{begin:s,size:r}=a;If(i,"slice");const[o,l]=vo(i,s,r);!function(e,t,n){const a=e.shape.length;x(a===t.length,()=>`Error in slice${a}D: Length of begin ${t} must match the rank of the array (${a}).`),x(a===n.length,()=>`Error in slice${a}D: Length of size ${n} must match the rank of the array (${a}).`);for(let i=0;i<a;++i)x(t[i]+n[i]<=e.shape[i],()=>`Error in slice${a}D: begin[${i}] + size[${i}] (${t[i]+n[i]}) would overflow input.shape[${i}] (${e.shape[i]})`)}(i,o,l);const c=qf(n.data.get(i.dataId).values,o,l,i.shape,i.dtype);return n.makeTensorInfo(l,i.dtype,c)}const Jf={kernelName:qe,backendName:"cpu",kernelFunc:Hf};
/**
     * @license
     * Copyright 2019 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function Zf(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{shape:s}=a,r=N(i.shape),o=function(e,t){let n=1,a=-1;for(let t=0;t<e.length;++t)if(e[t]>=0)n*=e[t];else if(-1===e[t]){if(-1!==a)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${a} and dim ${t}`);a=t}else if(e[t]<0)throw Error(`Shapes can not be < 0. Found ${e[t]} at dim ${t}`);if(-1===a){if(t>0&&t!==n)throw Error(`Size(${t}) must match the product of shape ${e}`);return e}if(0===n)throw Error(`Cannot infer the missing size in [${e}] when there are 0 elements`);if(t%n!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${n}`);const i=e.slice();return i[a]=t/n,i}(s,r),l=N(o);x(r===l,()=>`The new shape (${o}) has ${l} elements and the old shape (${i.shape}) has ${r} elements. The new shape and old shape must have the same number of elements.`),n.incRef(i.dataId);const c=n.data.get(i.dataId);if(null!=c.complexTensorInfos){const e=c.complexTensorInfos.real,t=c.complexTensorInfos.imag;e.shape=o,t.shape=o}return{dataId:i.dataId,shape:o,dtype:i.dtype}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
!function(e,t,n=1){sn.registerBackend(e,t,n)}("cpu",()=>new $f,1);const Yf={kernelName:_e,backendName:"cpu",kernelFunc:Zf};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Xf={kernelName:ke,backendName:"cpu",kernelFunc:function(e){const{inputs:t,backend:n,attrs:a}=e,{x:i,indices:s}=t,{axis:r,batchDims:o}=a;If([i,s],"gatherV2");const l=C(r,i.shape)[0],c=n.data.get(s.dataId).values,u=i.shape[l];for(let e=0;e<c.length;++e){const t=c[e];x(t<=u-1&&t>=0,()=>`GatherV2: the index value ${t} is not in [0, ${u-1}]`)}let h=o;null==o&&(h=0);const p=N(s.shape),d=function(e,t,n,a){const i=t.shape.length,s=e.shape.length;if(0!==a&&(a<-i||a>i))throw new Error(`Expect batchDims in the range of [-${i}, ${i}], but got ${a}`);if(a<0&&(a+=i),a>s)throw new Error(`batchDims (${a}) must be less than rank(x) (\n    ${s}).`);if(n<a)throw new Error(`batchDims (${a}) must be less than or equal to axis (${n}).`);for(let n=0;n<a;++n)if(e.shape[n]!==t.shape[n])throw new Error(`x.shape[${n}]: ${e.shape[n]} should be equal to indices.shape[${n}]: ${t.shape[n]}.`);const r=e.shape[n],o=[];let l=1,c=1,u=1;for(let t=0;t<a;++t)o.push(e.shape[t]),l*=e.shape[t];for(let t=a;t<n;t++)o.push(e.shape[t]),c*=e.shape[t];for(let e=a;e<i;e++)o.push(t.shape[e]);for(let t=n+1;t<s;t++)o.push(e.shape[t]),u*=e.shape[t];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:r,outputShape:o}}(i,s,l,h),f=Zf({inputs:{x:i},backend:n,attrs:{shape:[d.batchSize,d.outerSize,d.dimSize,d.sliceSize]}}),m=Zf({inputs:{x:s},backend:n,attrs:{shape:[d.batchSize,p/d.batchSize]}}),g=[d.batchSize,d.outerSize,p/d.batchSize,d.sliceSize],v=n.bufferSync(m),y=function(e,t,n){const a=ha(n,e.dtype);for(let n=0;n<a.size;++n){const i=a.indexToLoc(n).slice(),s=i[0],r=i[2],o=t.locToIndex([s,r]);i[2]=t.values[o];const l=e.locToIndex(i);0<=l&&l<e.values.length&&(a.values[n]=e.values[l])}return a}(n.bufferSync(f),v,g);return n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(m),n.makeTensorInfo(d.outputShape,y.dtype,y.values)}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const Qf={kernelName:Xe,backendName:"cpu",kernelFunc:function(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{axis:s,keepDims:r}=a;let o;If(i,"sum"),o="bool"===i.dtype?Ff({inputs:{x:i},backend:n,attrs:{dtype:"int32"}}):Ef({inputs:{x:i},backend:n});const l=o.shape.length,c=C(s,o.shape),u=xi(c,l);let h=c,p=o;null!=u&&(p=Wf({inputs:{x:o},backend:n,attrs:{perm:u}}),h=function(e,t){const n=[];for(let a=t-e;a<t;++a)n.push(a);return n}(h.length,l)),function(e,t,n){x(bi(t,n),()=>`${e} supports only inner-most axes for now. Got axes ${t} and rank-${n} input.`)}("sum",h,p.shape.length);const[d,f]=wi(p.shape,h);let m=Af(n,d,Ht(p.dtype,"int32"));const g=N(f),v=n.data.get(m.dataId).values,y=n.data.get(p.dataId).values;for(let e=0;e<v.length;++e){const t=e*g;let n=0;for(let e=0;e<g;++e)n+=y[t+e];v[e]=n}if(r){const e=m;m=Zf({inputs:{x:m},backend:n,attrs:{shape:ki(m.shape,c)}}),n.disposeIntermediateTensorInfo(e)}return n.disposeIntermediateTensorInfo(o),null!=u&&n.disposeIntermediateTensorInfo(p),m}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const em={kernelName:at,backendName:"cpu",kernelFunc:function(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{reps:s}=a;If(i,"tile");const r=function(e,t){const n=new Array(e.rank);for(let a=0;a<n.length;a++)n[a]=e.shape[a]*t[a];const a=ha(n,e.dtype);for(let t=0;t<a.values.length;++t){const n=a.indexToLoc(t),i=new Array(e.rank);for(let t=0;t<i.length;t++)i[t]=n[t]%e.shape[t];const s=e.locToIndex(i);a.values[t]=e.values[s]}return a}(n.bufferSync(i),s);return n.makeTensorInfo(r.shape,r.dtype,r.values)}};
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const tm={kernelName:st,backendName:"cpu",kernelFunc:function(e){const{inputs:t,backend:n,attrs:a}=e,{value:i}=t;let{axis:s}=a;s<0&&(s+=i.shape.length);const r=i.shape.length,o=i.shape[s],l=new Array(r-1);let c=0;for(let e=0;e<r;e++)e!==s&&(l[c++]=i.shape[e]);const u=new Array(r).fill(0),h=i.shape.slice();h[s]=1;const p=new Array(o);for(let e=0;e<p.length;e++){u[s]=e;const t=Hf({inputs:{x:i},backend:n,attrs:{begin:u,size:h}});p[e]=Zf({inputs:{x:t},backend:n,attrs:{shape:l}}),n.disposeIntermediateTensorInfo(t)}return p}},nm=Uf(ge,e=>e>=0?e:Math.exp(e)-1);
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const am=Cf((e,t)=>e<0?t*e:e);
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
const im=Uf(Re,e=>Math.max(0,e)),sm={kernelName:Re,backendName:"cpu",kernelFunc:im},rm=Uf(Be,e=>Math.min(Math.max(0,e),6));
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function om(e,t,n,a,i){if("linear"===n)return Ef({inputs:{x:t},backend:e});if("relu"===n)return im({inputs:{x:t},backend:e});if("elu"===n)return nm({inputs:{x:t},backend:e});if("relu6"===n)return rm({inputs:{x:t},backend:e});if("prelu"===n)return function(e){const{inputs:t,backend:n}=e,{x:a,alpha:i}=t;If([a,i],"prelu");const s=n.data.get(a.dataId).values,r=n.data.get(i.dataId).values,[o,l]=am(a.shape,i.shape,s,r,"float32");return n.makeTensorInfo(l,"float32",o)}({inputs:{x:t,alpha:a},backend:e});if("leakyrelu"===n)
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
return function(e){const{inputs:t,backend:n,attrs:a}=e,{x:i}=t,{alpha:s}=a;If([i],"leakyRelu");const r=N(i.shape),o=n.data.get(i.dataId).values,l=j("float32",r);for(let e=0;e<o.length;e++)l[e]=o[e]<0?s*o[e]:o[e];return n.makeTensorInfo(i.shape,"float32",l)}({inputs:{x:t},backend:e,attrs:{alpha:i}});if("sigmoid"===n)return Vf({inputs:{x:t},backend:e});throw new Error(`Activation ${n} has not been implemented for the CPU backend.`)}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */const lm={kernelName:ct,backendName:"cpu",kernelFunc:
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the License);
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an AS IS BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */
function(e){const{inputs:t,backend:n,attrs:a}=e,{a:i,b:s,bias:r,preluActivationWeights:o}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:h}=a;let p,d,f;const m=[],g=function(e){const{inputs:t,backend:n,attrs:a}=e,{a:i,b:s}=t,{transposeA:r,transposeB:o}=a;If([i,s],"matMul");const l=i.shape.length,c=s.shape.length,u=r?i.shape[l-2]:i.shape[l-1],h=o?s.shape[c-1]:s.shape[c-2],p=r?i.shape[l-1]:i.shape[l-2],d=o?s.shape[c-2]:s.shape[c-1],f=i.shape.slice(0,-2),m=s.shape.slice(0,-2),g=N(f),v=N(m),y=pi(i.shape.slice(0,-2),s.shape.slice(0,-2)).concat([p,d]);x(u===h,()=>`Error in matMul: inner shapes (${u}) and (${h}) of Tensors with shapes ${i.shape} and ${s.shape} and transposeA=${r} and transposeB=${o} must match.`);const b=o?[v,d,h]:[v,h,d],w=Zf({inputs:{x:i},backend:n,attrs:{shape:r?[g,u,p]:[g,p,u]}}),k=Zf({inputs:{x:s},backend:n,attrs:{shape:b}}),S=r?w.shape[1]:w.shape[2],I=r?w.shape[2]:w.shape[1],T=o?k.shape[1]:k.shape[2],$=Math.max(g,v),C=n.data.get(w.dataId).values,j=n.data.get(k.dataId).values,A=M(w.shape),E=M(k.shape),[z,F,D]=r?[A[0],1,A[1]]:[A[0],A[1],1],[L,R,_]=o?[1,E[1],E[0]]:[E[1],1,E[0]],O=I*T,P=ha([$,I,T],w.dtype),B=P.values,U=n.blockSize;for(let e=0;e<$;e++){const t=e%g,n=e%v;for(let a=0;a<I;a+=U){const i=Math.min(a+U,I);for(let s=0;s<T;s+=U){const r=Math.min(s+U,T);for(let o=0;o<S;o+=U){const l=Math.min(o+U,S);for(let c=a;c<i;c++)for(let a=s;a<r;a++){let i=0;for(let e=o;e<l;e++)i+=C[t*z+c*F+e*D]*j[e*L+a*R+n*_];B[e*O+(c*T+a)]+=i}}}}}return n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(k),n.makeTensorInfo(y,P.dtype,P.values)}({inputs:{a:i,b:s},attrs:{transposeA:l,transposeB:c},backend:n});p=g,r&&(d=Rf({inputs:{a:p,b:r},backend:n}),m.push(p),p=d),u&&(f=om(n,p,u,o,h),m.push(p),p=f);for(const e of m)n.disposeIntermediateTensorInfo(e);return p}};vt(Jf),vt(Df),vt(Yf),vt(Xf),vt(Qf),vt(em),vt(Gf),vt(tm),vt(lm),vt(Bf),vt(sm),vt(Kf),vt(zf);var cm={"штих":"noun","белих":"adjective","борзих":"adjective","малих":"adjective","старих":"adjective","дарнопих":"noun","сухих":"adjective","сирих":"adjective","плохих":"adjective","целих":"adjective","жих":"noun","войцих":"noun","скорих":"adjective","бурих":"adjective","чалих":"adjective","серих":"adjective","удалих":"adjective","карих":"adjective","гених":"noun","литвих":"noun","марцих":"noun","сізих":"adjective","яних":"noun","мжачих":"adjective","сірих":"adjective","янбих":"noun","бодрих":"adjective","стрий":"noun","чорторий":"noun","юрий":"adjective","цибрий":"noun","цібрий":"noun","карий":"adjective","куприй":"noun","кирий":"noun","негрий":"noun","губрий":"noun","шкабрий":"noun","замрий":"noun","передрий":"noun","одерий":"noun","жегрий":"noun","жарий":"adjective","зюбрий":"noun","семерий":"noun","лий":"noun","бий":"noun","рий":"noun","вий":"noun","ший":"noun","валий":"noun","крайній":"adjective","осінній":"adjective","кутній":"adjective","середній":"adjective","горішній":"adjective","безродній":"adjective","осадчій":"adjective","кий":"noun","новохатній":"adjective","очеретній":"adjective","рбий":"noun","закутній":"adjective","недавній":"adjective","порожній":"adjective","бокий":"noun","вчерашній":"adjective","огородній":"adjective","трощий":"noun","вчорашній":"adjective","житній":"adjective","нижній":"adjective","синій":"adjective","хорий":"noun","краснобокій":"adjective","хижній":"adjective","забродній":"adjective","калюжній":"adjective","виноградній":"adjective","коломий":"noun","летучій":"adjective","поздній":"adjective","серий":"noun","нагорній":"adjective","фартушній":"adjective","холошвій":"noun","батий":"noun","волошиній":"adjective","жирий":"noun","заможній":"adjective","короткій":"adjective","останній":"adjective","передній":"adjective","піддубній":"adjective","пізній":"adjective","погородній":"adjective","бояжній":"adjective","смий":"noun","задвірній":"adjective","остатній":"adjective","підсадній":"adjective","достатній":"adjective","зимній":"adjective","рябой":"adjective","рудой":"adjective","козодой":"noun","яровой":"adjective","кривой":"adjective","садовой":"adjective","полевой":"adjective","сисой":"noun","плохой":"adjective","сухой":"adjective","гаєвой":"adjective","глухой":"adjective","горевой":"adjective","кутовой":"adjective","копаной":"adjective","злой":"adjective","сєдой":"adjective","благой":"adjective","водостой":"noun","косой":"adjective","ліждвой":"noun","большой":"adjective","половой":"adjective","чорной":"adjective","золотой":"adjective","лановой":"adjective","яловой":"adjective","дорогой":"adjective","німой":"adjective","первой":"adjective","русой":"adjective","худой":"adjective","цаподой":"noun","авасілой":"noun","валовой":"adjective","гнідой":"adjective","молокопой":"noun","золотобой":"noun","аміхалакіой":"noun","седой":"adjective","крутой":"adjective","кучной":"adjective","слепой":"adjective","дурной":"adjective","молодой":"adjective","бухой":"adjective","самотній":"adjective","біла":"adjective","бура":"adjective","велика":"adjective","домовина":"noun","рослина":"noun","врецьона":"noun","глибока":"adjective","висока":"adjective","гладка":"adjective","грицина":"noun","гужва":"noun","ковінька":"noun","дика":"adjective","діброва":"noun","кицька":"noun","ківа":"noun","лепка":"adjective","островерха":"adjective","петрина":"noun","прудка":"adjective","семенина":"noun","турчина":"noun","чуприна":"noun","швидка":"adjective","щербина":"noun","яковина":"noun","синьоока":"adjective","крива":"adjective","сліпа":"adjective","глуха":"adjective","жовта":"adjective","добра":"adjective","хоробра":"adjective","сухоребра":"adjective","гарна":"adjective","мала":"adjective","весна":"noun","зла":"adjective","жива":"adjective","ніяка":"adjective","ціла":"adjective","молода":"adjective","далека":"adjective","золота":"adjective","жвава":"adjective","дорога":"adjective","коса":"adjective","литва":"noun","чужа":"adjective","тепла":"adjective","груба":"adjective","слава":"noun","брова":"noun","стара":"adjective","катерина":"noun","василина":"noun","нижня":"adjective","худа":"adjective","проста":"adjective","дівоча":"adjective","крута":"adjective","метка":"adjective","чорна":"adjective","сторона":"noun","невкрита":"adjective","руда":"adjective","темна":"adjective","проява":"noun","тиха":"adjective","божа":"adjective","весела":"adjective","бабина":"adjective","суха":"adjective","люта":"adjective","стіна":"noun","вража":"adjective","хороша":"adjective","легка":"adjective","козача":"adjective","польща":"noun","недужа":"adjective","розлога":"adjective","гаряча":"adjective","середня":"adjective","торішня":"adjective","сита":"adjective","гостра":"adjective","осіння":"adjective","невесела":"adjective","москва":"noun","широка":"adjective","половина":"noun","синя":"adjective","сира":"adjective","довга":"adjective","коротка":"adjective","лукава":"adjective","абияка":"adjective","королева":"noun","чайна":"adjective","сіра":"adjective","сутула":"adjective","сава":"noun","дебела":"adjective","мокра":"adjective","убога":"adjective","безрука":"adjective","димна":"adjective","мила":"adjective","боса":"adjective","гола":"adjective","красноока":"adjective","остання":"adjective","десна":"noun","житня":"adjective","тризна":"noun","цупка":"adjective","порожня":"adjective","ліва":"adjective","сьома":"adjective","вовна":"noun","сова":"noun","бела":"adjective","ряба":"adjective","гніда":"adjective","гожа":"adjective","кисла":"adjective","кутня":"adjective","огниста":"adjective","мудра":"adjective","дужа":"adjective","підстава":"noun","бодра":"adjective","бадьора":"adjective","кривохижа":"adjective","прихожа":"adjective","побожа":"adjective","пригожа":"adjective","петрунька":"noun","ковинька":"noun","кишинька":"noun","кропивянька":"noun","зеленька":"noun","лабунька":"noun","м'якенька":"adjective","бухонька":"noun","сиза":"adjective","маза":"adjective","блаза":"adjective","улина":"adjective","ейвена":"adjective","еремина":"adjective","ена":"adjective","клята":"adjective","периста":"adjective","працевита":"adjective","свіжа":"adjective","рижа":"adjective","копистира":"noun","скорина":"noun","більченя":"noun","кривошеня":"noun","нестереня":"noun","захарченя":"noun","войценя":"noun","протасеня":"noun","олещеня":"noun","денисеня":"noun","стрельченя":"noun","молодоженя":"noun","заграва":"noun","неменша":"adjective","неменьша":"adjective","меньша":"adjective","паший":"noun","пєша":"adjective","дзвінка":"adjective","пухка":"adjective","безпала":"adjective","вобла":"adjective","горжа":"adjective","горіла":"adjective","китаста":"adjective","лиса":"adjective","осадча":"adjective","пелехата":"adjective","підпала":"adjective","ставнича":"adjective","чала":"adjective","чубата":"adjective","целомудра":"adjective","кара":"adjective","коцупатра":"adjective","немудра":"adjective","шара":"adjective","шингира":"adjective","передера":"adjective","далекора":"adjective","жара":"adjective","яра":"adjective","золотопера":"adjective","остра":"adjective","хитра":"adjective","прозора":"adjective","карчинска":"adjective","гнила":"adjective","хижа":"adjective","крижа":"adjective","погоріла":"adjective","куца":"adjective","солодка":"adjective","безверха":"adjective","усата":"adjective","довгопола":"adjective","щербата":"adjective","пишна":"adjective","хоружа":"adjective","мирна":"adjective","долга":"adjective","бєла":"adjective","надточа":"adjective","гаркава":"adjective","мягка":"adjective","топча":"adjective","товста":"adjective","блага":"adjective","захожа":"adjective","боліла":"adjective","басиста":"adjective","басіста":"adjective","люба":"adjective","горбата":"adjective","драна":"adjective","куряча":"adjective","куса":"adjective","зайва":"adjective","кругла":"adjective","брижата":"adjective","скора":"adjective","плоха":"adjective","горяча":"adjective","тверда":"adjective","невідома":"adjective","картава":"adjective","горна":"adjective","черна":"adjective","гуржа":"adjective","гикава":"adjective","шита":"adjective","сєра":"adjective","сіда":"adjective","гнуча":"adjective","слизька":"adjective","бистра":"adjective","полева":"adjective","парубоча":"adjective","вібла":"adjective","мазна":"adjective","волохата":"adjective","шалена":"adjective","щира":"adjective","слаба":"adjective","суковата":"adjective","нища":"adjective","одинока":"adjective","сядриста":"adjective","яшна":"adjective","ракоча":"adjective","губата":"adjective","летуча":"adjective","патлата":"adjective","вяла":"adjective","гірна":"adjective","кіптіла":"adjective","кривовяза":"adjective","лиха":"adjective","подуфала":"adjective","буйна":"adjective","зайшла":"adjective","купрата":"adjective","мерзла":"adjective","варгата":"adjective","горда":"adjective","драпата":"adjective","загризла":"adjective","кичата":"adjective","оковита":"adjective","тлуста":"adjective","тонка":"adjective","коптіла":"adjective","погожа":"adjective","товстокора":"adjective","гладенька":"adjective","глубока":"adjective","періста":"adjective","виконавча":"adjective","кохана":"adjective","кризька":"adjective","німа":"adjective","росла":"adjective","некипіла":"adjective","плакуща":"adjective","похила":"adjective","строга":"adjective","богата":"adjective","заливча":"adjective","крамна":"adjective","поставнича":"adjective","безуса":"adjective","плоска":"adjective","сергата":"adjective","сухотепла":"adjective","толста":"adjective","шарпата":"adjective","безребра":"adjective","душна":"adjective","змерзла":"adjective","золотоверха":"adjective","наточа":"adjective","положа":"adjective","рокоча":"adjective","горлата":"adjective","скупа":"adjective","бібла":"adjective","ільніцка":"adjective","рогоча":"adjective","сміла":"adjective","щедра":"adjective","безклуба":"adjective","білоока":"adjective","шерстка":"adjective","безкишка":"adjective","летюча":"adjective","ловча":"adjective","піша":"adjective","раба":"adjective","суховерха":"adjective","тягла":"adjective","шаблиста":"adjective","шубала":"adjective","бедрата":"adjective","верлата":"adjective","галича":"adjective","запухла":"adjective","зубата":"adjective","кунта":"adjective","некрита":"adjective","пахуча":"adjective","теляча":"adjective","шпарка":"adjective","глива":"adjective","косата":"adjective","любима":"adjective","низька":"adjective","окрепка":"adjective","робоча":"adjective","слизькоуха":"adjective","хропата":"adjective","цівата":"adjective","шията":"adjective","безборода":"adjective","голоборода":"adjective","голомоза":"adjective","горєла":"adjective","єжела":"adjective","калиста":"adjective","корчиста":"adjective","курна":"adjective","надута":"adjective","пікуща":"adjective","погорела":"adjective","савіцка":"adjective","тупа":"adjective","дзяна":"adjective","жовкла":"adjective","колюча":"adjective","мазана":"adjective","сапата":"adjective","світа":"adjective","сухолитка":"adjective","цаберяба":"adjective","цвіла":"adjective","чупла":"adjective","асадча":"adjective","гарагата":"adjective","дзюбата":"adjective","долгопола":"adjective","жилава":"adjective","козина":"adjective","крепка":"adjective","ласа":"adjective","личката":"adjective","лобата":"adjective","льогка":"adjective","мишаста":"adjective","невмита":"adjective","перката":"adjective","рідка":"adjective","саплива":"adjective","тонкошкура":"adjective","цепла":"adjective","беззуба":"adjective","бушна":"adjective","бяла":"adjective","кріпка":"adjective","лакома":"adjective","майна":"adjective","нагла":"adjective","огніста":"adjective","осядла":"adjective","рабоча":"adjective","рапава":"adjective","розмаїта":"adjective","тупча":"adjective","ушата":"adjective","чорноока":"adjective","галянта":"adjective","голомовза":"adjective","одажа":"adjective","орлата":"adjective","пашиста":"adjective","пробита":"adjective","сепіта":"adjective","слабка":"adjective","цікава":"adjective","шамка":"adjective","шибиста":"adjective","баліцка":"adjective","бита":"adjective","боляча":"adjective","глабчаста":"adjective","гусліста":"adjective","деньдобра":"adjective","замліла":"adjective","лабата":"adjective","мяка":"adjective","несміла":"adjective","нєма":"adjective","обща":"adjective","одайна":"adjective","оката":"adjective","остиста":"adjective","пахуща":"adjective","пстра":"adjective","сладка":"adjective","храпата":"adjective","чесніша":"adjective","чула":"adjective","бідноша":"adjective","довгорука":"adjective","довгоша":"adjective","іваніцка":"adjective","корната":"adjective","кулява":"adjective","літуча":"adjective","марна":"adjective","медзата":"adjective","обмокла":"adjective","піджара":"adjective","побоча":"adjective","сагата":"adjective","удала":"adjective","усяка":"adjective","байдужа":"adjective","бескорса":"adjective","гірка":"adjective","главата":"adjective","горча":"adjective","горька":"adjective","добровольска":"adjective","довгопта":"adjective","досужа":"adjective","драпята":"adjective","камяна":"adjective","каправа":"adjective","киричата":"adjective","колота":"adjective","комарніцка":"adjective","люзна":"adjective","молодша":"adjective","неумита":"adjective","пересідла":"adjective","підла":"adjective","пухла":"adjective","семяниста":"adjective","сіроока":"adjective","стряпча":"adjective","твереза":"adjective","цибульска":"adjective","чарна":"adjective","ярка":"adjective","безгуба":"adjective","білоборода":"adjective","болєла":"adjective","бровата":"adjective","гікава":"adjective","голобока":"adjective","драбата":"adjective","жарка":"adjective","каплата":"adjective","кісла":"adjective","ковалевска":"adjective","ковальска":"adjective","козловска":"adjective","крилата":"adjective","куцка":"adjective","малоока":"adjective","мгка":"adjective","немята":"adjective","непроста":"adjective","нехороша":"adjective","пелихата":"adjective","підласа":"adjective","подпала":"adjective","руцка":"adjective","семениста":"adjective","услиста":"adjective","шорстка":"adjective","хила":"adjective","буката":"adjective","васалата":"adjective","вибла":"adjective","видойна":"adjective","виловата":"adjective","гарча":"adjective","горела":"adjective","дута":"adjective","зибла":"adjective","індича":"adjective","кальноока":"adjective","карнауха":"adjective","кривобедра":"adjective","кричфалуша":"adjective","кубата":"adjective","кужда":"adjective","ломана":"adjective","мацевита":"adjective","івашина":"noun","солоха":"adjective","перерва":"noun","проскура":"adjective","бова":"noun","сметана":"noun","дуброва":"noun","проскурня":"noun","родіна":"noun","єна":"noun","солонина":"noun","ліщина":"noun","лугина":"adjective","сосна":"noun","гавва":"noun","ужва":"noun","кулина":"adjective","халява":"noun","холява":"noun","підкова":"noun","крайня":"adjective","хохотва":"noun","цибулька":"noun","нікульча":"noun","кравчина":"noun","лупина":"adjective","лихошва":"noun","думбрава":"noun","плахотня":"adjective","плахотній":"adjective","покутній":"adjective","шатній":"adjective","покутня":"adjective","пона":"noun","семена":"noun","грона":"noun","єва":"noun","парасківа":"noun","шова":"noun","бурдужа":"adjective","козюберда":"adjective","говтва":"noun","приколота":"adjective","варнава":"noun","гурина":"adjective","рябокобила":"noun","кучина":"adjective","савва":"noun","кремена":"noun","малая":"adjective","горішня":"adjective","бурдюжа":"adjective","слаква":"noun","городня":"adjective","лиштва":"noun","цяцька":"noun","походня":"noun","недавня":"adjective","долішня":"adjective","марюхна":"noun","борона":"noun","колошва":"noun","семенча":"noun","затона":"noun","заплава":"noun","краснопера":"adjective","рибитва":"noun","сидора":"adjective","краплина":"noun","крутиголова":"noun","бакалина":"adjective","немна":"noun","очеретня":"adjective","пробийголова":"noun","мальона":"noun","сажина":"adjective","вчерашня":"adjective","бузина":"noun","забийворота":"noun","магльона":"noun","нейчева":"noun","потороча":"noun","ревіна":"noun","матьора":"adjective","святина":"noun","хіна":"noun","кожина":"adjective","наріжня":"noun","леона":"noun","передня":"adjective","савина":"adjective","сікачина":"noun","кльова":"noun","недолуга":"adjective","шкоропата":"noun","карасава":"noun","морева":"adjective","мустафіна":"noun","цьова":"noun","бубна":"noun","катона":"noun","міна":"noun","похвала":"noun","слоква":"noun","статіва":"noun","строна":"noun","вова":"noun","карева":"adjective","місюна":"noun","швая":"noun","бальва":"noun","вершина":"noun","врона":"noun","білокобила":"noun","гордина":"noun","кольва":"noun","льова":"noun","перекліта":"noun","основа":"noun","харена":"noun","борозна":"noun","будаква":"noun","каранікола":"noun","палесіка":"noun","рожина":"noun","штана":"noun","вицина":"noun","дубна":"noun","жовна":"noun","зіва":"noun","катарина":"noun","похмура":"adjective","фесина":"noun","шемена":"noun","галутва":"noun","зарева":"noun","ковальва":"noun","мирона":"noun","новосела":"noun","пачина":"adjective","совва":"noun","гіна":"noun","корона":"noun","новоженя":"noun","підберезня":"adjective","ряднина":"noun","сакська":"noun","канна":"noun","лукачина":"noun","плачінта":"noun","редьква":"noun","софина":"adjective","шатня":"adjective","блозва":"noun","вчорашня":"adjective","гриценя":"noun","куропатва":"noun","людва":"noun","стехна":"noun","парахоня":"noun","плєва":"noun","яворина":"noun","бендина":"noun","жовтонога":"adjective","конева":"adjective","мандалина":"noun","мацина":"noun","перезва":"noun","похвата":"noun","токмина":"noun","тюрина":"adjective","гицина":"noun","дзіна":"noun","куява":"noun","малонога":"adjective","стоколоса":"adjective","тимина":"adjective","біднина":"noun","вдовина":"adjective","лисохмара":"noun","микитина":"adjective","полівара":"noun","рибонька":"noun","ружина":"noun","тишина":"noun","цюрмаста":"noun","чалая":"adjective","васина":"noun","воїна":"noun","гулая":"noun","кова":"noun","она":"noun","палісіка":"noun","підошва":"noun","свидина":"noun","тирсина":"noun","хаврона":"noun","зона":"noun","кнзєва":"noun","розна":"adjective","ронжина":"noun","рудомина":"noun","сальва":"noun","скільсара":"noun","служала":"noun","фомина":"adjective","чупина":"adjective","шалупня":"noun","джупина":"noun","зоська":"noun","кузява":"noun","неледва":"noun","равва":"noun","разьва":"noun","шкорина":"noun","білозора":"adjective","бранціра":"noun","випна":"noun","галина":"adjective","мандаліна":"noun","мицька":"noun","мячина":"adjective","недосєка":"noun","пристая":"noun","м'яка":"adjective","вовчина":"noun","гринява":"noun","дівонька":"noun","ігіна":"noun","обійдихата":"noun","хижня":"adjective","челядина":"noun","янева":"adjective","голева":"adjective","дзюнька":"noun","дубрава":"noun","лигомина":"noun","мална":"noun","мархева":"noun","несправа":"noun","озява":"noun","панна":"noun","пупена":"noun","силява":"noun","сухокобила":"noun","цюрмоста":"noun","чевельча":"noun","чівільча":"noun","башева":"noun","бражна":"noun","варавва":"noun","волна":"noun","гольча":"noun","густа":"adjective","достатня":"adjective","зуграва":"noun","карапулька":"noun","кірна":"adjective","крапіва":"noun","луковина":"noun","мамона":"noun","мелещеня":"noun","мряна":"noun","параскева":"noun","похідня":"noun","пріхна":"noun","свтина":"noun","сьоська":"noun","терепіща":"noun","ціцяла":"noun","бодаква":"noun","гальвіта":"noun","деревенча":"noun","дона":"noun","дубена":"noun","задависвічка":"noun","йовва":"noun","капаціла":"noun","котельва":"noun","лісота":"noun","малюська":"noun","підсадня":"adjective","рєва":"noun","сувора":"adjective","хаджава":"noun","хомина":"adjective","псина":"noun","бобина":"noun","болотня":"adjective","бруква":"noun","кіона":"noun","ковбінька":"noun","кривонога":"adjective","лєва":"noun","мухина":"adjective","нефортуна":"noun","органіста":"noun","пасулька":"noun","пристава":"noun","бачина":"noun","безкорса":"adjective","бєлокобила":"noun","борзина":"noun","бружина":"noun","воротня":"adjective","гальона":"noun","голтва":"noun","горемульта":"noun","дацина":"noun","забанджала":"noun","злая":"adjective","кікена":"noun","коропатва":"noun","кузина":"adjective","лапунька":"noun","літава":"noun","мінчуна":"noun","на":"noun","ничая":"noun","новіцка":"adjective","пенькна":"noun","пухна":"noun","пуцята":"noun","рісна":"noun","розмаіта":"noun","румина":"adjective","свтна":"noun","сердита":"adjective","січінава":"noun","сментина":"noun","трізна":"noun","шкуропата":"noun","безхутра":"adjective","гальва":"noun","гнєда":"adjective","гребенча":"noun","гусонька":"noun","калабанька":"noun","козупляка":"noun","лапина":"adjective","мурина":"adjective","некульча":"noun","орона":"noun","парна":"adjective","пліва":"noun","приходька":"noun","сенина":"noun","солотва":"noun","тетева":"adjective","хавана":"noun","царева":"adjective","ахалая":"noun","варенька":"noun","варшава":"noun","вересоча":"noun","галунька":"noun","гліва":"noun","голина":"adjective","грузька":"adjective","гудина":"noun","євона":"noun","кірева":"adjective","кожем'яка":"noun","колоберда":"adjective","курінька":"noun","маржина":"noun","мигалина":"noun","мікава":"adjective","падва":"noun","паланичка":"adjective","палена":"adjective","подкова":"noun","ратушня":"adjective","селегейна":"noun","сминтина":"noun","сумина":"adjective","теміркая":"noun","ухата":"adjective","хавроня":"noun","холоста":"adjective","ціва":"noun","чернята":"noun","чикольва":"noun","шалина":"adjective","юдина":"adjective","адвена":"noun","балева":"adjective","брона":"noun","вербовата":"adjective","веремєва":"noun","волчаста":"adjective","гафина":"adjective","голутва":"noun","закрева":"noun","каджая":"noun","кальченя":"noun","капаниста":"adjective","кикина":"adjective","костерева":"noun","кривокобила":"noun","кулєва":"noun","лавна":"noun","маліцка":"adjective","молдова":"noun","моркова":"noun","пажина":"adjective","перевернихата":"noun","пилева":"adjective","піддубня":"adjective","постіва":"noun","пуста":"adjective","суботня":"adjective","фадеева":"adjective","ходаніцка":"adjective","хохітва":"noun","цибата":"adjective","черноока":"adjective","чкадуа":"noun","чокена":"noun","шепетина":"noun","шербина":"noun","яка":"adjective","ятва":"noun","безена":"noun","безшкура":"adjective","безязика":"adjective","белая":"adjective","берулава":"noun","бузна":"noun","бурсала":"noun","бучаста":"adjective","вчина":"noun","гапона":"noun","гернажа":"noun","гордуна":"noun","горсва":"noun","горясва":"noun","грицька":"noun","двіжона":"noun","задурня":"adjective","заслона":"noun","зачешигрива":"noun","йона":"noun","качна":"adjective","козовіта":"noun","криворота":"adjective","кур'ята":"noun","лозна":"adjective","люлява":"noun","лютая":"adjective","матухна":"noun","накутня":"adjective","плохая":"adjective","бухая":"adjective","самотня":"adjective","панібудьласка":"noun","яцина":"noun","сизих":"adjective","білих":"adjective","іоніцой":"noun","аксеной":"noun","драгой":"adjective","тонкой":"adjective","любих":"adjective","мілих":"adjective"};class um{encode(t){const n=new Uint8Array(1);switch(t.wordClass){case e.WordClass.NOUN:n[0]=1;break;case e.WordClass.ADJECTIVE:n[0]=0;break;default:throw new TypeError(`Invalid word class: "${t.wordClass}".`)}return n}decode(t){if(t.length<1||t.length>1)throw new RangeError("Invalid vector length.");const n=t[0];if(n<0||n>1)throw new RangeError("Invalid vector value.");return{wordClass:n>=.5?e.WordClass.NOUN:e.WordClass.ADJECTIVE}}}class hm{constructor(e,t=0){this.vectorSize=e,this.unknownCharcode=t}encode(e){var t;const a=new Uint8Array(this.vectorSize),i=e.slice(-this.vectorSize).toLowerCase().padStart(this.vectorSize,"-");for(let e=0;e<i.length;e+=1){const s=i[e];a[e]=null!==(t=n[s])&&void 0!==t?t:this.unknownCharcode}return a}}H().set("IS_NODE",!1);var pm={class_name:"Sequential",config:{name:"sequential_1",layers:[{class_name:"Embedding",config:{input_dim:34,output_dim:16,embeddings_initializer:{class_name:"RandomUniform",config:{minval:-.05,maxval:.05,seed:null}},embeddings_regularizer:null,activity_regularizer:null,embeddings_constraint:null,mask_zero:null,input_length:null,name:"embedding_Embedding1",trainable:!0,batch_input_shape:[null,null]}},{class_name:"SimpleRNN",config:{name:"simple_rnn_SimpleRNN1",trainable:!0,units:16,activation:"relu",use_bias:!0,kernel_initializer:{class_name:"VarianceScaling",config:{scale:1,mode:"fan_avg",distribution:"normal",seed:null}},recurrent_initializer:{class_name:"Orthogonal",config:{gain:1,seed:null}},bias_initializer:{class_name:"Zeros",config:{}},kernel_regularizer:null,recurrent_regularizer:null,bias_regularizer:null,activity_regularizer:null,kernel_constraint:null,recurrent_constraint:null,bias_constraint:null,dropout:0,recurrent_dropout:0,return_sequences:!1,return_state:!1,go_backwards:!1,stateful:!1,unroll:!1}},{class_name:"Dense",config:{units:1,activation:"sigmoid",use_bias:!0,kernel_initializer:{class_name:"VarianceScaling",config:{scale:1,mode:"fan_avg",distribution:"normal",seed:null}},bias_initializer:{class_name:"Zeros",config:{}},kernel_regularizer:null,bias_regularizer:null,activity_regularizer:null,kernel_constraint:null,bias_constraint:null,name:"dense_Dense1",trainable:!0}}]},keras_version:"tfjs-layers 4.2.0",backend:"tensor_flow.js"},dm=[{name:"embedding_Embedding1/embeddings",shape:[34,16],dtype:"float32"},{name:"simple_rnn_SimpleRNN1/kernel",shape:[16,16],dtype:"float32"},{name:"simple_rnn_SimpleRNN1/recurrent_kernel",shape:[16,16],dtype:"float32"},{name:"simple_rnn_SimpleRNN1/bias",shape:[16],dtype:"float32"},{name:"dense_Dense1/kernel",shape:[16,1],dtype:"float32"},{name:"dense_Dense1/bias",shape:[1],dtype:"float32"}],fm="D3HrvZUs7rxT6Vu+tVsfvPLyB70zbt695ECPvKyKWj7TnUO+JZ9pvs8MkL3/1DQ+kftzvPGZZL4aDpe8KiOnvSvRHz52vQK9mGiSPm50B72RCfM+7hW6PSOuTz7b9zG+M5MOPv/mYL7Q9Rk+aPgRvrfQuT6mQ2Q+eOawPp/PpLyM9yY+zB4APT27n75OVUk+V8y6vetFyD0zPlW+sqPfPER8Ub6J1pI+5QwEvcZktT12HLW+FSFGPU6s2ryQapW9/MNNvoK1t71R5sK8N6Y/vjqBzTtusl2+0Ks8PpZOQ74ua5U9TOIfvkpgHDxho/294hcTPkJaiL1iXTo9o28bPhnMBr69EoG8CAeCvtgxXT5kMKq+KnLfPbScM73jYjw+LTa8vSeQWj49+cU7/FH2PKtOwr5y8K29GMMdvrkIgb0wK4C8Zeq2vXlG+L15O4c+CaFGvpmCjD5guBg+0AAQPv0EjT3CdZ0+vLOBulXEAb7VVpi+WldAPpIP8T0ETFm+NcLIPZix17rKGEW+n8jxPfT8hr43TLC8esPRvX6k4D1lZ0C+WERdPo4Qab4SdWw+uWSevp7+zTjX5Xi8nw+ZvldSb7xUfke7HX01PVOV2zzFqV2+SqcNvvPUTz0nzZi9Zl+ePWj6Wr3PLjY+vbjrvSRr6b1es/w8oaLjPUC0G72spye9rsomPtW/t72QYEy9AtR6PuX44z1dLrk9k6HAPE1+Eb7w1mY+N8MSvuMLsj1qmsO6JrRAvsJowr7iA1E+udZGPDLR57xRSj8+GFSnvYNUujxIvpM8FHmHvkr8QD38Po29LslnvShYOD45FAE7vfaWPbnegruqB2W9MdUkPpskUb3YGTU+L3gwvQhAYD4ed66+qJQUvjydBr7bSam8fYz/PCTisD7GYoQ+HDxJvSaIR77s3u+8sVTkvaDBaL13FBs+Z8T4vT4aKj2d4DC7ft+GPvVXFLxGXGI9RJ9avl7RCD6ujIy+M+/zPQbAtr3B2+c9BpZcPYIBTj7QNsM95bqEPc221T3u7TO+M2PIPU/BQb78/nk+f4TmvV5Elj0VOAK+0Y+DPq0GkL364pI98CGUvjK4IL1CLoK+kohXvTS3I76BpcM9WE0Rva5vkz301Ui+CLe7vWkLnT1sjpM8EYyWPWblIryk+gI+gnQSvu9XKL7jtni9Rc/IvaonHj2sKBc+VzRovpdOpT64szY+OavnvfzjeLuBH62+OqC2OoeMBr0eJVi7ST7CPLK/3jxTOoC9BRUSPjNBaD6OIlm+7ApUPlbsWj5KIKi+J9F1Pfi88L1+JdA9a6F+PsiRub06rh2+HlXnPb5Wj774l+i6nifjvWMCtL2WnqW9pUNdvjQM4L0ZJDy9lZ+LPbJWhj2hUZO+iWF0vhq17zqKwOI9Qq6sPWo8gD3c0co9/5WaPLN6PL6HOLO8fXvUvEF2IL4QJ7S98UzCPZJTlb6VUCM+y7dqvkJXyTyxD+I9N6PXvUxuqr0jiuM9p1OgO/wUFL07zEy+n5rPvSLifbt4N5e+kbdRviF6Db0ZSjo+B+dXvqB+iT7nFI68Z9bUPU9FGT21fz4+fee2vaIHqLzRTtG8aGggPqQlpD1GORk9/FpnPjatAL60OPg8x+qAPdU74zxSk6+9lYwdPikogr6pxao99PmXvH+yEz4zu5U9IeURPXqY9LpuvYk8OGmYvFX7+TtuUaO9qg0GPph0Xr5vdYM+0deHvozgtryfgDC8DaCGPTVxHb6q0fI97pWqPOXMAj7Y9ae+fljRuoumt71vblO+UaetPcadt7yiUYi9R9x8PqXbmb4V9gK+v2jjvVsTU72VAJ29JC1vPcpy1D2uNZM9N5mlvru77rxAZSo9jZWkvv+0HD6CY6k9RvnyvLM8Wr4/Yjo+aEr4vcUQkj3Ef7+7DusLvhf0oLxUt1u+LdOWPndY+Ty5+Dq+QfqQvqgCbj7V0L68swkNviGjaz0SkyQ+h9uuvckW97rM35m+O7ERPQvQ4L2XN3a9XwqPPifY7TynN0i9enwJPWh2Tj27c02+k0bpPWtEGz4p+qs9DzsKPhlEoD7U1qM9v7SAvNgeIr7tPJM9om6CvhmNcz7pBIa9HEvlPRmEGj7SzgE9tdoAO8dkeT2N2Xm9ChofvhVPSj19rZG+A2PfPVrax72zacc9YWsTvjSKAj4inbu9GbJGvSEnt76qFeq8JsAnvZ0cO75Lk7e5G8+WPrc5Cb3RGVg+xwxfvgTMNr18pdU9U49jPaRh5rg8G2Q+iUtrObd+jT0FTYG+XgVgvKwXJr6TWuG9BWosPlr9pT6IF2G+boCIvU0FOb39ivu9aMA5viC1S714C3q+CES6Pt11j76mNqk+/btevCcEVL7z5cK+ALgyPJeTPb0+7O+7lftrPslPZz1EqIY9DWKYvdtgWL5/DwI9Q2NFvJhKcb0MMQo+NtltPWZcmT2FlVA9V5Nnvc9IJr0TXCA+nAIuPoF7xbon0SQ+Kwi8ve0ePb6O3++9k2/GvZoLlrxRDM48DwOkvEiWIz7jsgC+NYZzvTu7Jb7Jcgm8qAoyPg8zkT3o8UI+7Mt/vZsaYj7UZDm+Z4BTPBgkQr7CSTs+PKpvPbkSED3tAaW9LJ9APo74Fz62CFe8xMDCPi83F76ttk++K6FGvQkDDr42fbG+N9cbPvP1Br2CU1c+qukfvu3DJz6Vjfy8jlM9PZNaKL4Ceu29dDVCvoG7fD5qTLu75+YoPXt8GD7ey2U+KpynvemmCL1L1VC9LsfhvcoBND44he273UFiPrLzK72XXPS9ZjZGPtBwh7gwW2i+ccbxvXtoMj4Q/u49AzHBvoTjHD40AuW+OiwYP4x9JD6PGAY/KN7+Pc0xhb6OqxY9AptQvbc7Or39a9e6DJ/zPvd+iz6XX7g6kqsEP5LI1L7ICBk+1k5SP0lR0T43qYI+kbFLvcUh5L7+v90+5mnZveLTxj03yAS+phJLvW7x3b4m3J68GeeBvlrhgj05ac++0Yyfvcrz7L1/Y/i+ZjMKPhEy6j3ImRu+fRRuPkunGL5dMVG+Yd5Fv6ys1z6PXYI+JhzOvaGxDT4p38I+QcDHPtkxbb0XnjM/ogGYviZrLj291se+iNNqvpZuUb7nas8+lj4tvvyQ3D7w+FO9r4ybPs7MJD+WsIG9pGxHPqmQo75RdUG/gFs2vRXbrj7n87w9aGosPm8vDr/oUeO+2pWxPsk1RT7lvPS+YBmZvkDPU745ORi/BxbNPg83pD2KOSq9Nh0tPw6bSj+WVTk97hLcPnMDpT7GgXW8dL46vltPvb11QOu9CeYDPYDxwbx5UQ8+MnesPb+Ajj7Uv7m+qE+TvM+Qt77g88s+7940P8/1zj5p9+g+FugoPgNebT69zXg+IbhFvnHq6LsVozg+iIaBPau6Kr6tTOG+U1bhPS6zFD64rqY/FZebvhOPeL5DGXo+dwgLPjKu6z5+X78+iAsNPrs/Pb+RQoe+6MyqvWutu75ml7G+3Casvq63/b4exKi9+5lMv7V/yb4twI49cbIcv/+5/r5lWxE/78Q+PhjngT4SENI9xZKXPmmQEb9UJGK+eYE3vtOLiDxf4zo+9KX5Pl0APj9PhqA+i/wMv1iRsjzngaK+/ocBv8RUnr0hPdM+YAshv896DL1aukY+kiIJvsKhvD66FTi++84Fv5vWjL4lr6W+OLvyvba/krzwXgm9X8rUvv+XNb7jhSo/zfCAPLRlqD4Fn5S+DeQfP0847T7NIZ4+/gMAPxyfcT6VQOM+UOmWvWDtrD4TLFW9NGQSveJN9T7AuFm+MvUSv/TnFz8uw68+k05IPj26MTwDLsW+hsLFvifDqD7Z6d28z+AOv1DeZL8TnA++mrwBvT0BGL5ireW+PLbOOQjsJjzUmya/CcavOz8kwr70lmK+PHcmPsmi9r5VeAI+yly7PSGkIT6xV1Q/uHsKP4WFir4DBcc+SIJuPlP0Lb5Nufu+dKc3vk/X4L2Qvyo/jJSCPr3+Vr7NNA4/5AqcPoYisjuvO6g9JGKRPgxvQj/bUnG8yqAbP8wDO75rdkO+keIuPvrKxT4VCoQ9fx3XPih9K77kIOg99g2gPcrn4rxDzyy+TDdxPpzmHz//YWM+PIXFvTGs4z5SaaE9NAwkv4Qcub6gS3g+6Wa0vf3qJD8NDC2/q4z6PFVEob5p8yG+uSjhvjAMgD4GQ2Q/+EfRPlrsL79K2PO+FyOrPav1lT6vSzQ+nQOovRiVMD4Yfg4+weDxPv9V8b3ix407T0mFvEXdYT4DaKq+rE4YviLa2r4q/vI7hVWOvWgaV77A7QU/OU2iPp8QQT58RIA+Lbf+vo65Fz1RDRw+mv6WvdOImj4/IyY9a+vPO/pDuj6WiFe94SnbvW0cAb5HUcQ8croTvdeGIT6Q5p89/2EpPyPapj33gSS+q161vhFrSj00b5A9P6g4vssdob5sS5G+r72gvUDqCj+C5+a9lJHFPjtFxz10OYs+qXakvlUu5Trwp749nrcQPbAzwr5pCs8+UhoIvsHVdT7iw+i+UYxzPgTn5T50arg+R/4IP7kH2T2cguW+pQX+vFqQdr3z5yY+SdURProPID4CXhA9crIcP/7a4D6r/549Ly6lvXeFUb9n9xs/CC3oPrOgAj8iPwo/8nPXviKqAr8q6TQ+vrumPrdtHz8prJq+V1/oPUZWGr4Y4cU9nRopvtRCkz2jeTy+pJW0PgwDyz6XfIo+QmZevqCRSj1/pIa+KoufPllZvT5o244+nRIYP3TbM70N+8y+a7d2vcsSWj4Cdrw+AT8hPVoDwL0BxL2+G1pmPo/CZL66zSS+g2rFPvewar7nfGe+YEuevRgFIr7dyRS+KES0Pnu1p754F6s+/inJPXa3tL4Qd5A+OmbLPWvlnb75WsU9rRHMvsgqxD5MQ90+Y38LPnBkZj7fKIs9uJCHvdiuXr6D/Rw9hpVyPu9Vqr4Qzom85dP6vYymmr1yG5w+2gSMPlV5tT1D1ks+EKTZPm4gOb6ZC+w+k8EOPA8oXb6r9z2+h6Tgvm7Dvj7OzJQ+7tkIPvbDjz4TN6u9GneSPTIooD7GdRA/wYQ4vVr7b71F/QI+cRORPrRPWzxVX22+Yu2vPsHriL720za+oBlVPogMe72YNKM8r9aEO5uq1z7RegW+4aX1PqfYRD/wpfI9sVqvPCI99jpAtWC9eXJ2PBb++j6w+809iODsPfwV0b2kL7S9D+FLPQZECD4oYRA+V1Z+vjarEj5ZF/q8KJSAPkjENr7zNd28pKODPj8FPL8mgFY8kJVMvgBfQ75uooK++9TaPg/5Cr5Pzo6+1Yy3viONQL/Fvng+Bmn6vTpQkb0N7Oi94ZVHPYE2Hr7J/Rk+zQzKvL3Chj5d85o+Q/YRPrsjnj7YzJY+01w3PyVgGD6INkM+XtnevbmxiL7Z1NI+jpdgvggkdz0QnJq+35a8PZX0SL4+y78+grnOPYHzlD2VKRA/xRW4PqyCPL4Cowa/Ku+pvZabKz99894+sY/Vva/ezL1zsUw+er4IP8DL/D1qa2a+m6B3PK8Cq76mu2++gsjvvP0kBz8pWqe+SyotvKUdmz4pFXA7bkXCvbwSbj44g7c8mID4viXITL56E/G9zBVuPPD+u7wCmJc9v1nDuyyEX77G7Nq8GUwXvQJRVT3nTYY9/wK9Pct9sT1dCqU9aRsHvlmTFD2/B5M9PclmvNt2Jb8eqR2+bZhIvlmRVT4k0zU/OFSyvnCsHb/BfrK+ZZJGv10pNT8uXQk/AaVXvgbtG76M5kC+b6zpPfBICD8I1Lm8",mm={format:"layers-model",generatedBy:"TensorFlow.js tfjs-layers v4.2.0",convertedBy:null};const gm="undefined"!=typeof Buffer&&("undefined"==typeof Blob||"undefined"==typeof atob||"undefined"==typeof btoa);class vm{inflect(e,n,a){return t(this,void 0,void 0,function*(){const t=[],i=[];for(const t of e.split("-")){const e=i.length-1;e>=0&&/\d$/.test(i[e])?i[e]+=`-${t}`:i.push(t)}for(let e=0;e<i.length;e+=1){const s=yield this.inflectNamePart(i[e],n,a,e===i.length-1);t.push(s)}return t.join("-")})}}const ym=/^(?!\d).*?[ая]$/i,bm=/(ой|ий|ій|их)$/i;const wm=new class extends vm{constructor(e){super(),this.wordInflector=e}inflectNamePart(t,n,a){return this.wordInflector.inflect(t,{grammaticalCase:a,gender:n,wordClass:e.WordClass.NOUN,applicationType:"givenName"})}}(g),km=new class extends vm{constructor(e){super(),this.wordInflector=e}inflectNamePart(e,t,n){return this.wordInflector.inflect(e,{grammaticalCase:n,gender:t,applicationType:"patronymicName",customRuleFilter:e=>e.applicationType.includes("patronymicName")})}}(g),xm=new class{constructor(e){this.modelLoader=e,this.modelPromise=null,this.wordTransformer=new hm(20),this.familyNameClassTransformer=new um}classify(e){return t(this,void 0,void 0,function*(){let t=this.getCached(e);if(null!=t)return t;const n=yield this.loadModel(),a=this.wordTransformer.encode(e),i=kn(()=>n.predict(hr([a])));try{const e=yield i.data();t=this.familyNameClassTransformer.decode(e)}finally{i.dispose()}return t})}getCached(e){let t=null;const n=cm[e.toLowerCase()];return n&&(t={wordClass:n}),t}loadModel(){return t(this,void 0,void 0,function*(){return null==this.modelPromise&&(this.modelPromise=rp(this.modelLoader)),this.modelPromise})}}(new class{load(){return t(this,void 0,void 0,function*(){const e={};if(e.modelTopology=pm,e.weightSpecs=dm,e.weightData=function(e){if(gm){const t=Buffer.from(e,"base64");return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}const t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n.set([t.charCodeAt(e)],e);return n.buffer}(fm),null!=mm){const t=mm;e.format=t.format,e.generatedBy=t.generatedBy,e.convertedBy=t.convertedBy,null!=t.signature&&(e.signature=t.signature),null!=t.userDefinedMetadata&&(e.userDefinedMetadata=t.userDefinedMetadata),null!=t.modelInitializer&&(e.modelInitializer=t.modelInitializer),null!=t.initializerSignature&&(e.initializerSignature=t.initializerSignature),null!=t.trainingConfig&&(e.trainingConfig=t.trainingConfig)}return e})}}),Sm=new class extends vm{constructor(e,t){super(),this.wordInflector=e,this.familyNameClassifier=t}inflectNamePart(e,n,a,i){return t(this,void 0,void 0,function*(){if(!i&&s(e))return e;let t=null;return this.isUncertainFamilyNameClass(e,n)&&(t=yield this.familyNameClassifier.classify(e)),this.wordInflector.inflect(e,{grammaticalCase:a,gender:n,wordClass:null==t?void 0:t.wordClass,applicationType:"familyName"})})}isUncertainFamilyNameClass(t,n){return n===e.GrammaticalGender.FEMININE&&ym.test(t)||n===e.GrammaticalGender.MASCULINE&&bm.test(t)}}(g,xm),Nm=new class{constructor(e,t,n){this.givenNameInflector=e,this.patronymicNameInflector=t,this.familyNameInflector=n}inflect(e,n,a){return t(this,void 0,void 0,function*(){const t={};return null!=e.givenName&&(t.givenName=yield this.givenNameInflector.inflect(e.givenName,n,a)),null!=e.patronymicName&&(t.patronymicName=yield this.patronymicNameInflector.inflect(e.patronymicName,n,a)),null!=e.familyName&&(t.familyName=yield this.familyNameInflector.inflect(e.familyName,n,a)),t})}}
/**
     * @license
     * Copyright 2020 Google LLC. All Rights Reserved.
     * Licensed under the Apache License, Version 2.0 (the "License");
     * you may not use this file except in compliance with the License.
     * You may obtain a copy of the License at
     *
     * http://www.apache.org/licenses/LICENSE-2.0
     *
     * Unless required by applicable law or agreed to in writing, software
     * distributed under the License is distributed on an "AS IS" BASIS,
     * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
     * See the License for the specific language governing permissions and
     * limitations under the License.
     * =============================================================================
     */(wm,km,Sm),Im=[];function Tm(){const e=[];for(const t of Im)e.push(...t.fieldNames);return e}var $m="(ин|ій|ом|ам|ян|ан|ар|рт|ас|он|ін|ьо|ен|ем|ур|ип|ьд|ей|ко|ид|ст|ир|ав|сл|ис|ой|ил|им|др|ет|уб|ор|ад|ай|юб|од|юд|ол|ло|іб|ат|ун|ум|яд|іт|ик|ог|ач|ро|уг|ік|ід|то|ус|нн|ий|до|ев|ич|ух|ць|ег|сь|ів|ап|ім|зд|ац|єр|їл|рг|яр|лк|ок|іл|ох|іш|іг|ив|ук|ек|ош|иль|вір|ула|ята|зір|ива|иня|ега|лля|ьма|ука|пір|рит|мов|ага|дір|ала|ема|вит|воля|шата|ітер|біда|кита|кола|екса|лель|рава|сила|вута|урма|дота|чара|слава)$",Cm="(ія|та|ая|на|да|за|са|ла|ка|ся|ра|ва|дя|ея|['’ʼ]я|ха|ма|ря|оя|га|па|дь|ня|ля|йя|ша|фа|ба|тя|ль|ут|уф|иф|iя|ста|ора|ика|їда|еса|ада|іта|іса|лла|еда|ела|іка|ида|иса|рта|ава|нда|ара|сса|кла|ера|тта|іра|ира|уда|рка|нка|мма|їла|ьда|фір|єва|вга|ета|шка|има|ата|яда|нга|зка|дра|тка|тра|уня|еля|ола|аня|бов|ила|вка|гда|ьва|чка|ога|йда|аля|лка|дка|ель|ьга|сла|ова|вла|зга|ева|зда|ька|їса|ека|кка|ода|ява|нта|рра|яра|ока|оня|кля|іва|ита|дит|хва|іга|гата|бара|лава|вара|іола|тава|уель|стер|бава|лата|ірма|фата|лара|дара|пава|мила|лола|ьоля|рита|рута|нель|ната|ніда|сава|шель|сара|зара|мара|лита|ікса|тата|цата|фота|ичара|услава|еслава|ислава|іслава|ослава|аслава|дслава|гуслава|леслава|рислава|ніслава|рослава|дислава|сеслава|чеслава|нислава|реслава|тослава|бислава|бослава|числава|лослава|тислава|діслава|наслава|гослава|едслава|дослава|біслава|цеслава)$",jm="[иі]ч$",Am="на$";class Em{constructor(e){this.masculinePattern=e.masculinePattern,this.femininePattern=e.femininePattern}detect(t){const n=t.match(this.masculinePattern),a=t.match(this.femininePattern);if(null!=n&&null==a)return e.GrammaticalGender.MASCULINE;if(null==n&&null!=a)return e.GrammaticalGender.FEMININE;if(null!=n&&null!=a){const[t]=n,[i]=a;return t.length>i.length?e.GrammaticalGender.MASCULINE:e.GrammaticalGender.FEMININE}return null}}const zm=new Em({masculinePattern:new RegExp($m,"i"),femininePattern:new RegExp(Cm,"i")}),Fm=new Em({masculinePattern:new RegExp(jm,"i"),femininePattern:new RegExp(Am,"i")});class Dm extends TypeError{constructor(){super(...arguments),this.name="InputValidationError"}}const Lm=["givenName","patronymicName","familyName"];function Mm(e){return"object"==typeof e&&null!=e}function Rm(n,a){return t(this,void 0,void 0,function*(){const i=function(t){if(!Mm(t))throw new Dm("The input type must be an object.");if(!Object.values(e.GrammaticalGender).includes(t.gender))throw new Dm(`The "gender" parameter must be one of the following: "${Object.values(e.GrammaticalGender).join('", "')}".`);const n=[...Lm,...Tm()];if(!n.some(e=>e in t&&void 0!==t[e]))throw new Dm(`At least one of the following parameters must present: "${n.join('", "')}".`);for(const e of n)if(void 0!==t[e]&&"string"!=typeof t[e])throw new Dm(`The "${e}" parameter must be a string.`);const a=Object.assign({},t);for(const e of n){const t=a[e];"string"==typeof t&&(a[e]=t.normalize("NFC"))}return a}(a),s=yield Nm.inflect(i,i.gender,n),r=yield function(e,n){return t(this,void 0,void 0,function*(){const t={};for(const a of Im){const i=yield a.afterInflect(e,n);null!=i&&Object.assign(t,i)}return t})}(n,i);return Object.assign(Object.assign({},s),r)})}function _m(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.INSTRUMENTAL,n)})}e.InputValidationError=Dm,e.WordInflector=m,e.detectGender=function(e){return t(this,void 0,void 0,function*(){const t=function(e){if(!Mm(e))throw new Dm("The input type must be an object.");if(!Lm.some(t=>t in e&&void 0!==e[t]))throw new Dm(`At least one of the following parameters must present: "${Lm.join('", "')}".`);for(const t of Lm)if(void 0!==e[t]&&"string"!=typeof e[t])throw new Dm(`The "${t}" parameter must be a string.`);const t=Object.assign({},e);for(const e of Lm){const n=t[e];"string"==typeof n&&(t[e]=n.normalize("NFC"))}return t}(e);return(n=t).patronymicName?Fm.detect(n.patronymicName.toLocaleLowerCase()):n.givenName?zm.detect(n.givenName.toLocaleLowerCase()):null;var n})},e.inAblative=function(e){return t(this,void 0,void 0,function*(){return _m(e)})},e.inAccusative=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.ACCUSATIVE,n)})},e.inDative=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.DATIVE,n)})},e.inGenitive=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.GENITIVE,n)})},e.inInstrumental=_m,e.inLocative=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.LOCATIVE,n)})},e.inNominative=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.NOMINATIVE,n)})},e.inVocative=function(n){return t(this,void 0,void 0,function*(){return Rm(e.GrammaticalCase.VOCATIVE,n)})},e.registerExtension=function(e){const t=e({wordInflector:g});if(!function(e){if("object"!=typeof e||null==e)return!1;const{fieldNames:t,afterInflect:n}=e;return Array.isArray(t)&&t.every(e=>"string"==typeof e)&&"function"==typeof n}(t))throw new TypeError("The extension factory must return { fieldNames: string[], afterInflect: function }.");Im.push(t)}});

        }).call(typeof globalThis !== 'undefined' ? globalThis : window, __kiasShevchenkoMod, __kiasShevchenkoMod.exports, undefined);
        if (__kiasShevchenkoMod.exports && typeof __kiasShevchenkoMod.exports.detectGender === 'function') {
            EMBEDDED_SHEVCHENKO = __kiasShevchenkoMod.exports;
        }
    } catch (err) {
        if (typeof console !== 'undefined' && console.warn) {
            console.warn('[KIAS Helper] shevchenko init fallback:', err && err.message ? err.message : err);
        }
    }

    const HELPER_VERSION = '1.5.5';
    const SHEVCHENKO_VERSION = '4.0.3';

        // =========================================================================
    // 0. Безпечний доступ до глобальних об'єктів та налаштувань середовища
    // =========================================================================
    const IS_TEST = Boolean(typeof globalThis !== 'undefined' && globalThis.__KIAS_HELPER_TEST__);
    const SKIP_BOOT = Boolean(typeof globalThis !== 'undefined' && globalThis.__KIAS_HELPER_SKIP_BOOT__);

    const PAGE_WIN = (function () {
        if (typeof unsafeWindow !== 'undefined' && unsafeWindow) return unsafeWindow;
        if (typeof window !== 'undefined' && window) return window;
        return null;
    })();

    const DOC = typeof document !== 'undefined' ? document : null;
    const LOC = typeof location !== 'undefined' ? location : { hostname: '', pathname: '', href: '' };

    // =========================================================================
    // 1. Storage (обгортка GM_* з fallback на localStorage / пам'ять)
    // =========================================================================
    const memoryStore = new Map();

    const Storage = {
        get(key, defaultValue) {
            try {
                if (typeof GM_getValue === 'function') {
                    return GM_getValue(key, defaultValue);
                }
            } catch (_) { /* ignore */ }
            try {
                if (typeof localStorage !== 'undefined' && localStorage) {
                    const raw = localStorage.getItem(key);
                    if (raw !== null) return JSON.parse(raw);
                }
            } catch (_) { /* ignore */ }
            return memoryStore.has(key) ? memoryStore.get(key) : defaultValue;
        },
        set(key, value) {
            try {
                if (typeof GM_setValue === 'function') {
                    GM_setValue(key, value);
                    return;
                }
            } catch (_) { /* ignore */ }
            try {
                if (typeof localStorage !== 'undefined' && localStorage) {
                    localStorage.setItem(key, JSON.stringify(value));
                    return;
                }
            } catch (_) { /* ignore */ }
            memoryStore.set(key, value);
        },
        remove(key) {
            try {
                if (typeof GM_deleteValue === 'function') {
                    GM_deleteValue(key);
                    return;
                }
            } catch (_) { /* ignore */ }
            try {
                if (typeof localStorage !== 'undefined' && localStorage) {
                    localStorage.removeItem(key);
                    return;
                }
            } catch (_) { /* ignore */ }
            memoryStore.delete(key);
        },
    };

    // =========================================================================
    // 2. Конфігурація, модулі та рольові профілі
    // =========================================================================
    const SETTINGS_KEY = 'kias_helper_settings_v1';
    const HELPCRUNCH_PAYLOAD_KEY = 'kias_helpcrunch_payload';
    const HELPCRUNCH_CASE_SESSION_PREFIX = 'kias_hc_case_';
    const HELPCRUNCH_TTL_MS = 30 * 60 * 1000; // 30 хв

    const MODULE_DEFS = [
        { key: 'characteristic', label: 'Додаткова характеристика клієнта', ref: 'п. 27.4' },
        { key: 'gender', label: 'Відповідність статі ПІБ (РКК)', ref: 'п. 19.5, 20.1, 21' },
        { key: 'clientSource', label: 'Джерело, з якого клієнт дізнався про центр', ref: 'п. 22' },
        { key: 'homoglyphs', label: 'Детектор кирилиці/латиниці та пробілів', ref: 'п. 19.2' },
        { key: 'helpcrunch', label: 'Місток HelpCrunch ↔ КІАС та ID-шаблони', ref: 'п. 19.5, 21, 28' },
        { key: 'issueText', label: 'Валідатор «Суть питання коротко»', ref: 'п. 28, 29.3' },
        { key: 'idPassport', label: 'Контроль реквізитів ідентифікуючих документів', ref: 'п. 20.3–20.4' },
        { key: 'partnersAndKpd', label: 'УВП, діти та Консультаційний пункт', ref: 'п. 27.5, 27.6' },
        { key: 'bvpdChecks', label: 'Контроль документів та заяви БВПД', ref: 'п. 20.3–20.4, 29.5, 30.5' },
        { key: 'fileUpload', label: 'Перевірка файлів (.pdf/.zip/.p7s, МБ)', ref: 'п. 30.2' },
        { key: 'irreversibleGuards', label: 'Підтвердження незворотних дій', ref: 'п. 20.3, 22, 30.4–30.5' },
        { key: 'backManager', label: 'Помічник Бек-менеджера (ПОВ, строки)', ref: 'п. 31.3, 32.5' },
    ];

    const ROLE_PROFILES = {
        front: {
            label: 'Фронт-менеджер',
            modules: {
                characteristic: true,
                gender: true,
                clientSource: true,
                homoglyphs: true,
                helpcrunch: true,
                issueText: true,
                idPassport: true,
                partnersAndKpd: true,
                bvpdChecks: true,
                fileUpload: true,
                irreversibleGuards: true,
                backManager: false,
            },
            helpcrunchStrictLink: false,
        },
        helpcrunch: {
            label: 'Оператор HelpCrunch',
            modules: {
                characteristic: true,
                gender: true,
                clientSource: true,
                homoglyphs: true,
                helpcrunch: true,
                issueText: true,
                idPassport: true,
                partnersAndKpd: true,
                bvpdChecks: true,
                fileUpload: true,
                irreversibleGuards: true,
                backManager: false,
            },
            helpcrunchStrictLink: true,
        },
        back: {
            label: 'Бек-менеджер',
            modules: {
                characteristic: false,
                gender: false,
                clientSource: false,
                homoglyphs: true,
                helpcrunch: false,
                issueText: false,
                idPassport: false,
                partnersAndKpd: false,
                bvpdChecks: true,
                fileUpload: true,
                irreversibleGuards: true,
                backManager: true,
            },
            helpcrunchStrictLink: false,
        },
        all: {
            label: 'Усі модулі',
            modules: {
                characteristic: true,
                gender: true,
                clientSource: true,
                homoglyphs: true,
                helpcrunch: true,
                issueText: true,
                idPassport: true,
                partnersAndKpd: true,
                bvpdChecks: true,
                fileUpload: true,
                irreversibleGuards: true,
                backManager: true,
            },
            helpcrunchStrictLink: true,
        },
    };

    const SettingsManager = {
        _cache: null,
        getDefaults() {
            const p = ROLE_PROFILES.front;
            return {
                profile: 'front',
                modules: Object.assign({}, p.modules),
                helpcrunchStrictLink: p.helpcrunchStrictLink,
                debugMode: false, // НІКОЛИ не логувати ПІБ клієнтів за замовчуванням (п. 9)
            };
        },
        load() {
            if (this._cache) return this._cache;
            const defaults = this.getDefaults();
            const saved = Storage.get(SETTINGS_KEY, null);
            if (saved && typeof saved === 'object') {
                this._cache = {
                    profile: saved.profile && ROLE_PROFILES[saved.profile] ? saved.profile : defaults.profile,
                    modules: Object.assign({}, defaults.modules, saved.modules || {}),
                    helpcrunchStrictLink: Boolean(saved.helpcrunchStrictLink),
                    debugMode: Boolean(saved.debugMode),
                };
            } else {
                this._cache = defaults;
            }
            return this._cache;
        },
        save(next) {
            this._cache = next;
            Storage.set(SETTINGS_KEY, next);
        },
        applyProfile(profileId) {
            const p = ROLE_PROFILES[profileId];
            if (!p) return this.load();
            const cur = this.load();
            const next = {
                profile: profileId,
                modules: Object.assign({}, p.modules),
                helpcrunchStrictLink: p.helpcrunchStrictLink,
                debugMode: cur.debugMode,
            };
            this.save(next);
            return next;
        },
        setModuleEnabled(moduleKey, enabled) {
            const cur = this.load();
            const next = {
                profile: cur.profile,
                modules: Object.assign({}, cur.modules, { [moduleKey]: Boolean(enabled) }),
                helpcrunchStrictLink: cur.helpcrunchStrictLink,
                debugMode: cur.debugMode,
            };
            this.save(next);
            return next;
        },
        setStrictHelpCrunchLink(enabled) {
            const cur = this.load();
            const next = Object.assign({}, cur, { helpcrunchStrictLink: Boolean(enabled) });
            this.save(next);
            return next;
        },
        isEnabled(moduleKey) {
            const s = this.load();
            return Boolean(s.modules && s.modules[moduleKey]);
        },
    };

    function debugLog(...args) {
        if (SettingsManager.load().debugMode && typeof console !== 'undefined') {
            console.log('[KIAS Helper]', ...args);
        }
    }

    // =========================================================================
    // 3. ЧИСТА ЛОГІКА (повністю тестується у Node.js без браузера)
    // =========================================================================

    function normalizeText(text) {
        return String(text || '')
            .replace(/\u00A0/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function normalizeLabel(text) {
        return normalizeText(text)
            .replace(/\*/g, '')
            .replace(/['’ʼ`]/g, "'")
            .toLowerCase();
    }

    function normalizeApostrophe(text) {
        return String(text || '').replace(/['’ʼ`]/g, "'");
    }

    // --- 3.1. Аналіз характеристики клієнта (п. 27.4) ---
    function cleanCharacteristicLabel(text) {
        return normalizeText(
            String(text || '')
                .replace(/[×✕✖]/g, ' ')
                .replace(/(^|[\s\u00A0])(видалити|додати|дія|назва)(?=[\s\u00A0]|$)/gi, ' ')
        );
    }

    function normalizeCharacteristicKey(label) {
        return normalizeApostrophe(cleanCharacteristicLabel(label))
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .trim();
    }

    function analyzeCharacteristicContent(rawText, rowTexts, pendingSelectionText) {
        const rows = Array.isArray(rowTexts)
            ? rowTexts.map(r => normalizeText(r)).filter(Boolean)
            : [];

        let cleaned = String(rawText || '').toUpperCase().replace(/\s+/g, '');
        const systemWords = [
            'ДОДАТИ',
            'НАЗВА',
            'ДІЯ',
            'НЕМАЄДАНИХ',
            'НЕМАЄЗАПИСІВ',
            'ВІДСУТНІ',
            'ВИДАЛИТИ',
            'РЕЗУЛЬТАТІВНЕЗНАЙДЕНО',
        ];
        for (const w of systemWords) {
            cleaned = cleaned.split(w).join('');
        }

        const EMPTY_ROW_RE = /^(немає\s+даних|немає\s+записів|відсутні|результатів\s+не\s+знайдено)$/i;
        const normalizedRows = [];
        for (const row of rows) {
            const label = cleanCharacteristicLabel(row);
            if (!label || EMPTY_ROW_RE.test(label)) continue;
            if (label.length >= 2) normalizedRows.push(label);
        }

        const hasData = normalizedRows.length > 0 || cleaned.length > 3;

        const NEGATION_RE = /не\s+належить\s+до\s+жодної|не\s+бажав\s+надати\s+інформацію|не\s+бажає\s+надати\s+інформацію/i;
        let negationCount = 0;
        let realCategoryCount = 0;
        const seenKeys = new Map();
        const duplicateSet = new Set();

        for (const label of normalizedRows) {
            if (NEGATION_RE.test(label)) {
                negationCount++;
            } else {
                realCategoryCount++;
            }
            const key = normalizeCharacteristicKey(label);
            if (seenKeys.has(key)) {
                duplicateSet.add(seenKeys.get(key));
            } else {
                seenKeys.set(key, label);
            }
        }

        const duplicates = Array.from(duplicateSet);
        const hasDuplicate = duplicates.length > 0;
        const hasConflict = negationCount > 0 && realCategoryCount > 0;
        const hasDoubleNegation = negationCount > 1;

        // Проактивна перевірка поточного вибору у випадаючому списку (до натискання «Додати»)
        const pendingClean = cleanCharacteristicLabel(pendingSelectionText || '');
        const hasPending = Boolean(pendingClean && !/^вибрати/i.test(pendingClean) && pendingClean.length >= 2);
        const pendingKey = hasPending ? normalizeCharacteristicKey(pendingClean) : '';
        const isPendingDuplicate = Boolean(hasPending && seenKeys.has(pendingKey));
        const pendingIsNegation = hasPending && NEGATION_RE.test(pendingClean);
        const isPendingConflict = Boolean(
            hasPending && !isPendingDuplicate && (
                (pendingIsNegation && realCategoryCount > 0) ||
                (!pendingIsNegation && negationCount > 0)
            )
        );

        return {
            hasData,
            rowCount: normalizedRows.length,
            normalizedRows,
            hasConflict,
            hasDoubleNegation,
            hasDuplicate,
            duplicates,
            isPendingDuplicate,
            isPendingConflict,
            negationCount,
            realCategoryCount,
        };
    }

    // --- 3.2. Визначення статі (п. 19.5, 20.1, 21) ---
    const MALE_EXCEPTIONS = new Set([
        'микола', 'ілля', 'лука', 'хома', 'фома', 'сава', 'савва', 'кузьма', 'кузма',
        'микита', 'никита', 'данила', 'зосима', 'олекса', 'мустафа', 'іса', 'муса',
        'абдулла', 'хамза', 'олексій', 'гордій', 'йосип', 'авдій', 'віталій', 'андрій',
        // Чоловічі імена на -о
        'петро', 'павло', 'дмитро', 'михайло', 'данило', 'кирило', 'гаврило', 'марко',
        'левко', 'сашко', 'стефанко', 'василько', 'іванко', 'тарас', 'денис', 'нестор',
    ]);

    const FEMALE_EXCEPTIONS = new Set([
        'любов', 'нінель', 'ассоль', 'руф', 'неллі', 'мері', 'есфір', 'ірен',
        'адель', 'мішель', 'рашель', 'ніколь', 'кармен', 'інгрід', 'астрід',
        'гульнар', 'айгюль', 'назгуль', 'ліліт', 'маріам', "мар'ям", 'елен',
        'хелен', 'селін', 'жасмін', 'шарлотт', 'клер', 'керол', 'рут', 'ейлін',
    ]);

    const AMBIGUOUS_NAMES = new Set([
        'саша', 'женя', 'валя', 'алі', 'алекс', 'кріс', 'кім', 'ніка',
        'андреа', 'міша', 'слава', 'паша', 'джоні', 'нікола',
    ]);

    function isSpecialAnonymousClient(lastName, firstName, patronymic) {
        const l = normalizeApostrophe(String(lastName || '')).trim().toLowerCase();
        const f = normalizeApostrophe(String(firstName || '')).trim().toLowerCase();
        const p = normalizeApostrophe(String(patronymic || '')).trim().toLowerCase();

        // HelpCrunch ID-клієнт (п. 21): прізвище = цифри (5+), ім'я = ID/ІД
        if (/^\d{5,}$/.test(l)) return true;
        if (f === 'id' || f === 'ід') return true;
        if (['telegram', 'instagram', 'facebook'].includes(p)) return true;

        // "Клієнт Анонім" (п. 21)
        if (l === 'клієнт' && f === 'анонім') return true;
        if (l.includes('анонім') || f.includes('анонім')) return true;

        return false;
    }

    function detectGender(patronymic, firstName, lastName) {
        if (isSpecialAnonymousClient(lastName, firstName, patronymic)) {
            return null;
        }

        // Пріоритет 1: по батькові (найточніше)
        if (patronymic) {
            const p = normalizeApostrophe(patronymic).trim().toLowerCase().replace(/[^а-яіїєґ'-]/g, '');
            if (p.length >= 4) {
                if (/(івна|ївна|овна|евна|ічна|ична)$/.test(p)) return 'female';
                if (/(ович|йович|евич|євич|іч|ич)$/.test(p)) return 'male';
            }
        }

        // Пріоритет 2: ім'я (для двостатевих імен переходимо до Пріоритету 3 — прізвища)
        if (firstName) {
            const f = normalizeApostrophe(firstName).trim().toLowerCase().replace(/[^а-яіїєґ'-]/g, '');
            if (f.length >= 2 && !AMBIGUOUS_NAMES.has(f)) {
                if (MALE_EXCEPTIONS.has(f)) return 'male';
                if (FEMALE_EXCEPTIONS.has(f)) return 'female';
                if (/(ил|тр|вл|йл|рк|вк|шк)о$/.test(f)) return 'male';
                if (/(а|я)$/.test(f)) return 'female';
                if (/[бвгґджзйклмнпрстфхцчшщ]$/.test(f)) return 'male';
            }
        }

        // Пріоритет 3: прізвище (включно з подвійними через дефіс: Абакумова-Мудра, Косач-Квітка)
        if (lastName) {
            const parts = normalizeApostrophe(lastName)
                .trim()
                .toLowerCase()
                .replace(/[^а-яіїєґ'-]/g, '')
                .split('-')
                .filter(part => part.length >= 4);
            for (const part of parts) {
                if (/(ова|єва|ева|іна|ина|ська|цька|зька)$/.test(part)) return 'female';
                if (/(ов|єв|ев|ський|цький|зький)$/.test(part)) return 'male';
            }
        }

        return null;
    }

    // Гібридний детектор статі: фільтр ID/Анонім → захист від хибних спрацювань → локальний shevchenko@4.0.3 → резервна евристика
    async function detectGenderHybrid(patronymic, firstName, lastName) {
        if (isSpecialAnonymousClient(lastName, firstName, patronymic)) {
            return null;
        }

        const pTrim = normalizeApostrophe(String(patronymic || '')).trim();
        const fTrim = normalizeApostrophe(String(firstName || '')).trim();
        const lTrim = normalizeApostrophe(String(lastName || '')).trim();
        const fClean = fTrim.toLowerCase().replace(/[^а-яіїєґ'-]/g, '');

        const hasPatronymic = pTrim.length >= 4;
        const isAmbiguousFirst = !hasPatronymic && fClean.length >= 2 && AMBIGUOUS_NAMES.has(fClean);

        // Крок 1: захист від відомих хибних спрацювань shevchenko без по батькові (напр. Маріам → masculine)
        if (!hasPatronymic && fClean.length >= 2) {
            if (FEMALE_EXCEPTIONS.has(fClean)) return 'female';
            if (MALE_EXCEPTIONS.has(fClean)) return 'male';
        }

        // Крок 2: вшитий локально shevchenko@4.0.3 (не передаємо неоднозначне ім'я без по батькові)
        const shevchenkoLib = (typeof EMBEDDED_SHEVCHENKO !== 'undefined') ? EMBEDDED_SHEVCHENKO : null;
        if (shevchenkoLib && typeof shevchenkoLib.detectGender === 'function' && (pTrim || (!isAmbiguousFirst && fTrim) || lTrim)) {
            try {
                const payload = {
                    givenName: isAmbiguousFirst ? '' : fTrim,
                    patronymicName: pTrim,
                    familyName: lTrim,
                };
                if (payload.givenName || payload.patronymicName || payload.familyName) {
                    const g = await shevchenkoLib.detectGender(payload);
                    if (g === 'masculine') return 'male';
                    if (g === 'feminine') return 'female';
                }
            } catch (_) {
                // fallback на вбудовану евристику нижче
            }
        }

        // Крок 3: резервна евристика (включно з подвійними прізвищами)
        return detectGender(pTrim, fTrim, lTrim);
    }

    // --- 3.3. Суворий контроль кирилиці, правопису ПІБ та рідкісних імен/по батькові (п. 19.2) ---
    const LATIN_TO_CYRILLIC = {
        a: 'а', c: 'с', e: 'е', i: 'і', o: 'о', p: 'р', x: 'х', y: 'у',
        A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', I: 'І', K: 'К', M: 'М',
        O: 'О', P: 'Р', T: 'Т', X: 'Х',
    };
    const LATIN_HOMOGLYPH_RE = /[aceiopxyABCEHIKMOPTX]/g;
    const ALL_LATIN_RE = /[A-Za-z]/g;
    const RUSSIAN_ONLY_RE = /[ыэъёЫЭЪЁ]/g;
    const ALLOWED_NAME_CHARS_RE = /^[А-ЯІЇЄҐа-яіїєґ'ʼ’\- ]+$/;
    const CYRILLIC_RE = /[а-яіїєґА-ЯІЇЄҐ]/;
    const ALLOWED_LATIN_WORDS = new Set(['id', 'telegram', 'instagram', 'facebook']);

    // Словник найпоширеніших українських чоловічих і жіночих імен (без хибних попереджень)
    const COMMON_UK_FIRST_NAMES = new Set([
        // Чоловічі
        'авдій', 'адам', 'адріан', 'альберт', 'анатолій', 'андрій', 'антон', 'аркадій', 'арсен', 'арсеній',
        'артем', 'артур', 'богдан', 'борис', 'броніслав', 'вадим', 'валентин', 'валерій', 'василь', 'віктор',
        'віталій', 'владислав', 'в\'ячеслав', 'володимир', 'всеволод', 'геннадій', 'георгій', 'герман', 'гліб',
        'гордій', 'григорій', 'давид', 'данило', 'даніїл', 'денис', 'дмитро', 'едуард', 'євген', 'євгеній',
        'єгор', 'захар', 'зіновій', 'іван', 'ігор', 'ілліч', 'ілля', 'інокентій', 'йосип', 'казимир',
        'кирило', 'костянтин', 'кузьма', 'лаврентій', 'лазар', 'лев', 'левко', 'леонід', 'лука', 'лук\'ян',
        'любомир', 'макар', 'максим', 'марк', 'маркіян', 'марко', 'мар\'ян', 'матвій', 'микита', 'микола',
        'мирон', 'мирослав', 'михайло', 'назар', 'назарій', 'нестор', 'никифор', 'олег', 'олекса', 'олександр',
        'олексій', 'олесь', 'омелян', 'орест', 'осип', 'остап', 'павло', 'петро', 'пилип', 'платон',
        'прокіп', 'радіон', 'родіон', 'роман', 'ростислав', 'руслан', 'сава', 'святослав', 'семен', 'сергій',
        'станіслав', 'степан', 'святополк', 'тарас', 'тимофій', 'тимур', 'тімур', 'трохим', 'устим', 'федір',
        'фелікс', 'хома', 'юрій', 'юліан', 'яків', 'ян', 'ярослав', 'серж', 'мірослав', 'владислав', 'данііл',
        'маргарита', 'єлизавета', 'альбіна', 'роман', 'олександра',
        // Жіночі
        'агата', 'аглая', 'ада', 'аліна', 'аліса', 'алла', 'альона', 'аміна', 'анастасія', 'ангеліна',
        'анжела', 'анжеліка', 'анна', 'антоніна', 'аріна', 'богдана', 'валентина', 'валерія', 'ванга', 'варвара',
        'василина', 'вера', 'віолетта', 'вікторія', 'віра', 'владислава', 'галина', 'ганна', 'дарина', 'дар\'я',
        'діана', 'єва', 'євгенія', 'євдокія', 'єлизавета', 'жанна', 'зінаїда', 'злата', 'зоя', 'іванна',
        'ілона', 'інга', 'інна', 'ірина', 'каміла', 'карина', 'катерина', 'кіра', 'клавдія', 'клара',
        'крістіна', 'ксенія', 'лада', 'лариса', 'леся', 'лідія', 'лілія', 'ліна', 'любов', 'юдмила', 'людмила',
        'майя', 'маргарита', 'марина', 'марія', 'марта', 'мар\'яна', 'меланія', 'мілана', 'мирослава', 'надія',
        'наталія', 'наталя', 'неллі', 'неля', 'ніка', 'ніна', 'нінель', 'нонна', 'одарка', 'оксана', 'олександра',
        'олена', 'олеся', 'ольга', 'поліна', 'раїса', 'регіна', 'римма', 'роза', 'роксолана', 'руслана',
        'сабіна', 'світлана', 'сніжана', 'соломія', 'софія', 'станіслава', 'стефанія', 'таїсія', 'тамара', 'тетяна',
        'уляна', 'христина', 'юлія', 'яна', 'ярослава', 'еліна', 'емілія', 'марічка', 'віта', 'злата', 'евеліна',
    ]);

    function capitalizeWordParts(str) {
        return String(str || '').replace(/(^|[\s\-])([а-яіїєґ])/g, (_m, sep, ch) => sep + ch.toUpperCase());
    }

    function detectHomoglyphs(text, fieldType) {
        const raw = String(text || '');
        const hasLeadingTrailingSpaces = raw !== raw.trim() && raw.trim().length > 0;
        const hasDoubleSpaces = / {2,}/.test(raw.trim());

        const trimmed = raw.trim();
        const lower = trimmed.toLowerCase();

        if (!trimmed) {
            return {
                hasIssue: false,
                hasHomoglyphs: false,
                hasSpaceIssue: false,
                suspiciousChars: [],
                suggested: '',
            };
        }

        // Ігноруємо коректні ID-шаблони HelpCrunch
        if (fieldType === 'name' && (ALLOWED_LATIN_WORDS.has(lower) || /^\d+$/.test(trimmed))) {
            return {
                hasIssue: false,
                hasHomoglyphs: false,
                hasSpaceIssue: false,
                suspiciousChars: [],
                suggested: trimmed,
            };
        }

        // Тепер ловимо УСІ 52 латинські літери (а не лише 19 візуальних двійників)
        const matches = trimmed.match(ALL_LATIN_RE) || [];
        const uniqueChars = Array.from(new Set(matches));
        const hasHomoglyphs = uniqueChars.length > 0;
        const hasSpaceIssue = hasLeadingTrailingSpaces || hasDoubleSpaces;

        let suggested = trimmed.replace(/\s+/g, ' ');
        if (hasHomoglyphs) {
            const allAreVisualLookalikes = uniqueChars.every(ch => Object.prototype.hasOwnProperty.call(LATIN_TO_CYRILLIC, ch));
            if (allAreVisualLookalikes) {
                suggested = suggested.replace(LATIN_HOMOGLYPH_RE, ch => LATIN_TO_CYRILLIC[ch] || ch);
            }
        }

        return {
            hasIssue: hasHomoglyphs || hasSpaceIssue,
            hasHomoglyphs,
            hasSpaceIssue,
            suspiciousChars: uniqueChars,
            suggested,
        };
    }

    function fixHomoglyphs(text) {
        const trimmed = String(text || '').trim().replace(/\s+/g, ' ');
        if (!CYRILLIC_RE.test(trimmed)) return trimmed;
        return trimmed.replace(LATIN_HOMOGLYPH_RE, ch => LATIN_TO_CYRILLIC[ch] || ch);
    }

    // Повна валідація українського поля ПІБ (кирилиця, латиниця, рос. літери, регістр, правопис і рідкісні імена/по батькові)
    function validateUkrainianNameField(value, role, fullNames) {
        const raw = String(value || '');
        const trimmed = raw.trim();
        const names = fullNames || {};
        const emptyRes = {
            hasHardError: false,
            errors: [],
            warnings: [],
            canAutoFix: false,
            suggested: trimmed,
            needsDocVerification: false,
        };

        if (!trimmed) return emptyRes;

        // Пропускаємо ID-клієнтів HelpCrunch та "Клієнт Анонім"
        if (isSpecialAnonymousClient(names.lastName, names.firstName, names.patronymic)) {
            return emptyRes;
        }
        if (ALLOWED_LATIN_WORDS.has(trimmed.toLowerCase()) && /^\d{4,}$/.test(String(names.lastName || '').trim())) {
            return emptyRes;
        }

        const errors = [];
        const warnings = [];
        let needsDocVerification = false;

        // 1. ЖОРСТКІ ПОМИЛКИ (блокують реєстрацію/пошук)
        const latinMatches = Array.from(new Set(trimmed.match(ALL_LATIN_RE) || []));
        const allLatinLookalikes = latinMatches.length > 0 &&
            latinMatches.every(ch => Object.prototype.hasOwnProperty.call(LATIN_TO_CYRILLIC, ch));
        if (latinMatches.length > 0) {
            errors.push(`Неприпустимі латинські літери (${latinMatches.join(', ')}) у ПІБ! Введіть українською кирилицею (п. 19.2).`);
        }

        const rusMatches = Array.from(new Set(trimmed.match(RUSSIAN_ONLY_RE) || []));
        if (rusMatches.length > 0) {
            errors.push(`Виявлено літери російського алфавіту (${rusMatches.join(', ')}) — перевірте український правопис (п. 19.2).`);
        }

        const hasNonAllowed = !ALLOWED_NAME_CHARS_RE.test(
            trimmed.replace(ALL_LATIN_RE, '').replace(RUSSIAN_ONLY_RE, '')
        ) || /[0-9]/.test(trimmed);
        if (hasNonAllowed) {
            errors.push('Неприпустимі символи в ПІБ (цифри або спецсимволи).');
        }

        // Формуємо пропозицію автовиправлення (ТІЛЬКИ якщо немає невизначуваних літер/символів)
        const hasSpacesIssue = (raw !== trimmed) || / {2,}/.test(trimmed);
        const normalizedCandidate = trimmed
            .replace(/\s+/g, ' ')
            .replace(LATIN_HOMOGLYPH_RE, ch => LATIN_TO_CYRILLIC[ch] || ch);
        const capitalizedCandidate = capitalizeWordParts(normalizedCandidate);
        const hasCaseIssue = !errors.length && normalizedCandidate !== capitalizedCandidate &&
            /^[а-яіїєґ]/.test(normalizedCandidate);

        const canAutoFix = (rusMatches.length === 0 && !hasNonAllowed && (latinMatches.length === 0 || allLatinLookalikes)) &&
            (allLatinLookalikes || hasSpacesIssue || hasCaseIssue);
        const suggested = canAutoFix ? capitalizedCandidate : trimmed;

        if (hasSpacesIssue) {
            warnings.push('Зайві або подвійні пробіли.');
        }
        if (hasCaseIssue) {
            warnings.push('Рекомендовано писати з великої літери.');
        }

        // 2. ПЕРЕВІРКА ІМЕНІ ТА ПО БАТЬКОВІ (коли немає жорстких помилок алфавіту)
        if (errors.length === 0) {
            const normLower = normalizeApostrophe(normalizedCandidate).toLowerCase();

            if (role === 'firstName') {
                const isKnown = COMMON_UK_FIRST_NAMES.has(normLower) ||
                    MALE_EXCEPTIONS.has(normLower) ||
                    FEMALE_EXCEPTIONS.has(normLower) ||
                    AMBIGUOUS_NAMES.has(normLower);

                const noVowels = !/[аеєиіїоуюя]/i.test(normLower);
                const tooShort = normLower.length < 2;
                const fourConsonants = /[бвгґджзйклмнпрстфхцчшщ]{4,}/i.test(normLower);
                const tripleChar = /(.)\1\1/i.test(normLower);

                if (tooShort || noVowels || fourConsonants || tripleChar) {
                    needsDocVerification = true;
                    warnings.push('Можлива одруківка або незвичне ім’я — звіртеся з документами особи!');
                } else if (!isKnown) {
                    needsDocVerification = true;
                    warnings.push('Рідкісне або унікальне ім’я — уважно звіртеся з документами особи!');
                }
            }

            if (role === 'patronymic') {
                const badSurzhykEnding = /(овіч|євіч|йовіч|овичі)$/.test(normLower);
                const standardEnding = /(ович|йович|евич|євич|іч|ич|івна|ївна|овна|евна|ічна|ична)$/.test(normLower);
                const badVna = normLower.endsWith('вна') && !/[ієїое]вна$/.test(normLower);
                const fourConsonants = /[бвгґджзйклмнпрстфхцчшщ]{4,}/i.test(normLower);

                if (normLower.length < 5 || badSurzhykEnding || !standardEnding || badVna || fourConsonants) {
                    needsDocVerification = true;
                    warnings.push('Незвичне по батькові або можлива одруківка — уважно звіртеся з документами особи!');
                }
            }
        }

        return {
            hasHardError: errors.length > 0,
            errors,
            warnings,
            canAutoFix,
            suggested,
            needsDocVerification,
        };
    }

    // Додаткова асинхронна перевірка через локальний shevchenko@4.0.3
    async function checkNameWithShevchenko(value, role) {
        const trimmed = normalizeApostrophe(String(value || '')).trim();
        if (!trimmed || (role !== 'firstName' && role !== 'patronymic')) return { recognized: true };
        const shevchenkoLib = (typeof EMBEDDED_SHEVCHENKO !== 'undefined') ? EMBEDDED_SHEVCHENKO : null;
        if (!shevchenkoLib || typeof shevchenkoLib.detectGender !== 'function') return { recognized: true };
        try {
            const payload = role === 'firstName' ? { givenName: trimmed } : { patronymicName: trimmed };
            const g = await shevchenkoLib.detectGender(payload);
            return { recognized: Boolean(g === 'masculine' || g === 'feminine') };
        } catch (_) {
            return { recognized: true };
        }
    }

    // --- 3.4. HelpCrunch утиліти (п. 19.5, 21, 28) ---
    function normalizeHelpCrunchUrl(url) {
        const str = String(url || '').trim();
        const m = str.match(/https?:\/\/legalaid\.helpcrunch\.com\/chats\/(\d+)/i);
        if (m) return `https://legalaid.helpcrunch.com/chats/${m[1]}`;
        // Варіант з іншого шляху в інтерфейсі HelpCrunch
        const m2 = str.match(/legalaid\.helpcrunch\.com\/(?:.*\/)?chats\/(\d+)/i);
        if (m2) return `https://legalaid.helpcrunch.com/chats/${m2[1]}`;
        return null;
    }

    function buildHelpCrunchClientData(messengerId, platform) {
        const cleanId = String(messengerId || '').replace(/\D+/g, '');
        const pNorm = String(platform || '').trim().toLowerCase();
        const platformMap = {
            telegram: 'Telegram',
            tg: 'Telegram',
            instagram: 'Instagram',
            ig: 'Instagram',
            facebook: 'Facebook',
            fb: 'Facebook',
        };
        const canonicalPlatform = platformMap[pNorm] || null;
        if (!cleanId || cleanId.length < 4 || !canonicalPlatform) {
            return null;
        }
        return {
            lastName: cleanId,
            firstName: 'ID', // строго латиницею (п. 21)
            patronymic: canonicalPlatform,
            birthDate: '01.01.1990',
        };
    }

    function formatYearOnlyDate(value) {
        const str = String(value || '').trim();
        if (/^(19|20)\d{2}$/.test(str)) {
            return `01.01.${str}`;
        }
        return null;
    }

    // --- 3.5. Валідатор «Суть питання коротко» (п. 28, п. 29.3) ---
    const ISSUE_STOP_PHRASES = [
        'аліменти',
        'розірвання шлюбу',
        'пенсія',
        'поділ',
        'заповіт',
        'перерахунок',
        'статус впо',
        'житловий спір',
        'трудовий договір',
        'щодо роботи реєстру',
        'оформлення довідки впо',
        'оформлення посвідчення впо',
        'реєстрація в якості переселенця',
        'без збереження заробітної плати під час військового стану',
    ];

    const HELPCRUNCH_URL_RE = /https?:\/\/legalaid\.helpcrunch\.com\/chats\/\d+/i;
    const COPYPASTE_RE = /\?|(^|\s)(я|мені|мене|моє|моя|мій|можу|чи можу|допоможіть|підкажіть|доброго дня|добрий день|влаштувалась|влаштувався|зрозуміла|зрозумів|потягну|будь ласка)(\s|$|[.,!?])/i;
    const BVPD_ACCESS_HINT_RE = /(поряд(?:ок|ку|ком)\s+отримання\s+бвпд|отримання\s+вторинної|замін[аиу]\s+адвоката|стан[у]?\s+розгляду\s+заяви|суб.?єкт[аів]*\s+права\s+на\s+бвпд)/i;

    function stripUrlsAndClean(text) {
        return normalizeText(
            String(text || '').replace(/https?:\/\/\S+/gi, ' ')
        );
    }

    function cleanForComparison(text) {
        return stripUrlsAndClean(text)
            .toLowerCase()
            .replace(/['’ʼ`]/g, "'")
            .replace(/[.,;:!?«»"'()\-–—/]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function validateIssueText(text, selectedSubcategories, allSubcategories, options) {
        const opts = Object.assign({
            requireHelpCrunchLink: false,
            strictHelpCrunchLink: false,
            hasBvpdAccessServiceChecked: false,
            otherSubcategoryText: '',
        }, options || {});

        const errors = [];
        const warnings = [];
        const hints = [];

        const raw = String(text || '');
        const hasUrl = HELPCRUNCH_URL_RE.test(raw);
        const bodyText = stripUrlsAndClean(raw);
        const normBody = cleanForComparison(raw);

        if (!bodyText) {
            if (hasUrl) {
                errors.push('Вказано лише посилання на чат — додайте короткий опис правового питання (п. 28).');
            } else {
                errors.push('Поле «Суть питання» не заповнено (п. 28).');
            }
            return { errors, warnings, hints, isValid: false };
        }

        // 1. Чорний список з п. 28
        if (ISSUE_STOP_PHRASES.includes(normBody)) {
            errors.push(`Формулювання «${bodyText}» є у переліку заборонених/неповних в п. 28 Інструкції.`);
        }

        // 2. Дублювання обраної підкатегорії
        const selSubs = Array.isArray(selectedSubcategories) ? selectedSubcategories : [];
        for (const sub of selSubs) {
            const normSub = cleanForComparison(sub);
            if (normSub && normSub !== 'інша підкатегорія вказати' && normBody === normSub) {
                errors.push(`Суть питання дублює назву підкатегорії «${normalizeText(sub)}» (п. 28).`);
                break;
            }
        }

        // 3. Коротке формулювання (< 15 символів або < 3 слів)
        const words = normBody.split(' ').filter(Boolean);
        if (bodyText.length < 15 || words.length < 3) {
            errors.push('Опис питання занадто короткий (потрібно щонайменше 3 слова та 15 символів, п. 28).');
        }

        // 4. Ознаки копіпасту з чату клієнта
        if (COPYPASTE_RE.test(bodyText)) {
            warnings.push('Схоже на прямий копіпаст запиту клієнта (знак «?» або звернення від 1-ї особи, п. 28). Сформулюйте стисло в безособовій формі.');
        }

        // 5. Поле «Інша підкатегорія (вказати)» дублює наявну підкатегорію
        const otherText = cleanForComparison(opts.otherSubcategoryText || '');
        if (otherText) {
            const allSubs = Array.isArray(allSubcategories) ? allSubcategories : [];
            const duplicateSub = allSubs.find(sub => {
                const ns = cleanForComparison(sub);
                return ns && ns !== 'інша підкатегорія вказати' && ns === otherText;
            });
            if (duplicateSub) {
                errors.push(`У полі «Інша підкатегорія» вказано вже наявну підкатегорію «${normalizeText(duplicateSub)}» (п. 28).`);
            }
        }

        // 6. Посилання HelpCrunch
        if (opts.requireHelpCrunchLink && !hasUrl) {
            const msg = 'Для звернення з Платформи клієнтської підтримки обов’язкове посилання формату https://legalaid.helpcrunch.com/chats/XXXX (п. 28).';
            if (opts.strictHelpCrunchLink) {
                errors.push(msg);
            } else {
                warnings.push(msg);
            }
        }

        // 7. Підказка для послуги «Надано допомогу в забезпеченні доступу до БВПД» (п. 29.3)
        if (!opts.hasBvpdAccessServiceChecked && BVPD_ACCESS_HINT_RE.test(bodyText)) {
            hints.push('Згідно з п. 29.3: для питань щодо порядку отримання/організації БВПД відмітьте послугу «Надано допомогу в забезпеченні доступу особи до вторинної правничої допомоги».');
        }

        return {
            errors,
            warnings,
            hints,
            isValid: errors.length === 0,
        };
    }

    // --- 3.6. Контроль реквізитів ідентифікуючих документів (п. 20.3–20.4) ---
    const LATIN_TO_CYRILLIC_UPPER = {
        A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', I: 'І',
        K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х',
    };
    const CYRILLIC_TO_LATIN_UPPER = {
        'А': 'A', 'В': 'B', 'С': 'C', 'Е': 'E', 'Н': 'H', 'І': 'I',
        'К': 'K', 'М': 'M', 'О': 'O', 'Р': 'P', 'Т': 'T', 'Х': 'X',
    };
    const ARABIC_TO_ROMAN_PREFIX = {
        '1': 'І',
        '2': 'ІІ',
        '3': 'ІІІ',
        '4': 'IV',
        '5': 'V',
        '6': 'VI',
        '7': 'VII',
        '8': 'VIII',
    };
    const INTERNAL_PASSPORT_AUTHORITY_RE = /(?:^|[\s,.;:()«»"'])(рв\s+умвс|рс\s+удмс|мв\s+гумвс|рв\s+гумвс|рв\s+мвс|відділом\s+громадянства|паспортним\s+столом)(?=$|[\s,.;:()«»"'])/i;

    function mapLookalikeChars(str, map) {
        let out = '';
        for (const ch of String(str || '')) {
            const up = ch.toUpperCase();
            if (Object.prototype.hasOwnProperty.call(map, up)) {
                out += map[up];
            } else {
                out += up;
            }
        }
        return out;
    }

    function parseStrictUkDate(dateStr) {
        const s = String(dateStr || '').trim();
        let y = 0;
        let m = 0;
        let d = 0;
        let match = s.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
        if (match) {
            d = Number(match[1]);
            m = Number(match[2]);
            y = Number(match[3]);
        } else {
            match = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!match) return null;
            y = Number(match[1]);
            m = Number(match[2]);
            d = Number(match[3]);
        }
        if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
        const dt = new Date(y, m - 1, d);
        if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
        return dt;
    }

    function addYearsSafe(dateObj, years) {
        return new Date(dateObj.getFullYear() + years, dateObj.getMonth(), dateObj.getDate());
    }

    function getAgeInFullYears(birthDateObj, onDateObj) {
        if (!birthDateObj || !onDateObj) return null;
        let age = onDateObj.getFullYear() - birthDateObj.getFullYear();
        const mDiff = onDateObj.getMonth() - birthDateObj.getMonth();
        if (mDiff < 0 || (mDiff === 0 && onDateObj.getDate() < birthDateObj.getDate())) age--;
        return age;
    }

    function isDateNear(dateA, dateB, maxDays = 5) {
        if (!dateA || !dateB) return false;
        return Math.abs(dateA.getTime() - dateB.getTime()) <= maxDays * 86400000;
    }

    function parseDocumentTableDates(cellText) {
        const norm = normalizeText(cellText);
        if (!norm) return { issuedDate: '', expireDate: '' };
        let expireDate = '';
        const expMatch = norm.match(/\(\s*дійсн(?:ий|а|е)\s+до\s*:?\s*([^)]+?)\s*\)/i);
        if (expMatch) expireDate = expMatch[1].trim();
        const issuedDate = norm.replace(/\(\s*дійсн(?:ий|а|е)\s+до\s*:?[^)]*\)/gi, '').trim();
        return { issuedDate, expireDate };
    }

    function decodeRnokpp(code) {
        const clean = String(code || '').trim();
        if (!/^\d{10}$/.test(clean)) {
            return { validFormat: false };
        }
        const digits = clean.split('').map(Number);
        const weights = [-1, 5, 7, 9, 4, 6, 10, 5, 7];
        let sum = 0;
        for (let i = 0; i < weights.length; i++) {
            sum += weights[i] * digits[i];
        }
        const expectedCheck = (((sum % 11) + 11) % 11) % 10;
        const checksumValid = expectedCheck === digits[9];

        const days = Number(clean.slice(0, 5));
        const utc = new Date(Date.UTC(1899, 11, 31) + days * 86400000);
        const birthDateObj = new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
        const birthDateStr = formatDateUk(birthDateObj);
        const gender = digits[8] % 2 === 1 ? 'male' : 'female';

        return {
            validFormat: true,
            checksumValid,
            expectedCheck,
            birthDateStr,
            birthDateObj,
            gender,
        };
    }

    function encodeRnokppDatePrefix(birthDateObj) {
        if (!(birthDateObj instanceof Date) || isNaN(birthDateObj.getTime())) return '';
        const epoch = Date.UTC(1899, 11, 31);
        const target = Date.UTC(birthDateObj.getFullYear(), birthDateObj.getMonth(), birthDateObj.getDate());
        const days = Math.round((target - epoch) / 86400000);
        if (days < 0 || days > 99999) return '';
        return String(days).padStart(5, '0');
    }

    function suggestRnokppCorrection(code, birthDateObj, clientGender) {
        const clean = String(code || '').trim();
        if (!/^\d{10}$/.test(clean)) return null;
        const cur = decodeRnokpp(clean);
        const expectedPrefix = encodeRnokppDatePrefix(birthDateObj);
        const hasGender = clientGender === 'male' || clientGender === 'female';
        const hasChecksumErr = !cur.checksumValid;
        const hasDateErr = Boolean(expectedPrefix && clean.slice(0, 5) !== expectedPrefix);
        const hasGenderErr = Boolean(hasGender && cur.gender !== clientGender);
        if (!hasChecksumErr && !hasDateErr && !hasGenderErr) return null;

        const isCandidateValid = cand => {
            if (cand === clean) return false;
            if (expectedPrefix && cand.slice(0, 5) !== expectedPrefix) return false;
            const d = decodeRnokpp(cand);
            if (!d.checksumValid) return false;
            if (hasGender && d.gender !== clientGender) return false;
            return true;
        };

        const foundByCode = new Map();
        // 1. Заміна рівно однієї цифри
        for (let pos = 0; pos < 10; pos++) {
            for (let ch = 0; ch <= 9; ch++) {
                const digit = String(ch);
                if (clean[pos] === digit) continue;
                const cand = clean.slice(0, pos) + digit + clean.slice(pos + 1);
                if (isCandidateValid(cand) && !foundByCode.has(cand)) {
                    foundByCode.set(cand, { code: cand, kind: 'digit', pos: pos + 1 });
                }
            }
        }
        // 2. Перестановка двох сусідніх цифр
        for (let i = 0; i < 9; i++) {
            if (clean[i] === clean[i + 1]) continue;
            const cand = clean.slice(0, i) + clean[i + 1] + clean[i] + clean.slice(i + 2);
            if (isCandidateValid(cand) && !foundByCode.has(cand)) {
                foundByCode.set(cand, { code: cand, kind: 'swap', pos: i + 1 });
            }
        }

        let uniqueCandidate = null;
        let hintText = '';
        if (foundByCode.size === 1) {
            uniqueCandidate = Array.from(foundByCode.values())[0];
            const whereText = uniqueCandidate.kind === 'swap'
                ? `перестановка цифр ${uniqueCandidate.pos}–${uniqueCandidate.pos + 1}`
                : `позиція ${uniqueCandidate.pos} цифри`;
            const prefixPart = (hasDateErr && expectedPrefix)
                ? `Очікувані перші 5 цифр за датою в РКК: ${expectedPrefix}. `
                : '';
            hintText = `${prefixPart}Імовірна одруківка (${whereText}) — можливий номер: ${uniqueCandidate.code} (ОБОВ’ЯЗКОВО звірте з оригіналом документа!).`;
        } else if (hasDateErr && expectedPrefix) {
            hintText = `Очікувані перші 5 цифр за датою народження в РКК: ${expectedPrefix} (звірте з оригіналом документа або перевірте дату в РКК).`;
        }
        return { expectedPrefix, uniqueCandidate, hintText };
    }

    function classifyDocumentType(docType) {
        const norm = normalizeLabel(docType);
        if (!norm || /^вибрати/.test(norm)) return 'none';
        if (norm.includes('паспорт громадянина україни для виїзду за кордон')) return 'foreign_passport';
        if (norm.includes('паспорт громадянина україни')) return 'passport_ua';
        if (norm.includes('свідоцтво про народження')) return 'birth_cert';
        if (norm.includes('рнокпп')) return 'rnokpp';
        return 'other';
    }

    function getDocumentFormatHint(docType) {
        const kind = classifyDocumentType(docType);
        if (kind === 'passport_ua') {
            return 'ID-картка: Серія «ID» (лат.), Номер 9 цифр, Ким виданий: 4-значний код ДМС; строк дії: 4 р. (14–18 р.), 10 р. (18–65 р.), безстроково (65+) | Книжечка: Серія 2 укр. літери (кирилицею), Номер 6 цифр (безстроковий, фото у 25/45 р.).';
        }
        if (kind === 'foreign_passport') {
            return 'Закордонний паспорт: Серія — 2 великі ЛАТИНСЬКІ літери (напр. FE), Номер — 6 цифр; строк дії: 4 р. (до 16 р.) або 10 р. (від 16 р.).';
        }
        if (kind === 'birth_cert') {
            return 'Свідоцтво про народження: Серія — римська цифра + дефіс + 2 укр. літери (напр. І-БК), Номер — 6 цифр.';
        }
        if (kind === 'rnokpp') {
            return 'РНОКПП: Серія порожня, Номер — 10 цифр (автоперевірка контрольної суми, дати народження та статі). Строк дії відсутній (на все життя; дата видачі може змінюватися при перевидачі). При відмові (п. 20.4) — позначте галочку нижче.';
        }
        return '';
    }

    function parseDocumentTableSeriesNumber(cellText) {
        const norm = String(cellText || '').replace(/\u00A0|\u2002|\u2003/g, ' ').trim();
        if (!norm) return { series: '', number: '' };
        const parts = norm.split(/\s+/).filter(Boolean);
        if (parts.length === 1) {
            return { series: '', number: parts[0] };
        }
        return {
            series: parts[0],
            number: parts.slice(1).join(''),
        };
    }

    function validateIdPassport(docType, series, number) {
        const typeNorm = normalizeLabel(docType);
        const isPassport = typeNorm.includes('паспорт громадянина україни') && !typeNorm.includes('виїзду за кордон');
        if (!isPassport) return { hasIssue: false, message: '' };

        const cleanNum = String(number || '').replace(/\s+/g, '');
        const cleanSeries = String(series || '').trim();

        if (/^\d{9}$/.test(cleanNum)) {
            if (cleanSeries !== 'ID') {
                const isCyrillicId = /^(ід|ид|iд|іd)$/i.test(cleanSeries);
                return {
                    hasIssue: true,
                    isCyrillicId,
                    message: isCyrillicId
                        ? 'У полі «Серія» введено кириличне/некоректне «ІД». Потрібно вказати латинськими літерами «ID» (п. 20.4).'
                        : 'Для ID-паспорта (9 цифр) у полі «Серія» потрібно вказати латиницею «ID» (п. 20.4).',
                };
            }
        }
        return { hasIssue: false, message: '' };
    }

    function normalizeDocKeyPart(val) {
        return String(val || '').replace(/[\s\u00A0\u2002\u2003]+/g, '').toUpperCase();
    }

    function getDocumentCanonicalKey(doc) {
        if (!doc) return '';
        const kind = classifyDocumentType(doc.docType);
        if (kind === 'none') return '';
        const num = normalizeDocKeyPart(doc.number);
        if (!num) return '';
        const serRaw = normalizeDocKeyPart(doc.series);
        if (kind === 'rnokpp') {
            if (/^\d{10}$/.test(num)) return `rnokpp::${num}`;
            return `rnokpp_ref:${serRaw}:${num}`;
        }
        if (kind === 'passport_ua') {
            if (/^\d{9}$/.test(num)) return `passport_ua_id::${num}`;
            const serNorm = mapLookalikeChars(serRaw, LATIN_TO_CYRILLIC_UPPER);
            return `passport_ua:${serNorm}:${num}`;
        }
        if (kind === 'foreign_passport') {
            const serNorm = mapLookalikeChars(serRaw, CYRILLIC_TO_LATIN_UPPER);
            return `foreign_passport:${serNorm}:${num}`;
        }
        if (kind === 'birth_cert') {
            const m = serRaw.match(/^([1-8]|[IVXІХ]{1,4})-?([А-ЯІЇЄҐA-Z]{2})$/);
            let serNorm = serRaw;
            if (m) {
                const prefMap = { '1': 'І', '2': 'ІІ', '3': 'ІІІ', '4': 'IV', '5': 'V', '6': 'VI', '7': 'VII', '8': 'VIII' };
                const p = Object.prototype.hasOwnProperty.call(prefMap, m[1])
                    ? prefMap[m[1]]
                    : m[1].replace(/I/g, 'І').replace(/X/g, 'Х');
                const s = mapLookalikeChars(m[2], LATIN_TO_CYRILLIC_UPPER);
                serNorm = `${p}-${s}`;
            }
            return `birth_cert:${serNorm}:${num}`;
        }
        return `other:${normalizeLabel(doc.docType)}:${serRaw}:${num}`;
    }

    function normalizeDocRecordDates(doc) {
        let issuedDate = String((doc && doc.issuedDate) || '').trim();
        let expireDate = String((doc && doc.expireDate) || '').trim();
        if (!expireDate && /\(\s*дійсн/i.test(issuedDate)) {
            const parsed = parseDocumentTableDates(issuedDate);
            issuedDate = parsed.issuedDate;
            expireDate = parsed.expireDate;
        }
        const iObj = parseStrictUkDate(issuedDate);
        const eObj = parseStrictUkDate(expireDate);
        return {
            issuedDate: iObj ? formatDateUk(iObj) : normalizeText(issuedDate),
            expireDate: eObj ? formatDateUk(eObj) : normalizeText(expireDate),
        };
    }

    function isExactSameDocumentRecord(curDoc, exDoc) {
        if (!curDoc || !exDoc) return false;
        const curKind = classifyDocumentType(curDoc.docType);
        const exKind = classifyDocumentType(exDoc.docType);
        const sameType = curKind === 'other'
            ? (exKind === 'other' && normalizeLabel(curDoc.docType) === normalizeLabel(exDoc.docType))
            : curKind === exKind;
        if (!sameType) return false;
        if (normalizeDocKeyPart(curDoc.series) !== normalizeDocKeyPart(exDoc.series)) return false;
        if (normalizeDocKeyPart(curDoc.number) !== normalizeDocKeyPart(exDoc.number)) return false;
        const curD = normalizeDocRecordDates(curDoc);
        const exD = normalizeDocRecordDates(exDoc);
        if (curD.issuedDate !== exD.issuedDate) return false;
        if (normalizeLabel(curDoc.issuedBy) !== normalizeLabel(exDoc.issuedBy)) return false;
        if (curD.expireDate !== exD.expireDate) return false;
        return true;
    }

    function validateClientDocument(input) {
        const opts = input || {};
        const docType = String(opts.docType || '').trim();
        const rawSeries = String(opts.series || '');
        const rawNumber = String(opts.number || '');
        const rawIssuedDate = String(opts.issuedDate || '');
        const rawIssuedBy = String(opts.issuedBy || '');
        const rawExpireDate = String(opts.expireDate || '');
        const isRefused = Boolean(opts.isRefused);
        const isAudit = Boolean(opts.isAudit);
        const existingDocs = Array.isArray(opts.existingDocs) ? opts.existingDocs : [];
        const clientBirthDateStr = String(opts.clientBirthDate || '').trim();
        const clientGender = (opts.clientGender === 'male' || opts.clientGender === 'female') ? opts.clientGender : null;

        const nowRaw = opts.nowDate instanceof Date ? opts.nowDate : new Date();
        const today = new Date(nowRaw.getFullYear(), nowRaw.getMonth(), nowRaw.getDate());

        const seriesTrim = rawSeries.trim();
        const numberTrim = rawNumber.trim();
        const issuedDateTrim = rawIssuedDate.trim();
        const issuedByTrim = rawIssuedBy.trim();
        const expireDateTrim = rawExpireDate.trim();

        const docKind = classifyDocumentType(docType);
        const formatHint = getDocumentFormatHint(docType);
        const hardErrors = [];
        const overrideErrors = [];
        const warnings = [];
        const infos = [];
        let successMsg = '';

        const addHard = (field, message, fix) => hardErrors.push(fix ? { field, message, fix } : { field, message });
        const addOver = (field, message, fix) => overrideErrors.push(fix ? { field, message, fix } : { field, message });
        const addWarn = (field, message) => warnings.push({ field, message });
        const addInfo = (field, message) => infos.push({ field, message });

        const finish = () => ({
            docKind,
            formatHint,
            hardErrors,
            overrideErrors,
            warnings,
            infos,
            successMsg,
            canSubmitWithoutOverride: hardErrors.length === 0 && overrideErrors.length === 0,
            canOverride: hardErrors.length === 0 && overrideErrors.length > 0,
        });

        const hasAnyInput = Boolean(seriesTrim || numberTrim || issuedDateTrim || issuedByTrim || expireDateTrim || isRefused);

        if (docKind === 'none') {
            if (hasAnyInput) {
                addHard('docType', 'Оберіть тип документа.');
            }
            return finish();
        }

        const cleanNumNoSpaces = numberTrim.replace(/\s+/g, '');
        const cleanSerNoSpaces = seriesTrim.replace(/\s+/g, '');

        // Трирівнева перевірка дублікатів серед уже доданих документів
        if (!isAudit && existingDocs.length > 0 && cleanNumNoSpaces) {
            const curDocForKey = {
                docType,
                series: seriesTrim,
                number: isRefused && docKind === 'rnokpp' ? `REF:${numberTrim}` : numberTrim,
                issuedDate: issuedDateTrim,
                issuedBy: issuedByTrim,
                expireDate: expireDateTrim,
            };
            const curDocExact = {
                docType,
                series: seriesTrim,
                number: numberTrim,
                issuedDate: issuedDateTrim,
                issuedBy: issuedByTrim,
                expireDate: expireDateTrim,
            };
            const curKey = (docKind === 'rnokpp' && isRefused)
                ? `rnokpp_ref:${normalizeDocKeyPart(seriesTrim)}:${normalizeDocKeyPart(numberTrim)}`
                : getDocumentCanonicalKey(curDocForKey);
            const matching = curKey
                ? existingDocs.filter(ex => ex && getDocumentCanonicalKey(ex) === curKey)
                : [];
            if (matching.length > 0) {
                if (matching.some(ex => isExactSameDocumentRecord(curDocExact, ex))) {
                    addHard('form', 'Точно такий самий документ з ідентичними реквізитами уже додано до картки клієнта! Видалити дублікат у КІАС неможливо (п. 20.3–20.4).');
                } else {
                    const hasCleanExisting = matching.some(ex => {
                        const exAudit = auditClientDocumentRow(
                            ex,
                            { birthDate: clientBirthDateStr, gender: clientGender },
                            [],
                            nowRaw
                        );
                        return exAudit.level === null;
                    });
                    if (!hasCleanExisting) {
                        addWarn('form', 'У картці вже є запис із цим номером, але з неповними або помилковими реквізитами. Додавання виправленого запису дозволено — після збереження старий дефектний запис не рахуватиметься помилкою.');
                    } else {
                        addOver('form', 'У картці вже є заповнений запис із таким номером, але з іншими реквізитами (дата видачі / орган / строк дії). Якщо це повторна видача або уточнення — підтвердіть вручну нижче.');
                    }
                }
            }
        }

        const isMain4 = docKind === 'passport_ua' || docKind === 'foreign_passport' || docKind === 'birth_cert' || docKind === 'rnokpp';
        const birthDateObj = parseStrictUkDate(clientBirthDateStr);
        let issuedDateObj = null;
        let expireDateObj = null;

        // Дата видачі
        if (!issuedDateTrim) {
            if (!isAudit && isMain4) {
                if (docKind === 'rnokpp' && isRefused) {
                    addOver('issuedDate', 'Рекомендовано зазначити дату видачі документа/відмітки (або підтвердіть вручну).');
                } else {
                    addHard('issuedDate', 'Поле «Дата видачі» є обов’язковим для заповнення.');
                }
            }
        } else {
            issuedDateObj = parseStrictUkDate(issuedDateTrim);
            if (!issuedDateObj) {
                addHard('issuedDate', 'Некоректна дата видачі. Очікується формат ДД.ММ.РРРР.');
            } else {
                if (issuedDateObj.getTime() > today.getTime()) {
                    addHard('issuedDate', `Дата видачі (${issuedDateTrim}) не може бути у майбутньому!`);
                }
                if (birthDateObj && issuedDateObj.getTime() < birthDateObj.getTime()) {
                    addHard('issuedDate', `Дата видачі (${issuedDateTrim}) не може бути раніше дати народження клієнта (${formatDateUk(birthDateObj)})!`);
                }
            }
        }

        // Ким виданий
        if (!isAudit && isMain4 && issuedByTrim.length < 2) {
            if (docKind === 'rnokpp' && isRefused) {
                addOver('issuedBy', 'Рекомендовано зазначити орган видачі (або підтвердіть вручну).');
            } else {
                addHard('issuedBy', 'Поле «Ким виданий» є обов’язковим для заповнення.');
            }
        }

        // Дійсний до
        if (expireDateTrim) {
            expireDateObj = parseStrictUkDate(expireDateTrim);
            if (!expireDateObj) {
                addHard('expireDate', 'Некоректна дата «Дійсний до». Очікується формат ДД.ММ.РРРР.');
            } else {
                if (issuedDateObj && expireDateObj.getTime() <= issuedDateObj.getTime()) {
                    addHard('expireDate', 'Дата «Дійсний до» має бути пізніше дати видачі!');
                }
                if (expireDateObj.getTime() < today.getTime()) {
                    addWarn('expireDate', `Термін дії документа минув (${expireDateTrim}) — перевірте актуальність (або дію під час воєнного стану).`);
                }
            }
        }

        // Специфічні правила для 4 основних типів документів
        if (docKind === 'passport_ua') {
            let handledGlued = false;
            if (!seriesTrim && numberTrim) {
                const mId = numberTrim.match(/^(id|ід|ид)\s*(\d{9})$/i);
                const mBook = numberTrim.match(/^([А-ЯІЇЄҐа-яіїєґA-Za-z]{2})\s*(\d{6})$/);
                if (mId) {
                    handledGlued = true;
                    addHard('number', 'Схоже, серію та номер ID-картки вставлено в одне поле.', {
                        label: 'Розділити: ID + 9 цифр',
                        patch: { series: 'ID', number: mId[2] },
                    });
                } else if (mBook) {
                    const converted = mapLookalikeChars(mBook[1], LATIN_TO_CYRILLIC_UPPER);
                    if (/^[А-ЯІЇЄҐ]{2}$/.test(converted)) {
                        handledGlued = true;
                        addHard('number', 'Схоже, серію та номер паспорта вставлено в одне поле.', {
                            label: `Розділити: Серія «${converted}», Номер «${mBook[2]}»`,
                            patch: { series: converted, number: mBook[2] },
                        });
                    }
                }
            }

            if (!handledGlued) {
                if (!numberTrim) {
                    addHard('number', 'Введіть номер паспорта (6 цифр для книжечки або 9 цифр для ID-картки).');
                } else if (numberTrim !== cleanNumNoSpaces && /^\d{6}$|^\d{9}$/.test(cleanNumNoSpaces)) {
                    addHard('number', 'Номер паспорта містить зайві пробіли.', {
                        label: 'Прибрати пробіли',
                        patch: { number: cleanNumNoSpaces },
                    });
                } else if (/^\d{9}$/.test(cleanNumNoSpaces)) {
                    // ID-картка
                    if (seriesTrim !== 'ID') {
                        const isCyrId = /^(ід|ид|iд|іd)$/i.test(seriesTrim);
                        addHard(
                            'series',
                            isCyrId
                                ? 'У полі «Серія» введено кириличне/некоректне «ІД». Потрібно вказати латинськими літерами «ID» (п. 20.4).'
                                : 'Для ID-паспорта (9 цифр) у полі «Серія» потрібно вказати латиницею «ID» (п. 20.4).',
                            { label: 'Вставити ID', patch: { series: 'ID' } }
                        );
                    }
                    if (issuedDateObj && issuedDateObj.getFullYear() < 2016) {
                        addOver('issuedDate', 'ID-картки в Україні видаються з 2016 року — перевірте дату видачі або номер.');
                    }
                    if (birthDateObj && issuedDateObj && issuedDateObj.getTime() < addYearsSafe(birthDateObj, 14).getTime()) {
                        addOver('issuedDate', 'ID-картка видається з 14 років — перевірте дату видачі або дату народження в РКК.');
                    }
                    if (issuedByTrim && !/\b\d{4}\b/.test(issuedByTrim)) {
                        addWarn('issuedBy', 'Для ID-картки зазвичай зазначається 4-значний код органу ДМС (напр., 5114).');
                    }
                    const idAgeAtIssue = (birthDateObj && issuedDateObj) ? getAgeInFullYears(birthDateObj, issuedDateObj) : null;
                    if (idAgeAtIssue !== null && idAgeAtIssue >= 65) {
                        if (!isAudit && !expireDateTrim) {
                            addInfo('expireDate', 'ID-картка, оформлена з 65 років, є безстроковою — поле «Дійсний до» можна залишити порожнім (або вказати дату +50 років, якщо вона зазначена на бланку).');
                        } else if (expireDateObj && issuedDateObj) {
                            const exp50 = addYearsSafe(issuedDateObj, 50);
                            const exp10 = addYearsSafe(issuedDateObj, 10);
                            if (!isDateNear(expireDateObj, exp50, 5) && !isDateNear(expireDateObj, exp10, 5)) {
                                addWarn('expireDate', 'ID-картка (від 65 років): оформлюється безстроково (технічно на бланку може бути +50 років, на старіших бланках +10 років) — перевірте дату «Дійсний до».');
                            }
                        }
                    } else if (idAgeAtIssue !== null && idAgeAtIssue >= 14 && idAgeAtIssue < 18) {
                        const expectedExp = addYearsSafe(issuedDateObj, 4);
                        if (!isAudit && !expireDateTrim) {
                            addWarn('expireDate', `Для ID-картки (14–18 років на дату видачі) рекомендовано заповнити «Дійсний до» — строк дії 4 роки (орієнтовно ${formatDateUk(expectedExp)}).`);
                        } else if (expireDateObj && !isDateNear(expireDateObj, expectedExp, 5)) {
                            addWarn('expireDate', `ID-картка (вік ${idAgeAtIssue} р. на дату видачі): строк дії до 18 років становить 4 роки (очікувано ~${formatDateUk(expectedExp)}, вказано ${expireDateTrim}) — перевірте дату.`);
                        }
                    } else if (idAgeAtIssue !== null && idAgeAtIssue >= 18 && idAgeAtIssue < 65) {
                        const expectedExp = addYearsSafe(issuedDateObj, 10);
                        if (!isAudit && !expireDateTrim) {
                            addWarn('expireDate', `Для ID-картки (18–65 років) рекомендовано заповнити «Дійсний до» — строк дії 10 років (орієнтовно ${formatDateUk(expectedExp)}).`);
                        } else if (expireDateObj && !isDateNear(expireDateObj, expectedExp, 5)) {
                            addWarn('expireDate', `ID-картка (вік ${idAgeAtIssue} р. на дату видачі): строк дії від 18 до 65 років становить 10 років (очікувано ~${formatDateUk(expectedExp)}, вказано ${expireDateTrim}) — перевірте дату.`);
                        }
                    } else if (!isAudit && !expireDateTrim) {
                        addWarn('expireDate', 'Для ID-картки рекомендовано заповнити «Дійсний до» (4 роки до 18 р., 10 років для 18–65 р., з 65 р. — безстроково).');
                    }
                } else if (/^\d{6}$/.test(cleanNumNoSpaces)) {
                    // Паспорт-книжечка
                    let isSovietSeries = false;
                    if (!seriesTrim) {
                        addHard('series', 'Для паспорта-книжечки вкажіть серію (2 великі українські літери, напр. КН).');
                    } else if (/^(ID|ІД|ИД)$/i.test(cleanSerNoSpaces)) {
                        addHard('series', 'Серія «ID» використовується лише для 9-значної ID-картки, а не для 6-значної книжечки.');
                    } else if (/^[А-ЯІЇЄҐ]{2}$/.test(seriesTrim)) {
                        // ОК
                    } else if (/^[а-яіїєґА-ЯІЇЄҐ]{2}$/.test(cleanSerNoSpaces)) {
                        const upperCyr = cleanSerNoSpaces.toUpperCase();
                        addHard('series', `Серія має бути написана великими літерами без пробілів («${upperCyr}»).`, {
                            label: `Виправити → «${upperCyr}»`,
                            patch: { series: upperCyr },
                        });
                    } else {
                        const convertedCyr = mapLookalikeChars(cleanSerNoSpaces, LATIN_TO_CYRILLIC_UPPER);
                        if (/^[А-ЯІЇЄҐ]{2}$/.test(convertedCyr)) {
                            addHard('series', `Серія паспорта-книжечки має бути введена УКРАЇНСЬКОЮ кирилицею («${convertedCyr}»), а не латиницею.`, {
                                label: `Перевести в кирилицю → «${convertedCyr}»`,
                                patch: { series: convertedCyr },
                            });
                        } else if (/^[IVXІХ]{1,4}-[А-ЯІЇЄҐ]{2}$/.test(cleanSerNoSpaces.toUpperCase())) {
                            isSovietSeries = true;
                            addOver('series', 'Нестандартна серія (паспорт старого зразка) — підтвердіть вручну за оригіналом.');
                        } else {
                            addHard('series', 'Серія паспорта-книжечки має складатися з 2 великих українських літер (кирилицею, напр. КН).');
                        }
                    }

                    if (!isSovietSeries && issuedDateObj && issuedDateObj.getFullYear() < 1994) {
                        addOver('issuedDate', 'Паспорт-книжечка зразка 1994 р. видається з 1994 року — перевірте дату видачі.');
                    }
                    if (birthDateObj && issuedDateObj && issuedDateObj.getTime() < addYearsSafe(birthDateObj, 16).getTime()) {
                        addOver('issuedDate', 'Паспорт-книжечка видавався з 16 років — перевірте дату видачі або дату народження в РКК.');
                    }
                    if (/^\d{4}$/.test(issuedByTrim)) {
                        addWarn('issuedBy', 'Для паспорта-книжечки зазвичай вказують назву органу видачі, а не 4-значний код ID-картки.');
                    }
                    if (expireDateTrim) {
                        addWarn('expireDate', 'Паспорт-книжечка зразка 1994 р. є безстроковим — поле «Дійсний до» зазвичай залишають порожнім.');
                    }
                    if (!isAudit && birthDateObj && issuedDateObj) {
                        const bookAgeAtIssue = getAgeInFullYears(birthDateObj, issuedDateObj);
                        const bookCurrentAge = getAgeInFullYears(birthDateObj, today);
                        if (bookAgeAtIssue !== null && bookCurrentAge !== null) {
                            const passed = [];
                            if (bookAgeAtIssue < 25 && bookCurrentAge >= 25) passed.push('25');
                            if (bookAgeAtIssue < 45 && bookCurrentAge >= 45) passed.push('45');
                            if (passed.length > 0) {
                                const milestones = passed.length === 2 ? '25 і 45 років' : `${passed[0]} років`;
                                addInfo('issuedDate', `Пам’ятка: для паспорта-книжечки зразка 1994 р. перевірте наявність вклеєного фото у ${milestones} (інакше зазвичай потрібен обмін на ID-картку).`);
                            }
                        }
                    }
                } else if (/^\d{10}$/.test(cleanNumNoSpaces) && decodeRnokpp(cleanNumNoSpaces).checksumValid) {
                    addHard('number', 'Схоже, ви ввели 10-значний РНОКПП у поле номера паспорта! Очікується 6 цифр (книжечка) або 9 цифр (ID-картка).');
                } else {
                    addHard('number', `Номер паспорта має містити 6 цифр (книжечка) або 9 цифр (ID-картка). Зараз: ${cleanNumNoSpaces.length}.`);
                }
            }
        } else if (docKind === 'foreign_passport') {
            let handledGlued = false;
            if (!seriesTrim && numberTrim) {
                const mFp = numberTrim.match(/^([A-Za-zА-ЯІЇЄҐа-яіїєґ]{2})\s*(\d{6})$/);
                if (mFp) {
                    const convertedLat = mapLookalikeChars(mFp[1], CYRILLIC_TO_LATIN_UPPER);
                    if (/^[A-Z]{2}$/.test(convertedLat)) {
                        handledGlued = true;
                        addHard('number', 'Схоже, серію та номер закордонного паспорта вставлено в одне поле.', {
                            label: `Розділити: Серія «${convertedLat}», Номер «${mFp[2]}»`,
                            patch: { series: convertedLat, number: mFp[2] },
                        });
                    }
                }
            }

            if (!seriesTrim && !handledGlued) {
                addHard('series', 'Для закордонного паспорта вкажіть серію (2 великі ЛАТИНСЬКІ літери, напр. FE).');
            } else if (seriesTrim) {
                if (/^(ID|ІД|ИД)$/i.test(cleanSerNoSpaces)) {
                    addHard('series', 'Серія «ID» стосується внутрішньої ID-картки, а не закордонного паспорта.');
                } else if (/^[A-Z]{2}$/.test(seriesTrim)) {
                    // ОК
                } else if (/^[a-zA-Z]{2}$/.test(cleanSerNoSpaces)) {
                    const upperLat = cleanSerNoSpaces.toUpperCase();
                    addHard('series', `Серія закордонного паспорта має бути великими літерами без пробілів («${upperLat}»).`, {
                        label: `Виправити → «${upperLat}»`,
                        patch: { series: upperLat },
                    });
                } else {
                    const convertedLat = mapLookalikeChars(cleanSerNoSpaces, CYRILLIC_TO_LATIN_UPPER);
                    if (/^[A-Z]{2}$/.test(convertedLat)) {
                        addHard('series', `Серія закордонного паспорта має бути введена ЛАТИНИЦЕЮ («${convertedLat}»), а не кирилицею.`, {
                            label: `Перевести в латиницю → «${convertedLat}»`,
                            patch: { series: convertedLat },
                        });
                    } else {
                        addHard('series', 'Серія закордонного паспорта має складатися з 2 великих ЛАТИНСЬКИХ літер (напр. FE).');
                    }
                }
            }

            if (!handledGlued) {
                if (!numberTrim) {
                    addHard('number', 'Введіть номер закордонного паспорта (6 цифр).');
                } else if (numberTrim !== cleanNumNoSpaces && /^\d{6}$/.test(cleanNumNoSpaces)) {
                    addHard('number', 'Номер закордонного паспорта містить зайві пробіли.', {
                        label: 'Прибрати пробіли',
                        patch: { number: cleanNumNoSpaces },
                    });
                } else if (!/^\d{6}$/.test(cleanNumNoSpaces)) {
                    addHard('number', `Номер закордонного паспорта має містити рівно 6 цифр (зараз: ${cleanNumNoSpaces.length}).`);
                }
            }

            if (issuedByTrim && INTERNAL_PASSPORT_AUTHORITY_RE.test(issuedByTrim)) {
                addOver('docType', `Увага! Обрано ЗАКОРДОННИЙ паспорт, але орган видачі («${issuedByTrim}») характерний для внутрішнього паспорта-книжечки! Перевірте тип документа або підтвердіть вручну.`);
            }
            const fpAgeAtIssue = (birthDateObj && issuedDateObj) ? getAgeInFullYears(birthDateObj, issuedDateObj) : null;
            if (fpAgeAtIssue !== null && fpAgeAtIssue < 16) {
                const expectedExp = addYearsSafe(issuedDateObj, 4);
                if (!isAudit && !expireDateTrim) {
                    addWarn('expireDate', `Для закордонного паспорта дитини до 16 років рекомендовано заповнити «Дійсний до» — строк дії 4 роки (орієнтовно ${formatDateUk(expectedExp)}).`);
                } else if (expireDateObj && !isDateNear(expireDateObj, expectedExp, 5)) {
                    addWarn('expireDate', `Закордонний паспорт (вік ${fpAgeAtIssue} р. на дату видачі): дітям до 16 років видається на 4 роки (очікувано ~${formatDateUk(expectedExp)}, вказано ${expireDateTrim}) — перевірте дату.`);
                }
            } else if (fpAgeAtIssue !== null && fpAgeAtIssue >= 16) {
                const expectedExp = addYearsSafe(issuedDateObj, 10);
                if (!isAudit && !expireDateTrim) {
                    addWarn('expireDate', `Для закордонного паспорта (від 16 років) рекомендовано заповнити «Дійсний до» — строк дії 10 років (орієнтовно ${formatDateUk(expectedExp)}).`);
                } else if (expireDateObj && !isDateNear(expireDateObj, expectedExp, 5)) {
                    addWarn('expireDate', `Закордонний паспорт (вік ${fpAgeAtIssue} р. на дату видачі): особам від 16 років видається на 10 років (очікувано ~${formatDateUk(expectedExp)}, вказано ${expireDateTrim}) — перевірте дату.`);
                }
            } else if (!isAudit && !expireDateTrim) {
                addWarn('expireDate', 'Для закордонного паспорта рекомендовано заповнити «Дійсний до» (4 роки дітям до 16 р., 10 років від 16 р.).');
            }
        } else if (docKind === 'birth_cert') {
            const normalizeBirthSeries = raw => {
                const compact = String(raw || '').trim().replace(/\s+/g, '');
                const m = compact.match(/^([1-8]|[IVXІХ]{1,4})-?([А-ЯІЇЄҐа-яіїєґA-Za-z]{2})$/);
                if (!m) return null;
                let prefix = m[1].toUpperCase();
                if (Object.prototype.hasOwnProperty.call(ARABIC_TO_ROMAN_PREFIX, prefix)) {
                    prefix = ARABIC_TO_ROMAN_PREFIX[prefix];
                } else {
                    // Уніфікуємо латинські I/X до кириличних І/Х для канонічного вигляду І-БК
                    prefix = prefix.replace(/I/g, 'І').replace(/X/g, 'Х');
                }
                const suffix = mapLookalikeChars(m[2], LATIN_TO_CYRILLIC_UPPER);
                if (!/^[А-ЯІЇЄҐ]{2}$/.test(suffix)) return null;
                return `${prefix}-${suffix}`;
            };

            let handledGlued = false;
            if (!seriesTrim && numberTrim) {
                const mBc = numberTrim.match(/^([1-8IVXІХ]{1,4}\s*-?\s*[А-ЯІЇЄҐа-яіїєґA-Za-z]{2})\s+(\d{6})$/)
                    || numberTrim.match(/^([1-8IVXІХ]{1,4}-[А-ЯІЇЄҐа-яіїєґA-Za-z]{2})(\d{6})$/);
                if (mBc) {
                    const fixedSer = normalizeBirthSeries(mBc[1]);
                    if (fixedSer) {
                        handledGlued = true;
                        addHard('number', 'Схоже, серію та номер свідоцтва про народження вставлено в одне поле.', {
                            label: `Розділити: Серія «${fixedSer}», Номер «${mBc[2]}»`,
                            patch: { series: fixedSer, number: mBc[2] },
                        });
                    }
                }
            }

            if (!seriesTrim && !handledGlued) {
                addOver('series', 'Для українського свідоцтва про народження серія обов’язкова (напр. І-БК). Якщо це іноземне свідоцтво без серії — підтвердіть вручну.');
            } else if (seriesTrim) {
                if (/^[IVXІХ]{1,4}-[А-ЯІЇЄҐ]{2}$/.test(seriesTrim)) {
                    // ОК
                } else {
                    const fixedSer = normalizeBirthSeries(seriesTrim);
                    if (fixedSer && fixedSer !== seriesTrim) {
                        addHard('series', `Некоректний формат серії свідоцтва (використовуйте «${fixedSer}» — римська цифра, дефіс, 2 великі укр. літери).`, {
                            label: `Виправити → «${fixedSer}»`,
                            patch: { series: fixedSer },
                        });
                    } else {
                        addOver('series', 'Нестандартна серія свідоцтва (очікується напр. І-БК). Якщо це іноземне або старе свідоцтво — підтвердіть вручну.');
                    }
                }
            }

            if (!handledGlued) {
                if (!numberTrim) {
                    addHard('number', 'Введіть номер свідоцтва про народження (6 цифр).');
                } else if (numberTrim !== cleanNumNoSpaces && /^\d{6}$/.test(cleanNumNoSpaces)) {
                    addHard('number', 'Номер свідоцтва про народження містить зайві пробіли.', {
                        label: 'Прибрати пробіли',
                        patch: { number: cleanNumNoSpaces },
                    });
                } else if (!/^\d{6}$/.test(cleanNumNoSpaces)) {
                    addOver('number', `Номер українського свідоцтва про народження зазвичай містить 6 цифр (зараз: ${cleanNumNoSpaces.length}). Перевірте цифри або підтвердіть вручну для іноземного свідоцтва.`);
                }
            }

            if (expireDateTrim) {
                addWarn('expireDate', 'Свідоцтво про народження є безстроковим — поле «Дійсний до» зазвичай залишають порожнім.');
            }
        } else if (docKind === 'rnokpp') {
            const hasIdCard = existingDocs.some(ex => {
                if (!ex || classifyDocumentType(ex.docType) !== 'passport_ua') return false;
                const s = normalizeDocKeyPart(ex.series);
                const n = normalizeDocKeyPart(ex.number);
                return s === 'ID' || /^\d{9}$/.test(n);
            });
            if (!isAudit && hasIdCard) {
                addInfo('docType', 'Довідково (п. 20.4 Наказу № 19): якщо РНОКПП уже внесено до ID-паспорта клієнта, додавати окремо документ РНОКПП не потрібно.');
            }

            if (isRefused) {
                addInfo('docType', 'Позначено відмову від РНОКПП за релігійними переконаннями (п. 20.4) — перевірку 10-значного коду вимкнено.');
                if (!numberTrim) {
                    addOver('number', 'Вкажіть серію/номер паспорта з відміткою про відмову (або підтвердіть вручну).');
                } else if (/^\d{10}$/.test(cleanNumNoSpaces)) {
                    addOver('number', 'Позначено відмову від РНОКПП, але введено 10-значний номер! Зніміть відмітку відмови або вкажіть реквізити паспорта.');
                }
            } else {
                const looksLikePassportRefusalInAudit = isAudit && (
                    (/^[А-ЯІЇЄҐA-Z]{2}$/i.test(cleanSerNoSpaces) && /^\d{6}$/.test(cleanNumNoSpaces)) ||
                    (/^(ID|ІД)$/i.test(cleanSerNoSpaces) && /^\d{9}$/.test(cleanNumNoSpaces))
                );

                if (!looksLikePassportRefusalInAudit) {
                    if (seriesTrim) {
                        addHard('series', 'РНОКПП не має серії — очистіть поле «Серія».', {
                            label: 'Очистити «Серію»',
                            patch: { series: '' },
                        });
                    }
                    if (!numberTrim) {
                        addHard('number', 'Введіть 10-значний РНОКПП.');
                    } else {
                        const strippedDigits = numberTrim.replace(/[\s\-]+/g, '');
                        if (numberTrim !== strippedDigits && /^\d{10}$/.test(strippedDigits)) {
                            addHard('number', 'РНОКПП має містити лише 10 цифр без пробілів і дефісів.', {
                                label: 'Очистити до 10 цифр',
                                patch: { number: strippedDigits },
                            });
                        } else if (!/^\d{10}$/.test(cleanNumNoSpaces)) {
                            addHard('number', `РНОКПП має складатися рівно з 10 цифр (зараз введено ${cleanNumNoSpaces.length} із 10).`);
                        } else {
                            const decoded = decodeRnokpp(cleanNumNoSpaces);
                            let rnokppOk = true;
                            if (!decoded.checksumValid) {
                                rnokppOk = false;
                                addOver('number', `Помилка контрольної суми РНОКПП (імовірна одруківка; очікувана остання цифра: ${decoded.expectedCheck}). Перевірте номер за оригіналом.`);
                            }
                            if (birthDateObj && decoded.birthDateStr !== formatDateUk(birthDateObj)) {
                                rnokppOk = false;
                                addOver('number', `Розбіжність дати народження! За РНОКПП: ${decoded.birthDateStr}, а в РКК: ${formatDateUk(birthDateObj)}. Перевірте РНОКПП або дату в РКК.`);
                            }
                            if (clientGender && decoded.gender !== clientGender) {
                                rnokppOk = false;
                                const gRnokpp = decoded.gender === 'male' ? 'Чоловіча' : 'Жіноча';
                                const gRkk = clientGender === 'male' ? 'Чоловіча' : 'Жіноча';
                                addOver('number', `Розбіжність статі! За РНОКПП (9-та цифра): ${gRnokpp}, а в РКК: ${gRkk}. Перевірте номер!`);
                            }
                            if (rnokppOk) {
                                const gLabel = decoded.gender === 'male' ? 'Чоловіча' : 'Жіноча';
                                const rkkSuffix = (birthDateObj || clientGender) ? ' — збігається з РКК' : '';
                                successMsg = `✓ РНОКПП валідний (контрольна сума ОК, ${decoded.birthDateStr}, ${gLabel}${rkkSuffix})`;
                            } else {
                                const rnokppHint = suggestRnokppCorrection(cleanNumNoSpaces, birthDateObj, clientGender);
                                if (rnokppHint && rnokppHint.hintText) {
                                    infos.push({ field: 'number', message: rnokppHint.hintText, tag: 'rnokpp-hint' });
                                }
                            }
                        }
                    }
                    if (issuedDateObj && issuedDateObj.getFullYear() < 1995) {
                        addOver('issuedDate', 'Державний реєстр платників податків діє в Україні з 1995 року — перевірте дату видачі.');
                    }
                    if (expireDateTrim) {
                        addWarn('expireDate', 'РНОКПП не має строку дії (видається один раз і на все життя; змінюватися може лише дата видачі картки при втраті чи зміні прізвища) — поле «Дійсний до» має бути порожнім.');
                    }
                }
            }
        }

        return finish();
    }

    function auditClientDocumentRow(row, clientInfo, allRows, nowDate) {
        if (!row) return { level: null, issues: [] };
        const info = clientInfo || {};
        const rows = Array.isArray(allRows) ? allRows : [];
        let rowIssuedDate = row.issuedDate;
        let rowExpireDate = row.expireDate || '';
        if (!rowExpireDate && /\(\s*дійсн/i.test(String(rowIssuedDate || ''))) {
            const parsedDates = parseDocumentTableDates(rowIssuedDate);
            rowIssuedDate = parsedDates.issuedDate;
            rowExpireDate = parsedDates.expireDate;
        }
        const res = validateClientDocument({
            docType: row.docType,
            series: row.series,
            number: row.number,
            issuedDate: rowIssuedDate,
            issuedBy: row.issuedBy,
            expireDate: rowExpireDate,
            isRefused: false,
            isAudit: true,
            clientBirthDate: info.birthDate || '',
            clientGender: info.gender || null,
            existingDocs: [],
            nowDate,
        });

        const issues = [];
        let hasError = res.hardErrors.length > 0;
        const missingAuditFields = [];
        if (!String(rowIssuedDate || '').trim()) missingAuditFields.push('«Дата видачі»');
        if (String(row.issuedBy || '').trim().length < 2) missingAuditFields.push('«Ким виданий»');
        if (missingAuditFields.length > 0) {
            hasError = true;
            issues.push(`Не заповнено обов’язкові реквізити: ${missingAuditFields.join(' та ')}.`);
        }
        res.hardErrors.forEach(e => issues.push(e.message));
        res.overrideErrors.forEach(e => issues.push(e.message));
        res.warnings.filter(w => w.field === 'expireDate').forEach(w => issues.push(w.message));
        res.infos.filter(i => i.tag === 'rnokpp-hint').forEach(i => issues.push(i.message));

        let superseded = false;
        if (issues.length > 0 && rows.length > 1) {
            const curKey = getDocumentCanonicalKey(row);
            if (curKey) {
                superseded = rows.some(other => {
                    if (!other || other === row) return false;
                    if (getDocumentCanonicalKey(other) !== curKey) return false;
                    return auditClientDocumentRow(other, info, [], nowDate).level === null;
                });
            }
        }
        const finalIssues = superseded ? [] : issues;
        let finalHasError = superseded ? false : hasError;

        const docKind = classifyDocumentType(row.docType);
        if (row.isPrimary && docKind === 'rnokpp') {
            const hasOtherDoc = rows.some(r => r && classifyDocumentType(r.docType) !== 'rnokpp');
            if (hasOtherDoc) {
                finalIssues.push('Основним документом вказано РНОКПП за наявності паспорта/свідоцтва — рекомендовано зробити основним паспорт або свідоцтво.');
            }
        }

        if (finalIssues.length === 0) return { level: null, issues: [], superseded };
        return { level: finalHasError ? 'error' : 'warn', issues: finalIssues, superseded };
    }

    // --- 3.7. Перевірка файлів до завантаження (п. 30.2) ---
    const ALLOWED_EXTENSIONS = new Set(['pdf', 'zip', 'p7s']);
    const WARN_FILE_BYTES = 2 * 1024 * 1024;
    const MAX_FILE_BYTES = 8 * 1024 * 1024;

    function validateFileUpload(fileName, fileSizeBytes) {
        const name = String(fileName || '').trim();
        const size = Number(fileSizeBytes || 0);
        const sizeMb = (size / (1024 * 1024)).toFixed(2);
        const dotIdx = name.lastIndexOf('.');
        const ext = dotIdx >= 0 ? name.slice(dotIdx + 1).toLowerCase() : '';

        if (!ALLOWED_EXTENSIONS.has(ext)) {
            return {
                status: 'error',
                code: 'bad_extension',
                message: `Файл «${name}» має неприпустимий формат (.${ext || 'невідомо'}). Дозволено лише: .pdf, .zip, .p7s (п. 30.2).`,
                ext,
                sizeMb,
                links: [
                    { text: 'Конвертувати JPG/PNG → PDF (iLovePDF)', url: 'https://www.ilovepdf.com/uk/jpg_to_pdf' },
                ],
            };
        }

        if (size > MAX_FILE_BYTES) {
            return {
                status: 'error',
                code: 'too_large',
                message: `Файл «${name}» (${sizeMb} МБ) перевищує максимальний ліміт КІАС — 8 МБ (п. 30.2).`,
                ext,
                sizeMb,
                links: [
                    { text: 'Стиснути PDF (iLovePDF)', url: 'https://www.ilovepdf.com/uk/compress_pdf' },
                    { text: 'Розділити PDF (iLovePDF)', url: 'https://www.ilovepdf.com/uk/split_pdf' },
                ],
            };
        }

        if (size > WARN_FILE_BYTES) {
            return {
                status: 'warning',
                code: 'recommended_size',
                message: `Файл «${name}» (${sizeMb} МБ) більший за рекомендовані 2 МБ (п. 30.2). Бажано стиснути без втрати якості.`,
                ext,
                sizeMb,
                links: [
                    { text: 'Стиснути PDF (iLovePDF)', url: 'https://www.ilovepdf.com/uk/compress_pdf' },
                ],
            };
        }

        return {
            status: 'ok',
            code: 'ok',
            message: '',
            ext,
            sizeMb,
            links: [],
        };
    }

    // --- 3.8. Контроль строку 1 робочий день (п. 32.5) ---
    function parseUkOrIsoDate(dateStr) {
        const s = String(dateStr || '').trim();
        let m = s.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
        if (m) {
            return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
        }
        m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (m) {
            return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
        }
        return null;
    }

    function formatDateUk(d) {
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${dd}.${mm}.${yyyy}`;
    }

    function checkNextBusinessDayDeadline(docDateStr, nowDate) {
        const docDate = docDateStr instanceof Date
            ? new Date(docDateStr.getFullYear(), docDateStr.getMonth(), docDateStr.getDate())
            : parseUkOrIsoDate(docDateStr);

        if (!docDate || isNaN(docDate.getTime())) {
            return { isValid: false, isOverdue: false, deadlineStr: '' };
        }

        const now = nowDate instanceof Date ? nowDate : new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Наступний робочий день після docDate
        const deadline = new Date(docDate.getFullYear(), docDate.getMonth(), docDate.getDate());
        deadline.setDate(deadline.getDate() + 1);
        while (deadline.getDay() === 0 || deadline.getDay() === 6) {
            deadline.setDate(deadline.getDate() + 1);
        }

        return {
            isValid: true,
            isOverdue: today.getTime() > deadline.getTime(),
            deadlineStr: formatDateUk(deadline),
            docDateStr: formatDateUk(docDate),
        };
    }

    // --- 3.9. Валідація контактів перед незмінним збереженням (п. 20.3) ---
    function validateEmailQuick(email) {
        const s = String(email || '').trim();
        if (!s) return { valid: false, reason: 'E-mail не заповнено.' };
        if (/\s/.test(s)) return { valid: false, reason: 'E-mail містить пробіли.' };
        if (CYRILLIC_RE.test(s)) return { valid: false, reason: 'E-mail містить кириличні символи.' };
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)) return { valid: false, reason: 'Некоректний формат e-mail.' };
        return { valid: true, reason: '' };
    }

    function validatePhoneQuick(phone) {
        const digits = String(phone || '').replace(/\D+/g, '');
        if (digits.length < 9) {
            return { valid: false, reason: `Номер телефону містить лише ${digits.length} цифр (очікується щонайменше 9).` };
        }
        return { valid: true, reason: '' };
    }

    // --- 3.10. Аналіз блоку «Джерело, з якого клієнт дізнався про центр» (п. 22) ---
    function analyzeClientSourceState(hasForm, level1Text, level2Text, level2Disabled) {
        if (!hasForm) {
            return { status: 'saved', canSave: false, needsAction: false, message: '' };
        }
        const isPlaceholder = t => {
            const s = normalizeText(t || '');
            return !s || /^вибрати/i.test(s);
        };
        if (isPlaceholder(level1Text)) {
            return {
                status: 'missing_level1',
                canSave: false,
                needsAction: true,
                message: 'Оберіть джерело (рівень 1) та уточнення (рівень 2), потім натисніть «ЗБЕРЕГТИ» (п. 22).',
            };
        }
        if (!level2Disabled && isPlaceholder(level2Text)) {
            return {
                status: 'missing_level2',
                canSave: false,
                needsAction: true,
                message: 'Оберіть уточнення джерела (рівень 2) перед натисканням «ЗБЕРЕГТИ» (п. 22).',
            };
        }
        return {
            status: 'ready_to_save',
            canSave: true,
            needsAction: true,
            message: 'Обидва рівні джерела обрано — натисніть «ЗБЕРЕГТИ» (після збереження змінити не можна, п. 22).',
        };
    }

    // --- 3.11. Парсинг загальних відомостей у режимі перегляду РКК ---
    function parseClientCardGeneralInfo(paragraphs) {
        const lines = Array.isArray(paragraphs) ? paragraphs.map(p => normalizeText(p)).filter(Boolean) : [];
        let lastName = '';
        let firstName = '';
        let patronymic = '';
        let gender = null;
        let birthDate = '';

        for (const line of lines) {
            if (!lastName && !line.includes(':')) {
                const parts = line.split(' ').filter(Boolean);
                lastName = parts[0] || '';
                firstName = parts[1] || '';
                patronymic = parts.slice(2).join(' ') || '';
                continue;
            }
            const bm = line.match(/^дата\s+народження\s*:\s*(\d{2}\.\d{2}\.\d{4})/i);
            if (bm) {
                birthDate = bm[1];
                continue;
            }
            const gm = line.match(/^стать\s*:\s*(.+)$/i);
            if (gm) {
                const gv = gm[1].toLowerCase();
                if (gv.includes('чолов')) gender = 'male';
                else if (gv.includes('жіноч')) gender = 'female';
            }
        }

        return { lastName, firstName, patronymic, gender, birthDate };
    }

    // --- 3.12. Визначення збереженого/незаповненого «Джерела» за сирим HTML /ClientCard/ClientCard ---
    function detectSourceSavedFromClientCardHtml(html) {
        const s = String(html || '');
        const wrapIdx = s.indexOf('js-infoSourceControlsRootWrapper');
        if (wrapIdx < 0) {
            // Не сторінка картки клієнта (наприклад, редирект на авторизацію або помилка) — fail-open
            return 'unknown';
        }
        const chunk = s.slice(wrapIdx, wrapIdx + 3000);
        const partialIdx = chunk.indexOf('aboutCenterSourcePartial');
        if (partialIdx >= 0) {
            const afterPartial = chunk.slice(partialIdx, partialIdx + 1200);
            // Перевіряємо, що всередині блоку є хоча б якийсь реальний текст
            const textOnly = afterPartial
                .replace(/^[^>]*>/, '')
                .replace(/<script[\s\S]*?<\/script>/gi, '')
                .replace(/<[^>]+>/g, ' ')
                .replace(/&nbsp;/gi, ' ')
                .replace(/\s+/g, ' ')
                .trim();
            return textOnly.length > 0 ? 'saved' : 'unset';
        }
        return 'unset';
    }

    // =========================================================================
    // 4. BlockManager (єдиний менеджер блокування кнопок без конфліктів)
    // =========================================================================
    class BlockManager {
        constructor() {
            this._blocks = new Map(); // element -> Map<ruleId, reason>
            this._summary = new Map(); // ruleId -> reason (для відображення в UI)
        }

        setBlock(el, ruleId, reason) {
            if (!el) return;
            let ruleMap = this._blocks.get(el);
            if (!ruleMap) {
                ruleMap = new Map();
                this._blocks.set(el, ruleMap);
            }
            ruleMap.set(ruleId, reason || 'Перевірте дані форми');
            this._summary.set(ruleId, reason || 'Перевірте дані форми');
            this._syncElement(el);
        }

        clearBlock(el, ruleId) {
            if (!el) return;
            const ruleMap = this._blocks.get(el);
            if (!ruleMap) return;
            ruleMap.delete(ruleId);
            if (ruleMap.size === 0) {
                this._blocks.delete(el);
            }
            this._syncElement(el);
            this._rebuildRuleSummary(ruleId);
        }

        clearRuleEverywhere(ruleId) {
            for (const [el, ruleMap] of Array.from(this._blocks.entries())) {
                if (ruleMap.has(ruleId)) {
                    ruleMap.delete(ruleId);
                    if (ruleMap.size === 0) {
                        this._blocks.delete(el);
                    }
                    this._syncElement(el);
                }
            }
            this._summary.delete(ruleId);
        }

        pruneDisconnected() {
            const affectedRules = new Set();
            for (const [el, ruleMap] of Array.from(this._blocks.entries())) {
                if (!el || el.isConnected === false) {
                    for (const rId of ruleMap.keys()) {
                        affectedRules.add(rId);
                    }
                    this._blocks.delete(el);
                }
            }
            for (const rId of affectedRules) {
                this._rebuildRuleSummary(rId);
            }
        }

        getReasons(el) {
            const ruleMap = this._blocks.get(el);
            if (!ruleMap) return [];
            return Array.from(ruleMap.values());
        }

        isBlocked(el) {
            const ruleMap = this._blocks.get(el);
            return Boolean(ruleMap && ruleMap.size > 0);
        }

        getActiveBlockerCount() {
            return this._summary.size;
        }

        getActiveSummaryList() {
            return Array.from(this._summary.entries()).map(([ruleId, reason]) => ({ ruleId, reason }));
        }

        _rebuildRuleSummary(ruleId) {
            for (const ruleMap of this._blocks.values()) {
                if (ruleMap.has(ruleId)) return;
            }
            this._summary.delete(ruleId);
        }

        _syncElement(el) {
            const reasons = this.getReasons(el);
            if (el.classList && typeof el.classList.toggle === 'function') {
                el.classList.toggle('kias-helper-btn-blocked', reasons.length > 0);
            }
            if (reasons.length > 0) {
                el.title = reasons.map(r => `• ${r}`).join('\n');
            } else if (el.title && el.title.startsWith('• ')) {
                el.title = '';
            }
        }
    }

    // Чиста перевірка, чи потрібно глушити Enter (критичний фікс бага з v7.0)
    function shouldBlockEnterEvent(target, hasBlockedBtnInSameForm) {
        if (!target) return false;
        const tag = String(target.tagName || '').toUpperCase();

        // Не глушити Enter у textarea
        if (tag === 'TEXTAREA') return false;

        // Якщо фокус прямо на заблокованій кнопці — блокувати
        if (typeof target.closest === 'function' && target.closest('.kias-helper-btn-blocked')) {
            return true;
        }

        // Не глушити Enter всередині випадаючих списків / комбобоксів
        if (typeof target.closest === 'function') {
            const inDropdown = target.closest(
                '.Select, .Select-control, .Select-input, .Select-menu-outer, ' +
                '[role="combobox"], [role="listbox"], [role="option"], ' +
                '[class*="select"], [class*="Select"], [class*="dropdown"], [class*="Dropdown"]'
            );
            if (inDropdown) return false;
        }

        // Не глушити Enter на іншій незаблокованій кнопці («ДОДАТИ», «ЗБЕРЕГТИ» підблоку тощо)
        if (tag === 'BUTTON' || tag === 'A') return false;
        if (tag === 'INPUT' && ['button', 'submit', 'reset'].includes(String(target.type || '').toLowerCase())) {
            return false;
        }

        // Блокувати Enter тільки якщо ми всередині форми, де є заблокована submit-кнопка
        return Boolean(hasBlockedBtnInSameForm);
    }

    const blockManager = new BlockManager();
    const pageNotices = new Map(); // id -> { level: 'warn'|'info', text }

    function setNotice(id, level, text) {
        if (!text) pageNotices.delete(id);
        else pageNotices.set(id, { level, text });
    }

    // =========================================================================
    // 5. DOM-утиліти та взаємодія з React / React-Select v1 / ASP.NET MVC КІАС
    // =========================================================================
    const HELPER_NODE_SELECTOR = [
        '[data-kias-badge]',
        '[data-kias-override]',
        '.kias-helper-override-label',
        '.kias-helper-doc-form-status',
        '[data-kias-pov]',
        '#kias-helper-panel',
        '#kias-helper-toggle',
        '#kias-helper-toasts',
        '#kias-helper-hc-box',
        '#kias-helper-styles',
    ].join(', ');

    const HELPER_OWN_IDS = new Set([
        'kias-helper-panel',
        'kias-helper-toggle',
        'kias-helper-toasts',
        'kias-helper-hc-box',
        'kias-helper-styles',
        'kias-helper-hc-copy-btn',
    ]);

    function isOwnHelperElementDirect(el) {
        if (!el || typeof el !== 'object') return false;
        if (el.id && HELPER_OWN_IDS.has(el.id)) return true;
        if (typeof el.hasAttribute === 'function') {
            if (el.hasAttribute('data-kias-badge') || el.hasAttribute('data-kias-override') || el.hasAttribute('data-kias-pov')) {
                return true;
            }
        }
        if (el.classList && typeof el.classList.contains === 'function') {
            if (el.classList.contains('kias-helper-override-label') ||
                el.classList.contains('kias-helper-doc-form-status') ||
                el.classList.contains('kias-helper-error-badge') ||
                el.classList.contains('kias-helper-warn-badge') ||
                el.classList.contains('kias-helper-info-badge') ||
                el.classList.contains('kias-helper-success-badge')) {
                return true;
            }
        }
        return false;
    }

    function isOwnHelperNode(node) {
        if (!node) return false;
        let el = node;
        if (node.nodeType === 3) {
            el = node.parentElement || node.parentNode;
        }
        if (!el) return false;
        if (isOwnHelperElementDirect(el)) return true;
        if (typeof el.closest === 'function') {
            try {
                if (el.closest(HELPER_NODE_SELECTOR)) return true;
            } catch (_) { /* ignore */ }
        }
        return false;
    }

    function readCleanTextFallback(node) {
        if (!node) return '';
        if (node.nodeType === 3) return node.nodeValue || node.textContent || '';
        if (isOwnHelperElementDirect(node)) return '';
        if (node.childNodes && node.childNodes.length > 0) {
            let out = '';
            for (const ch of node.childNodes) {
                out += readCleanTextFallback(ch);
            }
            return out;
        }
        return node.textContent || '';
    }

    function getCleanText(el) {
        if (!el) return '';
        const hasHelperChild = typeof el.querySelector === 'function' && Boolean(el.querySelector(HELPER_NODE_SELECTOR));
        if (!hasHelperChild) {
            return el.textContent || '';
        }
        if (typeof el.cloneNode === 'function') {
            const clone = el.cloneNode(true);
            if (clone && typeof clone.querySelectorAll === 'function') {
                const own = clone.querySelectorAll(HELPER_NODE_SELECTOR);
                for (const n of own) {
                    if (n && typeof n.remove === 'function') n.remove();
                    else if (n && n.parentNode && typeof n.parentNode.removeChild === 'function') {
                        n.parentNode.removeChild(n);
                    }
                }
            }
            return clone.textContent || '';
        }
        return readCleanTextFallback(el);
    }

    const PageDetect = {
        hasKnownPageClass: () => Boolean(DOC && DOC.body && /\bpage_public_/.test(DOC.body.className || '')),
        isCaseGeneralPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_CaseCard_ClientCaseGeneral')),
        isCaseProcessPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_CaseCard_ClientCaseProcess')),
        isCaseFulfilmentPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_CaseCard_ClientCaseFulfilment')),
        isAnyCaseCardPage: () => PageDetect.isCaseGeneralPage() || PageDetect.isCaseProcessPage() || PageDetect.isCaseFulfilmentPage(),
        isClientCardPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_ClientCard_ClientCard')),
        isClientCasesPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_Case_ClientCases')),
        isRegisterCheckPage: () => Boolean(DOC && DOC.body && DOC.body.classList.contains('page_public_ClientRegister_RegisterCheck')),
        isRegisterFullPage: () => Boolean(
            DOC && (
                (DOC.body && DOC.body.classList.contains('page_public_ClientRegister_Register')) ||
                DOC.getElementById('registerClientForm')
            )
        ),
    };

    function findField(root, selectors, labelFallback) {
        if (!root) return null;
        if (Array.isArray(selectors)) {
            for (const sel of selectors) {
                const el = root.querySelector(sel);
                if (el && !el.closest('#kias-helper-panel')) return el;
            }
        }
        return labelFallback ? findInputByLabel(root, labelFallback) : null;
    }

    function readReactSelectValue(wrapper) {
        if (!wrapper) return '';
        const valEl = wrapper.querySelector('.Select-value-label, .Select-value, [class*="singleValue"]');
        if (valEl) return normalizeText(valEl.textContent || '');
        return '';
    }

    function setNativeInputValue(el, value) {
        if (!el) return;
        const prevValue = el.value;
        const proto = el.tagName === 'TEXTAREA'
            ? ((PAGE_WIN && PAGE_WIN.HTMLTextAreaElement) || HTMLTextAreaElement).prototype
            : ((PAGE_WIN && PAGE_WIN.HTMLInputElement) || HTMLInputElement).prototype;
        const desc = Object.getOwnPropertyDescriptor(proto, 'value');
        if (desc && typeof desc.set === 'function') {
            desc.set.call(el, value);
        } else {
            el.value = value;
        }
        // Критичний фікс для React 15/16 _valueTracker (інакше React ігнорує програмну зміну значення!)
        if (el._valueTracker && typeof el._valueTracker.setValue === 'function') {
            el._valueTracker.setValue(prevValue);
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        el.dispatchEvent(new Event('blur', { bubbles: true }));
    }

    function getElText(el) {
        return normalizeText((el && (el.textContent || el.value)) || '');
    }

    function findButtonsByText(root, patterns) {
        if (!root) return [];
        const upperPatterns = patterns.map(p => p.toUpperCase());
        const candidates = root.querySelectorAll('button, input[type="submit"], input[type="button"], a.Kias_ButtonPrimary');
        return Array.from(candidates).filter(el => {
            if (el.closest('#kias-helper-panel') || el.closest('#kias-helper-toggle')) return false;
            const txt = getElText(el).toUpperCase();
            return upperPatterns.some(p => txt.includes(p));
        });
    }

    function findInputByLabel(root, targetText) {
        if (!root) return null;
        const target = normalizeLabel(targetText);
        const candidates = root.querySelectorAll('label, span, div');

        for (const el of candidates) {
            if (el.children.length > 2) continue;
            if (el.closest && el.closest('#kias-helper-panel')) continue;
            const txt = normalizeLabel(el.textContent);
            if (txt !== target) continue;

            if (el.tagName === 'LABEL' && el.htmlFor) {
                const byId = DOC && DOC.getElementById(el.htmlFor);
                if (byId) return byId;
            }

            let container = el.parentElement;
            for (let i = 0; i < 4 && container && container !== root; i++) {
                const inputs = container.querySelectorAll('input[type="text"], input:not([type]):not([type="hidden"])');
                if (inputs.length === 1) return inputs[0];
                if (inputs.length > 1) break;
                container = container.parentElement;
            }
        }
        return null;
    }

    function findTextareaByLabel(root, targetSubstrings) {
        if (!root) return null;
        const subs = targetSubstrings.map(s => normalizeLabel(s));
        const candidates = root.querySelectorAll('label, span, div');
        for (const el of candidates) {
            if (el.children.length > 2) continue;
            const txt = normalizeLabel(el.textContent);
            if (!subs.some(s => txt === s || (txt.length < 60 && txt.includes(s)))) continue;
            let container = el.parentElement;
            for (let i = 0; i < 4 && container && container !== root; i++) {
                const tas = container.querySelectorAll('textarea');
                if (tas.length === 1) return tas[0];
                if (tas.length > 1) break;
                container = container.parentElement;
            }
        }
        return null;
    }

    function findSectionByHeading(root, headingSubstrings) {
        if (!root) return null;
        const subs = headingSubstrings.map(s => normalizeLabel(s));
        const candidates = root.querySelectorAll('h1, h2, h3, h4, h5, div, span, legend');
        for (const el of candidates) {
            if (el.children.length > 2) continue;
            const txt = normalizeLabel(el.textContent);
            if (!txt || txt.length > 100) continue;
            if (!subs.some(s => txt.includes(s))) continue;
            let container = el.parentElement;
            for (let i = 0; i < 5 && container && container !== DOC.body; i++) {
                const h = container.textContent ? container.textContent.length : 0;
                if (container.querySelector('input, select, textarea, button, table') && h < 12000) {
                    return container;
                }
                container = container.parentElement;
            }
        }
        return null;
    }

    function upsertBadge(container, badgeId, level, text, actionBtn) {
        if (!container) return null;
        let el = container.querySelector(`[data-kias-badge="${badgeId}"]`);
        if (!text) {
            if (el) el.remove();
            return null;
        }
        const sig = `${level || 'info'}|${text}|${actionBtn && actionBtn.label ? actionBtn.label : ''}`;
        if (!el) {
            el = DOC.createElement('div');
            el.setAttribute('data-kias-badge', badgeId);
            container.appendChild(el);
        }

        // Завжди оновлюємо обробник, але НЕ перестворюємо DOM-кнопку, якщо текст/рівень не змінився
        // (це виправляє баг, коли setInterval переривав клік по кнопці «Виправити»!)
        el._kiasAction = (actionBtn && typeof actionBtn.onClick === 'function') ? actionBtn.onClick : null;
        if (el.dataset && el.dataset.kiasSig === sig) {
            return el;
        }
        if (el.dataset) el.dataset.kiasSig = sig;

        const cls = level === 'error'
            ? 'kias-helper-error-badge'
            : level === 'warn'
                ? 'kias-helper-warn-badge'
                : level === 'success'
                    ? 'kias-helper-success-badge'
                    : 'kias-helper-info-badge';
        el.className = cls;
        el.textContent = '';

        const span = DOC.createElement('span');
        span.textContent = text;
        el.appendChild(span);

        if (actionBtn && actionBtn.label && typeof actionBtn.onClick === 'function') {
            const btn = DOC.createElement('button');
            btn.type = 'button';
            btn.className = 'kias-helper-inline-btn';
            btn.textContent = actionBtn.label;
            btn.addEventListener('mousedown', ev => {
                ev.stopPropagation();
            });
            btn.addEventListener('click', ev => {
                ev.preventDefault();
                ev.stopPropagation();
                if (typeof el._kiasAction === 'function') el._kiasAction(ev);
            });
            el.appendChild(btn);
        }
        return el;
    }

    function showToast(message, type, links) {
        if (!DOC || !DOC.body) return;
        let wrap = DOC.getElementById('kias-helper-toasts');
        if (!wrap) {
            wrap = DOC.createElement('div');
            wrap.id = 'kias-helper-toasts';
            DOC.body.appendChild(wrap);
        }
        const toast = DOC.createElement('div');
        toast.className = `kias-helper-toast kias-helper-toast-${type || 'info'}`;

        const msgDiv = DOC.createElement('div');
        msgDiv.textContent = message;
        toast.appendChild(msgDiv);

        if (Array.isArray(links) && links.length > 0) {
            const linksRow = DOC.createElement('div');
            linksRow.className = 'kias-helper-toast-links';
            for (const l of links) {
                const a = DOC.createElement('a');
                a.href = l.url;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.textContent = l.text;
                linksRow.appendChild(a);
            }
            toast.appendChild(linksRow);
        }

        const close = DOC.createElement('button');
        close.type = 'button';
        close.className = 'kias-helper-toast-close';
        close.textContent = '×';
        close.addEventListener('click', () => toast.remove());
        toast.appendChild(close);

        wrap.appendChild(toast);
        setTimeout(() => {
            if (toast.parentElement) toast.remove();
        }, type === 'error' ? 9000 : 5000);
    }

    // =========================================================================
    // 6. CSS-стилі
    // =========================================================================
    function injectStyles() {
        if (!DOC || DOC.getElementById('kias-helper-styles')) return;
        const style = DOC.createElement('style');
        style.id = 'kias-helper-styles';
        style.textContent = `
            .kias-helper-btn-blocked {
                opacity: 0.45 !important;
                cursor: not-allowed !important;
                border: 2px solid #dc3545 !important;
                background-color: #f8d7da !important;
                color: #842029 !important;
                pointer-events: none !important;
            }
            .kias-helper-field-error {
                border: 2px solid #dc3545 !important;
                background-color: #fff5f5 !important;
                border-radius: 4px !important;
                box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.2) !important;
            }
            .kias-helper-field-warn {
                border: 2px solid #f0ad4e !important;
                background-color: #fffdf2 !important;
                border-radius: 4px !important;
            }
            .kias-helper-section-error {
                border: 2px solid #dc3545 !important;
                border-radius: 6px !important;
                box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.12) !important;
            }
            .kias-helper-error-badge,
            .kias-helper-warn-badge,
            .kias-helper-info-badge,
            .kias-helper-success-badge {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px;
                margin-top: 5px;
                padding: 5px 8px;
                border-radius: 4px;
                font-size: 12px;
                line-height: 1.35;
                font-weight: 500;
            }
            .kias-helper-error-badge {
                color: #842029;
                background: #f8d7da;
                border: 1px solid #f5c2c7;
            }
            .kias-helper-warn-badge {
                color: #664d03;
                background: #fff3cd;
                border: 1px solid #ffecb5;
            }
            .kias-helper-info-badge {
                color: #055160;
                background: #cff4fc;
                border: 1px solid #b6effb;
            }
            .kias-helper-success-badge {
                color: #0f5132;
                background: #d1e7dd;
                border: 1px solid #badbcc;
            }
            .kias-helper-doc-row-warn {
                background-color: #fffdf2 !important;
            }
            .kias-helper-doc-row-warn td:first-child {
                border-left: 4px solid #f0ad4e !important;
            }
            .kias-helper-doc-row-error {
                background-color: #fff5f5 !important;
            }
            .kias-helper-doc-row-error td:first-child {
                border-left: 4px solid #dc3545 !important;
            }
            .kias-helper-inline-btn {
                padding: 2px 8px;
                font-size: 11px;
                font-weight: 600;
                border-radius: 4px;
                border: 1px solid #0d6efd;
                background: #ffffff;
                color: #0d6efd;
                cursor: pointer;
            }
            .kias-helper-inline-btn:hover {
                background: #0d6efd;
                color: #ffffff;
            }
            .kias-helper-override-label {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                margin-top: 4px;
                font-size: 11px;
                font-weight: 500;
                color: #495057;
                cursor: pointer;
            }
            /* HelpCrunch panel inside KIAS */
            #kias-helper-hc-box {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 6px;
                margin: 8px 0 12px 0;
                padding: 8px 10px;
                background: #eef6ff;
                border: 1px solid #b6d4fe;
                border-radius: 6px;
                font-size: 12px;
                color: #084298;
            }
            #kias-helper-hc-box input {
                padding: 3px 6px;
                border: 1px solid #86b7fe;
                border-radius: 4px;
                font-size: 12px;
                width: 145px;
            }
            .kias-hc-btn {
                padding: 3px 8px;
                font-size: 11px;
                font-weight: 600;
                border: 1px solid #0b5ed7;
                background: #0d6efd;
                color: #fff;
                border-radius: 4px;
                cursor: pointer;
            }
            .kias-hc-btn.secondary {
                background: #fff;
                color: #0d6efd;
            }
            .kias-hc-btn:hover { opacity: 0.9; }
            /* Toasts */
            #kias-helper-toasts {
                position: fixed;
                top: 16px;
                right: 16px;
                z-index: 999999;
                display: flex;
                flex-direction: column;
                gap: 8px;
                max-width: 380px;
            }
            .kias-helper-toast {
                position: relative;
                padding: 10px 28px 10px 12px;
                border-radius: 6px;
                font-size: 12px;
                line-height: 1.4;
                box-shadow: 0 4px 12px rgba(0,0,0,0.18);
                border-left: 4px solid #0d6efd;
                background: #fff;
                color: #212529;
            }
            .kias-helper-toast-error { border-left-color: #dc3545; background: #fff5f5; color: #842029; }
            .kias-helper-toast-warning { border-left-color: #f0ad4e; background: #fffdf0; color: #664d03; }
            .kias-helper-toast-success { border-left-color: #198754; background: #f0fff4; color: #0f5132; }
            .kias-helper-toast-links {
                margin-top: 6px;
                display: flex;
                flex-direction: column;
                gap: 2px;
            }
            .kias-helper-toast-links a {
                color: #0d6efd;
                text-decoration: underline;
                font-weight: 600;
            }
            .kias-helper-toast-close {
                position: absolute;
                top: 4px;
                right: 6px;
                border: none;
                background: transparent;
                font-size: 16px;
                cursor: pointer;
                color: inherit;
                opacity: 0.7;
            }
            /* Floating toggle & settings panel */
            #kias-helper-toggle {
                position: fixed;
                bottom: 16px;
                right: 16px;
                z-index: 999998;
                padding: 6px 12px;
                border-radius: 999px;
                border: none;
                font-size: 12px;
                font-weight: 700;
                cursor: pointer;
                box-shadow: 0 3px 10px rgba(0,0,0,0.22);
                color: #fff;
                background: #198754;
                font-family: system-ui, -apple-system, sans-serif;
            }
            #kias-helper-toggle.has-errors {
                background: #dc3545;
            }
            #kias-helper-panel {
                position: fixed;
                bottom: 54px;
                right: 16px;
                z-index: 999998;
                width: 340px;
                max-height: 75vh;
                overflow-y: auto;
                background: #fff;
                border: 1px solid #ced4da;
                border-radius: 8px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.22);
                padding: 12px;
                font-size: 12px;
                color: #212529;
                font-family: system-ui, -apple-system, sans-serif;
                display: none;
            }
            #kias-helper-panel.open { display: block; }
            #kias-helper-panel h4 {
                margin: 0 0 8px 0;
                font-size: 13px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            #kias-helper-panel .kias-profile-row {
                display: flex;
                flex-wrap: wrap;
                gap: 4px;
                margin-bottom: 10px;
            }
            #kias-helper-panel .kias-profile-btn {
                padding: 3px 7px;
                font-size: 11px;
                border-radius: 4px;
                border: 1px solid #adb5bd;
                background: #f8f9fa;
                color: #212529;
                cursor: pointer;
            }
            #kias-helper-panel .kias-profile-btn.active {
                background: #0d6efd;
                border-color: #0d6efd;
                color: #fff;
                font-weight: 600;
            }
            #kias-helper-panel .kias-mod-list {
                display: flex;
                flex-direction: column;
                gap: 5px;
                margin-bottom: 10px;
            }
            #kias-helper-panel label.kias-mod-item {
                display: flex;
                align-items: flex-start;
                gap: 6px;
                cursor: pointer;
                font-weight: 400;
            }
            #kias-helper-panel .kias-ref {
                color: #6c757d;
                font-size: 11px;
                margin-left: auto;
                white-space: nowrap;
            }
            #kias-helper-panel .kias-status-box {
                border-top: 1px solid #dee2e6;
                padding-top: 8px;
                margin-top: 8px;
            }
            #kias-helper-hc-copy-btn {
                position: fixed;
                bottom: 18px;
                right: 18px;
                z-index: 999999;
                padding: 8px 14px;
                border-radius: 999px;
                border: none;
                background: #0d6efd;
                color: #fff;
                font-size: 12px;
                font-weight: 700;
                box-shadow: 0 3px 12px rgba(0,0,0,0.25);
                cursor: pointer;
                font-family: system-ui, -apple-system, sans-serif;
            }
            #kias-helper-hc-copy-btn:hover { background: #0b5ed7; }
        `;
        (DOC.head || DOC.documentElement).appendChild(style);
    }

    // =========================================================================
    // 7. Модулі для КІАС
    // =========================================================================

    // --- 7.1. Модуль: Обов'язкова характеристика клієнта та заборона дублів (п. 27.4) ---
    function runCharacteristicModule() {
        const RULE_ID = 'characteristic';
        const ADD_RULE_ID = 'characteristicAdd';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(ADD_RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseGeneralPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(ADD_RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const table = DOC.querySelector('.clientSocialTagsPartialTable');
        if (!table) {
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(ADD_RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const contentContainer = DOC.querySelector('[data-partialid="caseSocialTagsPartial"] [data-partialslot="content"]')
            || table.querySelector('[data-partialslot="content"]');
        const tbodyRows = contentContainer ? Array.from(contentContainer.querySelectorAll('tbody tr')) : [];
        const rowEls = tbodyRows.length > 0
            ? tbodyRows
            : (contentContainer ? Array.from(contentContainer.querySelectorAll('tr, .table-row, [data-row]')) : []);
        const rowTexts = rowEls.map(r => r.textContent || '');
        const rawText = contentContainer ? (contentContainer.textContent || '') : '';

        // Проактивно зчитуємо поточний вибір у випадаючому списку форми додавання
        const tagForm = DOC.querySelector('form[name="caseSocialTagForm"], .js-caseSocialTagFormRoot');
        const selectWrap = tagForm ? tagForm.querySelector('.Kias_SelectWrapper, .Select') : null;
        const selectCtrl = selectWrap ? (selectWrap.querySelector('.Select-control') || selectWrap) : null;
        const pendingSelection = selectWrap ? readReactSelectValue(selectWrap) : '';
        const controlsRoot = tagForm ? (tagForm.querySelector('.caseSocialTagFormControls') || tagForm) : null;
        const addBtn = controlsRoot
            ? (findButtonsByText(controlsRoot, ['ДОДАТИ', 'ЗБЕРЕГТИ']).find(b => !/ВІДМІН|СКАСУВ/i.test(getElText(b)))
                || Array.from(controlsRoot.querySelectorAll('button[type="submit"], input[type="submit"]'))
                    .find(b => !/ВІДМІН|СКАСУВ/i.test(getElText(b)))
                || null)
            : null;

        const analysis = analyzeCharacteristicContent(rawText, rowTexts, pendingSelection);
        const btnSet = new Set([
            ...findButtonsByText(DOC.querySelector('.js-caseGeneralRoot') || DOC, ['ЗАРЕЄСТРУВАТИ ЗВЕРНЕННЯ']),
            ...findButtonsByText(DOC.querySelector('.confirmPerson-send') || DOC, ['НАДІСЛАТИ КОД']),
        ]);
        const buttons = Array.from(btnSet);

        // A. Проактивна заборона натиснути «Додати» для дубля або суперечливої категорії
        if (tagForm && addBtn) {
            if (analysis.isPendingDuplicate) {
                const addMsg = `Характеристика «${cleanCharacteristicLabel(pendingSelection)}» вже додана! Не можна обирати дві однакові характеристики (п. 27.4).`;
                blockManager.setBlock(addBtn, ADD_RULE_ID, addMsg);
                if (selectCtrl) selectCtrl.classList.add('kias-helper-field-error');
                upsertBadge(tagForm, 'char-add-err', 'error', addMsg);
            } else if (analysis.isPendingConflict) {
                const addMsg = 'Не можна поєднувати «не належить / не бажав надати інформацію» з іншою категорією (п. 27.4).';
                blockManager.setBlock(addBtn, ADD_RULE_ID, addMsg);
                if (selectCtrl) selectCtrl.classList.add('kias-helper-field-error');
                upsertBadge(tagForm, 'char-add-err', 'error', addMsg);
            } else {
                blockManager.clearRuleEverywhere(ADD_RULE_ID);
                if (selectCtrl) selectCtrl.classList.remove('kias-helper-field-error');
                upsertBadge(tagForm, 'char-add-err', null, '');
            }
        } else {
            blockManager.clearRuleEverywhere(ADD_RULE_ID);
        }

        // B. Перевірка збережених рядків у таблиці
        if (!analysis.hasData) {
            const msg = 'Пункт 3 «Додаткова характеристика клієнта» не збережено. Оберіть значення та натисніть «ДОДАТИ» (п. 27.4).';
            buttons.forEach(btn => blockManager.setBlock(btn, RULE_ID, msg));
            table.classList.add('kias-helper-section-error');
            upsertBadge(table, 'char-err', 'error', msg);
            setNotice(RULE_ID, 'warn', msg);
        } else if (analysis.hasDuplicate) {
            const msg = `Дублікат характеристики клієнта: «${analysis.duplicates.join(', ')}» додано двічі! Видаліть зайвий рядок (п. 27.4).`;
            buttons.forEach(btn => blockManager.setBlock(btn, RULE_ID, msg));
            table.classList.add('kias-helper-section-error');
            upsertBadge(table, 'char-err', 'error', msg);
            setNotice(RULE_ID, 'warn', msg);
        } else if (analysis.hasConflict) {
            const msg = 'Суперечливі характеристики: одночасно додано реальну категорію та «не належить / не бажав надати інформацію» (п. 27.4).';
            buttons.forEach(btn => blockManager.setBlock(btn, RULE_ID, msg));
            table.classList.add('kias-helper-section-error');
            upsertBadge(table, 'char-err', 'error', msg);
            setNotice(RULE_ID, 'warn', msg);
        } else if (analysis.hasDoubleNegation) {
            const msg = 'Увага: у пункті 3 додано більше однієї опції-відмови («не належить» / «не бажав»). Перевірте коректність (п. 27.4).';
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            table.classList.remove('kias-helper-section-error');
            upsertBadge(table, 'char-err', 'warn', msg);
            setNotice(RULE_ID, 'warn', msg);
        } else {
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            table.classList.remove('kias-helper-section-error');
            upsertBadge(table, 'char-err', null, '');
            setNotice(RULE_ID, null, '');
        }
    }

    // --- 7.2. Модуль: Перевірка відповідності статі (п. 19.5, 20.1, 21) ---
    let genderOverrideSignature = '';

    function getGenderFieldInfo(root) {
        // Пріоритет: точний React-Select v1 поля "Стать" у реальному КІАС (GetSexesSelectList)
        const sexWrapper = root && root.querySelector
            ? root.querySelector('.Kias_SelectWrapper[data-kiasselecturl*="GetSexesSelectList"]')
            : null;
        if (sexWrapper) {
            const selectEl = sexWrapper.querySelector('.Select:not(.-readMode)') || sexWrapper;
            const wrapCtrl = selectEl.querySelector('.Select-control') || selectEl;
            const container = sexWrapper.closest('.commonFieldLabel') || sexWrapper.parentElement || sexWrapper;
            const valueText = readReactSelectValue(sexWrapper).toLowerCase();
            if (valueText.includes('чоловіч')) return { container, control: wrapCtrl, value: 'male', isNativeSelect: false };
            if (valueText.includes('жіноч')) return { container, control: wrapCtrl, value: 'female', isNativeSelect: false };
            return { container, control: wrapCtrl, value: 'empty', isNativeSelect: false };
        }

        const candidates = root.querySelectorAll('label, span, div');
        for (const el of candidates) {
            if (el.children.length > 2) continue;
            if (normalizeLabel(el.textContent) !== 'стать') continue;

            let container = el.parentElement;
            for (let i = 0; i < 3 && container && container !== root; i++) {
                const select = container.querySelector('select');
                if (select) {
                    const selectedText = select.selectedIndex >= 0
                        ? String(select.options[select.selectedIndex].text || '').toLowerCase()
                        : '';
                    if (selectedText.includes('чолов')) return { container, control: select, value: 'male', isNativeSelect: true };
                    if (selectedText.includes('жіноч')) return { container, control: select, value: 'female', isNativeSelect: true };
                    return { container, control: select, value: 'empty', isNativeSelect: true };
                }

                // Реальний КІАС: React-Select v1 всередині div.Kias_SelectWrapper (ігноруємо -readMode)
                const selectWrapper = container.querySelector('.Kias_SelectWrapper .Select:not(.-readMode), .Select:not(.-readMode)');
                if (selectWrapper) {
                    const wrapCtrl = selectWrapper.querySelector('.Select-control') || selectWrapper;
                    const valueText = readReactSelectValue(selectWrapper).toLowerCase();
                    const placeholderEl = selectWrapper.querySelector('.Select-placeholder');
                    const hasMale = valueText.includes('чоловіч');
                    const hasFemale = valueText.includes('жіноч');
                    if (hasMale && !hasFemale) return { container, control: wrapCtrl, value: 'male', isNativeSelect: false };
                    if (hasFemale && !hasMale) return { container, control: wrapCtrl, value: 'female', isNativeSelect: false };
                    if (placeholderEl || !valueText || valueText.includes('виберіть стать') || valueText.includes('вибрати')) {
                        return { container, control: wrapCtrl, value: 'empty', isNativeSelect: false };
                    }
                }

                const control = container.querySelector(
                    '.Select-value-label, .Select-control, [class*="singleValue"], [class*="control"], [role="combobox"]'
                ) || container;
                const valueText = String(control.textContent || '').toLowerCase();
                const hasMale = valueText.includes('чоловіч');
                const hasFemale = valueText.includes('жіноч');

                const wrapCtrl = control.closest('[class*="control"]') || control;
                if (hasMale && !hasFemale) return { container, control: wrapCtrl, value: 'male', isNativeSelect: false };
                if (hasFemale && !hasMale) return { container, control: wrapCtrl, value: 'female', isNativeSelect: false };
                if (valueText.includes('виберіть стать') || valueText.includes('вибрати')) {
                    return { container, control: wrapCtrl, value: 'empty', isNativeSelect: false };
                }
                container = container.parentElement;
            }
        }
        return { container: null, control: null, value: null, isNativeSelect: false };
    }

    const genderCache = new Map(); // ключ "pat|first|last" -> 'male'|'female'|null
    const genderPending = new Set();
    const MAX_GENDER_CACHE = 200;

    function getCachedHybridGender(patVal, firstVal, lastVal) {
        const key = `${patVal}|${firstVal}|${lastVal}`;
        if (genderCache.has(key)) {
            return genderCache.get(key);
        }
        // Тимчасово повертаємо синхронну евристику, а shevchenko обчислюємо асинхронно й кешуємо
        if (!genderPending.has(key)) {
            genderPending.add(key);
            detectGenderHybrid(patVal, firstVal, lastVal)
                .then(res => {
                    if (genderCache.size >= MAX_GENDER_CACHE) {
                        const oldestKey = genderCache.keys().next().value;
                        genderCache.delete(oldestKey);
                    }
                    genderCache.set(key, res);
                })
                .catch(() => {})
                .finally(() => {
                    genderPending.delete(key);
                    scheduleUpdate();
                });
        }
        return detectGender(patVal, firstVal, lastVal);
    }

    function runGenderModule() {
        const RULE_ID = 'gender';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isRegisterFullPage() && !PageDetect.isClientCardPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const isCreatePage = PageDetect.isRegisterFullPage();
        const editRoot = DOC.getElementById('editClientFormRoot');
        const isEditCard = Boolean(editRoot && editRoot.querySelector('input, .Select'));

        // Режим перегляду РКК: попереджаємо про невідповідність вже збереженої статі ПІБ
        if (!isCreatePage && !isEditCard && PageDetect.isClientCardPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            const infoBox = DOC.querySelector('.clientCardClientGeneralInfo');
            if (infoBox) {
                const pEls = Array.from(infoBox.querySelectorAll('p'));
                const parsed = parseClientCardGeneralInfo(pEls.map(p => p.textContent || ''));
                const detectedView = getCachedHybridGender(parsed.patronymic, parsed.firstName, parsed.lastName);
                const genderRow = pEls.find(p => /^стать\s*:/i.test(normalizeText(p.textContent || '')));

                if (detectedView && parsed.gender && detectedView !== parsed.gender) {
                    const expected = detectedView === 'female' ? 'Жіноча' : 'Чоловіча';
                    const msg = `Увага! Збережена стать не відповідає ПІБ (очікується: ${expected}). Натисніть «Редагувати» для виправлення (п. 20.1).`;
                    if (genderRow) genderRow.classList.add('kias-helper-field-error');
                    upsertBadge(infoBox, 'gender-view-err', 'error', msg);
                    setNotice(RULE_ID, 'warn', msg);
                } else {
                    if (genderRow) genderRow.classList.remove('kias-helper-field-error');
                    upsertBadge(infoBox, 'gender-view-err', null, '');
                    setNotice(RULE_ID, null, '');
                }
            }
            return;
        }

        if (!isCreatePage && !isEditCard) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const root = isCreatePage
            ? (DOC.getElementById('registerClientForm') || DOC)
            : (editRoot || DOC);
        const buttons = isCreatePage
            ? findButtonsByText(root, ['ДОДАТИ КЛІЄНТА'])
            : findButtonsByText(editRoot, ['ЗБЕРЕГТИ']);

        const lastInput = findField(root, ['input[name="LastName"]'], 'прізвище');
        const firstInput = findField(root, ['input[name="FirstName"]'], "ім'я");
        const patInput = findField(root, ['input[name="FatherName"]'], 'по батькові');

        const lastVal = lastInput ? lastInput.value : '';
        const firstVal = firstInput ? firstInput.value : '';
        const patVal = patInput ? patInput.value : '';

        const detected = getCachedHybridGender(patVal, firstVal, lastVal);
        const genderInfo = getGenderFieldInfo(root);

        debugLog('gender check', { detected, selected: genderInfo.value });

        if (!genderInfo.container || !genderInfo.control) {
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            return;
        }

        const expectedText = detected === 'female' ? 'Жіноча' : 'Чоловіча';
        const signature = `${lastVal}|${firstVal}|${patVal}|${genderInfo.value}`;

        // Скидаємо ручний обхід, якщо ПІБ або стать змінилися
        if (genderOverrideSignature && genderOverrideSignature !== signature) {
            genderOverrideSignature = '';
        }

        const existingOverride = genderInfo.container.querySelector('.kias-helper-override-label');

        // Якщо стать не вибрана — пропонуємо очікуване значення
        if (detected && genderInfo.value === 'empty') {
            genderInfo.control.classList.remove('kias-helper-field-error');
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            if (existingOverride) existingOverride.remove();

            const action = genderInfo.isNativeSelect
                ? {
                    label: `Обрати «${expectedText}»`,
                    onClick: () => {
                        const sel = genderInfo.control;
                        for (let i = 0; i < sel.options.length; i++) {
                            const ot = sel.options[i].text.toLowerCase();
                            if ((detected === 'female' && ot.includes('жіноч')) ||
                                (detected === 'male' && ot.includes('чолов'))) {
                                sel.selectedIndex = i;
                                sel.dispatchEvent(new Event('change', { bubbles: true }));
                                break;
                            }
                        }
                        scheduleUpdate();
                    },
                }
                : null;
            upsertBadge(genderInfo.container, 'gender-hint', 'info', `Ймовірна стать за ПІБ: ${expectedText}`, action);
            setNotice(RULE_ID, null, '');
            return;
        }

        upsertBadge(genderInfo.container, 'gender-hint', null, '');

        const hasMismatch = Boolean(
            detected &&
            genderInfo.value &&
            genderInfo.value !== 'empty' &&
            detected !== genderInfo.value
        );

        const isOverridden = hasMismatch && genderOverrideSignature === signature;

        if (hasMismatch && !isOverridden) {
            const msg = `Невідповідність статі! Очікується: ${expectedText} (п. 19.5 / 20.1).`;
            genderInfo.control.classList.add('kias-helper-field-error');
            upsertBadge(genderInfo.container, 'gender-err', 'error', msg);
            buttons.forEach(btn => blockManager.setBlock(btn, RULE_ID, msg));
            setNotice(RULE_ID, 'warn', msg);

            if (!existingOverride) {
                const lbl = DOC.createElement('label');
                lbl.className = 'kias-helper-override-label';
                const cb = DOC.createElement('input');
                cb.type = 'checkbox';
                cb.addEventListener('change', () => {
                    genderOverrideSignature = cb.checked ? signature : '';
                    scheduleUpdate();
                });
                const span = DOC.createElement('span');
                span.textContent = 'Підтверджую вручну (стать за паспортом вірна)';
                lbl.appendChild(cb);
                lbl.appendChild(span);
                genderInfo.container.appendChild(lbl);
            }
        } else {
            genderInfo.control.classList.remove('kias-helper-field-error');
            if (isOverridden) {
                upsertBadge(genderInfo.container, 'gender-err', 'warn', `Ручне підтвердження статі активне (автовизначення: ${expectedText}).`);
            } else {
                upsertBadge(genderInfo.container, 'gender-err', null, '');
                if (existingOverride) existingOverride.remove();
            }
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            setNotice(RULE_ID, null, '');
        }
    }

    // --- 7.3. Модуль: Контроль кирилиці, правопису ПІБ та рідкісних імен/по батькові (п. 19.2) ---
    const nameRecognitionCache = new Map();
    const nameRecognitionPending = new Set();

    function getCachedShevchenkoRecognition(value, role) {
        const key = `${role}|${value}`;
        if (nameRecognitionCache.has(key)) return nameRecognitionCache.get(key);
        if (!nameRecognitionPending.has(key)) {
            nameRecognitionPending.add(key);
            checkNameWithShevchenko(value, role)
                .then(res => {
                    if (nameRecognitionCache.size >= 200) {
                        nameRecognitionCache.delete(nameRecognitionCache.keys().next().value);
                    }
                    nameRecognitionCache.set(key, Boolean(res && res.recognized));
                })
                .catch(() => {})
                .finally(() => {
                    nameRecognitionPending.delete(key);
                    scheduleUpdate();
                });
        }
        return true; // не показувати хибне попередження до завершення перевірки
    }

    function runHomoglyphsModule() {
        const RULE_ID = 'homoglyphs';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const activeRoot = DOC.querySelector('form[name="registerClientForm"], #registerClientForm, form[name="checkRegistrationForm"], #editClientFormRoot');
        if (!activeRoot) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }
        const lastInput = findField(activeRoot, ['input[name="LastName"]'], 'прізвище');
        const firstInput = findField(activeRoot, ['input[name="FirstName"]'], "ім'я");
        const patInput = findField(activeRoot, ['input[name="FatherName"]'], 'по батькові');

        const fullNames = {
            lastName: lastInput ? lastInput.value : '',
            firstName: firstInput ? firstInput.value : '',
            patronymic: patInput ? patInput.value : '',
        };

        const fieldDefs = [
            { id: 'last', role: 'lastName', input: lastInput },
            { id: 'first', role: 'firstName', input: firstInput },
            { id: 'pat', role: 'patronymic', input: patInput },
        ];

        const btnScope = DOC.getElementById('clientRegisterCheckRoot') || activeRoot;
        const actionButtons = Array.from(new Set([
            ...findButtonsByText(btnScope, ['РЕЄСТРАЦІЯ (ПОШУК)', 'ЗАРЕЄСТРУВАТИ КЛІЄНТА', 'ДОДАТИ КЛІЄНТА']),
            ...(DOC.getElementById('editClientFormRoot') ? findButtonsByText(DOC.getElementById('editClientFormRoot'), ['ЗБЕРЕГТИ']) : []),
        ]));

        let hardErrorsCount = 0;
        let warningsCount = 0;
        let firstHardMsg = '';

        for (const def of fieldDefs) {
            const input = def.input;
            if (!input || input.disabled || input.readOnly) continue;
            const host = input.closest('.commonFieldLabel') || input.parentElement;
            if (!host) continue;

            const isFocused = Boolean(DOC.activeElement === input);
            const res = validateUkrainianNameField(input.value, def.role, fullNames);
            let warnings = res.warnings.slice();
            let needsDoc = res.needsDocVerification;

            // Поки користувач друкує в полі — перевіряємо лише жорсткі помилки алфавіту/символів,
            // щоб не миготіли попередження і не забивався кеш shevchenko недодрукованими уламками слів.
            if (!isFocused && !res.hasHardError && !needsDoc && input.value.trim() && (def.role === 'firstName' || def.role === 'patronymic')) {
                if (!isSpecialAnonymousClient(fullNames.lastName, fullNames.firstName, fullNames.patronymic)) {
                    const recognized = getCachedShevchenkoRecognition(input.value.trim(), def.role);
                    if (!recognized) {
                        needsDoc = true;
                        warnings.push('Система не розпізнала це ім’я / по батькові — уважно звіртеся з документами особи!');
                    }
                }
            }

            const badgeId = `homo-${def.id}`;
            if (res.hasHardError) {
                hardErrorsCount++;
                const msg = res.errors.join(' ');
                if (!firstHardMsg) firstHardMsg = msg;
                input.classList.add('kias-helper-field-error');
                input.classList.remove('kias-helper-field-warn');
                const fixAction = res.canAutoFix
                    ? {
                        label: `Виправити → «${res.suggested}»`,
                        onClick: () => {
                            setNativeInputValue(input, res.suggested);
                            scheduleUpdate();
                        },
                    }
                    : null;
                upsertBadge(host, badgeId, 'error', msg, fixAction);
            } else if (!isFocused && warnings.length > 0) {
                warningsCount++;
                input.classList.remove('kias-helper-field-error');
                input.classList.add('kias-helper-field-warn');
                const fixAction = res.canAutoFix
                    ? {
                        label: `Виправити → «${res.suggested}»`,
                        onClick: () => {
                            setNativeInputValue(input, res.suggested);
                            scheduleUpdate();
                        },
                    }
                    : null;
                upsertBadge(host, badgeId, 'warn', warnings.join(' '), fixAction);
            } else {
                input.classList.remove('kias-helper-field-error');
                input.classList.remove('kias-helper-field-warn');
                upsertBadge(host, badgeId, null, '');
            }
        }

        if (hardErrorsCount > 0) {
            actionButtons.forEach(btn => blockManager.setBlock(btn, RULE_ID, firstHardMsg));
            setNotice(RULE_ID, 'warn', `Помилка алфавіту/символів у ПІБ (${hardErrorsCount} пол.): ${firstHardMsg}`);
        } else {
            actionButtons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            if (warningsCount > 0) {
                setNotice(RULE_ID, 'warn', `Перевірте правопис ПІБ та звіртеся з документами особи (${warningsCount} пол.).`);
            } else {
                setNotice(RULE_ID, null, '');
            }
        }
    }

    // --- 7.4. Модуль: HelpCrunch ↔ КІАС та ID-шаблони (п. 19.5, 21, 27.6, 28) ---
    function getFreshHelpCrunchPayload() {
        const payload = Storage.get(HELPCRUNCH_PAYLOAD_KEY, null);
        if (!payload || !payload.timestamp) return null;
        if (Date.now() - payload.timestamp > HELPCRUNCH_TTL_MS) return null;
        return payload;
    }

    function detectCurrentCaseNumber() {
        const headers = DOC.querySelectorAll('.caseCardHeader, .contentHeader, .breadcrumbs, h1, h2, .js-caseGeneralRoot');
        for (const el of headers) {
            const text = getCleanText(el);
            const m = text.match(/реєстраційний\s+номер\s+справи\s*:?\s*(\d{4}-\d+)/i);
            if (m) return m[1];
        }
        return null;
    }

    function trackHelpCrunchCaseFromTab1() {
        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseGeneralPage()) return;
        const caseNo = detectCurrentCaseNumber();
        if (!caseNo) return;
        const key = HELPCRUNCH_CASE_SESSION_PREFIX + caseNo;
        try {
            if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(key) === '1') {
                return;
            }
        } catch (_) { /* ignore */ }
        const confirmScope = DOC.querySelector('.js-manualDateFormRoot, form[name="personConfirmForm"], .js-caseGeneralRoot');
        if (!confirmScope) return;
        const scopeText = getCleanText(confirmScope);
        if (/платформу?\s+клієнтської\s+підтримки/i.test(scopeText)) {
            try {
                if (typeof sessionStorage !== 'undefined') {
                    sessionStorage.setItem(key, '1');
                }
            } catch (_) { /* ignore */ }
        }
    }

    function isCurrentCaseFromHelpCrunch() {
        const caseNo = detectCurrentCaseNumber();
        if (caseNo) {
            try {
                if (typeof sessionStorage !== 'undefined' &&
                    sessionStorage.getItem(HELPCRUNCH_CASE_SESSION_PREFIX + caseNo) === '1') {
                    return true;
                }
            } catch (_) { /* ignore */ }
        }
        return false;
    }

    function fillHelpCrunchClientIntoForm(data) {
        if (!data) return;
        const formRoot = DOC.querySelector('form[name="checkRegistrationForm"]') || DOC;
        const lastInput = findField(formRoot, ['input[name="LastName"]'], 'прізвище');
        const firstInput = findField(formRoot, ['input[name="FirstName"]'], "ім'я");
        const patInput = findField(formRoot, ['input[name="FatherName"]'], 'по батькові');
        const birthInput = findField(
            formRoot,
            ['input[name="Birthday"]', 'input[data-kiasdateinput="true"][name*="Birth"]'],
            'дата народження'
        );

        if (lastInput) setNativeInputValue(lastInput, data.lastName);
        if (firstInput) setNativeInputValue(firstInput, data.firstName);
        if (patInput) setNativeInputValue(patInput, data.patronymic);
        if (birthInput) setNativeInputValue(birthInput, data.birthDate);
        showToast(`Заповнено ID-клієнта: ${data.lastName} ID ${data.patronymic}`, 'success');
        scheduleUpdate();
    }

    function runHelpCrunchKiasModule() {
        const RULE_ID = 'helpcrunch';
        const existingBox = DOC.getElementById('kias-helper-hc-box');
        if (!SettingsManager.isEnabled(RULE_ID)) {
            if (existingBox) existingBox.remove();
            return;
        }

        trackHelpCrunchCaseFromTab1();

        const isSearchPage = PageDetect.isRegisterCheckPage() ||
            Boolean(DOC.querySelector('#clientRegisterCheckRoot, form[name="checkRegistrationForm"]'));
        if (isSearchPage) {
            const formRoot = DOC.querySelector('form[name="checkRegistrationForm"]') || DOC;
            const lastInput = findField(formRoot, ['input[name="LastName"]'], 'прізвище');
            const firstInput = findField(formRoot, ['input[name="FirstName"]'], "ім'я");

            // Перевірка на кириличне «ІД» для числового ID
            if (lastInput && firstInput && firstInput.parentElement) {
                const isNumId = /^\d{5,}$/.test(lastInput.value.trim());
                const firstVal = firstInput.value.trim();
                if (isNumId && /^(ід|ид|iд|іd)$/i.test(firstVal)) {
                    firstInput.classList.add('kias-helper-field-error');
                    upsertBadge(
                        firstInput.parentElement,
                        'hc-id-cyrillic',
                        'error',
                        'Для ID-клієнта слово «ID» має бути латиницею (п. 21).',
                        { label: 'Замінити на ID', onClick: () => setNativeInputValue(firstInput, 'ID') }
                    );
                } else {
                    upsertBadge(firstInput.parentElement, 'hc-id-cyrillic', null, '');
                }
            }

            // Помічник для дати "лише рік" (п. 19.5)
            const birthInput = findField(
                formRoot,
                ['input[name="Birthday"]', 'input[data-kiasdateinput="true"][name*="Birth"]'],
                'дата народження'
            );
            if (birthInput && !birthInput.dataset.kiasYearBound) {
                birthInput.dataset.kiasYearBound = '1';
                birthInput.addEventListener('blur', () => {
                    const formatted = formatYearOnlyDate(birthInput.value);
                    if (formatted) {
                        setNativeInputValue(birthInput, formatted);
                        showToast(`Рік народження доповнено до «${formatted}» (п. 19.5).`, 'info');
                    }
                });
            }

            // Панель швидкого заповнення ID-клієнта (монтується перед form[name="checkRegistrationForm"])
            if (!existingBox && lastInput) {
                const anchorForm = DOC.querySelector('form[name="checkRegistrationForm"]')
                    || lastInput.closest('form')
                    || lastInput.parentElement.parentElement;
                if (anchorForm && anchorForm.parentElement) {
                    const box = DOC.createElement('div');
                    box.id = 'kias-helper-hc-box';

                    const title = DOC.createElement('strong');
                    title.textContent = 'Швидка реєстрація ID (п. 21):';
                    box.appendChild(title);

                    const idInput = DOC.createElement('input');
                    idInput.type = 'text';
                    idInput.placeholder = 'Вставте числовий ID…';
                    box.appendChild(idInput);

                    ['Telegram', 'Instagram', 'Facebook'].forEach(platform => {
                        const btn = DOC.createElement('button');
                        btn.type = 'button';
                        btn.className = 'kias-hc-btn';
                        btn.textContent = platform;
                        btn.addEventListener('click', () => {
                            const built = buildHelpCrunchClientData(idInput.value, platform);
                            if (!built) {
                                showToast('Введіть коректний числовий ID месенджера (від 4 цифр).', 'warning');
                                return;
                            }
                            fillHelpCrunchClientIntoForm(built);
                        });
                        box.appendChild(btn);
                    });

                    const payload = getFreshHelpCrunchPayload();
                    if (payload && payload.messengerId && payload.platform) {
                        const pasteBtn = DOC.createElement('button');
                        pasteBtn.type = 'button';
                        pasteBtn.className = 'kias-hc-btn secondary';
                        pasteBtn.textContent = `Вставити з HelpCrunch (${payload.platform})`;
                        pasteBtn.addEventListener('click', () => {
                            const built = buildHelpCrunchClientData(payload.messengerId, payload.platform);
                            if (built) fillHelpCrunchClientIntoForm(built);
                        });
                        box.appendChild(pasteBtn);
                    }

                    anchorForm.parentElement.insertBefore(box, anchorForm);
                }
            }
        } else if (existingBox) {
            existingBox.remove();
        }
    }

    // --- 7.5. Модуль: Валідатор «Суть питання коротко» (п. 28, п. 29.3) ---
    let issueOverrideText = '';

    function getSelectedAndAllSubcategories() {
        const selected = [];
        const all = [];

        // Реальний КІАС: прямі чекбокси підкатегорій (.freeAidTypesQuestionCategoryChildCheckList)
        const kiasList = DOC.querySelector('.freeAidTypesQuestionCategoryChildCheckList');
        if (kiasList) {
            const checkboxes = kiasList.querySelectorAll('input[type="checkbox"], input[type="radio"]');
            for (const cb of checkboxes) {
                const labelEl = (cb.id && DOC.querySelector(`label[for="${cb.id}"]`))
                    || cb.closest('.Kias_CheckboxContainer')
                    || cb.closest('label')
                    || cb.parentElement;
                if (!labelEl) continue;
                const txt = normalizeText(labelEl.textContent || '');
                if (!txt || txt.length > 180) continue;
                all.push(txt);
                if (cb.checked) selected.push(txt);
            }
            if (all.length > 0) return { selected, all };
        }

        // Резервний пошук
        const checkboxes = DOC.querySelectorAll('input[type="checkbox"], input[type="radio"]');
        for (const cb of checkboxes) {
            const labelEl = cb.closest('label') || (cb.id && DOC.querySelector(`label[for="${cb.id}"]`)) || cb.parentElement;
            if (!labelEl) continue;
            const txt = normalizeText(labelEl.textContent || '');
            if (!txt || txt.length > 140) continue;
            if (/підкатегор|аліменти|шлюб|батьківськ|опіка|піклування|майно|насильств|впо|пенсі|майнов/i.test(txt) || cb.closest('[class*="category"], [class*="Category"]')) {
                all.push(txt);
                if (cb.checked) selected.push(txt);
            }
        }
        return { selected, all };
    }

    function runIssueTextModule() {
        const RULE_ID = 'issueText';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseProcessPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        // Реальний КІАС: у режимі перегляду рендериться div.Kias_TextArea (-readMode), без <textarea>
        const issueForm = DOC.querySelector('form[name="caseQuestionCategory"], .js-caseQuestionCategoryFormRoot');
        const textarea = DOC.querySelector('.questionCategoryCoreContainer textarea, .Kias_TextAreaWrapper:not(.-readMode) textarea')
            || (issueForm ? findTextareaByLabel(issueForm, ['суть питання коротко', 'суть питання']) : null);
        if (!textarea || !textarea.parentElement) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const { selected, all } = getSelectedAndAllSubcategories();
        const accessCb = DOC.querySelector('input[id^="checkboxId_IsHelpAccessToSecondaryAid"]');
        const hasBvpdAccessChecked = accessCb
            ? Boolean(accessCb.checked)
            : Array.from(DOC.querySelectorAll('input[type="checkbox"], input[type="radio"]')).some(cb => {
                if (!cb.checked) return false;
                const lbl = (cb.id && DOC.querySelector(`label[for="${cb.id}"]`)) || cb.closest('label') || cb.parentElement;
                return lbl && /допомогу\s+в\s+забезпеченні\s+доступу\s+особи\s+до\s+вторинної/i.test(lbl.textContent || '');
            });

        const otherSubInput = findField(DOC, ['input[name="OtherQuestion"]'], 'інша підкатегорія');
        const fromHc = isCurrentCaseFromHelpCrunch();
        const settings = SettingsManager.load();

        const res = validateIssueText(textarea.value, selected, all, {
            requireHelpCrunchLink: fromHc,
            strictHelpCrunchLink: Boolean(settings.helpcrunchStrictLink),
            hasBvpdAccessServiceChecked: hasBvpdAccessChecked,
            otherSubcategoryText: otherSubInput ? otherSubInput.value : '',
        });

        // Кнопка вставки посилання HelpCrunch (якщо є свіжі дані)
        const payload = getFreshHelpCrunchPayload();
        const insertAction = (payload && payload.url && !HELPCRUNCH_URL_RE.test(textarea.value))
            ? {
                label: 'Вставити посилання HelpCrunch',
                onClick: () => {
                    const sep = textarea.value.trim() ? ' ' : '';
                    setNativeInputValue(textarea, `${textarea.value.trim()}${sep}${payload.url}`);
                    scheduleUpdate();
                },
            }
            : null;

        const issueScope = issueForm
            || textarea.closest('form')
            || textarea.parentElement;
        const saveButtons = findButtonsByText(issueScope, ['ЗБЕРЕГТИ']);
        const hasAnyInput = Boolean(textarea.value && textarea.value.trim().length > 0);
        const isOverridden = res.errors.length > 0 && issueOverrideText === textarea.value;
        if (issueOverrideText && issueOverrideText !== textarea.value) {
            issueOverrideText = '';
        }

        const existingOverride = textarea.parentElement.querySelector('[data-kias-override="issue"]');

        if (res.errors.length > 0 && !isOverridden && hasAnyInput) {
            textarea.classList.add('kias-helper-field-error');
            textarea.classList.remove('kias-helper-field-warn');
            upsertBadge(textarea.parentElement, 'issue-err', 'error', res.errors.join(' '), insertAction);
            upsertBadge(textarea.parentElement, 'issue-warn', null, '');
            saveButtons.forEach(btn => blockManager.setBlock(btn, RULE_ID, res.errors[0]));
            setNotice(RULE_ID, 'warn', res.errors[0]);

            if (!existingOverride) {
                const lbl = DOC.createElement('label');
                lbl.className = 'kias-helper-override-label';
                lbl.setAttribute('data-kias-override', 'issue');
                const cb = DOC.createElement('input');
                cb.type = 'checkbox';
                cb.addEventListener('change', () => {
                    issueOverrideText = cb.checked ? textarea.value : '';
                    scheduleUpdate();
                });
                const sp = DOC.createElement('span');
                sp.textContent = 'Підтверджую вручну, що суть питання коректна';
                lbl.appendChild(cb);
                lbl.appendChild(sp);
                textarea.parentElement.appendChild(lbl);
            }
        } else if (res.errors.length > 0 && !hasAnyInput) {
            textarea.classList.remove('kias-helper-field-error');
            textarea.classList.remove('kias-helper-field-warn');
            upsertBadge(textarea.parentElement, 'issue-err', null, '');
            upsertBadge(textarea.parentElement, 'issue-warn', 'info', 'Заповніть короткий опис правового питання (≥ 3 слів, без дублювання підкатегорії, п. 28).', insertAction);
            if (existingOverride) existingOverride.remove();
            saveButtons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            setNotice(RULE_ID, null, '');
        } else {
            textarea.classList.remove('kias-helper-field-error');
            upsertBadge(textarea.parentElement, 'issue-err', null, '');
            if (!isOverridden && existingOverride) existingOverride.remove();
            saveButtons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));

            if (res.warnings.length > 0) {
                textarea.classList.add('kias-helper-field-warn');
                upsertBadge(textarea.parentElement, 'issue-warn', 'warn', res.warnings.join(' '), insertAction);
                setNotice(RULE_ID, 'warn', res.warnings[0]);
            } else if (insertAction && fromHc) {
                textarea.classList.remove('kias-helper-field-warn');
                upsertBadge(textarea.parentElement, 'issue-warn', 'info', 'Звернення з HelpCrunch — можна вставити посилання на чат:', insertAction);
                setNotice(RULE_ID, null, '');
            } else {
                textarea.classList.remove('kias-helper-field-warn');
                upsertBadge(textarea.parentElement, 'issue-warn', null, '');
                setNotice(RULE_ID, null, '');
            }
        }

        upsertBadge(textarea.parentElement, 'issue-hint', res.hints.length > 0 ? 'info' : null, res.hints.join(' '));
    }

    // --- 7.6. Модуль: Контроль реквізитів ідентифікуючих документів (п. 20.3–20.4) ---
    let docOverrideSignature = '';

    function getDocumentFieldContainer(el) {
        if (!el) return null;
        return el.closest('.Kias_DateInputContainer, .Kias_TextInputContainer, .Kias_SelectWrapper') || el.parentElement;
    }

    function readClientCardGeneralInfoFromDom() {
        const infoEl = DOC.querySelector('.clientCardClientGeneralInfo');
        if (!infoEl) return { lastName: '', firstName: '', patronymic: '', gender: null, birthDate: '' };
        const paragraphs = Array.from(infoEl.querySelectorAll('p')).map(p => p.textContent || '');
        return parseClientCardGeneralInfo(paragraphs);
    }

    function runIdPassportModule() {
        const RULE_ID = 'idPassport';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            docOverrideSignature = '';
            setNotice(RULE_ID, null, '');
            const auditedRows = DOC.querySelectorAll('.kias-helper-doc-row-warn, .kias-helper-doc-row-error');
            auditedRows.forEach(tr => {
                tr.classList.remove('kias-helper-doc-row-warn', 'kias-helper-doc-row-error');
                const b = tr.querySelector('[data-kias-badge="doc-row-audit"]');
                if (b) b.remove();
            });
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isClientCardPage() && !PageDetect.isRegisterCheckPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            docOverrideSignature = '';
            setNotice(RULE_ID, null, '');
            return;
        }

        const clientInfo = readClientCardGeneralInfoFromDom();
        const existingDocs = [];

        // === Частина A: Аудит уже збережених рядків у таблиці документів на РКК ===
        const docsRows = Array.from(
            DOC.querySelectorAll('[data-partialid="documentsTablePartial"] [data-partialslot="content"] table tbody tr')
        );
        for (const tr of docsRows) {
            const cells = tr.querySelectorAll('td');
            if (cells.length < 4) continue;
            // Використовуємо getCleanText(), щоб НЕ захоплювати текст нашого власного бейджа doc-row-audit!
            const docType = normalizeText(getCleanText(cells[0]));
            const parsedSN = parseDocumentTableSeriesNumber(getCleanText(cells[1]));
            const parsedDates = parseDocumentTableDates(getCleanText(cells[2]));
            const issuedBy = normalizeText(getCleanText(cells[3]));
            const isPrimary = Boolean(tr.classList && tr.classList.contains('defaultContactRecord'));
            existingDocs.push({
                tr,
                cellForBadge: cells[1],
                docType,
                series: parsedSN.series,
                number: parsedSN.number,
                issuedDate: parsedDates.issuedDate,
                issuedBy,
                expireDate: parsedDates.expireDate,
                isPrimary,
            });
        }

        for (const row of existingDocs) {
            const audit = auditClientDocumentRow(row, clientInfo, existingDocs);
            if (audit.issues.length > 0) {
                row.tr.classList.toggle('kias-helper-doc-row-error', audit.level === 'error');
                row.tr.classList.toggle('kias-helper-doc-row-warn', audit.level !== 'error');
                upsertBadge(
                    row.cellForBadge,
                    'doc-row-audit',
                    audit.level === 'error' ? 'error' : 'warn',
                    audit.issues.join(' • ')
                );
            } else if (audit.superseded) {
                row.tr.classList.remove('kias-helper-doc-row-error', 'kias-helper-doc-row-warn');
                upsertBadge(row.cellForBadge, 'doc-row-audit', 'info', 'Перекрито коректним записом цього ж документа');
            } else {
                row.tr.classList.remove('kias-helper-doc-row-error', 'kias-helper-doc-row-warn');
                upsertBadge(row.cellForBadge, 'doc-row-audit', null, '');
            }
        }

        // === Частина B: Повна валідація форми додавання документа на РКК ===
        const docForm = DOC.querySelector('div.js-clientDocumentRoot form[name="clientDocumentForm"]');
        if (docForm) {
            const docTypeWrapper = docForm.querySelector('.Kias_SelectWrapper[data-kiasselecturl*="DocumentType"]');
            const seriesInput = docForm.querySelector('input[name="Series"]');
            const numberInput = docForm.querySelector('input[name="Number"]');
            const issuedDateInput = docForm.querySelector('input[name="IssuedDate"]');
            const issuedByInput = docForm.querySelector('input[name="IssuedBy"]');
            const expireDateInput = docForm.querySelector('input[name="ExpareDate"]');
            const refusedCheckbox = docForm.querySelector('input[name="IsIdDocumentRefused"]');
            const controls = docForm.querySelector('.clientDocumentFormControls') || docForm;

            let addBtn = controls.querySelector('button[type="submit"][value="Додати"]');
            if (!addBtn) {
                const candidates = findButtonsByText(controls, ['ДОДАТИ', 'ЗБЕРЕГТИ']).filter(
                    b => !/ВІДМІН|СКАСУВ|ОЧИСТ/i.test(getElText(b))
                );
                addBtn = candidates[0] || null;
            }

            const docType = docTypeWrapper ? readReactSelectValue(docTypeWrapper) : '';
            const seriesVal = seriesInput ? seriesInput.value : '';
            const numberVal = numberInput ? numberInput.value : '';
            const issuedDateVal = issuedDateInput ? issuedDateInput.value : '';
            const issuedByVal = issuedByInput ? issuedByInput.value : '';
            const expireDateVal = expireDateInput ? expireDateInput.value : '';
            const isRefused = Boolean(refusedCheckbox && !refusedCheckbox.disabled && refusedCheckbox.checked);

            const res = validateClientDocument({
                docType,
                series: seriesVal,
                number: numberVal,
                issuedDate: issuedDateVal,
                issuedBy: issuedByVal,
                expireDate: expireDateVal,
                isRefused,
                isAudit: false,
                existingDocs,
                clientBirthDate: clientInfo.birthDate || '',
                clientGender: clientInfo.gender || null,
            });

            const docTypeContainer = docTypeWrapper || null;
            if (docTypeContainer) {
                upsertBadge(docTypeContainer, 'doc-format-hint', res.formatHint ? 'info' : null, res.formatHint);
            }

            const applyFixPatch = patch => {
                if (!patch) return;
                if (Object.prototype.hasOwnProperty.call(patch, 'series') && seriesInput) {
                    setNativeInputValue(seriesInput, patch.series);
                }
                if (Object.prototype.hasOwnProperty.call(patch, 'number') && numberInput) {
                    setNativeInputValue(numberInput, patch.number);
                }
                scheduleUpdate();
            };

            const fieldMap = {
                docType: { el: docTypeWrapper, container: docTypeContainer, val: docType },
                series: { el: seriesInput, container: getDocumentFieldContainer(seriesInput), val: seriesVal },
                number: { el: numberInput, container: getDocumentFieldContainer(numberInput), val: numberVal },
                issuedDate: { el: issuedDateInput, container: getDocumentFieldContainer(issuedDateInput), val: issuedDateVal },
                issuedBy: { el: issuedByInput, container: getDocumentFieldContainer(issuedByInput), val: issuedByVal },
                expireDate: { el: expireDateInput, container: getDocumentFieldContainer(expireDateInput), val: expireDateVal },
            };

            const isFieldTouched = el => Boolean(el && el.dataset && el.dataset.kiasTouched === '1');
            const shouldDisplayDocFieldIssue = (fieldName, issue, entry) => {
                const valTrim = String(entry.val || '').trim();
                const isFocused = Boolean(DOC.activeElement && entry.el && DOC.activeElement === entry.el);
                if (!valTrim) {
                    if (fieldName === 'series') {
                        return isFieldTouched(entry.el) || Boolean(numberVal.trim() || issuedDateVal.trim() || issuedByVal.trim());
                    }
                    if (fieldName === 'number') {
                        return isFieldTouched(entry.el) || Boolean(issuedDateVal.trim() || issuedByVal.trim() || expireDateVal.trim());
                    }
                    if (fieldName === 'issuedDate') {
                        return isFieldTouched(entry.el) || Boolean(issuedByVal.trim() || expireDateVal.trim());
                    }
                    if (fieldName === 'issuedBy') {
                        return isFieldTouched(entry.el) || Boolean(expireDateVal.trim());
                    }
                    return true;
                }
                if ((fieldName === 'issuedDate' || fieldName === 'expireDate') && isFocused && valTrim.length < 10 && /некоректна\s+дата/i.test(issue.message)) {
                    return false;
                }
                return true;
            };

            const sig = `${docType}|${seriesVal}|${numberVal}|${issuedDateVal}|${issuedByVal}|${expireDateVal}|${isRefused}`;
            if (docOverrideSignature && docOverrideSignature !== sig) {
                docOverrideSignature = '';
            }
            const isOverridden = res.canOverride && docOverrideSignature === sig;
            let firstVisibleHardMsg = '';

            for (const fieldName of Object.keys(fieldMap)) {
                const entry = fieldMap[fieldName];
                if (!entry || !entry.container) continue;

                const fHard = res.hardErrors.filter(e => e.field === fieldName && shouldDisplayDocFieldIssue(fieldName, e, entry));
                const fOver = res.overrideErrors.filter(e => e.field === fieldName && shouldDisplayDocFieldIssue(fieldName, e, entry));
                const fWarn = res.warnings.filter(e => e.field === fieldName);
                const fInfo = res.infos.filter(e => e.field === fieldName);

                const primaryHard = fHard[0] || null;
                const primaryOver = fOver[0] || null;
                if (primaryHard && !firstVisibleHardMsg) firstVisibleHardMsg = primaryHard.message;

                if (entry.el) {
                    entry.el.classList.toggle('kias-helper-field-error', fHard.length > 0 || (fOver.length > 0 && !isOverridden));
                    entry.el.classList.toggle('kias-helper-field-warn', fHard.length === 0 && ((fOver.length > 0 && isOverridden) || fWarn.length > 0));
                }

                if (fHard.length > 0) {
                    const action = primaryHard && primaryHard.fix
                        ? { label: primaryHard.fix.label, onClick: () => applyFixPatch(primaryHard.fix.patch) }
                        : null;
                    upsertBadge(entry.container, `doc-err-${fieldName}`, 'error', fHard.map(e => e.message).join(' '), action);
                } else if (fOver.length > 0) {
                    const action = primaryOver && primaryOver.fix
                        ? { label: primaryOver.fix.label, onClick: () => applyFixPatch(primaryOver.fix.patch) }
                        : null;
                    upsertBadge(
                        entry.container,
                        `doc-err-${fieldName}`,
                        isOverridden ? 'warn' : 'error',
                        fOver.map(e => e.message).join(' '),
                        action
                    );
                } else {
                    upsertBadge(entry.container, `doc-err-${fieldName}`, null, '');
                }

                upsertBadge(
                    entry.container,
                    `doc-warn-${fieldName}`,
                    fWarn.length > 0 ? 'warn' : null,
                    fWarn.map(e => e.message).join(' ')
                );
                upsertBadge(
                    entry.container,
                    `doc-info-${fieldName}`,
                    fInfo.length > 0 ? 'info' : null,
                    fInfo.map(e => e.message).join(' ')
                );
            }

            if (fieldMap.number && fieldMap.number.container) {
                upsertBadge(
                    fieldMap.number.container,
                    'doc-ok-number',
                    res.successMsg ? 'success' : null,
                    res.successMsg
                );
            }

            // Повідомлення рівня форми (напр. дублікат) та аварійний чекбокс ручного підтвердження
            let formStatusHost = docForm.querySelector('.kias-helper-doc-form-status');
            if (!formStatusHost) {
                formStatusHost = DOC.createElement('div');
                formStatusHost.className = 'kias-helper-doc-form-status';
                if (controls && controls.parentElement && controls !== docForm) {
                    controls.parentElement.insertBefore(formStatusHost, controls);
                } else {
                    docForm.appendChild(formStatusHost);
                }
            }

            const formHard = res.hardErrors.filter(e => e.field === 'form');
            const formOver = res.overrideErrors.filter(e => e.field === 'form');
            const formWarn = res.warnings.filter(e => e.field === 'form');
            if (formHard.length > 0 && !firstVisibleHardMsg) {
                firstVisibleHardMsg = formHard[0].message;
            }
            const existingOverrideLbl = formStatusHost.querySelector('.kias-helper-doc-override-label');

            if (res.hardErrors.length > 0) {
                if (existingOverrideLbl) existingOverrideLbl.remove();
                upsertBadge(formStatusHost, 'doc-form-warn', null, '');
                upsertBadge(
                    formStatusHost,
                    'doc-form-err',
                    'error',
                    formHard.length > 0 ? formHard.map(e => e.message).join(' ') : ''
                );
                const firstErr = res.hardErrors[0].message;
                if (addBtn) blockManager.setBlock(addBtn, RULE_ID, firstErr);
                setNotice(RULE_ID, firstVisibleHardMsg ? 'warn' : null, firstVisibleHardMsg);
            } else if (res.overrideErrors.length > 0) {
                upsertBadge(
                    formStatusHost,
                    'doc-form-warn',
                    formWarn.length > 0 ? 'warn' : null,
                    formWarn.map(e => e.message).join(' ')
                );
                if (isOverridden) {
                    upsertBadge(
                        formStatusHost,
                        'doc-form-err',
                        'warn',
                        'Ручне підтвердження реквізитів активне — перевірте дані ще раз перед натисканням «Додати».'
                    );
                    blockManager.clearRuleEverywhere(RULE_ID);
                    setNotice(RULE_ID, null, '');
                } else {
                    upsertBadge(
                        formStatusHost,
                        'doc-form-err',
                        formOver.length > 0 ? 'error' : null,
                        formOver.length > 0 ? formOver.map(e => e.message).join(' ') : ''
                    );
                    const firstOver = res.overrideErrors[0].message;
                    if (addBtn) blockManager.setBlock(addBtn, RULE_ID, firstOver);
                    setNotice(RULE_ID, 'warn', firstOver);
                }

                if (!existingOverrideLbl) {
                    const lbl = DOC.createElement('label');
                    lbl.className = 'kias-helper-override-label kias-helper-doc-override-label';
                    const cb = DOC.createElement('input');
                    cb.type = 'checkbox';
                    cb.checked = isOverridden;
                    cb.addEventListener('change', () => {
                        docOverrideSignature = cb.checked ? formStatusHost.dataset.kiasDocSig || '' : '';
                        scheduleUpdate();
                    });
                    const span = DOC.createElement('span');
                    span.textContent = 'Підтверджую вручну за оригіналом документа (нетиповий реквізит або повторна видача / уточнення документа)';
                    lbl.appendChild(cb);
                    lbl.appendChild(span);
                    formStatusHost.appendChild(lbl);
                } else {
                    const cb = existingOverrideLbl.querySelector('input[type="checkbox"]');
                    if (cb) cb.checked = isOverridden;
                }
                if (formStatusHost.dataset) formStatusHost.dataset.kiasDocSig = sig;
            } else {
                if (existingOverrideLbl) existingOverrideLbl.remove();
                upsertBadge(formStatusHost, 'doc-form-err', null, '');
                upsertBadge(
                    formStatusHost,
                    'doc-form-warn',
                    formWarn.length > 0 ? 'warn' : null,
                    formWarn.map(e => e.message).join(' ')
                );
                blockManager.clearRuleEverywhere(RULE_ID);
                setNotice(RULE_ID, null, '');
            }
            return;
        }

        // Форму РКК закрито — знімаємо можливі завислі блокування
        docOverrideSignature = '';
        blockManager.clearRuleEverywhere(RULE_ID);

        // === Частина C: Fallback для сторінки пошуку дублікатів (/ClientRegister/RegisterCheck) ===
        const docScope = DOC.querySelector('form[name="checkRegistrationForm"]');
        if (!docScope) {
            setNotice(RULE_ID, null, '');
            return;
        }
        const seriesInput = findField(docScope, ['input[name="PersonDocumentSeries"]'], 'серія');
        const numberInput = findField(docScope, ['input[name="PersonDocumentNumber"]'], 'номер');
        if (!seriesInput || !numberInput || !seriesInput.parentElement) {
            setNotice(RULE_ID, null, '');
            return;
        }

        // Реальний КІАС: читаємо ТОЧНО селект DocumentType (не плутаючи з PhoneAvailability / PhoneCountry!)
        let docType = '';
        const docTypeWrapper = docScope.querySelector('.Kias_SelectWrapper[data-kiasselecturl*="DocumentType"]');
        if (docTypeWrapper) {
            docType = readReactSelectValue(docTypeWrapper);
        }
        if (!docType) {
            const docLabel = docScope.querySelector('label[for="PersonDocumentType"]');
            if (docLabel && docLabel.parentElement && docLabel.parentElement.parentElement) {
                docType = readReactSelectValue(docLabel.parentElement.parentElement);
            }
        }
        if (!docType) {
            const selects = docScope.querySelectorAll('select');
            for (const s of selects) {
                const t = s.selectedIndex >= 0 ? s.options[s.selectedIndex].text : '';
                if (/паспорт|рнокпп|посвідчення/i.test(t)) {
                    docType = t;
                    break;
                }
            }
        }

        const res = validateIdPassport(docType, seriesInput.value, numberInput.value);
        if (res.hasIssue) {
            seriesInput.classList.add('kias-helper-field-error');
            upsertBadge(seriesInput.parentElement, 'id-passport-err', 'error', res.message, {
                label: 'Вставити ID',
                onClick: () => {
                    setNativeInputValue(seriesInput, 'ID');
                    scheduleUpdate();
                },
            });
            setNotice(RULE_ID, 'warn', res.message);
        } else {
            seriesInput.classList.remove('kias-helper-field-error');
            upsertBadge(seriesInput.parentElement, 'id-passport-err', null, '');
            setNotice(RULE_ID, null, '');
        }
    }

    // --- 7.7. Модуль: УВП, діти та Консультаційний пункт доступу (п. 27.5, 27.6) ---
    function runPartnersAndKpdModule() {
        const RULE_ID = 'partnersAndKpd';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseGeneralPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const charContent = DOC.querySelector('[data-partialid="caseSocialTagsPartial"] [data-partialslot="content"]')
            || DOC.querySelector('.clientSocialTagsPartialTable');
        const partnerSection = DOC.querySelector('.fromPartnerContainer');
        const confirmSection = DOC.querySelector('.js-manualDateFormRoot, form[name="personConfirmForm"], .confirmPersonContainer');
        const generalRoot = DOC.querySelector('.js-caseGeneralRoot');

        let partnerEmpty = false;
        if (partnerSection) {
            const txt = normalizeText(getCleanText(partnerSection));
            partnerEmpty = /вибрати/i.test(txt) && !/\[\d{4,}\]/.test(txt);
        }

        const charText = charContent ? getCleanText(charContent) : '';
        const confirmText = confirmSection ? getCleanText(confirmSection) : '';
        const generalText = generalRoot ? getCleanText(generalRoot) : confirmText;

        if (partnerSection) {
            const isConvict = /засуджен/i.test(charText) || /установи\s+виконання\s+покарань/i.test(confirmText);
            const isChild = /(^|[^а-яіїєґ])дитина([^а-яіїєґ]|$)/i.test(charText);

            if (isConvict && partnerEmpty) {
                upsertBadge(
                    partnerSection,
                    'partner-uvp',
                    'warn',
                    'Увага (п. 27.5): для засудженої особи обов’язково вкажіть установу виконання покарань / дисциплінарний батальйон!'
                );
            } else if (isChild && partnerEmpty) {
                upsertBadge(
                    partnerSection,
                    'partner-uvp',
                    'info',
                    'Нагадування (п. 27.5): якщо дитину перенаправлено з центру «Барнахус», ССД або поліції — зазначте організацію.'
                );
            } else {
                upsertBadge(partnerSection, 'partner-uvp', null, '');
            }
        }

        // Контроль Консультаційного пункту доступу (п. 27.6)
        const buttons = findButtonsByText(generalRoot || DOC, ['ЗАРЕЄСТРУВАТИ ЗВЕРНЕННЯ']);
        const kpdSelected = /прийнято\s+під\s+час\s+роботи\s+консультаційного\s+пункту\s+доступу|роботи\s+консультаційного\s+пункту\s+доступу/i.test(confirmText);
        const dateSaved = /дата\s+реєстрації\s+встановлена\s+як/i.test(generalText);

        if (kpdSelected && !dateSaved) {
            const msg = 'Для «Консультаційного пункту доступу» потрібно вказати дату виїзного прийому, обрати пункт доступу та натиснути «ЗБЕРЕГТИ» (п. 27.6).';
            buttons.forEach(btn => blockManager.setBlock(btn, RULE_ID, msg));
            if (confirmSection) upsertBadge(confirmSection, 'kpd-err', 'error', msg);
            setNotice(RULE_ID, 'warn', msg);
        } else {
            buttons.forEach(btn => blockManager.clearBlock(btn, RULE_ID));
            if (confirmSection) upsertBadge(confirmSection, 'kpd-err', null, '');
            setNotice(RULE_ID, null, '');
        }
    }

    // --- 7.2b. Модуль: Обов'язкове «Джерело, з якого клієнт дізнався про центр» (п. 22) ---
    // Працює і на Картці клієнта (/ClientCard/ClientCard), і на «Справах клієнта» (/Case/ClientCases)!
    const SOURCE_STATUS_PREFIX = 'kias_source_status_';
    const clientSourceFetchDone = new Set();

    function extractClientId(str) {
        const m = String(str || '').match(/[?&]clientId=([^&#]+)/i);
        return m ? decodeURIComponent(m[1]) : null;
    }

    function getCurrentClientIdFromUrl() {
        const fromUrl = extractClientId(LOC.href);
        if (fromUrl) return fromUrl;
        const cardLink = DOC && DOC.querySelector('a.clientCardLink');
        if (cardLink) {
            const fromLink = extractClientId(cardLink.getAttribute('href'));
            if (fromLink) return fromLink;
        }
        return 'default';
    }

    function getSavedClientSourceStatus(clientId) {
        if (!clientId) return null;
        try {
            if (typeof sessionStorage !== 'undefined') {
                return sessionStorage.getItem(SOURCE_STATUS_PREFIX + clientId);
            }
        } catch (_) { /* ignore */ }
        return null;
    }

    function setSavedClientSourceStatus(clientId, status) {
        if (!clientId) return;
        try {
            if (typeof sessionStorage !== 'undefined') {
                const key = SOURCE_STATUS_PREFIX + clientId;
                const cur = sessionStorage.getItem(key);
                if (status) {
                    if (cur !== status) sessionStorage.setItem(key, status);
                } else if (cur !== null) {
                    sessionStorage.removeItem(key);
                }
            }
        } catch (_) { /* ignore */ }
    }

    function runClientSourceModule() {
        const RULE_ID = 'clientSource';
        const SAVE_RULE_ID = 'clientSourceSave';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(SAVE_RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isClientCardPage() && !PageDetect.isClientCasesPage()) {
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(SAVE_RULE_ID);
            setNotice(RULE_ID, null, '');
            return;
        }

        const currentClientId = getCurrentClientIdFromUrl();

        // === Гілка B: Сторінка «Справи клієнта» (/Case/ClientCases) ===
        if (PageDetect.isClientCasesPage()) {
            blockManager.clearRuleEverywhere(SAVE_RULE_ID);
            const addCaseBtn = DOC.querySelector('#clientCasesRoot .tableControls button.Kias_ButtonPrimary[value="Додати справу"]')
                || findButtonsByText(DOC, ['ДОДАТИ СПРАВУ'])[0]
                || null;
            const controlsBar = DOC.querySelector('#clientCasesRoot .tableControls')
                || DOC.getElementById('clientCasesRoot');
            const cardLink = DOC.querySelector('a.clientCardLink');
            const cardUrl = (cardLink && cardLink.getAttribute('href'))
                || (currentClientId !== 'default' ? `/ClientCard/ClientCard?clientId=${encodeURIComponent(currentClientId)}` : '');

            let status = getSavedClientSourceStatus(currentClientId);

            // Якщо перейшли напряму з журналу клієнтів — робимо одноразовий same-origin GET /ClientCard/ClientCard
            if (status === null && currentClientId !== 'default' && cardUrl && !clientSourceFetchDone.has(currentClientId)) {
                clientSourceFetchDone.add(currentClientId);
                if (typeof fetch === 'function') {
                    fetch(cardUrl, { credentials: 'same-origin' })
                        .then(r => (r.ok ? r.text() : ''))
                        .then(html => {
                            const detected = detectSourceSavedFromClientCardHtml(html);
                            if (detected === 'saved' || detected === 'unset') {
                                setSavedClientSourceStatus(currentClientId, detected);
                                scheduleUpdate();
                            }
                        })
                        .catch(() => { /* fail-open */ });
                }
            }

            if (status === 'skipped') {
                status = 'unset';
                setSavedClientSourceStatus(currentClientId, 'unset');
            }

            if (status === 'unset') {
                const msg = 'Спочатку заповніть і збережіть блок «Джерело, з якого клієнт дізнався про центр» у картці клієнта (п. 22).';
                if (addCaseBtn) blockManager.setBlock(addCaseBtn, RULE_ID, msg);
                if (controlsBar) {
                    upsertBadge(
                        controlsBar,
                        'source-cases-err',
                        'error',
                        msg,
                        cardUrl
                            ? {
                                label: 'Перейти до картки клієнта →',
                                onClick: () => { LOC.href = cardUrl; },
                            }
                            : null
                    );
                }
                setNotice(RULE_ID, 'warn', msg);
            } else {
                if (addCaseBtn) blockManager.clearBlock(addCaseBtn, RULE_ID);
                if (controlsBar) upsertBadge(controlsBar, 'source-cases-err', null, '');
                setNotice(RULE_ID, null, '');
            }
            return;
        }

        // === Гілка A: Картка клієнта (/ClientCard/ClientCard) ===
        // Важливо: у КІАС є два елементи .js-infoSourceControlsRoot — таргетуємо ТОЧНО форму в wrapper!
        const sourceForm = DOC.querySelector('.js-infoSourceControlsRootWrapper form[name="aboutCenterSourceForm"], form[name="aboutCenterSourceForm"]');
        const savedPartial = DOC.querySelector('.js-infoSourceControlsRootWrapper .aboutCenterSourcePartial');
        const casesLink = DOC.querySelector('a.casesPageUrl');
        const casesInfoBox = DOC.querySelector('.clientCasesInfo');

        if (!sourceForm) {
            if (savedPartial && currentClientId !== 'default') {
                setSavedClientSourceStatus(currentClientId, 'saved');
            }
            blockManager.clearRuleEverywhere(RULE_ID);
            blockManager.clearRuleEverywhere(SAVE_RULE_ID);
            if (casesInfoBox) upsertBadge(casesInfoBox, 'source-jump', null, '');
            setNotice(RULE_ID, null, '');
            return;
        }

        // Поле «Джерело» завжди обов'язкове (без можливості пропуску)
        if (currentClientId !== 'default') {
            setSavedClientSourceStatus(currentClientId, 'unset');
        }

        const w1 = sourceForm.querySelector('.Kias_SelectWrapper[data-kiasselecturl*="GetAboutCenterSourceTypeList"]');
        const w2 = sourceForm.querySelector('.Kias_SelectWrapper[data-kiasselecturl*="GetAboutCenterSourceMethodList"]');
        const l1Text = readReactSelectValue(w1);
        const l2Text = readReactSelectValue(w2);
        const l2Disabled = Boolean(w2 && (w2.querySelector('.Select.is-disabled') || w2.querySelector('[aria-disabled="true"]')));

        const state = analyzeClientSourceState(true, l1Text, l2Text, l2Disabled);
        const container = sourceForm.closest('.aboutCenterSourceContainer') || sourceForm;
        const sourceControls = sourceForm.querySelector('.aboutCenterSourceControls') || sourceForm;
        const saveBtn = findButtonsByText(sourceControls, ['ЗБЕРЕГТИ']).find(b => !/ВІДМІН|СКАСУВ/i.test(getElText(b)))
            || Array.from(sourceControls.querySelectorAll('button[type="submit"], input[type="submit"]'))
                .find(b => !/ВІДМІН|СКАСУВ/i.test(getElText(b)))
            || null;

        if (saveBtn) {
            if (!state.canSave) {
                blockManager.setBlock(saveBtn, SAVE_RULE_ID, state.message);
            } else {
                blockManager.clearBlock(saveBtn, SAVE_RULE_ID);
            }
        }

        container.classList.add('kias-helper-section-error');
        upsertBadge(container, 'source-err', state.canSave ? 'warn' : 'error', state.message);

        const topMsg = 'Спочатку заповніть і збережіть блок «Джерело, з якого клієнт дізнався про центр» внизу картки (п. 22).';
        if (casesLink) blockManager.setBlock(casesLink, RULE_ID, topMsg);
        if (casesInfoBox) {
            upsertBadge(
                casesInfoBox,
                'source-jump',
                'warn',
                'Не заповнено блок «Джерело» (п. 22).',
                {
                    label: 'До блоку «Джерело» ↓',
                    onClick: () => {
                        if (container.scrollIntoView) container.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    },
                }
            );
        }
        setNotice(RULE_ID, 'warn', state.message);
    }

    // --- 7.8. Модуль: Контроль документів та заяви БВПД (п. 20.3–20.4, 29.5, 30.5) ---
    function getBvpdDocsSummary() {
        const docSection = DOC.querySelector('.js-caseConfirmDocumentsWrapper, .caseConfirmDocumentTableWrapper');
        const partialContent = DOC.querySelector('[data-partialid="caseConfirmDocumentTablePartial"] [data-partialslot="content"]');
        if (!docSection) return null;
        const rows = Array.from((partialContent || docSection).querySelectorAll('tbody tr'));
        let talonFound = false;
        let talonHasScan = false;
        let missingScanCount = 0;

        for (const row of rows) {
            const txt = normalizeText(getCleanText(row));
            if (!txt || /результатів\s+не\s+знайдено/i.test(txt)) continue;
            const hasScan = /\.(pdf|zip|p7s)\b|видалити/i.test(txt);
            const isOptional = /опціональн/i.test(txt);
            if (/талон\s+про\s+прийняття\s+заяви/i.test(txt)) {
                talonFound = true;
                if (hasScan) talonHasScan = true;
            }
            if (!hasScan && !isOptional) {
                missingScanCount++;
            }
        }
        return { section: docSection, totalRows: rows.length, talonFound, talonHasScan, missingScanCount };
    }

    function runBvpdChecksModule() {
        const RULE_ID = 'bvpdChecks';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseProcessPage() && !PageDetect.isClientCardPage()) {
            setNotice(RULE_ID, null, '');
            return;
        }

        // Підказки комплектності на Картці клієнта (РКК) — НЕ перевіряємо phoneTablePartial,
        // бо на реальній картці 2026-2192464 він порожній навіть за наявного телефону на ClientCases!
        if (PageDetect.isClientCardPage()) {
            const addrContent = DOC.querySelector('[data-partialid="addressTablePartial"] [data-partialslot="content"]');
            const addrTable = DOC.querySelector('.clientAddressTable');
            if (addrTable && addrContent) {
                const hasAddr = normalizeText(getCleanText(addrContent)).length > 3;
                upsertBadge(
                    addrTable,
                    'rkk-addr-hint',
                    hasAddr ? null : 'info',
                    hasAddr ? '' : 'Адреса не внесена (необов’язково для БППД, але обов’язково для БВПД — п. 20.3).'
                );
            }

            const docsContent = DOC.querySelector('[data-partialid="documentsTablePartial"] [data-partialslot="content"]');
            const docsTable = DOC.querySelector('.clientIdDocumentsTable');
            if (docsTable && docsContent) {
                const hasDocs = normalizeText(getCleanText(docsContent)).length > 3;
                upsertBadge(
                    docsTable,
                    'rkk-docs-hint',
                    hasDocs ? null : 'info',
                    hasDocs ? '' : 'Ідентифікуючі документи не внесені (необов’язково для БППД, але обов’язково для БВПД — п. 20.4).'
                );
            }
            return;
        }

        const docsSummary = getBvpdDocsSummary();
        if (docsSummary) {
            if (!docsSummary.talonHasScan && docsSummary.totalRows > 0) {
                upsertBadge(
                    docsSummary.section,
                    'bvpd-talon',
                    'warn',
                    `Перед завершенням прийому (п. 30.5): не завантажено скан «Талон про прийняття заяви про надання БВПД». Без скану/позначки «Опціональний»: ${docsSummary.missingScanCount} док.`
                );
            } else if (docsSummary.missingScanCount > 0) {
                upsertBadge(
                    docsSummary.section,
                    'bvpd-talon',
                    'info',
                    `Документів без скану/позначки «Опціональний»: ${docsSummary.missingScanCount}. Перевірте комплектність перед завершенням прийому.`
                );
            } else {
                upsertBadge(docsSummary.section, 'bvpd-talon', null, '');
            }
        }

        // Оригінальний клас у КІАС містить одруківку "Prevoius" (.js-casePrevoiusResultsFormRoot)
        const serviceSec = DOC.querySelector('.js-casePrevoiusResultsFormRoot, .casePreviousResultsFormContainer');
        if (serviceSec) {
            const serviceText = getCleanText(serviceSec);
            const isBvpdSelected = /прийнято\s+заяву\s+про\s+надання\s+бвпд/i.test(serviceText);
            if (isBvpdSelected) {
                const infoScope = DOC.querySelector('.clientGeneralInfo, .caseClientGeneralInfo, .caseCardHeader');
                const infoText = infoScope ? getCleanText(infoScope) : '';
                const addrMatch = infoText.match(/адреса\s+місця\s+фактичного\s+проживання\s*:\s*([^\n]{0,40})/i);
                const addrEmpty = addrMatch && (!addrMatch[1].trim() || addrMatch[1].trim() === '-');
                const msg = [];
                if (addrEmpty) {
                    msg.push('Увага (п. 20.3–20.4): для БВПД обов’язкові повна адреса проживання та документ, що посвідчує особу (крім ухвал за пп. 9, 24, 25 ч. 1 ст. 14).');
                }
                msg.push('Пам’ятка (п. 29.5): «Захист» і «Представництво» вже включають складання процесуальних документів — не створюйте другу заяву з того ж питання.');
                upsertBadge(serviceSec, 'bvpd-reminder', addrEmpty ? 'warn' : 'info', msg.join(' '));
            } else {
                upsertBadge(serviceSec, 'bvpd-reminder', null, '');
            }
        }
    }

    // --- 7.9. Модуль: Помічник Бек-менеджера (п. 31.3, п. 32.5) ---
    function runBackManagerModule() {
        const RULE_ID = 'backManager';
        if (!SettingsManager.isEnabled(RULE_ID)) {
            setNotice(RULE_ID, null, '');
            return;
        }

        if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseFulfilmentPage()) {
            setNotice(RULE_ID, null, '');
            return;
        }

        const orderSection = DOC.querySelector('.js-orderStatusChangeWrapper, .caseOrderAidStatusChangeTable');
        if (!PageDetect.isCaseFulfilmentPage() && !orderSection) {
            setNotice(RULE_ID, null, '');
            return;
        }
        const orderFormScope = DOC.querySelector('.js-caseOrderCancelFormRoot, .js-caseOrderAcceptFormRoot, .js-caseRedirectOrderFormRoot')
            || orderSection;

        // Нагадування про ухвали суду (п. 31.3) — читаємо очищений текст контейнера (ігноруючи сам бейдж!)
        if (orderSection) {
            const caseContainer = DOC.querySelector('.caseCardContainer, .contentContainer') || DOC.body;
            const cleanCaseText = getCleanText(caseContainer);
            if (/(пункт[иів]?\s*9,?\s*24,?\s*25|ухвал[аи]\s+суду.*ст\.?\s*14)/i.test(cleanCaseText)) {
                upsertBadge(
                    orderSection,
                    'back-court-order',
                    'info',
                    'Пам’ятка (п. 31.3): за наявності ухвали суду за пп. 9, 24, 25 ч. 1 ст. 14 Закону п. 6 (Наказ) НЕ заповнюється — одразу видається доручення.'
                );
            } else {
                upsertBadge(orderSection, 'back-court-order', null, '');
            }
        }

        // Кнопка "+ ПОВ" для листа про повернення (п. 31.3)
        if (orderFormScope) {
            const numInput = findInputByLabel(orderFormScope, 'номер наказу');
            if (numInput && numInput.parentElement && !numInput.parentElement.querySelector('[data-kias-pov="1"]')) {
                const btn = DOC.createElement('button');
                btn.type = 'button';
                btn.setAttribute('data-kias-pov', '1');
                btn.className = 'kias-helper-inline-btn';
                btn.style.marginTop = '4px';
                btn.textContent = '+ індекс ПОВ (повернення, ч. 2 ст. 18)';
                btn.addEventListener('click', () => {
                    const cur = numInput.value.trim();
                    if (!/пов/i.test(cur)) {
                        setNativeInputValue(numInput, cur ? `${cur}-ПОВ` : 'ПОВ');
                    }
                });
                numInput.parentElement.appendChild(btn);
            }
        }

        // Контроль строку 1 робочий день (п. 32.5)
        const deadlineScope = (orderSection && orderSection.parentElement) || orderSection || orderFormScope;
        if (deadlineScope) {
            const dateLabels = ['дата наказу', 'дата доручення', 'дата прийняття'];
            for (const lbl of dateLabels) {
                const di = findInputByLabel(deadlineScope, lbl);
                if (!di || !di.parentElement || !di.value) continue;
                const res = checkNextBusinessDayDeadline(di.value, new Date());
                const badgeId = `back-deadline-${lbl.replace(/\s+/g, '-')}`;
                if (res.isValid && res.isOverdue) {
                    di.classList.add('kias-helper-field-warn');
                    upsertBadge(
                        di.parentElement,
                        badgeId,
                        'warn',
                        `Можливе порушення строку (п. 32.5): документи мають завантажуватися не пізніше наступного робочого дня (${res.deadlineStr}).`
                    );
                } else {
                    di.classList.remove('kias-helper-field-warn');
                    upsertBadge(di.parentElement, badgeId, null, '');
                }
            }
        }
    }

    // --- 7.10. Глобальні перехоплювачі (події, файли, незворотні дії) ---
    function attachGlobalListeners() {
        // A. Блокування кліків та коректне блокування Enter (без поломки інших сторінок і дропдаунів!)
        ['click', 'mousedown', 'pointerdown', 'touchstart'].forEach(eventType => {
            window.addEventListener(eventType, function (event) {
                const blockedTarget = event.target && event.target.closest
                    ? event.target.closest('.kias-helper-btn-blocked')
                    : null;
                if (blockedTarget) {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                }
            }, true);
        });

        window.addEventListener('keydown', function (event) {
            if (event.key !== 'Enter') return;
            const target = event.target;
            let hasBlockedInForm = false;
            if (target && target.closest) {
                const form = target.closest('form');
                if (form && form.querySelector('.kias-helper-btn-blocked')) {
                    hasBlockedInForm = true;
                }
            }
            if (shouldBlockEnterEvent(target, hasBlockedInForm)) {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
            }
        }, true);

        window.addEventListener('submit', function (event) {
            const form = event.target;
            if (form && form.querySelector && form.querySelector('.kias-helper-btn-blocked')) {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
            }
        }, true);

        // Запобіжник: «зробити основним» для РНОКПП за наявності паспорта/свідоцтва
        window.addEventListener('click', function (event) {
            if (!SettingsManager.isEnabled('irreversibleGuards') && !SettingsManager.isEnabled('idPassport')) return;
            const link = event.target && event.target.closest
                ? event.target.closest('a[data-clientdocumentmakedefaultlink]')
                : null;
            if (!link) return;
            const tr = link.closest('tr');
            const tbody = tr ? tr.closest('tbody') : null;
            if (!tr || !tbody) return;
            const cells = tr.querySelectorAll('td');
            const curType = cells[0] ? normalizeText(cells[0].textContent || '') : '';
            if (classifyDocumentType(curType) !== 'rnokpp') return;
            const hasOtherDoc = Array.from(tbody.querySelectorAll('tr')).some(r => {
                if (r === tr) return false;
                const cs = r.querySelectorAll('td');
                const t = cs[0] ? normalizeText(cs[0].textContent || '') : '';
                return t && classifyDocumentType(t) !== 'rnokpp';
            });
            if (!hasOtherDoc) return;
            const ok = window.confirm(
                'Ви впевнені, що хочете зробити РНОКПП основним ідентифікуючим документом замість паспорта/свідоцтва про народження?'
            );
            if (!ok) {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
            }
        }, true);

        // B. Перевірка файлів перед завантаженням (п. 30.2)
        window.addEventListener('change', function (event) {
            if (!SettingsManager.isEnabled('fileUpload')) return;
            const target = event.target;
            if (!target || target.tagName !== 'INPUT' || target.type !== 'file') return;
            if (target.closest && target.closest('#kias-audit-panel, #kias-helper-panel')) return;
            const files = target.files;
            if (!files || files.length === 0) return;

            for (const file of files) {
                const res = validateFileUpload(file.name, file.size);
                if (res.status === 'error') {
                    target.value = '';
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                    showToast(res.message, 'error', res.links);
                    return;
                }
                if (res.status === 'warning') {
                    showToast(res.message, 'warning', res.links);
                }
            }
        }, true);

        // C. Підтвердження незворотних дій (п. 20.3, 22, 30.4, 30.5)
        window.addEventListener('click', function (event) {
            if (!SettingsManager.isEnabled('irreversibleGuards')) return;
            const target = event.target && event.target.closest
                ? event.target.closest('button, input[type="submit"], input[type="button"], a.Kias_ButtonPrimary')
                : null;
            if (!target || target.classList.contains('kias-helper-btn-blocked')) return;
            if (target.closest('#kias-helper-panel') || target.closest('#kias-helper-toggle')) return;

            const txt = getElText(target).toUpperCase();

            // 1) ЗАВЕРШИТИ ПРИЙОМ ДОКУМЕНТІВ (п. 30.5)
            if (txt.includes('ЗАВЕРШИТИ ПРИЙОМ ДОКУМЕНТІВ')) {
                const summary = getBvpdDocsSummary();
                const lines = [
                    'Після завершення прийому документів змінити опис правового питання та категорію суб’єкта БВПД буде НЕМОЖЛИВО (п. 30.5)!',
                ];
                if (summary && !summary.talonHasScan) {
                    lines.push('• УВАГА: Не знайдено завантажений скан «Талон про прийняття заяви про надання БВПД».');
                }
                if (summary && summary.missingScanCount > 0) {
                    lines.push(`• Документів без скану / позначки «Опціональний»: ${summary.missingScanCount}.`);
                }
                lines.push('\nПродовжити завершення прийому?');
                if (!window.confirm(lines.join('\n'))) {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                }
                return;
            }

            // 2) ЗБЕРЕГТИ / ДОДАТИ у блоках «Джерело», E-mail та Телефон (п. 20.3, 22)
            // (для форми документів clientDocumentForm додатковий confirm() не потрібен)
            if (txt === 'ЗБЕРЕГТИ' || txt === 'ДОДАТИ') {
                const sourceSec = DOC.querySelector('.js-infoSourceControlsRootWrapper');
                if (sourceSec && sourceSec.contains(target)) {
                    const ok = window.confirm(
                        '«Джерело, з якого клієнт дізнався про центр» не можна буде змінити або видалити після збереження (п. 22).\nПереконайтесь, що обрано обидва рівні. Зберегти?'
                    );
                    if (!ok) {
                        event.preventDefault();
                        event.stopPropagation();
                        event.stopImmediatePropagation();
                    }
                    return;
                }

                // 3) Незмінний E-mail у РКК (п. 20.3)
                const emailRoot = DOC.querySelector('.js-addClientEmailRoot');
                if (emailRoot && emailRoot.contains(target)) {
                    const emailInput = findField(emailRoot, ['input[type="email"]', 'input[name*="Email"]', 'input[type="text"]'], 'email');
                    if (emailInput && emailInput.value) {
                        const ev = validateEmailQuick(emailInput.value);
                        if (!ev.valid) {
                            const ok = window.confirm(
                                `Увага! E-mail не можна видалити чи змінити після збереження (п. 20.3).\nПроблема: ${ev.reason}\nВсе одно зберегти?`
                            );
                            if (!ok) {
                                event.preventDefault();
                                event.stopPropagation();
                                event.stopImmediatePropagation();
                            }
                        }
                    }
                    return;
                }

                // 4) Незмінний телефон у РКК (п. 20.3)
                const phoneRoot = DOC.querySelector('.js-addClientContactNumberRoot, .clientPhoneFormRoot');
                if (phoneRoot && phoneRoot.contains(target)) {
                    const phoneInput = findField(phoneRoot, ['input[name="PhoneNumber"]', 'input[type="text"]'], 'номер телефону');
                    if (phoneInput && phoneInput.value) {
                        const pv = validatePhoneQuick(phoneInput.value);
                        if (!pv.valid) {
                            const ok = window.confirm(
                                `Увага! Телефон не можна видалити чи змінити після збереження (п. 20.3).\nПроблема: ${pv.reason}\nВсе одно зберегти?`
                            );
                            if (!ok) {
                                event.preventDefault();
                                event.stopPropagation();
                                event.stopImmediatePropagation();
                            }
                        }
                    }
                }
            }
        }, true);

        // D. Захист від випадкового скидання документів при повторному виборі категорії БВПД (п. 30.4)
        window.addEventListener('mousedown', function (event) {
            if (!SettingsManager.isEnabled('irreversibleGuards')) return;
            if (PageDetect.hasKnownPageClass() && !PageDetect.isCaseProcessPage()) return;
            const catSec = event.target && event.target.closest
                ? event.target.closest('.js-caseSocialCategoryWrapper, .js-caseSocialCategoryTypeRoot')
                : null;
            if (!catSec) return;
            if (!event.target.closest('select, .Select-control, [role="combobox"], .Select-clear-zone, .Select-arrow-zone, [class*="indicator"]')) return;

            const summary = getBvpdDocsSummary();
            if (!summary) return;
            const hasUploadedFiles = summary.totalRows > summary.missingScanCount;
            if (hasUploadedFiles) {
                const ok = window.confirm(
                    'УВАГА (п. 30.4)! Повторний вибір категорії суб’єкта права на БВПД видалить список раніше внесених документів та сканів!\nДійсно змінити категорію?'
                );
                if (!ok) {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();
                }
            }
        }, true);
    }

    // =========================================================================
    // 8. Плаваюча панель налаштувань та статусу
    // =========================================================================
    let toggleBtn = null;
    let panelEl = null;

    function createSettingsUI() {
        if (!DOC || !DOC.body || DOC.getElementById('kias-helper-toggle')) return;

        toggleBtn = DOC.createElement('button');
        toggleBtn.id = 'kias-helper-toggle';
        toggleBtn.type = 'button';
        toggleBtn.textContent = 'КІАС ✓';
        toggleBtn.addEventListener('click', () => {
            if (!panelEl) return;
            panelEl.classList.toggle('open');
            renderSettingsPanel();
        });
        DOC.body.appendChild(toggleBtn);

        panelEl = DOC.createElement('div');
        panelEl.id = 'kias-helper-panel';
        DOC.body.appendChild(panelEl);
    }

    function updateToggleBadge() {
        if (!toggleBtn) return;
        const count = blockManager.getActiveBlockerCount();
        if (count > 0) {
            toggleBtn.classList.add('has-errors');
            toggleBtn.textContent = `КІАС • ${count}`;
        } else {
            toggleBtn.classList.remove('has-errors');
            toggleBtn.textContent = 'КІАС ✓';
        }
    }

    function renderSettingsPanel() {
        if (!panelEl) return;
        const settings = SettingsManager.load();
        panelEl.textContent = '';

        const h4 = DOC.createElement('h4');
        const titleSpan = DOC.createElement('span');
        const verLabel = (typeof HELPER_VERSION !== 'undefined') ? HELPER_VERSION : '1.5.5';
        const hasShev = (typeof EMBEDDED_SHEVCHENKO !== 'undefined' && EMBEDDED_SHEVCHENKO && typeof EMBEDDED_SHEVCHENKO.detectGender === 'function');
        const shevVer = (typeof SHEVCHENKO_VERSION !== 'undefined') ? SHEVCHENKO_VERSION : '4.0.3';
        titleSpan.textContent = `КІАС Помічник v${verLabel}`;
        if (hasShev) {
            const badge = DOC.createElement('span');
            badge.style.cssText = 'margin-left:6px; padding:1px 6px; font-size:10px; font-weight:600; border-radius:999px; background:#d1e7dd; color:#0f5132; vertical-align:middle;';
            badge.textContent = `shevchenko ${shevVer} локально`;
            titleSpan.appendChild(badge);
        }
        const closeBtn = DOC.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'kias-helper-inline-btn';
        closeBtn.textContent = '✕';
        closeBtn.addEventListener('click', () => panelEl.classList.remove('open'));
        h4.appendChild(titleSpan);
        h4.appendChild(closeBtn);
        panelEl.appendChild(h4);

        // Рольові профілі
        const profRow = DOC.createElement('div');
        profRow.className = 'kias-profile-row';
        for (const [id, prof] of Object.entries(ROLE_PROFILES)) {
            const btn = DOC.createElement('button');
            btn.type = 'button';
            btn.className = 'kias-profile-btn' + (settings.profile === id ? ' active' : '');
            btn.textContent = prof.label;
            btn.addEventListener('click', () => {
                SettingsManager.applyProfile(id);
                renderSettingsPanel();
                scheduleUpdate();
            });
            profRow.appendChild(btn);
        }
        panelEl.appendChild(profRow);

        // Перемикачі модулів
        const modList = DOC.createElement('div');
        modList.className = 'kias-mod-list';
        for (const m of MODULE_DEFS) {
            const lbl = DOC.createElement('label');
            lbl.className = 'kias-mod-item';
            const cb = DOC.createElement('input');
            cb.type = 'checkbox';
            cb.checked = Boolean(settings.modules[m.key]);
            cb.addEventListener('change', () => {
                SettingsManager.setModuleEnabled(m.key, cb.checked);
                scheduleUpdate();
            });
            const nameSpan = DOC.createElement('span');
            nameSpan.textContent = m.label;
            const refSpan = DOC.createElement('span');
            refSpan.className = 'kias-ref';
            refSpan.textContent = m.ref;
            lbl.appendChild(cb);
            lbl.appendChild(nameSpan);
            lbl.appendChild(refSpan);
            modList.appendChild(lbl);
        }

        // Суворий режим HelpCrunch URL
        const hcStrictLbl = DOC.createElement('label');
        hcStrictLbl.className = 'kias-mod-item';
        const hcStrictCb = DOC.createElement('input');
        hcStrictCb.type = 'checkbox';
        hcStrictCb.checked = Boolean(settings.helpcrunchStrictLink);
        hcStrictCb.addEventListener('change', () => {
            SettingsManager.setStrictHelpCrunchLink(hcStrictCb.checked);
            scheduleUpdate();
        });
        const hcStrictSpan = DOC.createElement('span');
        hcStrictSpan.textContent = 'Блокувати без посилання HelpCrunch (п. 28)';
        hcStrictLbl.appendChild(hcStrictCb);
        hcStrictLbl.appendChild(hcStrictSpan);
        modList.appendChild(hcStrictLbl);

        panelEl.appendChild(modList);

        // Поточні активні блокування/попередження
        const statusBox = DOC.createElement('div');
        statusBox.className = 'kias-status-box';
        const blockers = blockManager.getActiveSummaryList();
        const notices = Array.from(pageNotices.values());
        if (blockers.length === 0 && notices.length === 0) {
            const ok = DOC.createElement('div');
            ok.style.color = '#198754';
            ok.textContent = 'Активних блокувань на цій сторінці немає.';
            statusBox.appendChild(ok);
        } else {
            const head = DOC.createElement('strong');
            head.textContent = `Активні зауваження (${blockers.length}):`;
            statusBox.appendChild(head);
            const ul = DOC.createElement('ul');
            ul.style.cssText = 'margin:4px 0 0 16px; padding:0;';
            for (const b of blockers) {
                const li = DOC.createElement('li');
                li.style.color = '#842029';
                li.textContent = b.reason;
                ul.appendChild(li);
            }
            for (const n of notices) {
                if (blockers.some(b => b.reason === n.text)) continue;
                const li = DOC.createElement('li');
                li.style.color = '#664d03';
                li.textContent = n.text;
                ul.appendChild(li);
            }
            statusBox.appendChild(ul);
        }
        panelEl.appendChild(statusBox);

        const updateRow = DOC.createElement('div');
        updateRow.style.cssText = 'display:flex; justify-content:flex-end; margin-top:8px;';
        const updateBtn = DOC.createElement('button');
        updateBtn.type = 'button';
        updateBtn.textContent = '🔄 Оновити скрипт';
        updateBtn.style.cssText = 'padding:4px 10px; font-size:11px; border:1px solid #0d6efd; border-radius:6px; background:#fff; color:#0d6efd; cursor:pointer; font-weight:600;';
        updateBtn.addEventListener('click', () => {
            if (typeof window !== 'undefined' && typeof window.open === 'function') {
                window.open('https://raw.githubusercontent.com/visperin89-glitch/kias-helper/main/dist/kias-helper.user.js', '_blank', 'noopener,noreferrer');
            }
        });
        updateRow.appendChild(updateBtn);
        panelEl.appendChild(updateRow);
    }

    // =========================================================================
    // 9. Режим для HelpCrunch (https://legalaid.helpcrunch.com/*)
    // =========================================================================
    function extractHelpCrunchData() {
        const url = normalizeHelpCrunchUrl(LOC.href) || '';
        const text = DOC.body ? (DOC.body.innerText || DOC.body.textContent || '') : '';

        let messengerId = '';
        let platform = '';

        const tg = text.match(/Telegram\s*ID\s*[:\s]*(\d{4,})/i);
        const ig = text.match(/Instagram\s*ID\s*[:\s]*(\d{4,})/i);
        const fb = text.match(/Facebook\s*ID\s*[:\s]*(\d{4,})/i);

        if (tg) { messengerId = tg[1]; platform = 'Telegram'; }
        else if (ig) { messengerId = ig[1]; platform = 'Instagram'; }
        else if (fb) { messengerId = fb[1]; platform = 'Facebook'; }

        const phoneMatch = text.match(/\+?380[\d\s\-()]{9,}/);
        const phone = phoneMatch ? phoneMatch[0].trim() : '';

        return {
            url,
            messengerId,
            platform,
            phone,
            timestamp: Date.now(),
        };
    }

    function bootHelpCrunch() {
        injectStyles();
        if (DOC.getElementById('kias-helper-hc-copy-btn')) return;

        const btn = DOC.createElement('button');
        btn.id = 'kias-helper-hc-copy-btn';
        btn.type = 'button';
        btn.textContent = '📋 Скопіювати для КІАС';
        btn.addEventListener('click', () => {
            const data = extractHelpCrunchData();
            Storage.set(HELPCRUNCH_PAYLOAD_KEY, data);

            if (data.url && typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(data.url).catch(() => {});
            }

            const parts = [];
            if (data.url) parts.push('посилання на чат');
            if (data.messengerId) parts.push(`${data.platform} ID: ${data.messengerId}`);
            if (data.phone) parts.push(`тел.: ${data.phone}`);

            showToast(
                parts.length > 0
                    ? `Збережено для КІАС: ${parts.join(', ')}`
                    : 'Дані чату не знайдено на цій сторінці. Відкрийте конкретний діалог.',
                parts.length > 0 ? 'success' : 'warning'
            );
        });
        DOC.body.appendChild(btn);
    }

    // =========================================================================
    // 10. Єдиний цикл оновлення (MutationObserver + debounce + fallback)
    // =========================================================================
    const KIAS_MODULES = [
        runCharacteristicModule,
        runGenderModule,
        runClientSourceModule,
        runHomoglyphsModule,
        runHelpCrunchKiasModule,
        runIssueTextModule,
        runIdPassportModule,
        runPartnersAndKpdModule,
        runBvpdChecksModule,
        runBackManagerModule,
    ];

    let updateTimer = null;
    let isUpdating = false;

    function runAllModules() {
        if (isUpdating || !DOC || !DOC.body) return;
        isUpdating = true;
        try {
            for (const fn of KIAS_MODULES) {
                try {
                    fn();
                } catch (err) {
                    debugLog('Module error:', fn.name, err);
                }
            }
            blockManager.pruneDisconnected();
            updateToggleBadge();
            if (panelEl && panelEl.classList.contains('open')) {
                renderSettingsPanel();
            }
        } finally {
            isUpdating = false;
        }
    }

    function scheduleUpdate() {
        if (updateTimer) clearTimeout(updateTimer);
        updateTimer = setTimeout(runAllModules, 150);
    }

    function isHelperMutation(m) {
        if (!m) return true;
        if (isOwnHelperNode(m.target)) return true;
        if (m.type === 'childList') {
            const added = m.addedNodes ? Array.from(m.addedNodes) : [];
            const removed = m.removedNodes ? Array.from(m.removedNodes) : [];
            if (added.length + removed.length > 0 &&
                added.every(isOwnHelperNode) &&
                removed.every(isOwnHelperNode)) {
                return true;
            }
        }
        return false;
    }

    function bootKias() {
        injectStyles();
        createSettingsUI();
        attachGlobalListeners();

        // Слухаємо ввод та зміни
        DOC.addEventListener('input', scheduleUpdate, true);
        DOC.addEventListener('change', scheduleUpdate, true);
        DOC.addEventListener('focusout', ev => {
            if (ev && ev.target && ev.target.dataset) {
                ev.target.dataset.kiasTouched = '1';
            }
            scheduleUpdate();
        }, true);
        DOC.addEventListener('visibilitychange', () => {
            if (!DOC.hidden) scheduleUpdate();
        });

        // Спостерігач за DOM (ігнорує власні бейджі, панель та тости!)
        if (typeof MutationObserver !== 'undefined' && DOC.body) {
            const observer = new MutationObserver(mutations => {
                if (!mutations.every(isHelperMutation)) scheduleUpdate();
            });
            observer.observe(DOC.body, { childList: true, subtree: true, characterData: false });
        }

        runAllModules();
        // Легкий fallback-таймер (пауза у фонових вкладках!)
        setInterval(() => {
            if (DOC && DOC.hidden) return;
            runAllModules();
        }, 1500);
    }

    // =========================================================================
    // 11. Точка входу та експорт для тестів Node.js
    // =========================================================================
    if (IS_TEST) {
        globalThis.__KIAS_HELPER_API__ = {
            normalizeText,
            normalizeLabel,
            getCleanText,
            isOwnHelperNode,
            analyzeCharacteristicContent,
            detectGender,
            detectGenderHybrid,
            hasShevchenko: Boolean(typeof EMBEDDED_SHEVCHENKO !== 'undefined' && EMBEDDED_SHEVCHENKO && typeof EMBEDDED_SHEVCHENKO.detectGender === 'function'),
            shevchenkoVersion: (typeof SHEVCHENKO_VERSION !== 'undefined') ? SHEVCHENKO_VERSION : null,
            version: (typeof HELPER_VERSION !== 'undefined') ? HELPER_VERSION : '1.5.5',
            isSupportedHost,
            isSpecialAnonymousClient,
            analyzeClientSourceState,
            parseClientCardGeneralInfo,
            detectSourceSavedFromClientCardHtml,
            detectHomoglyphs,
            fixHomoglyphs,
            validateUkrainianNameField,
            checkNameWithShevchenko,
            normalizeHelpCrunchUrl,
            buildHelpCrunchClientData,
            formatYearOnlyDate,
            validateIssueText,
            validateIdPassport,
            parseStrictUkDate,
            decodeRnokpp,
            suggestRnokppCorrection,
            classifyDocumentType,
            getDocumentFormatHint,
            parseDocumentTableSeriesNumber,
            parseDocumentTableDates,
            getDocumentCanonicalKey,
            validateClientDocument,
            auditClientDocumentRow,
            validateFileUpload,
            checkNextBusinessDayDeadline,
            validateEmailQuick,
            validatePhoneQuick,
            BlockManager,
            shouldBlockEnterEvent,
            SettingsManager,
            ROLE_PROFILES,
            MODULE_DEFS,
        };
    }

    function logStartup(mode) {
        if (typeof console !== 'undefined' && console.info) {
            const ver = (typeof HELPER_VERSION !== 'undefined') ? HELPER_VERSION : '1.5.5';
            const hasShev = Boolean(
                typeof EMBEDDED_SHEVCHENKO !== 'undefined' &&
                EMBEDDED_SHEVCHENKO &&
                typeof EMBEDDED_SHEVCHENKO.detectGender === 'function'
            );
            console.info(`[KIAS Helper] v${ver} активний (${mode}) | shevchenko: ${hasShev ? 'локально' : 'резервна евристика'}`);
        }
    }

    function isSupportedHost(hostname) {
        const h = String(hostname || '').trim().toLowerCase();
        if (!h) return null;
        if (h === 'legalaid.helpcrunch.com' || h.endsWith('.helpcrunch.com')) {
            return 'helpcrunch';
        }
        if (/(^|[.-])kias/i.test(h)) {
            return 'kias';
        }
        return null;
    }

    function startHelper() {
        if (!DOC || !DOC.body) return;
        try {
            if (typeof window !== 'undefined' && window.top && window.self !== window.top) {
                return;
            }
        } catch (_) {
            return;
        }
        const mode = isSupportedHost(LOC.hostname);
        if (mode === 'helpcrunch') {
            bootHelpCrunch();
            logStartup('HelpCrunch');
        } else if (mode === 'kias') {
            bootKias();
            logStartup('КІАС');
        }
    }

    if (!SKIP_BOOT && DOC) {
        if (DOC.body) {
            startHelper();
        } else if (typeof DOC.addEventListener === 'function') {
            DOC.addEventListener('DOMContentLoaded', startHelper, { once: true });
        }
    }

})();
