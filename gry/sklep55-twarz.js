/* ============================================================
 *   55sekund — SKLEP: TWARZ (twarz)
 *   Plik edytujesz Ty. Ładuj PO sklep55.js (rdzeń z pomocnikami).
 *   Waluta: jabłka 🍎. Jedna wygrana = 1 🍎, więc ceny są małe:
 *   zwykła rzecz 1–3 🍎, ładna 3–10, legendarna 20–100. cena:0 = darmowe.
 *   Każdy wpis MUSI mieć unikalne "id" (małe litery, cyfry, _ ; max 24 znaki).
 * ============================================================ */
(window.S55_UBRANIA=window.S55_UBRANIA||[]).push(
{id:"nos", slot:"twarz", n:"Nos klauna", cena:1, svg:'<circle cx="38" cy="-1" r="5.5" fill="#ef4444"/><circle cx="36.5" cy="-2.8" r="1.5" fill="#fff" opacity=".7"/>'},
{id:"okulary", slot:"twarz", n:"Okulary przeciwsłoneczne", cena:2, svg:'<rect x="1" y="-14" width="15" height="10" rx="3" fill="#111"/><path d="M16 -10 L29 -8 M1 -10 L-10 -12" stroke="#111" stroke-width="2"/><path d="M3 -12 h5" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>'},
{id:"wasy", slot:"twarz", n:"Wąsy", cena:2, svg:'<path d="M22 4 Q28 -1 36 2 Q30 8 22 4Z M36 2 Q42 -2 47 3 Q41 7 36 2Z" fill="#3b2208"/>'},
{id:"b_plaster", slot:"twarz", n:"Mały plasterek", cena:1, svg:'<rect x="18" y="-3" width="10" height="4" rx="1" fill="#fde68a" stroke="#d97706" stroke-width=".6" transform="rotate(-10 23 -1)"/>'},
{id:"b_piegi", slot:"twarz", n:"Piegi", cena:1, svg:'<g fill="#92400e" opacity=".7"><circle cx="16" cy="-1" r="1"/><circle cx="19" cy="1" r="1"/><circle cx="22" cy="-1" r=".9"/><circle cx="18" cy="3" r=".9"/></g>'},
{id:"b_lza", slot:"twarz", n:"Łezka", cena:1, svg:'<path d="M9 -3 Q12 2 9 4 Q6 2 9 -3Z" fill="#38bdf8"/>'},
{id:"b_rum_b", slot:"twarz", n:"Delikatny rumieniec", cena:1, svg:'<ellipse cx="14" cy="1" rx="4.5" ry="2.2" fill="#fda4af" opacity=".6"/>'},
{id:"b_ok_cz", slot:"twarz", n:"Proste okulary", cena:1, svg:'<circle cx="8" cy="-9" r="5" fill="none" stroke="#1e293b" stroke-width="1.6"/><path d="M3 -9 L-10 -11" stroke="#1e293b" stroke-width="1.5"/>'},
{id:"b_ok_n", slot:"twarz", n:"Niebieskie okulary", cena:1, svg:'<circle cx="8" cy="-9" r="5" fill="none" stroke="#2563eb" stroke-width="1.6"/><path d="M3 -9 L-10 -11" stroke="#2563eb" stroke-width="1.5"/>'},
{id:"b_ok_r", slot:"twarz", n:"Różowe okulary", cena:1, svg:'<circle cx="8" cy="-9" r="5" fill="#f9a8d4" fill-opacity=".35" stroke="#ec4899" stroke-width="1.6"/><path d="M3 -9 L-10 -11" stroke="#ec4899" stroke-width="1.5"/>'},
{id:"b_wasy_m", slot:"twarz", n:"Małe wąsiki", cena:1, svg:'<path d="M25 3 Q31 0 36 3 Q31 6 25 3Z" fill="#1e293b"/>'},
{id:"rumience", slot:"twarz", n:"Rumieńce", cena:1, svg:'<ellipse cx="14" cy="1" rx="5" ry="3" fill="#fb7185" opacity=".65"/>'},
{id:"smoczek", slot:"twarz", n:"Smoczek", cena:1, svg:'<circle cx="38" cy="3" r="4" fill="#38bdf8" stroke="#0284c7"/><circle cx="43" cy="3" r="3" fill="none" stroke="#0284c7" stroke-width="1.5"/>'},
{id:"okulary_kuj", slot:"twarz", n:"Okulary kujona", cena:1, svg:'<rect x="2" y="-14" width="13" height="9" rx="2" fill="#e0f2fe" fill-opacity=".3" stroke="#111" stroke-width="2"/><path d="M2 -10 L-10 -12" stroke="#111" stroke-width="1.8"/>'},
{id:"maseczka", slot:"twarz", n:"Maseczka", cena:1, svg:'<path d="M16 -2 L36 -2 L34 9 L18 7Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/><path d="M16 -1 L-4 -6 M18 6 L-2 2" stroke="#94a3b8" stroke-width="1.2"/>'},
{id:"serca_ok", slot:"twarz", n:"Okulary serduszka", cena:2, svg:'<path d="M8.5 -5 C3 -9 3 -15 8.5 -11 C14 -15 14 -9 8.5 -5Z" fill="#ec4899" stroke="#831843"/><path d="M2 -10 L-10 -12" stroke="#831843" stroke-width="1.8"/>'},
{id:"roza", slot:"twarz", n:"Róża w pyszczku", cena:2, e:"🌹", dx:36, dy:6, s:18},
{id:"opaska_pir", slot:"twarz", n:"Opaska na oko", cena:2, svg:'<path d="M-12 -14 L34 -5" stroke="#111" stroke-width="2"/><circle cx="8" cy="-9" r="6" fill="#111"/>'},
{id:"gwiazdki_ok", slot:"twarz", n:"Okulary gwiazdy", cena:2, svg:'<path d="M8 -15 l2 4 4.5 .5 -3.2 3 .8 4.5 -4.1 -2.2 -4.1 2.2 .8 -4.5 -3.2 -3 4.5 -.5z" fill="#facc15" stroke="#b45309"/><path d="M2 -10 L-10 -12" stroke="#b45309" stroke-width="1.5"/>'},
{id:"monokl", slot:"twarz", n:"Złoty monokl", cena:3, svg:'<circle cx="8" cy="-9" r="6" fill="#fef08a" fill-opacity=".2" stroke="#facc15" stroke-width="2"/><path d="M8 -3 L10 12" stroke="#facc15" stroke-width="1.2"/>'},
{id:"broda", slot:"twarz", n:"Długa broda", cena:3, svg:'<path d="M16 4 Q28 24 38 6 Q32 2 16 4Z" fill="#cbd5e1" stroke="#94a3b8"/>'},
{id:"vr", slot:"twarz", n:"Gogle VR", cena:4, svg:'<rect x="-1" y="-15" width="22" height="11" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><rect x="14" y="-13" width="5" height="7" rx="1" fill="#38bdf8"/><path d="M-1 -10 L-13 -11" stroke="#334155" stroke-width="3"/>'},
{id:"laser", slot:"twarz", n:"Laserowe oczy", cena:5, svg:'<circle cx="8" cy="-9" r="4" fill="#ef4444"/><line x1="8" y1="-9" x2="120" y2="-2" stroke="#ef4444" stroke-width="4" opacity=".8"/><line x1="8" y1="-9" x2="120" y2="-2" stroke="#fff" stroke-width="1.5"/>'},
{id:"sp_zl_ok", slot:"twarz", n:"💎 Okulary Milionera", cena:12, svg:'<rect x="0" y="-15" width="17" height="11" rx="3" fill="#facc15" stroke="#b45309" stroke-width="1.5"/><rect x="2" y="-13" width="13" height="7" rx="2" fill="#0f172a"/><path d="M3 -11 h6" stroke="#38bdf8" stroke-width="1.5"/><path d="M0 -10 L-11 -12" stroke="#facc15" stroke-width="2"/>'},
{id:"sp_laser_t", slot:"twarz", n:"🌈 Tęczowy Laser", cena:19, svg:'<circle cx="8" cy="-9" r="4.5" fill="#fff"/><line x1="8" y1="-11" x2="140" y2="-8" stroke="#ef4444" stroke-width="3"/><line x1="8" y1="-9" x2="140" y2="-4" stroke="#facc15" stroke-width="3"/><line x1="8" y1="-7" x2="140" y2="0" stroke="#22c55e" stroke-width="3"/><line x1="8" y1="-5" x2="140" y2="4" stroke="#38bdf8" stroke-width="3"/>'},
{id:"sp_maska_z", slot:"twarz", n:"✨ Złota maska Faraona", cena:35, svg:'<path d="M2 -16 L24 -12 L22 10 L4 8Z" fill="#facc15" stroke="#b45309" stroke-width="1.5"/><rect x="6" y="-11" width="9" height="5" rx="1" fill="#0f172a"/><circle cx="10.5" cy="-8.5" r="2" fill="#38bdf8"/>'}
);
