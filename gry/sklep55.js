/* ============================================================
 *   55sekund — SKLEP: RDZEŃ (pomocniki do rysowania + puste listy)
 *   ------------------------------------------------------------
 *   Ten plik ładuj PIERWSZY. Towary są w osobnych plikach, po jednym na kategorię:
 *     sklep55-tla.js    — tła
 *     sklep55-glowa.js  — nakrycia głowy
 *     sklep55-twarz.js  — twarz
 *     sklep55-szyja.js  — szyja (szaliki, plecaki, peleryny)
 *     sklep55-cialo.js  — ubrania na ciało
 *     sklep55-buty.js   — buty
 *     sklep55-farba.js  — farba żyrafy
 *   Waluta: jabłka 🍎 — WYGRANA = 1 🍎 (Pytania Dnia też 1 🍎 za wygraną).
 *   Pierwsze tło w sklep55-tla.js jest domyślne (Słoneczne południe),
 *   pierwsza farba z ceną 0 w sklep55-farba.js to domyślny kolor żyrafy.
 * ============================================================ */
window.S55_TLA = window.S55_TLA || [];
window.S55_UBRANIA = window.S55_UBRANIA || [];

/* ============================================================
 *   POMOCNIKI do rysowania (zwykle nie musisz tego ruszać)
 *   ------------------------------------------------------------
 *   Plecaki/jetpacki:  neck:"pack"  — rysunek we współrzędnych lokalnych,
 *     (0,0) = środek szyi, oś Y rośnie w dół szyi, szyja ma ok. 28 szerokości.
 *   Peleryny:          neck:"cape"  — gra sama układa je WZDŁUŻ szyi
 *     pola: c (kolor), c2 (podszewka), tr (lamówka), gem (klejnot), deco (wzór)
 *   Buty:              slot:"buty"  — rysunek JEDNEGO buta, (0,0) = środek kopyta
 *     na ziemi, przód buta jest po prawej. Gra sama ubiera wszystkie 4 nogi.
 *   Farba:             slot:"farba" — c / fur / g (gradient), sp (łatki), pat (wzór)
 * ============================================================ */
