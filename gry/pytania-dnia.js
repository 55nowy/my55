/* ============================================================
   55sekund — PYTANIA DNIA (ten plik edytujesz Ty)
   ------------------------------------------------------------
   Format pytania:
     ["Kategoria", "Pytanie?", "POPRAWNA", "zła 1", "zła 2", "zła 3"],
   • Pierwsza odpowiedź jest zawsze poprawna (gra miesza kolejność).
   • Do wygranej trzeba 10 dobrych odpowiedzi, więc na dzień wpisz
     10–12 pytań (zapas na pomyłki).

   DWA SPOSOBY ZASILANIA TRYBU:
   1) PYTANIA_DNIA_DATY — zestaw na konkretny dzień (klucz RRRR-MM-DD).
      Pytania lecą w kolejności, jak je wpiszesz (zacznij od łatwych).
      Poniżej gotowy tydzień: 19–25 grudnia 2026.
   2) PYTANIA_DNIA — pula zapasowa. Jeśli na dany dzień nie ma zestawu
      w DATY, gra losuje z tej puli (kolejność zmienia się codziennie).
   ============================================================ */

window.PYTANIA_DNIA_DATY = {

  /* ===== Sobota 19.12.2026 — mix ===== */
  "2026-12-19": [
    ["Ciekawostki", "Jakiego koloru jest skóra pod białym futrem niedźwiedzia polarnego?", "Czarna", "Różowa", "Biała", "Szara"],
    ["Geografia", "Stolicą Włoch jest…", "Rzym", "Mediolan", "Neapol", "Wenecja"],
    ["Nauka", "Ile nóg ma owad?", "6", "8", "4", "10"],
    ["Kultura", "Kto namalował „Gwiaździstą noc”?", "Vincent van Gogh", "Claude Monet", "Pablo Picasso", "Salvador Dalí"],
    ["Sport", "Ile kilometrów ma maraton (w przybliżeniu)?", "42 km", "21 km", "50 km", "36 km"],
    ["Matematyka", "Ile to 15 × 6?", "90", "80", "96", "100"],
    ["Zwierzęta", "Jak nazywa się samica konia?", "Klacz", "Locha", "Wałach", "Źrebak"],
    ["Geografia", "W którym kraju znajduje się ujście Nilu do Morza Śródziemnego?", "Egipt", "Libia", "Sudan", "Etiopia"],
    ["Historia", "Kto był pierwszym prezydentem USA?", "George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"],
    ["Nauka", "Jaki gaz stanowi największą część powietrza?", "Azot", "Tlen", "Dwutlenek węgla", "Argon"],
    ["Ciekawostki", "Ile pól ma szachownica?", "64", "81", "100", "49"],
    ["Kultura", "Kto napisał „Małego Księcia”?", "Antoine de Saint-Exupéry", "Jules Verne", "Victor Hugo", "Albert Camus"]
  ],

  /* ===== Niedziela 20.12.2026 — świat i geografia ===== */
  "2026-12-20": [
    ["Geografia", "Które z tych państw leży w Ameryce Południowej?", "Chile", "Meksyk", "Kuba", "Panama"],
    ["Geografia", "Jaka rzeka płynie przez Kair?", "Nil", "Kongo", "Niger", "Zambezi"],
    ["Geografia", "Największa wyspa świata to…", "Grenlandia", "Madagaskar", "Borneo", "Nowa Gwinea"],
    ["Geografia", "Stolicą Hiszpanii jest…", "Madryt", "Barcelona", "Sewilla", "Walencja"],
    ["Geografia", "Kształt którego kraju przypomina but?", "Włoch", "Grecji", "Portugalii", "Chorwacji"],
    ["Geografia", "Jak nazywa się najgłębszy rów oceaniczny świata?", "Rów Mariański", "Rów Jawajski", "Rów Portoryko", "Rów Kurylski"],
    ["Geografia", "Które państwo ma obecnie najwięcej mieszkańców?", "Indie", "Chiny", "USA", "Indonezja"],
    ["Geografia", "Przez które państwo przebiega równik?", "Ekwador", "Chile", "Meksyk", "Argentyna"],
    ["Geografia", "Najdłuższa rzeka Ameryki Południowej to…", "Amazonka", "Orinoko", "Parana", "São Francisco"],
    ["Geografia", "Stolicą Turcji jest…", "Ankara", "Stambuł", "Izmir", "Antalya"],
    ["Geografia", "Które państwo ma największą powierzchnię na świecie?", "Rosja", "Kanada", "Chiny", "USA"],
    ["Geografia", "W którym morzu łatwo unosić się na wodzie z powodu ogromnego zasolenia?", "Morze Martwe", "Morze Czerwone", "Morze Bałtyckie", "Morze Czarne"]
  ],

  /* ===== Poniedziałek 21.12.2026 — nauka (przesilenie zimowe) ===== */
  "2026-12-21": [
    ["Nauka", "Kiedy zwykle przypada zimowe przesilenie na półkuli północnej?", "21 grudnia", "21 marca", "21 czerwca", "6 grudnia"],
    ["Nauka", "Jak nazywa się najbliższa Ziemi gwiazda?", "Słońce", "Syriusz", "Proxima Centauri", "Gwiazda Polarna"],
    ["Nauka", "Jaki symbol chemiczny ma żelazo?", "Fe", "Fl", "Fo", "Ir"],
    ["Nauka", "Ile chromosomów ma człowiek?", "46", "23", "48", "42"],
    ["Nauka", "Jaka jest najtwardsza część ludzkiego ciała?", "Szkliwo zębów", "Kość udowa", "Paznokieć", "Czaszka"],
    ["Nauka", "Jak nazywa się galaktyka, w której leży Układ Słoneczny?", "Droga Mleczna", "Andromeda", "Wielki Obłok Magellana", "Trójkąt"],
    ["Nauka", "Jak nazywa się zjawisko, gdy Księżyc zasłania Słońce?", "Zaćmienie Słońca", "Zaćmienie Księżyca", "Przypływ", "Przesilenie"],
    ["Nauka", "Ile wynosi przyspieszenie ziemskie (w przybliżeniu)?", "9,8 m/s²", "1 m/s²", "98 m/s²", "3,6 m/s²"],
    ["Nauka", "Którą planetę otaczają najbardziej widoczne pierścienie?", "Saturna", "Jowisza", "Marsa", "Ziemię"],
    ["Nauka", "Który narząd jest największym narządem człowieka?", "Skóra", "Wątroba", "Mózg", "Jelito grube"],
    ["Nauka", "Jaki odczyn ma woda destylowana (pH 7)?", "Obojętny", "Kwaśny", "Zasadowy", "Żrący"],
    ["Nauka", "Jak nazywa się proces, w którym rośliny wytwarzają pokarm ze światła?", "Fotosynteza", "Transpiracja", "Fermentacja", "Respiracja"]
  ],

  /* ===== Wtorek 22.12.2026 — zwierzęta ===== */
  "2026-12-22": [
    ["Zwierzęta", "Jak nazywa się młode kota?", "Kocię", "Szczenię", "Źrebię", "Cielę"],
    ["Zwierzęta", "Które zwierzę jest największe na świecie?", "Płetwal błękitny", "Słoń afrykański", "Rekin wielorybi", "Kaszalot"],
    ["Zwierzęta", "Jaki nielotny ptak żyje na Antarktydzie?", "Pingwin", "Albatros", "Mewa", "Kormoran"],
    ["Zwierzęta", "Jak nazywa się samiec pszczoły?", "Truteń", "Matka", "Robotnica", "Trzmiel"],
    ["Zwierzęta", "Które zwierzę razem z emu jest w herbie Australii?", "Kangur", "Koala", "Wombat", "Dingo"],
    ["Zwierzęta", "Który ssak potrafi naprawdę latać?", "Nietoperz", "Latająca wiewiórka", "Latająca ryba", "Lemur"],
    ["Zwierzęta", "Ile skrzydeł ma motyl?", "4", "2", "6", "8"],
    ["Zwierzęta", "Jak nazywa się dom bobra?", "Żeremie", "Nora", "Barłóg", "Gniazdo"],
    ["Zwierzęta", "Które z tych zwierząt potrafi spać na stojąco?", "Koń", "Pies", "Kot", "Wiewiórka"],
    ["Zwierzęta", "Który ptak potrafi lecieć do tyłu?", "Koliber", "Orzeł", "Wróbel", "Gołąb"],
    ["Zwierzęta", "Jaka ryba jest bohaterem filmu „Gdzie jest Nemo?”", "Błazenek", "Pstrąg", "Karp", "Tuńczyk"],
    ["Zwierzęta", "Który kot jest największym kotem świata?", "Tygrys", "Lew", "Jaguar", "Lampart"]
  ],

  /* ===== Środa 23.12.2026 — Polska i historia ===== */
  "2026-12-23": [
    ["Polska", "Jakie kolory ma flaga Polski, patrząc od góry?", "Biały, czerwony", "Czerwony, biały", "Biały, niebieski", "Czerwony, zielony"],
    ["Polska", "Który król założył Akademię Krakowską w 1364 roku?", "Kazimierz Wielki", "Władysław Jagiełło", "Bolesław Śmiały", "Zygmunt Stary"],
    ["Historia", "W którym roku wybuchło Powstanie Warszawskie?", "1944", "1939", "1943", "1945"],
    ["Polska", "Kto był pierwszym papieżem Polakiem?", "Jan Paweł II", "Benedykt XVI", "Paweł VI", "Jan XXIII"],
    ["Polska", "Jak nazywa się polski hymn narodowy?", "Mazurek Dąbrowskiego", "Rota", "Boże, coś Polskę", "Warszawianka"],
    ["Polska", "W którym mieście koronowano większość polskich królów?", "Kraków", "Warszawa", "Gniezno", "Poznań"],
    ["Polska", "Kto napisał „Chłopów”?", "Władysław Reymont", "Bolesław Prus", "Stefan Żeromski", "Henryk Sienkiewicz"],
    ["Polska", "Przez jakie miasto płynie Wisła?", "Kraków", "Wrocław", "Poznań", "Opole"],
    ["Historia", "Który astronom opracował teorię heliocentryczną?", "Mikołaj Kopernik", "Jan Heweliusz", "Tycho Brahe", "Galileusz"],
    ["Historia", "Kto jako pierwsza osoba dostała Nagrodę Nobla w dwóch różnych dziedzinach?", "Maria Skłodowska-Curie", "Lise Meitner", "Rosalind Franklin", "Dorothy Hodgkin"],
    ["Historia", "Ile lat trwała II wojna światowa?", "6", "4", "5", "7"],
    ["Polska", "Kto był przywódcą Solidarności w 1980 roku?", "Lech Wałęsa", "Wojciech Jaruzelski", "Tadeusz Mazowiecki", "Bronisław Geremek"]
  ],

  /* ===== Czwartek 24.12.2026 — Wigilia ===== */
  "2026-12-24": [
    ["Wigilia", "Ile potraw tradycyjnie podaje się na polskiej Wigilii?", "12", "7", "10", "9"],
    ["Wigilia", "Jaka ryba najczęściej jest daniem wigilijnym w Polsce?", "Karp", "Łosoś", "Szczupak", "Dorsz"],
    ["Wigilia", "Dla kogo zostawia się puste miejsce przy wigilijnym stole?", "Dla niespodziewanego gościa", "Dla Świętego Mikołaja", "Dla zwierzaka", "Dla sąsiada"],
    ["Wigilia", "Czym dzielą się domownicy przed wieczerzą wigilijną?", "Opłatkiem", "Chlebem", "Orzechem", "Jabłkiem"],
    ["Wigilia", "Na co czeka się przed rozpoczęciem wieczerzy wigilijnej?", "Na pierwszą gwiazdkę", "Na północ", "Na dzwonek", "Na dziadka"],
    ["Wigilia", "Co według legendy potrafią w Wigilię o północy zwierzęta?", "Mówić ludzkim głosem", "Śpiewać kolędy", "Latać", "Znikać"],
    ["Wigilia", "W którym kraju powstała tradycja ozdabiania choinki?", "Niemcy", "Polska", "USA", "Szwecja"],
    ["Wigilia", "Ile świec jest na wieńcu adwentowym?", "4", "3", "5", "7"],
    ["Wigilia", "W którym mieście według tradycji narodził się Jezus?", "Betlejem", "Jerozolima", "Nazaret", "Jerycho"],
    ["Wigilia", "Jaki ptak jest tradycyjnym daniem świątecznym w Wielkiej Brytanii i USA?", "Indyk", "Kaczka", "Gęś", "Kura"],
    ["Wigilia", "Jak nazywa się tradycyjne wigilijne ciasto z makiem?", "Makowiec", "Sernik", "Piernik", "Szarlotka"],
    ["Wigilia", "Jaka zupa z uszkami jest klasykiem polskiej Wigilii?", "Barszcz czerwony", "Żurek", "Rosół", "Flaki"]
  ],

  /* ===== Piątek 25.12.2026 — Boże Narodzenie ===== */
  "2026-12-25": [
    ["Święta", "Którego dnia przypada pierwszy dzień Bożego Narodzenia?", "25 grudnia", "24 grudnia", "26 grudnia", "6 stycznia"],
    ["Święta", "Który święty był pierwowzorem Świętego Mikołaja?", "Mikołaj z Miry", "Mikołaj Kopernik", "Piotr", "Franciszek"],
    ["Święta", "W którym kraju leży Rovaniemi, miasto kojarzone z wioską Świętego Mikołaja?", "Finlandia", "Norwegia", "Szwecja", "Dania"],
    ["Święta", "Kto wykrada Boże Narodzenie w książce dr. Seussa?", "Grinch", "Shrek", "Gru", "Scrooge"],
    ["Święta", "Kto jest autorem „Opowieści wigilijnej”?", "Charles Dickens", "Mark Twain", "Oscar Wilde", "Lewis Carroll"],
    ["Święta", "Który balet Czajkowskiego często wystawia się w okresie świąt?", "Dziadek do orzechów", "Jezioro łabędzie", "Śpiąca królewna", "Giselle"],
    ["Święta", "Jak nazywa się roślina, pod którą w święta tradycyjnie się całuje?", "Jemioła", "Ostrokrzew", "Bluszcz", "Wrzos"],
    ["Święta", "Co oznacza „X” w angielskim skrócie „Xmas”?", "Grecką literę Chi (Chrystus)", "Liczbę rzymską 10", "Pocałunek", "Nieznaną wartość"],
    ["Święta", "Który kraj co roku podarowuje Londynowi choinkę na Trafalgar Square?", "Norwegia", "Szwecja", "Dania", "Finlandia"],
    ["Nauka", "W którym roku wystrzelono sondę Voyager 1?", "1977", "1969", "1985", "1990"],
    ["Historia", "Kto odkrył Amerykę w 1492 roku?", "Krzysztof Kolumb", "Vasco da Gama", "Ferdynand Magellan", "Amerigo Vespucci"],
    ["Matematyka", "Ile to 25 × 25?", "625", "525", "600", "650"]
  ]
};

