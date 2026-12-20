/* ============================================================
   55sekund — PYTANIA (ten plik edytujesz Ty)
   ------------------------------------------------------------
   Format jednego pytania:
     ["Kategoria", "Treść pytania?", "POPRAWNA", "zła 1", "zła 2", "zła 3"],

   • Pierwsza odpowiedź (trzecia pozycja) jest ZAWSZE poprawna —
     gra sama miesza kolejność przycisków.
   • Złych odpowiedzi może być 2, 3 albo więcej (min. 1).
   • Kategorie wymyślasz sam — wystarczy wpisać nową nazwę,
     a pojawi się w wyborze kategorii.
   • Pamiętaj o przecinku na końcu każdej linijki.
   • Cudzysłów w tekście zapisuj jako \"  (np. \"Pan Tadeusz\")
   ============================================================ */
window.PYTANIA_55S = [

  /* ---------- Geografia ---------- */
  ["Geografia", "Stolica Australii to…", "Canberra", "Sydney", "Melbourne", "Perth"],
  ["Geografia", "Najdłuższa rzeka w Polsce to…", "Wisła", "Odra", "Warta", "Bug"],
  ["Geografia", "Który kontynent jest największy?", "Azja", "Afryka", "Ameryka Północna", "Europa"],
  ["Geografia", "Najwyższy szczyt Polski to…", "Rysy", "Śnieżka", "Giewont", "Babia Góra"],
  ["Geografia", "Stolicą Kanady jest…", "Ottawa", "Toronto", "Vancouver", "Montreal"],
  ["Geografia", "Przez które miasto płynie Sekwana?", "Paryż", "Londyn", "Berlin", "Madryt"],
  ["Geografia", "Największe jezioro w Polsce to…", "Śniardwy", "Mamry", "Hańcza", "Łebsko"],
  ["Geografia", "Który ocean jest największy?", "Spokojny", "Atlantycki", "Indyjski", "Arktyczny"],

  /* ---------- Historia ---------- */
  ["Historia", "W którym roku Polska przyjęła chrzest?", "966", "1025", "1410", "1000"],
  ["Historia", "Bitwa pod Grunwaldem odbyła się w roku…", "1410", "1385", "1525", "1683"],
  ["Historia", "Kto był pierwszym królem Polski?", "Bolesław Chrobry", "Mieszko I", "Kazimierz Wielki", "Władysław Łokietek"],
  ["Historia", "II wojna światowa wybuchła w roku…", "1939", "1914", "1941", "1945"],
  ["Historia", "Kto odkrył Amerykę w 1492 roku?", "Krzysztof Kolumb", "Vasco da Gama", "Ferdynand Magellan", "Amerigo Vespucci"],
  ["Historia", "Konstytucja 3 maja została uchwalona w roku…", "1791", "1772", "1807", "1830"],

  /* ---------- Nauka ---------- */
  ["Nauka", "Symbol chemiczny złota to…", "Au", "Ag", "Go", "Zl"],
  ["Nauka", "Ile planet ma Układ Słoneczny?", "8", "9", "7", "10"],
  ["Nauka", "Jaki gaz wydychamy podczas oddychania?", "Dwutlenek węgla", "Tlen", "Azot", "Wodór"],
  ["Nauka", "Najtwardszy naturalny minerał to…", "Diament", "Kwarc", "Granit", "Rubin"],
  ["Nauka", "Ile kości ma dorosły człowiek?", "206", "180", "250", "312"],
  ["Nauka", "Prędkość światła to ok. …", "300 000 km/s", "30 000 km/s", "3 000 km/s", "3 000 000 km/s"],
  ["Nauka", "Woda wrze (na poziomie morza) w temperaturze…", "100°C", "90°C", "110°C", "80°C"],

  /* ---------- Zwierzęta ---------- */
  ["Zwierzęta", "Które zwierzę jest najwyższe na świecie?", "Żyrafa", "Słoń", "Struś", "Wielbłąd"],
  ["Zwierzęta", "Ile serc ma ośmiornica?", "3", "1", "2", "8"],
  ["Zwierzęta", "Najszybszy ptak świata to…", "Sokół wędrowny", "Orzeł przedni", "Struś", "Jerzyk"],
  ["Zwierzęta", "Pandy wielkie jedzą głównie…", "Bambus", "Mięso", "Owoce", "Ryby"],
  ["Zwierzęta", "Mrówkojad żywi się głównie…", "Mrówkami i termitami", "Rybami", "Owocami", "Nasionami"],
  ["Zwierzęta", "Które zwierzę śpi najdłużej w ciągu doby?", "Koala", "Pies", "Kot", "Lew"],

  /* ---------- Sport ---------- */
  ["Sport", "Ilu zawodników jednej drużyny jest na boisku w piłce nożnej?", "11", "9", "10", "12"],
  ["Sport", "Ile trwa regulaminowy mecz piłki nożnej (bez dogrywki)?", "90 minut", "60 minut", "80 minut", "100 minut"],
  ["Sport", "W jakim sporcie występuje „slam dunk”?", "Koszykówka", "Siatkówka", "Tenis", "Hokej"],
  ["Sport", "Gdzie odbyły się pierwsze igrzyska nowożytne (1896)?", "Ateny", "Paryż", "Londyn", "Rzym"],
  ["Sport", "Ile punktów daje rzut za trzy punkty w koszykówce?", "3", "2", "4", "1"],

  /* ---------- Kultura ---------- */
  ["Kultura", "Kto napisał „Pana Tadeusza”?", "Adam Mickiewicz", "Juliusz Słowacki", "Henryk Sienkiewicz", "Bolesław Prus"],
  ["Kultura", "Kto namalował „Mona Lisę”?", "Leonardo da Vinci", "Michał Anioł", "Rafael", "Van Gogh"],
  ["Kultura", "Kto skomponował „Poloneza As-dur”?", "Fryderyk Chopin", "Mozart", "Beethoven", "Moniuszko"],
  ["Kultura", "Autorem „Quo vadis” jest…", "Henryk Sienkiewicz", "Stefan Żeromski", "Władysław Reymont", "Bolesław Prus"],
  ["Kultura", "Kto jest autorem serii o Harrym Potterze?", "J.K. Rowling", "J.R.R. Tolkien", "C.S. Lewis", "Stephen King"],

  /* ---------- Matematyka ---------- */
  ["Matematyka", "Ile to 7 × 8?", "56", "54", "48", "64"],
  ["Matematyka", "Ile to 12 × 12?", "144", "124", "132", "154"],
  ["Matematyka", "Pierwiastek kwadratowy z 81 to…", "9", "8", "7", "11"],
  ["Matematyka", "Ile stopni ma suma kątów w trójkącie?", "180°", "90°", "270°", "360°"],
  ["Matematyka", "Ile to 15% ze 200?", "30", "15", "25", "40"],
  ["Matematyka", "Która liczba jest pierwsza?", "17", "15", "21", "27"],

  /* ---------- Ogólne ---------- */
  ["Ogólne", "Ile dni ma rok przestępny?", "366", "365", "364", "367"],
  ["Ogólne", "Ile kolorów ma tęcza?", "7", "5", "6", "8"],
  ["Ogólne", "Jaki kolor powstaje z połączenia niebieskiego i żółtego?", "Zielony", "Pomarańczowy", "Fioletowy", "Brązowy"],
  ["Ogólne", "Ile miesięcy w roku ma 31 dni?", "7", "6", "8", "5"],
  ["Ogólne", "Jaka waluta obowiązuje w Polsce?", "Złoty", "Euro", "Korona", "Forint"],
  ["Ogólne", "Ile minut ma godzina?", "60", "100", "30", "90"],

  /* ---------- Memy ---------- */
  ["Memy", "Jaki pies jest twarzą mema „Doge”?", "Shiba inu", "Akita", "Husky", "Corgi"],
  ["Memy", "Jak naprawdę nazywał się kot z mema „Grumpy Cat”?", "Tardar Sauce", "Garfield", "Felix", "Luna"],
  ["Memy", "O jakich kolorach kłócił się internet w głośnej sprawie sukienki z 2015 roku?", "Niebiesko-czarnych albo biało-złotych", "Czerwono-czarnych albo biało-srebrnych", "Zielono-brązowych albo szaro-różowych", "Żółto-fioletowych albo biało-niebieskich"],
  ["Memy", "Co oznacza skrót „LOL”?", "Głośny śmiech", "Dużo miłości", "Spójrz tam", "Wyloguj się"],
  ["Memy", "Jak nazywa się pomarańczowy kot, który nienawidzi poniedziałków?", "Garfield", "Tom", "Filemon", "Simba"],
  ["Memy", "Co to jest „rickroll”?", "Podstawienie piosenki „Never Gonna Give You Up”", "Taniec Gangnam Style", "Scena z Matrixa", "Quiz o Ricku i Mortym"],
  ["Memy", "Nyan Cat to kot z ciałem w kształcie…", "Ciastka Pop-Tart", "Pizzy", "Pączka", "Hamburgera"],
  ["Memy", "Co oznacza „F” w memie „Press F to pay respects”?", "Oddanie hołdu", "Strach", "Fantazję", "Finał"],

  /* ---------- Piłka nożna ---------- */
  ["Piłka nożna", "Kto strzelił najwięcej goli w historii reprezentacji Polski?", "Robert Lewandowski", "Włodzimierz Lubański", "Grzegorz Lato", "Kazimierz Deyna"],
  ["Piłka nożna", "Kto wygrał mundial 2022 w Katarze?", "Argentyna", "Francja", "Chorwacja", "Brazylia"],
  ["Piłka nożna", "Który klub nazywany jest „Królewskimi”?", "Real Madryt", "FC Barcelona", "Juventus", "Bayern Monachium"],
  ["Piłka nożna", "Kto zdobył najwięcej Złotych Piłek?", "Lionel Messi", "Cristiano Ronaldo", "Michel Platini", "Johan Cruyff"],
  ["Piłka nożna", "Kto trenował Polskę, gdy zdobyła brąz na MŚ 1982?", "Antoni Piechniczek", "Kazimierz Górski", "Jacek Gmoch", "Leo Beenhakker"],
  ["Piłka nożna", "Ile trwa pełna dogrywka w piłce nożnej?", "2 × 15 minut", "2 × 10 minut", "2 × 20 minut", "1 × 30 minut"],
  ["Piłka nożna", "Z jakiego kraju pochodzi Erling Haaland?", "Norwegia", "Szwecja", "Dania", "Islandia"],
  ["Piłka nożna", "Kto strzelił słynnego gola „Ręką Boga”?", "Diego Maradona", "Pelé", "Zinedine Zidane", "Lionel Messi"],

  /* ---------- Koszykówka ---------- */
  ["Koszykówka", "Ile punktów daje rzut wolny?", "1", "2", "3", "0"],
  ["Koszykówka", "Z jakim numerem grał Michael Jordan w Chicago Bulls?", "23", "45", "33", "6"],
  ["Koszykówka", "Ilu zawodników jednej drużyny gra na boisku w koszykówce?", "5", "6", "7", "4"],
  ["Koszykówka", "W którym klubie NBA zaczynał karierę LeBron James?", "Cleveland Cavaliers", "Los Angeles Lakers", "Miami Heat", "Boston Celtics"],
  ["Koszykówka", "Ile sekund ma drużyna na oddanie rzutu w NBA?", "24", "30", "20", "35"],
  ["Koszykówka", "W jakim klubie NBA grał Marcin Gortat?", "Washington Wizards", "Chicago Bulls", "Boston Celtics", "Miami Heat"],
  ["Koszykówka", "Jak nazywa się wsad do kosza?", "Slam dunk", "Layup", "Tip-in", "Alley-oop"],
  ["Koszykówka", "Jak nazywa się najważniejsza kobieca liga koszykówki w USA?", "WNBA", "NCAA", "NBL", "NHL"],

  /* ---------- Gry ---------- */
  ["Gry", "Jak nazywa się hydraulik w grach Nintendo?", "Mario", "Wario", "Yoshi", "Toad"],
  ["Gry", "Jakim zwierzęciem jest Sonic?", "Jeżem", "Lisem", "Kotem", "Wiewiórką"],
  ["Gry", "W której grze buduje się i walczy na wyspie w trybie battle royale?", "Fortnite", "Tetris", "FIFA", "Zelda"],
  ["Gry", "Który żółty Pokémon jest maskotką serii?", "Pikachu", "Charmander", "Bulbasaur", "Eevee"],
  ["Gry", "Jak nazywa się główny bohater serii The Legend of Zelda?", "Link", "Zelda", "Ganon", "Epona"],
  ["Gry", "Które polskie studio stworzyło „Wiedźmina 3”?", "CD Projekt Red", "Techland", "11 bit studios", "People Can Fly"],
  ["Gry", "Którą klasyczną grę z klockami stworzył Aleksiej Pażytnow?", "Tetris", "Pac-Man", "Pong", "Snake"],
  ["Gry", "Jak nazywa się konsola firmy Sony?", "PlayStation", "Xbox", "Switch", "Dreamcast"],

  /* ---------- Minecraft ---------- */
  ["Minecraft", "Jak nazywa się zielony wróg, który wybucha w Minecrafcie?", "Creeper", "Zombie", "Szkielet", "Enderman"],
  ["Minecraft", "Z czego buduje się portal do Netheru?", "Z obsydianu", "Z kamienia", "Z żelaza", "Ze szkła"],
  ["Minecraft", "Jaką siatkę ma stół rzemieślniczy?", "3×3", "2×2", "4×4", "5×5"],
  ["Minecraft", "Kto jest końcowym bossem Minecrafta?", "Smok Endu", "Wither", "Warden", "Ghast"],
  ["Minecraft", "Z jakiego cennego materiału robi się narzędzia przed netherytem?", "Z diamentu", "Ze szmaragdu", "Ze złota", "Z lapis lazuli"],
  ["Minecraft", "Kto stworzył Minecrafta?", "Markus „Notch” Persson", "Gabe Newell", "Shigeru Miyamoto", "John Carmack"],
  ["Minecraft", "Który mob teleportuje się i nie lubi patrzenia mu w oczy?", "Enderman", "Creeper", "Pająk", "Ghast"],
  ["Minecraft", "Z czego buduje się golema śnieżnego?", "Z bloków śniegu i dyni", "Z bloków lodu i arbuza", "Z piasku i dyni", "Ze śniegu i jabłka"],

  /* ---------- Polska ---------- */
  ["Polska", "Które miasto jest stolicą Polski?", "Warszawa", "Kraków", "Gdańsk", "Poznań"],
  ["Polska", "Która rzeka jest najdłuższa w całości płynąca przez Polskę?", "Wisła", "Odra", "Warta", "Narew"],
  ["Polska", "Który kompozytor jest nazywany „poetą fortepianu”?", "Fryderyk Chopin", "Karol Szymanowski", "Stanisław Moniuszko", "Henryk Wieniawski"],
  ["Polska", "Co jest symbolem Warszawy?", "Syrenka", "Smok", "Koziołek", "Żubr"],
  ["Polska", "Jakie morze leży na północy Polski?", "Bałtyckie", "Północne", "Czarne", "Adriatyckie"],
  ["Polska", "W którym mieście stoi Zamek Królewski na Wawelu?", "W Krakowie", "W Warszawie", "W Gdańsku", "We Wrocławiu"],
  ["Polska", "Ile województw ma Polska?", "16", "14", "18", "12"],
  ["Polska", "Która polska poetka dostała Nagrodę Nobla w 1996 roku?", "Wisława Szymborska", "Olga Tokarczuk", "Maria Konopnicka", "Halina Poświatowska"],

  /* ---------- Motoryzacja ---------- */
  ["Motoryzacja", "Z jakiego kraju pochodzi marka Toyota?", "Z Japonii", "Z Korei", "Z Chin", "Z Niemiec"],
  ["Motoryzacja", "Która marka produkuje model Mustang?", "Ford", "Chevrolet", "Dodge", "Tesla"],
  ["Motoryzacja", "Która niemiecka marka ma w logo cztery kółka?", "Audi", "BMW", "Opel", "Volkswagen"],
  ["Motoryzacja", "Kto wprowadził taśmę montażową do masowej produkcji aut?", "Henry Ford", "Karl Benz", "Enzo Ferrari", "Ferdinand Porsche"],
  ["Motoryzacja", "Co oznacza skrót ABS w samochodzie?", "System zapobiegający blokowaniu kół", "System klimatyzacji", "System wspomagania kierownicy", "System kontroli zawieszenia"],
  ["Motoryzacja", "W jakim kraju powstał Fiat?", "We Włoszech", "We Francji", "W Hiszpanii", "W Polsce"],
  ["Motoryzacja", "Która marka ma gwiazdę na masce?", "Mercedes-Benz", "Lexus", "Peugeot", "Alfa Romeo"],
  ["Motoryzacja", "Jak nazywa się „Maluch” produkowany w Bielsku-Białej i Tychach?", "Fiat 126p", "Syrena", "Polonez", "Warszawa"],

  /* ---------- Wynalazki ---------- */
  ["Wynalazki", "Kto skonstruował praktyczną żarówkę (komercyjną)?", "Thomas Edison", "Nikola Tesla", "Alexander Bell", "James Watt"],
  ["Wynalazki", "Kto uzyskał patent na telefon w 1876 roku?", "Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi", "Samuel Morse"],
  ["Wynalazki", "Który Polak skonstruował lampę naftową?", "Ignacy Łukasiewicz", "Jan Szczepanik", "Stefan Drzewiecki", "Kazimierz Prószyński"],
  ["Wynalazki", "Kto wynalazł druk ruchomą czcionką w Europie?", "Johannes Gutenberg", "Leonardo da Vinci", "Galileusz", "Isaac Newton"],
  ["Wynalazki", "Kto opracował teorię względności?", "Albert Einstein", "Isaac Newton", "Stephen Hawking", "Niels Bohr"],
  ["Wynalazki", "Jaki wynalazek braci Wright zmienił transport w 1903 roku?", "Samolot", "Samochód", "Parowóz", "Rower"],
  ["Wynalazki", "Kto jest uznawany za twórcę World Wide Web?", "Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Mark Zuckerberg"],
  ["Wynalazki", "Jaki lek odkrył Alexander Fleming?", "Penicylinę", "Insulinę", "Aspirynę", "Morfinę"],

  /* ---------- Rekordy ---------- */
  ["Rekordy", "Ile wzrostu miał najwyższy człowiek w historii, Robert Wadlow?", "Około 272 cm", "Około 245 cm", "Około 295 cm", "Około 310 cm"],
  ["Rekordy", "Jaki jest rekord świata Usaina Bolta na 100 m?", "9,58 s", "9,69 s", "9,79 s", "9,48 s"],
  ["Rekordy", "Które zwierzę lądowe jest najszybsze?", "Gepard", "Lew", "Antylopa", "Struś"],
  ["Rekordy", "Jaki budynek jest najwyższy na świecie?", "Burdż Chalifa", "Shanghai Tower", "Taipei 101", "One World Trade Center"],
  ["Rekordy", "Które jezioro jest najgłębsze na świecie?", "Bajkał", "Wiktorii", "Górne", "Tanganika"],
  ["Rekordy", "Który ptak ma największą rozpiętość skrzydeł?", "Albatros wędrowny", "Kondor", "Orzeł przedni", "Pelikan"],
  ["Rekordy", "Które państwo jest najmniejsze na świecie?", "Watykan", "Monako", "San Marino", "Liechtenstein"],
  ["Rekordy", "Kto jako pierwszy (z Szerpą Tenzingiem) stanął na Mount Everest w 1953 roku?", "Edmund Hillary", "Reinhold Messner", "Jerzy Kukuczka", "Neil Armstrong"],

  /* ---------- Prawo ---------- */
  ["Prawo", "Od ilu lat w Polsce wydaje się prawo jazdy kategorii B?", "Od 18", "Od 16", "Od 17", "Od 21"],
  ["Prawo", "Jak nazywa się najwyższy akt prawny w Polsce?", "Konstytucja", "Kodeks cywilny", "Ustawa budżetowa", "Rozporządzenie"],
  ["Prawo", "Ile lat trwa kadencja Prezydenta RP?", "5 lat", "4 lata", "6 lat", "7 lat"],
  ["Prawo", "Który organ bada zgodność ustaw z Konstytucją?", "Trybunał Konstytucyjny", "Sąd Najwyższy", "Rzecznik Praw Dziecka", "NIK"],
  ["Prawo", "Co oznacza zasada domniemania niewinności?", "Każdy jest niewinny, dopóki wina nie zostanie udowodniona", "Każdy jest winny, dopóki się nie obroni", "Sąd nie musi niczego badać", "Wyrok zapada bez dowodów"],
  ["Prawo", "Ilu posłów liczy Sejm RP?", "460", "100", "560", "360"],
  ["Prawo", "Jaki numer alarmowy działa w całej Unii Europejskiej?", "112", "911", "999", "997"],
  ["Prawo", "Który sąd rozpatruje w Polsce w pierwszej instancji sprawy o rozwód?", "Sąd okręgowy", "Sąd rejonowy", "Sąd apelacyjny", "Sąd Najwyższy"],

  /* ---------- Muzyka ---------- */
  ["Muzyka", "Który zespół nagrał „Bohemian Rhapsody”?", "Queen", "The Beatles", "Pink Floyd", "ABBA"],
  ["Muzyka", "Ile strun ma standardowa gitara basowa?", "4", "5", "6", "7"],
  ["Muzyka", "Kto był wokalistą zespołu Queen?", "Freddie Mercury", "Brian May", "Roger Taylor", "Elton John"],
  ["Muzyka", "Który instrument ma 88 klawiszy?", "Fortepian", "Akordeon", "Organy kościelne", "Keyboard"],
  ["Muzyka", "Który zespół wydał album „Abbey Road”?", "The Beatles", "The Rolling Stones", "Led Zeppelin", "Oasis"],
  ["Muzyka", "Kto wygrał dla Polski Eurowizję Junior w 2019 roku?", "Viki Gabor", "Roksana Węgiel", "Sanah", "Margaret"],
  ["Muzyka", "Jak nazywa się nuta o długości połowy całej nuty?", "Półnuta", "Ćwierćnuta", "Ósemka", "Szesnastka"],
  ["Muzyka", "Z jakiego kraju pochodzi zespół ABBA?", "Ze Szwecji", "Z Norwegii", "Z Danii", "Z Finlandii"],

  /* ---------- Kuchnia ---------- */
  ["Kuchnia", "Jaki zielony liść jest klasycznym dodatkiem do pizzy Margherita?", "Bazylia", "Mięta", "Pietruszka", "Szpinak"],
  ["Kuchnia", "Z jakiego kraju pochodzi sushi?", "Z Japonii", "Z Chin", "Z Korei", "Z Tajlandii"],
  ["Kuchnia", "Z jakiego mleka robi się tradycyjnie ser feta?", "Z owczego", "Z krowiego", "Z wielbłądziego", "Z sojowego"],
  ["Kuchnia", "Jak nazywa się włoski deser z mascarpone i kawą?", "Tiramisu", "Panna cotta", "Cannoli", "Gelato"],
  ["Kuchnia", "Jakie warzywo (owoc) jest głównym składnikiem guacamole?", "Awokado", "Ogórek", "Cukinia", "Papryka"],
  ["Kuchnia", "Jak nazywają się pierogi z serem i ziemniakami?", "Ruskie", "Litewskie", "Leniwe", "Włoskie"],
  ["Kuchnia", "Ile mniej więcej gotuje się jajko na twardo?", "Około 10 minut", "Około 3 minut", "Około 20 minut", "Około 30 minut"],
  ["Kuchnia", "Jaka przyprawa jest jedną z najdroższych na świecie?", "Szafran", "Pieprz czarny", "Cynamon", "Papryka"],

];