var S55H={
  dk:function(c,k){k=k==null?.62:k;c=String(c).replace("#","");if(c.length===3)c=c.replace(/./g,"$&$&");var o="#";for(var i=0;i<3;i++){o+=("0"+Math.round(parseInt(c.substr(i*2,2),16)*k).toString(16)).slice(-2)}return o},
  pack:function(a,b,c,k){k=k||"#475569";var d=S55H.dk;
    return '<rect x="-15.5" y="-13" width="31" height="4.2" rx="2" fill="'+k+'"/><rect x="-15.5" y="9" width="31" height="4.2" rx="2" fill="'+k+'"/>'+
    '<rect x="-12.5" y="-18" width="25" height="36" rx="8" fill="'+a+'" stroke="'+d(a)+'" stroke-width="1.2"/>'+
    '<path d="M-12.5 -8 Q0 -2 12.5 -8 L12.5 -12 Q12 -18 6 -18 L-6 -18 Q-12 -18 -12.5 -12Z" fill="'+c+'"/>'+
    '<rect x="-8" y="3" width="16" height="11" rx="3.5" fill="'+b+'" stroke="'+d(b)+'" stroke-width=".9"/><path d="M-8 8.5 h16" stroke="'+d(b)+'" stroke-width=".9"/>'+
    '<rect x="-2" y="-9" width="4" height="5" rx="1.2" fill="#facc15" stroke="#a16207" stroke-width=".7"/><path d="M-9 -14 Q-9 -16 -7 -15.5" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" fill="none" stroke-linecap="round"/>'},
  jet:function(body,nose,fl1,fl2){return '<rect x="-15.5" y="-12" width="31" height="4" rx="2" fill="#475569"/><rect x="-15.5" y="6" width="31" height="4" rx="2" fill="#475569"/>'+
    '<path d="M-11 19 Q-8 44 -5 19Z" fill="'+fl1+'"/><path d="M5 19 Q8 44 11 19Z" fill="'+fl1+'"/><path d="M-9.4 19 Q-8 33 -6.6 19Z" fill="'+fl2+'"/><path d="M6.6 19 Q8 33 9.4 19Z" fill="'+fl2+'"/>'+
    '<rect x="-14.5" y="-16" width="12" height="32" rx="5" fill="'+body+'" stroke="#334155" stroke-width="1.1"/><rect x="2.5" y="-16" width="12" height="32" rx="5" fill="'+body+'" stroke="#334155" stroke-width="1.1"/>'+
    '<path d="M-14.5 -12 Q-8.5 -26 -2.5 -12Z" fill="'+nose+'" stroke="#7f1d1d" stroke-width=".8"/><path d="M2.5 -12 Q8.5 -26 14.5 -12Z" fill="'+nose+'" stroke="#7f1d1d" stroke-width=".8"/>'+
    '<rect x="-12.5" y="16" width="8" height="4" rx="1.4" fill="#334155"/><rect x="4.5" y="16" width="8" height="4" rx="1.4" fill="#334155"/><path d="M-11 -9 v16 M5.5 -9 v16" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>'},
  shirt:function(f,x){return '<clipPath id="bcl"><path d="M40 446 C38 426 60 418 92 420 C118 418 140 414 149 438 C154 464 130 486 96 486 C60 488 40 474 40 446Z"/></clipPath>'+
    '<g clip-path="url(#bcl)"><path d="M36 410 H156 V496 H36Z" fill="'+f+'"/>'+(x||"")+'<path d="M36 468 C70 492 124 494 156 466 L156 496 L36 496Z" fill="#000" opacity=".14"/><path d="M50 430 C80 418 120 418 146 432" stroke="#fff" stroke-opacity=".38" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>'+
    '<path d="M40 446 C38 426 60 418 92 420 C118 418 140 414 149 438 C154 464 130 486 96 486 C60 488 40 474 40 446Z" fill="none" stroke="#000" stroke-opacity=".32" stroke-width="1.4"/>'},
  sneaker:function(c,sole,lace,toe){var d=S55H.dk(c,.55);return '<path d="M-10 -3 L-10 -12 Q-10 -15 -6.5 -15 L6 -15 L6.5 -10.5 Q15 -9.5 16.5 -4 L16.5 -3Z" fill="'+c+'" stroke="'+d+'" stroke-width="1.1" stroke-linejoin="round"/>'+
    '<path d="M11 -9.6 Q16 -8.6 16.5 -3.5 L10.5 -3.5Z" fill="'+(toe||"#fff")+'" opacity=".6"/><rect x="-10.6" y="-3.4" width="27.6" height="4" rx="1.9" fill="'+sole+'" stroke="'+d+'" stroke-width=".9"/>'+
    '<path d="M6.6 -10.2 l3.4 -2.2 M8.6 -8.3 l3.6 -2.2" stroke="'+(lace||"#fff")+'" stroke-width="1.3" stroke-linecap="round"/>'},
  hightop:function(c,sole,lace,patch){var d=S55H.dk(c,.55);return '<path d="M-10 -3 L-10 -23 Q-10 -25 -7.5 -25 L8 -25 L8 -11 Q15.5 -10 16.5 -4 L16.5 -3Z" fill="'+c+'" stroke="'+d+'" stroke-width="1.1" stroke-linejoin="round"/>'+
    '<circle cx="-1" cy="-15" r="4" fill="'+(patch||"#fff")+'" stroke="'+d+'" stroke-width=".7"/><path d="M-1 -17.6 l.9 1.8 2 .3 -1.4 1.4 .3 2 -1.8 -.9 -1.8 .9 .3 -2 -1.4 -1.4 2 -.3z" fill="'+d+'"/>'+
    '<path d="M11 -9.6 Q16 -8.6 16.5 -3.5 L10.5 -3.5Z" fill="#fff" opacity=".6"/><rect x="-10.6" y="-3.4" width="27.6" height="4" rx="1.9" fill="'+sole+'" stroke="'+d+'" stroke-width=".9"/>'+
    '<path d="M-6 -23 h12 M-6 -20 h12" stroke="'+(lace||"#fff")+'" stroke-width="1.2" stroke-linecap="round" opacity=".85"/>'}
};