/* ---- pula zapasowa (gdy brak zestawu na dany dzień) ---- */
window.PYTANIA_DNIA = [
  ["Ciekawostki", "Ile serc ma ośmiornica?", "3", "1", "2", "9"],
  ["Ciekawostki", "Jakie zwierzę ma najdłuższą ciążę?", "Słoń", "Wieloryb", "Żyrafa", "Nosorożec"],
  ["Ciekawostki", "Która planeta jest najgorętsza w Układzie Słonecznym?", "Wenus", "Merkury", "Mars", "Jowisz"],
  ["Ciekawostki", "Miód nigdy się nie psuje. Prawda czy fałsz?", "Prawda", "Fałsz", "Tylko w lodówce", "Tylko ciemny"],
  ["Ciekawostki", "Ile kolorów ma flaga Polski?", "2", "3", "4", "1"],
  ["Geografia", "Największa pustynia gorąca świata to…", "Sahara", "Gobi", "Atakama", "Kalahari"],
  ["Geografia", "Stolicą Norwegii jest…", "Oslo", "Bergen", "Sztokholm", "Helsinki"],
  ["Geografia", "Najwyższy szczyt świata to…", "Mount Everest", "K2", "Kilimandżaro", "Mont Blanc"],
  ["Geografia", "W którym kraju leży Machu Picchu?", "Peru", "Meksyk", "Chile", "Kolumbia"],
  ["Geografia", "Ile województw ma Polska?", "16", "14", "18", "12"],
  ["Historia", "Kto był ostatnim królem Polski?", "Stanisław August Poniatowski", "Jan III Sobieski", "August II Mocny", "Zygmunt III Waza"],
  ["Historia", "W którym roku Polska odzyskała niepodległość?", "1918", "1945", "1989", "1905"],
  ["Historia", "Kto był pierwszym człowiekiem w kosmosie?", "Jurij Gagarin", "Neil Armstrong", "Buzz Aldrin", "Aleksiej Leonow"],
  ["Historia", "W którym roku człowiek pierwszy raz stanął na Księżycu?", "1969", "1961", "1975", "1957"],
  ["Nauka", "Jaki jest symbol chemiczny wody?", "H2O", "CO2", "O2", "HO"],
  ["Nauka", "Który narząd pompuje krew w ciele człowieka?", "Serce", "Wątroba", "Płuca", "Nerki"],
  ["Nauka", "Z ilu liter składa się polski alfabet?", "32", "26", "30", "35"],
  ["Nauka", "Jaka planeta jest nazywana Czerwoną Planetą?", "Mars", "Wenus", "Jowisz", "Merkury"],
  ["Nauka", "Dźwięk najszybciej rozchodzi się w…", "Stali", "Wodzie", "Powietrzu", "Próżni"],
  ["Kultura", "Kto napisał „Lalkę”?", "Bolesław Prus", "Henryk Sienkiewicz", "Eliza Orzeszkowa", "Stefan Żeromski"],
  ["Kultura", "Jak nazywa się smok z krakowskiej legendy?", "Smok Wawelski", "Smok Krakowski", "Smok Wiślany", "Smok Tatrzański"],
  ["Kultura", "Ile strun ma standardowa gitara klasyczna?", "6", "4", "5", "7"],
  ["Sport", "Ilu graczy jednej drużyny jest na boisku w siatkówce?", "6", "5", "7", "11"],
  ["Sport", "Który kraj wygrał najwięcej piłkarskich mistrzostw świata?", "Brazylia", "Niemcy", "Włochy", "Argentyna"],
  ["Sport", "Ile okręgów ma logo igrzysk olimpijskich?", "5", "4", "6", "7"],
  ["Matematyka", "Ile to 9 × 9?", "81", "72", "99", "89"],
  ["Matematyka", "Ile boków ma sześciokąt?", "6", "5", "7", "8"],
  ["Matematyka", "Ile to 1000 − 357?", "643", "633", "743", "653"],
  ["Zwierzęta", "Które zwierzę ma największy mózg na świecie?", "Kaszalot", "Słoń", "Człowiek", "Delfin"],
  ["Zwierzęta", "Ile nóg ma pająk?", "8", "6", "10", "4"],
  ["Zwierzęta", "Jak nazywa się młode kangura?", "Joey", "Kit", "Cub", "Pup"],
];
