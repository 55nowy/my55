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
      Poniżej gotowy zestaw: 19 grudnia 2026 – 7 stycznia 2027.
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
  ],

  /* ===== Sobota 26.12.2026 — II dzień Świąt ===== */
  "2026-12-26": [
    ["Święta", "Jak potocznie nazywa się drugi dzień Bożego Narodzenia w Polsce?", "Szczepana", "Jana", "Andrzeja", "Mikołaja"],
    ["Kultura", "W jakim kraju narodził się „Boxing Day”?", "W Wielkiej Brytanii", "W Brazylii", "W Japonii", "W Kanadzie"],
    ["Muzyka", "Kto śpiewa „Last Christmas”?", "Wham!", "Queen", "ABBA", "Depeche Mode"],
    ["Zwierzęta", "Który renifer ma świecący czerwony nos w znanej opowieści?", "Rudolf", "Błyskawica", "Komet", "Tancerz"],
    ["Geografia", "W którym kraju znajduje się Laponia najczęściej kojarzona z zimą?", "Finlandia", "Hiszpania", "Grecja", "Portugalia"],
    ["Kuchnia", "Z czego tradycyjnie robi się polski piernik staropolski?", "Z miodu i przypraw korzennych", "Z ryżu i cynamonu", "Z twarogu i wanilii", "Z kaszy i kakao"],
    ["Historia", "Który władca wprowadził kalendarz gregoriański w 1582 roku?", "Papież Grzegorz XIII", "Juliusz Cezar", "Karol Wielki", "Ludwik XIV"],
    ["Nauka", "Dlaczego śnieg wydaje się zazwyczaj biały?", "Rozprasza wszystkie długości światła", "Zawiera biały barwnik", "Odbija tylko promienie UV", "Pochłania całe światło"],
    ["Sport", "W jakim kraju rozgrywano w przeszłości tradycyjne mecze „Boxing Day”?", "W Anglii", "W Szwecji", "W Australii", "W Argentynie"],
    ["Matematyka", "Ile to 365 − 26?", "339", "341", "329", "349"],
    ["Polska", "Jak nazywa się znana polska kolęda zaczynająca się od „Wśród nocnej ciszy”?", "Kolęda", "Pastorałka", "Hejnał", "Ballada"],
    ["Ciekawostki", "Jaki kolor ma tradycyjny strój Świętego Mikołaja w popkulturze?", "Czerwony", "Zielony", "Fioletowy", "Żółty"]
  ],

  /* ===== Niedziela 27.12.2026 — film i popkultura ===== */
  "2026-12-27": [
    ["Kultura", "Jak nazywa się chłopiec z filmu „Kevin sam w domu”?", "Kevin McCallister", "Timmy Turner", "Charlie Bucket", "Ferris Bueller"],
    ["Kultura", "Kto wyreżyserował „Władcę Pierścieni: Drużynę Pierścienia”?", "Peter Jackson", "Steven Spielberg", "Ridley Scott", "Christopher Nolan"],
    ["Kultura", "Jak ma na imię zielony ogr z animacji DreamWorks?", "Shrek", "Osioł", "Kot w butach", "Lord Farquaad"],
    ["Kultura", "W jakim mieście rozgrywa się akcja „Matrixa”?", "W fikcyjnym Mega City / symulacji", "W Tokio", "W Chicago", "W Oslo"],
    ["Kultura", "Jak nazywa się statek kosmiczny Hana Solo z „Gwiezdnych wojen”?", "Sokół Millennium", "Enterprise", "TARDIS", "Razor Crest"],
    ["Kultura", "Kto zagrał tytułową rolę w filmie „Forrest Gump”?", "Tom Hanks", "Brad Pitt", "Leonardo DiCaprio", "Matt Damon"],
    ["Kultura", "Jak nazywa się szkoła magii w „Harrym Potterze”?", "Hogwart", "Beauxbatons", "Durmstrang", "Ilvermorny"],
    ["Kultura", "Które studio stworzyło „Toy Story”?", "Pixar", "Ghibli", "Illumination", "Aardman"],
    ["Kultura", "Jak nazywa się detektyw z Baker Street?", "Sherlock Holmes", "Herkules Poirot", "Philip Marlowe", "Columbo"],
    ["Kultura", "W jakim kraju powstało studio Ghibli?", "W Japonii", "W Korei Południowej", "We Francji", "W USA"],
    ["Muzyka", "Kto skomponował muzykę do „Gwiezdnych wojen”?", "John Williams", "Hans Zimmer", "Ennio Morricone", "Howard Shore"],
    ["Ciekawostki", "Ile Oscarów zdobył film „Titanic” (1997)?", "11", "8", "6", "14"]
  ],

  /* ===== Poniedziałek 28.12.2026 — technologia i wynalazki ===== */
  "2026-12-28": [
    ["Wynalazki", "Co oznacza skrót CPU?", "Jednostka centralna", "Pamięć stała", "Karta sieciowa", "Zasilacz"],
    ["Wynalazki", "Jaki system operacyjny rozwija firma Apple dla iPhone’ów?", "iOS", "Android", "Windows", "Linux"],
    ["Nauka", "W jakim systemie liczbowym działają komputery na najniższym poziomie?", "Dwójkowym (binarnym)", "Rzymskim", "Siódemkowym", "Dwunastkowym"],
    ["Wynalazki", "Kto współzałożył firmę Microsoft razem z Paulem Allenem?", "Bill Gates", "Steve Jobs", "Linus Torvalds", "Alan Turing"],
    ["Wynalazki", "Co oznacza skrót PDF?", "Portable Document Format", "Personal Data File", "Print Draft Folder", "Programmed Data Format"],
    ["Nauka", "Jak nazywa się język znaczników używany do budowy stron WWW?", "HTML", "SQL", "C++", "Bash"],
    ["Wynalazki", "Który pierwiastek jest podstawą większości układów scalonych?", "Krzem", "Miedź", "Ołów", "Srebro"],
    ["Wynalazki", "Co mierzy się w hercach (Hz)?", "Częstotliwość", "Natężenie prądu", "Pojemność baterii", "Jasność"],
    ["Ciekawostki", "Co oznacza skrót Wi-Fi (potocznie)?", "Bezprzewodową sieć lokalną", "Przewodowy kabel USB", "Format zdjęć", "Rodzaj matrycy"],
    ["Matematyka", "Ile to 2^8 (2 do potęgi 8)?", "256", "128", "512", "64"],
    ["Historia", "W którym roku powstał pierwszy iPhone?", "2007", "2001", "2010", "1999"],
    ["Wynalazki", "Który polski matematyk odegrał kluczową rolę w złamaniu Enigmy?", "Marian Rejewski", "Stefan Banach", "Hugo Steinhaus", "Wacław Sierpiński"]
  ],

  /* ===== Wtorek 29.12.2026 — przyroda i pogoda ===== */
  "2026-12-29": [
    ["Nauka", "Jakim przyrządem mierzy się ciśnienie atmosferyczne?", "Barometrem", "Sejsmografem", "Kompasem", "Sekstantem"],
    ["Zwierzęta", "Który ptak ma największe jajo na świecie?", "Struś", "Pingwin cesarski", "Orzeł", "Łabędź"],
    ["Geografia", "Jak nazywa się wiatr halny w Tatrach?", "Wiatr fenowy", "Monsun", "Pasat", "Mistral"],
    ["Nauka", "Co to jest aurora borealis?", "Zorza polarna", "Zaćmienie", "Trąba powietrzna", "Fata morgana"],
    ["Zwierzęta", "Który ssak morski używa echolokacji?", "Delfin", "Manat", "Foka", "Mors"],
    ["Geografia", "Które drzewo jest symbolem Kanady?", "Klon", "Dąb", "Brzoza", "Sosna"],
    ["Nauka", "Jak nazywa się przejście lodu bezpośrednio w parę wodną?", "Sublimacja", "Kondensacja", "Krzepliwość", "Dyfuzja"],
    ["Zwierzęta", "Ile komór żołądkowych ma krowa (żołądek złożony)?", "4", "1", "2", "6"],
    ["Geografia", "Gdzie leży Pustynia Atacama?", "W Ameryce Południowej", "W Australii", "W Europie", "Na Antarktydzie"],
    ["Ciekawostki", "Czy błyskawica jest gorętsza od powierzchni Słońca?", "Tak, zazwyczaj", "Nie, jest chłodniejsza", "Mają identyczną temperaturę", "Tylko nad oceanem"],
    ["Kuchnia", "Który owoc należy do cytrusów?", "Limonka", "Banan", "Mango", "Granat"],
    ["Matematyka", "Ile to 18 × 5?", "90", "80", "95", "105"]
  ],

  /* ===== Środa 30.12.2026 — Europa i stolice ===== */
  "2026-12-30": [
    ["Geografia", "Stolicą Portugalii jest…", "Lizbona", "Porto", "Faro", "Coimbra"],
    ["Geografia", "Stolicą Grecji są…", "Ateny", "Saloniki", "Patras", "Rodos"],
    ["Geografia", "Stolicą Austrii jest…", "Wiedeń", "Graz", "Salzburg", "Linz"],
    ["Geografia", "Stolicą Czech jest…", "Praga", "Brno", "Ostrawa", "Pilzno"],
    ["Geografia", "Stolicą Szwecji jest…", "Sztokholm", "Göteborg", "Malmö", "Uppsala"],
    ["Geografia", "Stolicą Irlandii jest…", "Dublin", "Cork", "Galway", "Belfast"],
    ["Geografia", "Stolicą Węgier jest…", "Budapeszt", "Debreczyn", "Segedyn", "Pecz"],
    ["Geografia", "Stolicą Holandii (w sensie konstytucyjnym) jest…", "Amsterdam", "Haga", "Rotterdam", "Utrecht"],
    ["Geografia", "Stolicą Belgii jest…", "Bruksela", "Antwerpia", "Gandawa", "Brugia"],
    ["Geografia", "Stolicą Szwajcarii (faktyczną siedzibą władz) jest…", "Berno", "Zurych", "Genewa", "Bazylea"],
    ["Geografia", "Przez które miasto przepływa Dunaj?", "Budapeszt", "Madryt", "Rzym", "Lizbona"],
    ["Geografia", "Które państwo leży na Półwyspie Iberyjskim obok Hiszpanii?", "Portugalia", "Włochy", "Chorwacja", "Dania"]
  ],

  /* ===== Czwartek 31.12.2026 — Sylwester ===== */
  "2026-12-31": [
    ["Ogólne", "Ile godzin ma doba?", "24", "12", "36", "48"],
    ["Kultura", "W jakim kraju popularny jest zwyczaj jedzenia 12 winogron o północy?", "W Hiszpanii", "W Japonii", "W Niemczech", "W Szwecji"],
    ["Muzyka", "Jaka piosenka tradycyjnie towarzyszy powitaniu Nowego Roku w wielu krajach?", "Auld Lang Syne", "Imagine", "Hey Jude", "Hotel California"],
    ["Geografia", "Które miasto jako jedno z pierwszych wita Nowy Rok wśród wielkich metropolii?", "Auckland / Sydney", "Nowy Jork", "Los Angeles", "Londyn"],
    ["Ciekawostki", "Co oznacza „UTC+1” (czas środkowoeuropejski)?", "Przesunięcie o +1 h względem UTC", "Strefę bez czasu letniego", "Czas w USA", "Czas na biegunie"],
    ["Matematyka", "Ile sekund ma jedna godzina?", "3600", "600", "1800", "7200"],
    ["Historia", "Kto wprowadził kalendarz juliański?", "Juliusz Cezar", "Oktawian August", "Neron", "Konstantyn Wielki"],
    ["Kuchnia", "Z jakiego regionu Francji pochodzi prawdziwy szampan?", "Z Szampanii", "Z Bordeaux", "Z Burgundii", "Z Alzacji"],
    ["Ogólne", "Ile dni ma grudzień?", "31", "30", "28", "29"],
    ["Ciekawostki", "Co w sylwestrową noc spada na Times Square w Nowym Jorku?", "Kryształowa kula", "Złoty dzwon", "Czerwona gwiazda", "Biały balon"],
    ["Nauka", "Co to jest rok świetlny?", "Jednostka odległości", "Jednostka czasu", "Jednostka jasności", "Jednostka masy"],
    ["Polska", "W jakim mieście co roku odbywa się słynny „Sylwester z Dwójką” / imprezy plenerowe?", "Zmienia się (m.in. Zakopane, Chorzów)", "Tylko w Gdańsku", "Tylko w Poznaniu", "Tylko w Szczecinie"]
  ],

  /* ===== Piątek 01.01.2027 — Nowy Rok ===== */
  "2027-01-01": [
    ["Ogólne", "Który miesiąc następuje po grudniu?", "Styczeń", "Luty", "Listopad", "Marzec"],
    ["Sport", "Jak nazywa się słynny turniej skoków narciarskich rozgrywany 1 stycznia?", "Konkurs noworoczny w Ga-Pa", "Turniej Czterech Skoczni w Zakopanem", "Loty w Planicy", "MŚ w lotach"],
    ["Kultura", "Który wiedeński koncert tradycyjnie odbywa się 1 stycznia?", "Koncert Noworoczny Filharmoników Wiedeńskich", "Festiwal w Bayreuth", "Proms", "Koncert w La Scali"],
    ["Matematyka", "Ile to 2027 − 1999?", "28", "26", "30", "24"],
    ["Geografia", "Która linia zmiany daty biegnie w okolicach Pacyfiku?", "Międzynarodowa linia zmiany daty", "Zwrotnik Raka", "Koło podbiegunowe", "Południk zerowy"],
    ["Nauka", "Ile trwa pełny obieg Ziemi wokół Słońca (w przybliżeniu)?", "365,25 dnia", "350 dni", "360 dni", "370 dni"],
    ["Historia", "W którym roku Polska weszła do Unii Europejskiej?", "2004", "1999", "2007", "2011"],
    ["Polska", "Jaka waluta weszła w Polsce w wyniku denominacji w 1995 roku?", "Nowy złoty (PLN)", "Marka", "Talar", "Dukat"],
    ["Ciekawostki", "Ile dni ma styczeń?", "31", "30", "28", "29"],
    ["Kuchnia", "Jak nazywa się japoński makaron często jedzony na przełomie roku?", "Soba", "Nachos", "Tacos", "Pierogi"],
    ["Geografia", "W którym kraju leży Tokio?", "W Japonii", "W Chinach", "W Wietnamie", "W Tajlandii"],
    ["Nauka", "Która planeta jest najbliżej Słońca?", "Merkury", "Wenus", "Mars", "Neptun"]
  ],

  /* ===== Sobota 02.01.2027 — sport i rekordy ===== */
  "2027-01-02": [
    ["Sport", "Ile setów trzeba wygrać, by zwyciężyć mecz siatkarski (standard)?", "3", "2", "4", "5"],
    ["Sport", "W jakim kraju narodził się golf (w nowożytnej formie)?", "W Szkocji", "W Brazylii", "W Norwegii", "W Meksyku"],
    ["Sport", "Co oznacza skrót FIFA?", "Międzynarodowa Federacja Piłki Nożnej", "Europejska Unia Lekkoatletyczna", "Światowy Komitet Olimpijski", "Liga Hokeja"],
    ["Rekordy", "Jak nazywa się najszybszy styl pływacki?", "Styl dowolny (kraul)", "Styl grzbietowy", "Styl klasyczny", "Styl motylkowy"],
    ["Sport", "Ile trwa tercja w hokeju na lodzie?", "20 minut", "15 minut", "25 minut", "30 minut"],
    ["Piłka nożna", "Jaki kolor kartki oznacza wykluczenie z boiska?", "Czerwony", "Żółty", "Zielony", "Niebieski"],
    ["Koszykówka", "Na jakiej wysokości zawieszona jest obręcz w koszykówce?", "3,05 m", "2,50 m", "3,50 m", "2,80 m"],
    ["Sport", "W którym sporcie używa się lotki?", "W badmintonie", "W squashu", "W tenisie stołowym", "W curlingu"],
    ["Polska", "Ile złotych medali zimowych igrzysk ma Kamil Stoch?", "3", "1", "2", "4"],
    ["Matematyka", "Ile to 42,195 km w metrach?", "42195", "4219,5", "421950", "4219"],
    ["Geografia", "Gdzie odbyły się Zimowe Igrzyska Olimpijskie 2026?", "We Włoszech (Mediolan–Cortina)", "W Japonii", "W Norwegii", "W Kanadzie"],
    ["Ciekawostki", "Co to jest „hat-trick” w piłce nożnej?", "3 gole jednego zawodnika w meczu", "2 asysty", "Obrona karnego", "Gol samobójczy"]
  ],

  /* ===== Niedziela 03.01.2027 — zwierzęta świata ===== */
  "2027-01-03": [
    ["Zwierzęta", "Jak nazywa się samiec jelenia?", "Byk", "Łania", "Cielę", "Kozioł"],
    ["Zwierzęta", "Który ptak nie potrafi latać, ale świetnie nurkuje?", "Pingwin", "Struś", "Emu", "Kazuar"],
    ["Zwierzęta", "Jak nazywa się grupa wilków?", "Wataha", "Stado", "Ławica", "Rój"],
    ["Zwierzęta", "Który gad potrafi zmieniać ubarwienie?", "Kameleon", "Gekon", "Legwan", "Pyton"],
    ["Zwierzęta", "Jakie zwierzę ma najdłuższy język w stosunku do ciała?", "Kameleon", "Żyrafa", "Mrówkojad", "Chomik"],
    ["Zwierzęta", "Który ssak składa jaja?", "Dziobak", "Foka", "Jeż", "Bóbr"],
    ["Zwierzęta", "Jak nazywa się młode owcy?", "Jagnię", "Źrebię", "Prosię", "Koźlę"],
    ["Zwierzęta", "Który rekin jest największą rybą świata?", "Rekin wielorybi", "Żarłacz biały", "Rekin młot", "Tygrysi"],
    ["Zwierzęta", "Ile ramion ma typowa rozgwiazda?", "5", "4", "6", "8"],
    ["Zwierzęta", "Który ptak jest symbolem pokoju?", "Gołąb", "Kruk", "Sowa", "Sęp"],
    ["Geografia", "Gdzie w naturze żyją lemury?", "Na Madagaskarze", "W Brazylii", "W Indiach", "Na Islandii"],
    ["Ciekawostki", "Czy wielbłąd magazynuje wodę w garbie?", "Nie, tłuszcz", "Tak, czystą wodę", "Tak, lód", "Nie ma garbu"]
  ],

  /* ===== Poniedziałek 04.01.2027 — kuchnia świata ===== */
  "2027-01-04": [
    ["Kuchnia", "Z jakiego kraju pochodzi hummus?", "Z Bliskiego Wschodu", "Z Norwegii", "Z Irlandii", "Z Mongolii"],
    ["Kuchnia", "Jaki ser jest głównym składnikiem klasycznego sosu carbonara?", "Pecorino Romano (lub parmezan)", "Mozzarella", "Camembert", "Brie"],
    ["Kuchnia", "Z czego robi się tofu?", "Z soi", "Z ryżu", "Z owsa", "Z migdałów"],
    ["Kuchnia", "Jak nazywa się hiszpańskie danie z ryżu na dużej patelni?", "Paella", "Risotto", "Gulasz", "Pho"],
    ["Kuchnia", "Jaki składnik nadaje zielony kolor pesto alla Genovese?", "Bazylia", "Mięta", "Kolendra", "Koperek"],
    ["Kuchnia", "W jakim kraju powstał croissant (w znanej formie)?", "We Francji (korzenie w Austrii)", "W Brazylii", "W Egipcie", "W Grecji"],
    ["Kuchnia", "Jaka przyprawa jest głównym składnikiem curry (mieszanki)?", "Kurkuma", "Wanilia", "Gałka muszkatołowa", "Rozmaryn"],
    ["Kuchnia", "Jak nazywa się wietnamska zupa z makaronem?", "Pho", "Ramen", "Tom yum", "Miso"],
    ["Kuchnia", "Z jakiej mąki robi się tradycyjne włoskie gnocchi?", "Z ziemniaczanej / pszennej", "Z kukurydzianej", "Z gryczanej", "Z ryżowej"],
    ["Kuchnia", "Co to jest kimchi?", "Kiszone warzywa (gł. kapusta)", "Deser lodowy", "Sos pomidorowy", "Rodzaj chleba"],
    ["Geografia", "Skąd pochodzi kakao?", "Z Ameryki Środkowej/Południowej", "Z Grenlandii", "Z Islandii", "Z Mongolii"],
    ["Ciekawostki", "Czy pomidor z botanicznego punktu widzenia to owoc?", "Tak, jagoda", "Nie, korzeń", "Nie, łodyga", "Nie, liść"]
  ],

  /* ===== Wtorek 05.01.2027 — historia i cywilizacje ===== */
  "2027-01-05": [
    ["Historia", "W jakim kraju zbudowano piramidy w Gizie?", "W Egipcie", "W Meksyku", "W Peru", "W Iranie"],
    ["Historia", "Jak nazywało się pismo starożytnych Egipcjan?", "Hieroglify", "Runy", "Cyrylica", "Braille"],
    ["Historia", "Kto był wodzem Kartaginy podczas II wojny punickiej?", "Hannibal", "Juliusz Cezar", "Aleksander Wielki", "Leonidas"],
    ["Historia", "W którym roku upadł Mur Berliński?", "1989", "1991", "1985", "1979"],
    ["Historia", "Jak nazywała się starożytna stolica Inków?", "Cusco", "Tenochtitlan", "Ateny", "Kartagina"],
    ["Historia", "Kto był pierwszym człowiekiem, który opłynął Ziemię (wyprawa)?", "Wyprawa Magellana", "Marco Polo", "James Cook", "Roald Amundsen"],
    ["Polska", "W którym roku odbyła się unia w Krewie?", "1385", "1569", "1410", "1226"],
    ["Historia", "Jak nazywał się rzymski amfiteatr w Rzymie?", "Koloseum", "Panteon", "Akropol", "Forum"],
    ["Nauka", "W jakim języku spisano większość dzieł filozoficznych starożytnej Grecji?", "Greckim", "Łacińskim", "Aramejskim", "Sanskrycie"],
    ["Geografia", "Nad jaką rzeką leżał starożytny Babilon?", "Eufrat", "Nil", "Ren", "Dunaj"],
    ["Historia", "Kto był prezydentem USA w czasie kryzysu kubańskiego?", "John F. Kennedy", "Dwight Eisenhower", "Richard Nixon", "Harry Truman"],
    ["Matematyka", "Który rok w zapisie rzymskim to MMXXVII?", "2027", "2017", "2025", "2037"]
  ],

  /* ===== Środa 06.01.2027 — Trzech Króli ===== */
  "2027-01-06": [
    ["Święta", "Jak inaczej nazywa się święto 6 stycznia?", "Objawienie Pańskie", "Wniebowstąpienie", "Zesłanie Ducha Świętego", "Boże Ciało"],
    ["Święta", "Jakie dary przynieśli Trzej Królowie według tradycji?", "Złoto, kadzidło i mirrę", "Srebro, sól i chleb", "Miód, wino i oliwę", "Bursztyn, złoto i jedwab"],
    ["Kultura", "Jakie imiona najczęściej przypisuje się Trzem Królom?", "Kacper, Melchior, Baltazar", "Piotr, Paweł, Jan", "Mateusz, Marek, Łukasz", "Mikołaj, Andrzej, Filip"],
    ["Polska", "Co tradycyjnie pisze się kredą na drzwiach w święto Trzech Króli?", "K+M+B (lub C+M+B)", "I+N+R+I", "A+Ω", "J+M+J"],
    ["Kultura", "Jak nazywa się tradycyjne ciasto z ukrytą figurką króla?", "Galette des Rois", "Tiramisu", "Pavlova", "Baklava"],
    ["Geografia", "W którym mieście leży Bazylika Grobu Świętego?", "W Jerozolimie", "W Betlejem", "W Nazarecie", "W Kairze"],
    ["Historia", "W którym roku święto Trzech Króli wróciło do listy dni wolnych w Polsce?", "2011", "2001", "2018", "1995"],
    ["Nauka", "Co to jest gwiazda betlejemska w ujęciu astronomicznym (hipotezy)?", "Koniunkcja / kometa / supernowa", "Czarna dziura", "Mgławica Kraba", "Pulsar"],
    ["Matematyka", "Ile to 6 × 12?", "72", "68", "76", "64"],
    ["Polska", "Jak nazywa się popularny uliczny pochód organizowany 6 stycznia?", "Orszak Trzech Króli", "Wianki", "Juwenalia", "Dni Morza"],
    ["Muzyka", "Jaka kolęda opowiada o mędrcach ze Wschodu?", "Mędrcy świata", "Cicha noc", "Lulajże, Jezuniu", "Gdy się Chrystus rodzi"],
    ["Ciekawostki", "Jaki kolor w liturgii wiąże się z tym świętem?", "Biały (lub złoty)", "Czarny", "Fioletowy", "Różowy"]
  ],

  /* ===== Czwartek 07.01.2027 — mix ===== */
  "2027-01-07": [
    ["Nauka", "Jaki pierwiastek ma symbol Na?", "Sód", "Azot", "Nikiel", "Neon"],
    ["Geografia", "Najdłuższa rzeka Afryki to…", "Nil", "Kongo", "Niger", "Limpopo"],
    ["Kultura", "Kto napisał „Zbrodnię i karę”?", "Fiodor Dostojewski", "Lew Tołstoj", "Anton Czechow", "Nikołaj Gogol"],
    ["Sport", "Ile wynosi dystans biegu na 400 m przez płotki?", "400 m", "110 m", "800 m", "200 m"],
    ["Zwierzęta", "Jak nazywa się samiec kaczki?", "Kaczor", "Gąsior", "Indor", "Kogut"],
    ["Matematyka", "Ile to 144 / 12?", "12", "11", "14", "13"],
    ["Polska", "W jakim mieście znajduje się Hala Stulecia?", "We Wrocławiu", "W Gdańsku", "W Poznaniu", "W Łodzi"],
    ["Motoryzacja", "Co oznacza skrót EV w motoryzacji?", "Pojazd elektryczny", "Silnik diesla", "Napęd 4×4", "Skrzynia CVT"],
    ["Gry", "Jak nazywa się główna waluta w serii „The Sims”?", "Simoleony", "Rubiny", "Korony", "Szmaragdy"],
    ["Kuchnia", "Z jakiego kraju pochodzi ser gouda?", "Z Holandii", "Z Hiszpanii", "Z Austrii", "Z Polski"],
    ["Prawo", "Jak nazywa się polski organ ścigania kierowany przez Prokuratora Generalnego?", "Prokuratura", "NIK", "UOKiK", "KNF"],
    ["Ciekawostki", "Ile zębów stałych ma zazwyczaj dorosły człowiek?", "32", "28", "30", "36"]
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
  ["Ciekawostki", "Czy ośmiornice mają kości?", "Nie", "Tak, 12", "Tak, 4", "Tylko w głowie"],
  ["Geografia", "Stolicą Islandii jest…", "Reykjavík", "Oslo", "Bergen", "Nuuk"],
  ["Nauka", "Jaki jest najlżejszy pierwiastek chemiczny?", "Wodór", "Hel", "Lit", "Beryl"],
  ["Historia", "Kto był pierwszym cesarzem rzymskim?", "August (Oktawian)", "Juliusz Cezar", "Trajan", "Hadrian"],
  ["Kultura", "Kto napisał „Folwark zwierzęcy”?", "George Orwell", "Aldous Huxley", "Ray Bradbury", "Ernest Hemingway"],
  ["Sport", "Ile trwa mecz tenisa stołowego (zwykle do ilu wygranych setów)?", "Do 3 lub 4", "Do 1", "Do 2", "Do 10"],
  ["Matematyka", "Ile to 13 × 13?", "169", "149", "159", "179"],
  ["Zwierzęta", "Który ptak potrafi naśladować ludzką mowę najlepiej?", "Papuga żako", "Wróbel", "Jaskółka", "Czapla"],
  ["Polska", "Jak nazywa się najwyższe pasmo górskie w Polsce?", "Tatry", "Sudety", "Bieszczady", "Beskidy"],
  ["Kuchnia", "Z jakiego kraju pochodzi ser cheddar?", "Z Anglii", "Z Włoch", "Ze Szwajcarii", "Z Danii"],
  ["Muzyka", "Ile klawiszy ma standardowa oktawa na fortepianie?", "12 (z półtonami)", "7", "8", "10"],
  ["Motoryzacja", "Co oznacza skrót GPS?", "Global Positioning System", "General Power Supply", "Gear Shift System", "Gas Pressure Sensor"],
  ["Gry", "W której grze pojawia się postać Master Chief?", "Halo", "Doom", "Quake", "Portal"],
  ["Prawo", "Jaki jest wiek odpowiedzialności karnej dorosłych w Polsce?", "17 lat (z wyjątkami)", "18 lat", "16 lat", "21 lat"],
  ["Rekordy", "Który ocean jest najgłębszy?", "Spokojny", "Atlantycki", "Indyjski", "Arktyczny"]
];
