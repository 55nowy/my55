/* ============================================================
 *   55sekund — SKLEP: SZYJA (szyja) — szaliki, naszyjniki, plecaki, peleryny
 *   Plik edytujesz Ty. Ładuj PO sklep55.js (rdzeń z pomocnikami).
 *   Waluta: jabłka 🍎. Jedna wygrana = 1 🍎, więc ceny są małe:
 *   zwykła rzecz 1–3 🍎, ładna 3–10, legendarna 20–100. cena:0 = darmowe.
 *   Każdy wpis MUSI mieć unikalne "id" (małe litery, cyfry, _ ; max 24 znaki).
 * ============================================================ */
(window.S55_UBRANIA=window.S55_UBRANIA||[]).push(
{id:"szalik", slot:"szyja", n:"Szalik", cena:2, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#e53935"/><path d="M6 4 l6 22 l-8 2 l-2 -20z" fill="#c62828"/>'},
{id:"muszka", slot:"szyja", n:"Muszka", cena:2, svg:'<path d="M0 2 L-12 -4 L-12 8Z M0 2 L12 -4 L12 8Z" fill="#7c3aed"/><circle cx="0" cy="2" r="3" fill="#5b21b6"/>'},
{id:"medal", slot:"szyja", n:"Złoty medal", cena:4, svg:'<path d="M-6 -4 L0 8 L6 -4" stroke="#2563eb" stroke-width="3" fill="none"/><circle cx="0" cy="12" r="6" fill="#facc15" stroke="#b45309"/>'},
{id:"b_obroza_cz", slot:"szyja", n:"Czerwona obróżka", cena:1, svg:'<path d="M-11 -1 Q0 6 11 -1" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>'},
{id:"b_obroza_n", slot:"szyja", n:"Niebieska obróżka", cena:1, svg:'<path d="M-11 -1 Q0 6 11 -1" fill="none" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>'},
{id:"b_obroza_r", slot:"szyja", n:"Różowa obróżka", cena:1, svg:'<path d="M-11 -1 Q0 6 11 -1" fill="none" stroke="#ec4899" stroke-width="3.5" stroke-linecap="round"/>'},
{id:"b_obroza_z", slot:"szyja", n:"Zielona obróżka", cena:1, svg:'<path d="M-11 -1 Q0 6 11 -1" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>'},
{id:"b_obroza_b", slot:"szyja", n:"Czarna obróżka", cena:1, svg:'<path d="M-11 -1 Q0 6 11 -1" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>'},
{id:"b_muszka_cz", slot:"szyja", n:"Czerwona muszka", cena:1, svg:'<path d="M0 2 L-10 -3 L-10 7Z M0 2 L10 -3 L10 7Z" fill="#ef4444"/><circle cx="0" cy="2" r="2.5" fill="#991b1b"/>'},
{id:"b_muszka_b", slot:"szyja", n:"Czarna muszka", cena:1, svg:'<path d="M0 2 L-10 -3 L-10 7Z M0 2 L10 -3 L10 7Z" fill="#1e293b"/><circle cx="0" cy="2" r="2.5" fill="#0f172a"/>'},
{id:"b_szal_zolt", slot:"szyja", n:"Żółty szalik", cena:1, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#facc15"/><path d="M6 4 l6 20 l-8 2 l-2 -18z" fill="#eab308"/>'},
{id:"b_szal_bial", slot:"szyja", n:"Biały szalik", cena:1, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#f8fafc" stroke="#cbd5e1"/><path d="M6 4 l6 20 l-8 2 l-2 -18z" fill="#e2e8f0" stroke="#cbd5e1"/>'},
{id:"dzwonek", slot:"szyja", n:"Złoty dzwoneczek", cena:1, svg:'<path d="M-11 -1 Q0 7 11 -1" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="0" cy="7" r="5" fill="#facc15" stroke="#b45309"/><circle cx="0" cy="8" r="1.2" fill="#451a03"/>'},
{id:"szalik_ziel", slot:"szyja", n:"Zielony szalik", cena:2, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#16a34a"/><path d="M6 4 l6 22 l-8 2 l-2 -20z" fill="#15803d"/>'},
{id:"szalik_nieb", slot:"szyja", n:"Niebieski szalik", cena:2, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#2563eb"/><path d="M6 4 l6 22 l-8 2 l-2 -20z" fill="#1d4ed8"/>'},
{id:"chusta", slot:"szyja", n:"Bandana kowboja", cena:2, svg:'<path d="M-12 -2 L12 -2 L0 16Z" fill="#ef4444" stroke="#991b1b"/><circle cx="-3" cy="3" r="1.2" fill="#fff"/><circle cx="4" cy="4" r="1.2" fill="#fff"/><circle cx="0" cy="9" r="1.2" fill="#fff"/>'},
{id:"krawat", slot:"szyja", n:"Krawat szefa", cena:2, svg:'<path d="M-3 0 L3 0 L6 24 L0 32 L-6 24Z" fill="#0f172a"/><path d="M-4 -2 L4 -2 L3 3 L-3 3Z" fill="#334155"/>'},
{id:"krawat_cz", slot:"szyja", n:"Czerwony krawat", cena:2, svg:'<path d="M-3 0 L3 0 L6 24 L0 32 L-6 24Z" fill="#dc2626"/><path d="M-4 -2 L4 -2 L3 3 L-3 3Z" fill="#991b1b"/>'},
{id:"perly", slot:"szyja", n:"Naszyjnik z pereł", cena:3, svg:'<g fill="#f8fafc" stroke="#cbd5e1" stroke-width=".6"><circle cx="-10" cy="0" r="2.8"/><circle cx="-5" cy="4" r="2.8"/><circle cx="0" cy="5.5" r="3"/><circle cx="5" cy="4" r="2.8"/><circle cx="10" cy="0" r="2.8"/></g>'},
{id:"aparat", slot:"szyja", n:"Aparat foto", cena:3, e:"📷", dx:0, dy:14, s:20},
{id:"lancuch", slot:"szyja", n:"Złoty łańcuch", cena:4, svg:'<path d="M-12 -2 Q0 12 12 -2" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="4 2"/><circle cx="0" cy="11" r="6" fill="#eab308" stroke="#a16207"/><text x="0" y="14" font-size="8" font-weight="bold" text-anchor="middle" fill="#451a03">$</text>'},
{id:"sp_diament_n", slot:"szyja", n:"💎 Diamentowa kolia", cena:14, svg:'<path d="M-13 -2 Q0 13 13 -2" fill="none" stroke="#bae6fd" stroke-width="3"/><polygon points="0,6 5,13 0,20 -5,13" fill="#38bdf8" stroke="#fff" stroke-width="1"/>'},
{id:"sp_puchar", slot:"szyja", n:"🏆 Naszyjnik Mistrza", cena:24, svg:'<path d="M-10 -2 L0 12 L10 -2" stroke="#facc15" stroke-width="3.5" fill="none"/><polygon points="0,8 6,16 0,24 -6,16" fill="#facc15" stroke="#fff" stroke-width="1.2"/>'},
{id:"sp_szal_t", slot:"szyja", n:"🌈 Tęczowy szal Legendy", cena:32, svg:'<path d="M-12 -2 Q0 6 12 -2 L12 6 Q0 14 -12 6Z" fill="#a855f7"/><path d="M6 4 l6 24 l-8 2 l-2 -22z" fill="#38bdf8"/><path d="M-10 1 Q0 8 10 1" fill="none" stroke="#facc15" stroke-width="2"/><path d="M-10 4 Q0 11 10 4" fill="none" stroke="#22c55e" stroke-width="2"/>'}
);
