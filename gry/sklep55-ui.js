/* ============================================================
 *   55sekund — SKLEP: INTERFEJS (przyciski z pytaniami + pasek czasu)
 *   Plik edytujesz Ty. Ładuj PO sklep55.js.
 *   Waluta: jabłka 🍎 (wygrana = 1 🍎). cena:0 = darmowe.
 *
 *   slot:"przyciski" — skórka przycisków z odpowiedziami
 *     v: bg (tło/gradient), bd (kolor ramki), fg (kolor tekstu), sh (cień),
 *        r (zaokrąglenie), img (dodatkowa warstwa tła), ic (emotka-ozdoba w rogu)
 *     an: animacja — "shine" (błysk), "pulse" (pulsowanie), "rainbow" (zmiana barw), "float" (unoszenie)
 *   slot:"pasek" — skórka paska czasu
 *     v: bg (wypełnienie), tr (tło paska), sh (cień), h (grubość), r (zaokrąglenie),
 *        fg (kolor cyfr timera), img (warstwa wzoru), bd (ramka, np. "2px solid #000")
 *     an: "glow" (pulsowanie blasku), "rainbow" (zmiana barw), "stripes" (ruchome paski)
 *   Każdy wpis MUSI mieć unikalne "id" (małe litery, cyfry, _ ; max 24 znaki).
 * ============================================================ */
