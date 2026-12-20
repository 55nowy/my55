/* ============================================================
 *   55sekund — SKLEP: UBRANIA NA CIAŁO (cialo)
 *   Plik edytujesz Ty. Ładuj PO sklep55.js (rdzeń z pomocnikami).
 *   Waluta: jabłka 🍎. Jedna wygrana = 1 🍎, więc ceny są małe:
 *   zwykła rzecz 1–3 🍎, ładna 3–10, legendarna 20–100. cena:0 = darmowe.
 *   Każdy wpis MUSI mieć unikalne "id" (małe litery, cyfry, _ ; max 24 znaki).
 * ============================================================ */
(window.S55_UBRANIA=window.S55_UBRANIA||[]).push(
{id:"skrzydla_n", back:true, slot:"cialo", n:"Skrzydła motyla", cena:5, svg:'<g transform="translate(34 -154) scale(1.25)"><path d="M72 438 C32 396 10 420 26 448 C18 464 38 476 62 456Z" fill="#a855f7" stroke="#6b21a8" stroke-width="2"/><circle cx="38" cy="432" r="5" fill="#facc15"/><circle cx="42" cy="452" r="3.5" fill="#38bdf8"/></g>'},
{id:"skrzydla_a", back:true, slot:"cialo", n:"Skrzydła anioła", cena:5, svg:'<g transform="translate(34 -154) scale(1.25)"><path d="M72 436 C40 400 18 410 10 442 C24 440 36 448 48 462 C58 452 68 448 76 446Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M26 426 Q42 432 52 442 M20 436 Q38 442 46 452" fill="none" stroke="#cbd5e1" stroke-width="1.5"/></g>'},
{id:"sp_skr_og", back:true, slot:"cialo", n:"🔥 Skrzydła Feniksa", cena:28, svg:'<g transform="translate(34 -154) scale(1.25)"><path d="M76 438 C32 384 6 404 12 444 C26 438 38 450 52 466 C64 454 72 448 80 446Z" fill="#ea580c" stroke="#fef08a" stroke-width="2"/><path d="M68 440 C42 406 24 416 26 440 C38 438 48 446 58 456Z" fill="#facc15"/></g>'},
{id:"sp_skr_sm", back:true, slot:"cialo", n:"🐉 Skrzydła Smoka", cena:42, svg:'<g transform="translate(34 -154) scale(1.25)"><path d="M74 438 C46 392 14 398 4 436 L22 432 L26 452 L44 446 L52 466 L76 448Z" fill="#0f172a" stroke="#a855f7" stroke-width="2.5"/><path d="M74 438 L22 432 M74 438 L44 446" stroke="#c084fc" stroke-width="1.5"/></g>'},
{id:"sp_skr_bg", back:true, slot:"cialo", n:"✨ Skrzydła Serafina", cena:80, svg:'<g transform="translate(34 -154) scale(1.25)"><path d="M76 436 C28 368 4 388 8 440 C26 432 40 448 54 468 C66 454 74 446 82 444Z" fill="#fef08a" stroke="#fff" stroke-width="2.5"/><path d="M70 444 C36 420 18 442 30 472 C46 462 60 456 76 452Z" fill="#f8fafc" stroke="#facc15" stroke-width="2"/><circle cx="28" cy="410" r="4" fill="#38bdf8"/><circle cx="44" cy="436" r="3" fill="#ec4899"/></g>'},
{id:"sweter", slot:"cialo", n:"Sweter w paski", cena:2, svg:S55H.shirt("#16a34a",'<path d="M36 432 Q96 428 156 434 M36 444 Q96 440 156 446 M36 456 Q96 452 156 458 M36 468 Q96 464 156 470 M36 480 Q96 476 156 482" stroke="#fff" stroke-width="4.5" opacity=".9" fill="none"/>')},
{id:"b_bluz_bial", slot:"cialo", n:"Biała koszulka", cena:1, svg:S55H.shirt("#f8fafc",'')},
{id:"b_bluz_szar", slot:"cialo", n:"Szara koszulka", cena:1, svg:S55H.shirt("#94a3b8",'')},
{id:"b_bluz_nieb", slot:"cialo", n:"Niebieska koszulka", cena:1, svg:S55H.shirt("#3b82f6",'')},
{id:"b_bluz_ziel", slot:"cialo", n:"Zielona koszulka", cena:1, svg:S55H.shirt("#22c55e",'')},
{id:"b_bluz_zolt", slot:"cialo", n:"Żółta koszulka", cena:1, svg:S55H.shirt("#facc15",'')},
{id:"b_bluz_roz", slot:"cialo", n:"Różowa koszulka", cena:1, svg:S55H.shirt("#f472b6",'')},
{id:"b_bluz_fiol", slot:"cialo", n:"Fioletowa koszulka", cena:1, svg:S55H.shirt("#a855f7",'')},
{id:"kamizelka", slot:"cialo", n:"Kamizelka odblaskowa", cena:2, svg:S55H.shirt("#a3e635",'<path d="M36 448 H156 M36 464 H156" stroke="#f8fafc" stroke-width="5"/><path d="M96 420 V490" stroke="#65a30d" stroke-width="2"/>')},
{id:"koszulka_p", slot:"cialo", n:"Koszulka w serce", cena:2, svg:S55H.shirt("#f8fafc",'<path d="M96 462 C84 452 84 440 96 447 C108 440 108 452 96 462Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>')},
{id:"bluza_czerw", slot:"cialo", n:"Czerwona bluza", cena:3, svg:S55H.shirt("#dc2626",'<rect x="82" y="452" width="30" height="16" rx="4" fill="#991b1b" opacity=".6"/><path d="M92 424 v12 M100 424 v12" stroke="#fecaca" stroke-width="1.6" stroke-linecap="round"/>')},
{id:"bluza_cz", slot:"cialo", n:"Czarna bluza", cena:3, svg:S55H.shirt("#1e293b",'<path d="M36 446 H156" stroke="#38bdf8" stroke-width="3" opacity=".85"/><rect x="82" y="456" width="30" height="14" rx="4" fill="#0f172a" opacity=".7"/>')},
{id:"sp_zbroja_g", slot:"cialo", n:"⚡ Boska Zbroja", cena:56, svg:S55H.shirt("#facc15",'<path d="M96 424 L84 450 L96 450 L88 476 L110 444 L97 444 Z" fill="#38bdf8" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M36 436 H156" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>')},
{id:"plecak", slot:"cialo", neck:"pack", n:"Plecak", cena:2, svg:S55H.pack("#0ea5e9","#0284c7","#38bdf8")},
{id:"b_plec_ziel", slot:"cialo", neck:"pack", n:"Zielony plecak", cena:1, svg:S55H.pack("#16a34a","#15803d","#4ade80")},
{id:"b_plec_cz", slot:"cialo", neck:"pack", n:"Czarny plecak", cena:1, svg:S55H.pack("#1e293b","#0f172a","#475569")},
{id:"b_plec_zolt", slot:"cialo", neck:"pack", n:"Żółty plecak", cena:1, svg:S55H.pack("#eab308","#ca8a04","#fde047")},
{id:"plecak_roz", slot:"cialo", neck:"pack", n:"Różowy plecak", cena:2, svg:S55H.pack("#ec4899","#be185d","#f9a8d4")},
{id:"b_plec_fiol", slot:"cialo", neck:"pack", n:"Fioletowy plecak", cena:2, svg:S55H.pack("#8b5cf6","#6d28d9","#c4b5fd")},
{id:"plecak_zl", slot:"cialo", neck:"pack", n:"Złoty plecak", cena:4, svg:S55H.pack("#facc15","#eab308","#fef08a","#a16207")},
{id:"b_plec_smiglo", slot:"cialo", neck:"pack", n:"Plecak ze śmigłem", cena:9, svg:'<rect x="-15.5" y="-9" width="31" height="4" rx="2" fill="#475569"/><rect x="-15.5" y="9" width="31" height="4" rx="2" fill="#475569"/><rect x="-12.5" y="-14" width="25" height="32" rx="7" fill="#64748b" stroke="#334155" stroke-width="1.2"/><rect x="-8" y="0" width="16" height="12" rx="3" fill="#94a3b8" stroke="#334155" stroke-width=".9"/><circle cx="0" cy="-6" r="3" fill="#ef4444" stroke="#7f1d1d" stroke-width=".8"/><rect x="-1.6" y="-24" width="3.2" height="10" fill="#475569"/><ellipse cx="0" cy="-25" rx="26" ry="2.6" fill="#334155" opacity=".85"><animate attributeName="rx" values="26;4;26" dur=".28s" repeatCount="indefinite"/></ellipse><circle cx="0" cy="-25" r="2.4" fill="#fde047"/>'},
{id:"jetpack", slot:"cialo", neck:"pack", n:"Plecak odrzutowy", cena:8, svg:S55H.jet("#94a3b8","#ef4444","#f97316","#fef08a")},
{id:"sp_jet_turbo", slot:"cialo", neck:"pack", n:"🚀 Jetpack Turbo", cena:22, svg:S55H.jet("#1e293b","#38bdf8","#22d3ee","#ffffff")},
{id:"peleryna", slot:"cialo", neck:"cape", n:"Peleryna superbohatera", cena:4, c:"#dc2626", c2:"#991b1b", tr:"#facc15", gem:"#fde047", deco:"bolt"},
{id:"b_pel_nieb", slot:"cialo", neck:"cape", n:"Niebieska peleryna", cena:2, c:"#2563eb", c2:"#1e40af", tr:"#93c5fd", gem:"#fde047"},
{id:"b_pel_ziel", slot:"cialo", neck:"cape", n:"Zielona peleryna", cena:2, c:"#16a34a", c2:"#166534", tr:"#bbf7d0", gem:"#fde047"},
{id:"b_pel_roz", slot:"cialo", neck:"cape", n:"Różowa peleryna", cena:2, c:"#ec4899", c2:"#9d174d", tr:"#fbcfe8", gem:"#fff"},
{id:"b_pel_cz", slot:"cialo", neck:"cape", n:"Peleryna wampira", cena:3, c:"#1e1b2e", c2:"#dc2626", tr:"#7f1d1d", gem:"#ef4444"},
{id:"peleryna_f", slot:"cialo", neck:"cape", n:"Peleryna maga", cena:5, c:"#5b21b6", c2:"#3b0764", tr:"#facc15", gem:"#38bdf8", deco:"stars"},
{id:"b_pel_tecza", slot:"cialo", neck:"cape", n:"Tęczowa peleryna", cena:6, c:"#ef4444", c2:"#7c3aed", tr:"#fff", gem:"#fff", deco:"rainbow"},
{id:"sp_pel_zl", slot:"cialo", neck:"cape", n:"👑 Królewska peleryna", cena:16, c:"#991b1b", c2:"#7f1d1d", tr:"#f8fafc", gem:"#facc15", deco:"ermine"},
{id:"hawajska", slot:"cialo", n:"Koszula hawajska", cena:2, svg:S55H.shirt("#0ea5e9",'<g fill="#fb7185"><circle cx="64" cy="440" r="5"/><circle cx="104" cy="456" r="5.5"/><circle cx="130" cy="436" r="4.5"/><circle cx="78" cy="468" r="4.5"/></g><g fill="#fde047"><circle cx="64" cy="440" r="1.8"/><circle cx="104" cy="456" r="2"/><circle cx="130" cy="436" r="1.6"/><circle cx="78" cy="468" r="1.6"/></g><g fill="#22c55e"><ellipse cx="84" cy="446" rx="5" ry="2.4" transform="rotate(-30 84 446)"/><ellipse cx="118" cy="468" rx="5" ry="2.4" transform="rotate(20 118 468)"/></g>')},
{id:"marynarka", slot:"cialo", n:"Marynarskie paski", cena:2, svg:S55H.shirt("#f8fafc",'<path d="M36 430 H156 M36 442 H156 M36 454 H156 M36 466 H156 M36 478 H156" stroke="#2563eb" stroke-width="5"/>')},
{id:"jeansowa", slot:"cialo", n:"Kurtka jeansowa", cena:3, svg:S55H.shirt("#3b82f6",'<path d="M96 420 V490" stroke="#1e3a8a" stroke-width="2"/><rect x="108" y="440" width="16" height="12" rx="2" fill="#2563eb" stroke="#1e3a8a"/><circle cx="116" cy="446" r="1.6" fill="#facc15"/><path d="M60 450 H80" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="3 2"/>')},
{id:"kropki_suk", slot:"cialo", n:"Sukienka w kropki", cena:3, svg:S55H.shirt("#dc2626",'<g fill="#fff"><circle cx="58" cy="440" r="4"/><circle cx="82" cy="452" r="4"/><circle cx="106" cy="438" r="4"/><circle cx="130" cy="452" r="4"/><circle cx="70" cy="470" r="4"/><circle cx="96" cy="474" r="4"/><circle cx="122" cy="474" r="4"/></g>')},
{id:"zbroja_r", slot:"cialo", n:"Zbroja rycerska", cena:8, svg:S55H.shirt("#cbd5e1",'<path d="M36 436 H156 M36 452 H156 M36 468 H156" stroke="#64748b" stroke-width="2"/><path d="M66 410 V492 M96 410 V492 M126 410 V492" stroke="#94a3b8" stroke-width="1.6"/><circle cx="96" cy="444" r="6" fill="#facc15" stroke="#a16207"/><path d="M96 439 v10 M91 444 h10" stroke="#a16207" stroke-width="1.6"/>')}
);