var S5STR="linear-gradient(45deg,rgba(255,255,255,.3) 25%,transparent 25% 50%,rgba(255,255,255,.3) 50% 75%,transparent 75%)";
(window.S55_UBRANIA=window.S55_UBRANIA||[]).push(
/* ---------- PRZYCISKI Z PYTANIAMI ---------- */
{id:"pb_slodkie", slot:"przyciski", n:"Cukierkowe", cena:1, v:{bg:"linear-gradient(180deg,#fbcfe8,#f9a8d4)", bd:"#ec4899", fg:"#831843", r:"22px", ic:"🍬"}},
{id:"pb_las", slot:"przyciski", n:"Leśne", cena:1, v:{bg:"linear-gradient(180deg,#166534,#14532d)", bd:"#4ade80", fg:"#dcfce7", ic:"🍃"}},
{id:"pb_drewno", slot:"przyciski", n:"Drewniane", cena:1, v:{bg:"linear-gradient(180deg,#a16207,#78350f)", bd:"#451a03", fg:"#fef3c7", img:"repeating-linear-gradient(90deg,#0000 0 9px,#0003 9px 10px)", ic:"🪵"}},
{id:"pb_pirat", slot:"przyciski", n:"Piracka mapa", cena:2, v:{bg:"linear-gradient(180deg,#fde68a,#d6a85a)", bd:"#92400e", fg:"#451a03", r:"10px", ic:"🏴‍☠️"}},
{id:"pb_neon", slot:"przyciski", n:"Neonowe", cena:2, v:{bg:"#0b1220", bd:"#22d3ee", fg:"#a5f3fc", sh:"0 0 14px #22d3ee88, inset 0 0 10px #22d3ee33", ic:"⚡"}, an:"pulse"},
{id:"pb_szklo", slot:"przyciski", n:"Szklane", cena:2, v:{bg:"rgba(255,255,255,.12)", bd:"rgba(255,255,255,.55)", fg:"#fff", sh:"inset 0 1px 0 #fff6, 0 6px 18px -8px #000a", r:"24px"}},
{id:"pb_lod", slot:"przyciski", n:"Lodowe", cena:2, v:{bg:"linear-gradient(180deg,#e0f2fe,#7dd3fc)", bd:"#38bdf8", fg:"#0c4a6e", ic:"❄️"}, an:"shine"},
{id:"pb_pixel", slot:"przyciski", n:"Pikselowe", cena:3, v:{bg:"#1e293b", bd:"#22c55e", fg:"#86efac", r:"2px", sh:"4px 4px 0 #14532d", ic:"👾"}},
{id:"pb_ogien", slot:"przyciski", n:"Ogniste", cena:3, v:{bg:"linear-gradient(180deg,#f97316,#b91c1c)", bd:"#fde047", fg:"#fff", sh:"0 0 14px #f9731688", ic:"🔥"}, an:"pulse"},
{id:"pb_kosmos", slot:"przyciski", n:"Kosmiczne", cena:4, v:{bg:"linear-gradient(160deg,#312e81,#0f0a2e)", bd:"#a78bfa", fg:"#f5f3ff", img:"radial-gradient(circle at 18% 30%,#fff 0 1px,#0000 2px),radial-gradient(circle at 72% 62%,#fff 0 1px,#0000 2px),radial-gradient(circle at 46% 82%,#fde68a 0 1.5px,#0000 2.5px)", ic:"⭐"}, an:"float"},
{id:"pb_zloto", slot:"przyciski", n:"Złote", cena:5, v:{bg:"linear-gradient(180deg,#fde047,#ca8a04)", bd:"#a16207", fg:"#3b2300", sh:"0 0 12px #facc1566", ic:"👑"}, an:"shine"},
{id:"pb_tecza", slot:"przyciski", n:"Tęczowe", cena:6, v:{bg:"linear-gradient(90deg,#ef4444,#f97316,#facc15,#22c55e,#38bdf8,#8b5cf6)", bd:"#fff", fg:"#fff", ic:"🌈"}, an:"rainbow"},
{id:"pb_diament", slot:"przyciski", n:"💎 Diamentowe", cena:12, v:{bg:"linear-gradient(135deg,#bae6fd,#f0f9ff,#7dd3fc)", bd:"#fff", fg:"#075985", sh:"0 0 16px #7dd3fcaa", r:"20px", ic:"💎"}, an:"shine"},
{id:"pb_krol", slot:"przyciski", n:"👑 Królewskie", cena:20, v:{bg:"linear-gradient(135deg,#4c1d95,#7c3aed)", bd:"#facc15", fg:"#fef08a", sh:"0 0 16px #facc1588", r:"20px", ic:"👑"}, an:"shine"},
{id:"pb_galaktyka", slot:"przyciski", n:"🌌 Galaktyka", cena:35, v:{bg:"linear-gradient(135deg,#1e1b4b,#701a75,#0f172a)", bd:"#e879f9", fg:"#fdf4ff", sh:"0 0 18px #e879f988", img:"radial-gradient(circle at 15% 25%,#fff 0 1px,#0000 2px),radial-gradient(circle at 80% 70%,#fff 0 1px,#0000 2px),radial-gradient(circle at 50% 50%,#38bdf855 0 10px,#0000 18px)", ic:"🌌"}, an:"rainbow"},

/* ---------- PASEK CZASU ---------- */
{id:"pt_gruby", slot:"pasek", n:"Gruby sok", cena:1, v:{bg:"linear-gradient(90deg,#f472b6,#fb7185)", h:"1.4rem"}},
{id:"pt_cienki", slot:"pasek", n:"Laserowy", cena:2, v:{bg:"#ef4444", tr:"#2a0a0a", h:".5rem", sh:"0 0 12px #ef4444aa", fg:"#fca5a5"}, an:"glow"},
{id:"pt_lod", slot:"pasek", n:"Lodowy", cena:2, v:{bg:"linear-gradient(180deg,#e0f2fe,#38bdf8)", tr:"#0c4a6e", fg:"#bae6fd"}},
{id:"pt_paski", slot:"pasek", n:"Pasiasty", cena:2, v:{bg:"#84cc16", img:S5STR, h:"1.15rem"}, an:"stripes"},
{id:"pt_neon", slot:"pasek", n:"Neonowy", cena:2, v:{bg:"linear-gradient(90deg,#22d3ee,#a78bfa)", tr:"#0b1220", sh:"0 0 14px #22d3ee88", fg:"#a5f3fc"}, an:"glow"},
{id:"pt_pixel", slot:"pasek", n:"Pikselowy", cena:2, v:{bg:"#22c55e", tr:"#1e293b", r:"2px", bd:"2px solid #14532d", img:"repeating-linear-gradient(90deg,#0000 0 6px,#0006 6px 8px)", fg:"#86efac"}},
{id:"pt_ogien", slot:"pasek", n:"Ognisty", cena:3, v:{bg:"linear-gradient(90deg,#fde047,#f97316,#dc2626)", tr:"#3b0a0a", sh:"0 0 14px #f9731688", fg:"#fdba74", h:"1.15rem"}, an:"glow"},
{id:"pt_toksyk", slot:"pasek", n:"Toksyczny", cena:3, v:{bg:"#a3e635", tr:"#14532d", img:S5STR, sh:"0 0 12px #a3e63588", fg:"#d9f99d", h:"1.15rem"}, an:"stripes"},
{id:"pt_serca", slot:"pasek", n:"Różowe serca", cena:3, v:{bg:"linear-gradient(90deg,#f472b6,#ec4899)", tr:"#500724", img:"radial-gradient(circle at 10px 50%,#fff8 0 2px,#0000 3px)", h:"1.2rem", fg:"#fbcfe8"}},
{id:"pt_kosmos", slot:"pasek", n:"Kosmiczny", cena:4, v:{bg:"linear-gradient(90deg,#4338ca,#a855f7,#38bdf8)", tr:"#050314", sh:"0 0 14px #a855f788", fg:"#e9d5ff", h:"1.15rem"}, an:"glow"},
{id:"pt_zloto", slot:"pasek", n:"Złoty", cena:4, v:{bg:"linear-gradient(180deg,#fef08a,#eab308,#a16207)", tr:"#3b2300", bd:"2px solid #fde047", h:"1.3rem", fg:"#fde047"}, an:"glow"},
{id:"pt_tecza", slot:"pasek", n:"Tęczowy", cena:5, v:{bg:"linear-gradient(90deg,#ef4444,#f97316,#facc15,#22c55e,#38bdf8,#8b5cf6)", h:"1.2rem"}, an:"rainbow"},
{id:"pt_diament", slot:"pasek", n:"💎 Diamentowy", cena:12, v:{bg:"linear-gradient(90deg,#bae6fd,#fff,#7dd3fc)", tr:"#082f49", img:S5STR, sh:"0 0 16px #7dd3fcaa", fg:"#e0f2fe", h:"1.3rem"}, an:"stripes"},
{id:"pt_krol", slot:"pasek", n:"👑 Królewski", cena:18, v:{bg:"linear-gradient(90deg,#7c3aed,#c026d3,#facc15)", tr:"#1e0b3d", bd:"2px solid #facc15", sh:"0 0 16px #facc1566", fg:"#fef08a", h:"1.4rem"}, an:"rainbow"}
);
