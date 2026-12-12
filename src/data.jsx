export const NAV_LINKS = [
  { href: "#start", label: "Start" },
  { href: "#ciekawostki", label: "Ciekawostki" },
  { href: "#kryptografia", label: "Kryptografia" },
  { href: "#fiszki", label: "Fiszki" },
  { href: "#quiz", label: "Quiz" },
  { href: "#faq", label: "FAQ" }
];

export const FOOTER_SECTION_LINKS = NAV_LINKS.slice(0, 5);

export const LEARNING_LINKS = [
  { href: "https://www.cert.pl/", label: "CERT Polska ↗" },
  { href: "https://haveibeenpwned.com/", label: "Have I Been Pwned ↗" },
  { href: "https://pl.wikipedia.org/wiki/Kryptografia", label: "Wikipedia: kryptografia ↗" },
  { href: "https://www.cloudflare.com/pl-pl/learning/", label: "Cloudflare Learning ↗" }
];

export const STATS = [
  { number: "12", label: "ciekawostek" },
  { number: "12", label: "fiszek" },
  { number: "5", label: "pytań w quizie" }
];

export const CURIOSITY_ITEMS = [
  {
    number: "01",
    icon: "🔑",
    title: "„123456” od lat na szczycie",
    content: <>W zestawieniach najpopularniejszych haseł z wycieków danych „123456” pojawia się co roku. Takie hasło program odgadnie w ułamku sekundy.</>
  },
  {
    number: "02",
    icon: "🎣",
    title: "Phishing to „łowienie” danych",
    content: <>Nazwa pochodzi od angielskiego <em>fishing</em>, czyli łowienia ryb. Oszuści zarzucają przynętę, np. fałszywą wiadomość, i czekają, aż ktoś poda swoje dane.</>
  },
  {
    number: "03",
    icon: "🎲",
    title: "Długie hasło wygrywa ze skomplikowanym",
    content: <>Autor komiksu xkcd pokazał w 2011 roku, że cztery losowe, zwykłe słowa, np. <em>kot-rower-zupa-lampa</em>, są trudniejsze do złamania niż krótkie hasło pełne znaków specjalnych. Dodatkowo łatwiej je zapamiętać.</>
  },
  {
    number: "04",
    icon: "💌",
    title: "ILOVEYOU",
    content: <>E-mail z „wyznaniem miłosnym” miał załącznik, który wyglądał jak zwykły plik tekstowy, a w rzeczywistości był programem. Po otwarciu rozsyłał się dalej do kontaktów ofiary. W kilka dni zainfekował miliony komputerów, a straty szacowano na miliardy dolarów.</>
  },
  {
    number: "05",
    icon: "🔒",
    title: "WannaCry",
    content: <>Ten ransomware szyfrował pliki i żądał okupu w kryptowalucie. Zaatakował około 200 tysięcy komputerów w ponad 150 krajach, także szpitale w Wielkiej Brytanii. Rozprzestrzeniał się przez luki w niezaktualizowanym systemie Windows.</>
  },
  {
    number: "06",
    icon: "🕳️",
    title: "Deep web to nie dark web",
    content: <>Deep web to wszystko, czego nie indeksują wyszukiwarki, np. poczta czy konto bankowe. Dark web to jego niewielka, celowo ukryta część, dostępna przez Tor i adresy .onion</>
  },
  {
    number: "07",
    icon: "🪙",
    title: "Darmowa usługa nie zawsze jest darmowa",
    content: <>Wiele darmowych serwisów zarabia na reklamach dopasowanych do tego, co wiedzą o użytkowniku. Dlatego warto czasem sprawdzić ustawienia prywatności.</>
  },
  {
    number: "08",
    icon: "🧠",
    title: "Najsłabszym ogniwem jest człowiek",
    content: <>Wiele ataków zaczyna się od jednej wiadomości i jednego kliknięcia. To tak zwana inżynieria społeczna: oszuści wykorzystują pośpiech, ciekawość i strach. Zanim klikniesz, zatrzymaj się na chwilę.</>
  }
];

export const CRYPTO_ITEMS = [
  {
    number: "01",
    title: "Szyfr Cezara",
    content: "Juliusz Cezar przesuwał każdą literę o trzy miejsca w alfabecie: A zmienia się w D, B w E, a słowo ZASADA w CDVDGD. Dziś taki szyfr da się złamać w kilka minut, bo wystarczy sprawdzić wszystkie możliwe przesunięcia."
  },
  {
    number: "02",
    title: "Szyfr Vigenère’a",
    content: "Przez ponad 300 lat uważano go za niemożliwy do złamania. Dopiero w 1863 roku Friedrich Kasiski opisał sposób na jego złamanie: wystarczyło znaleźć powtarzające się fragmenty zaszyfrowanego tekstu."
  },
  {
    number: "03",
    title: "Enigma i polscy matematycy",
    content: "Marian Rejewski, Jerzy Różycki i Henryk Zygalski złamali szyfr niemieckiej maszyny Enigma w 1932 roku. W 1939 roku przekazali swoją wiedzę Francuzom i Brytyjczykom, co bardzo pomogło w późniejszych pracach w Bletchley Park."
  },
  {
    number: "04",
    title: "Maria Stuart i tajne listy",
    content: "Szkocka królowa wysyłała zaszyfrowane listy do swoich zwolenników. Ludzie angielskiej królowej Elżbiety I złamali szyfr i odczytali je. Listy były ważnym dowodem w jej procesie, a w 1587 roku Maria została stracona."
  }
];

export const FAQ_ITEMS = [
  {
    question: "Czy kłódka przy adresie strony oznacza, że mogę jej ufać?",
    answer: "Nie zawsze. Kłódka oznacza tylko, że połączenie ze stroną jest szyfrowane (HTTPS), więc nikt po drodze nie podejrzy przesyłanych danych. Nie mówi nic o uczciwości strony, bo fałszywe strony też mogą mieć kłódkę. Zawsze sprawdzaj dokładnie adres."
  },
  {
    question: "Jak wymyślić mocne hasło, które zapamiętam?",
    answer: "Połącz cztery lub pięć zwykłych słów, np. „kot-rower-zupa-lampa-dom”. Im dłuższe hasło, tym lepiej. Najlepiej korzystać z menedżera haseł, który tworzy i przechowuje hasła za ciebie. Wtedy pamiętasz tylko jedno hasło główne."
  },
  {
    question: "Którą metodę 2FA wybrać?",
    answer: "Od najbezpieczniejszej: klucz sprzętowy, potem aplikacja z kodami, a na końcu SMS. SMS jest lepszy niż nic, ale można go przechwycić, jeśli ktoś przejmie twój numer telefonu. Warto też zapisać kody awaryjne w bezpiecznym miejscu."
  },
  {
    question: "Kliknąłem w podejrzany link. Co teraz?",
    answer: "Nie podawaj żadnych danych i zamknij stronę. Jeśli już coś wpisałeś, od razu zmień hasło i włącz 2FA. Jeśli podałeś dane karty, skontaktuj się z bankiem. Podejrzaną wiadomość możesz zgłosić do CERT Polska."
  },
  {
    question: "Czy publiczne Wi-Fi jest niebezpieczne?",
    answer: "W otwartej sieci ktoś może podsłuchiwać ruch albo podsyłać fałszywe strony. Korzystaj ze stron z HTTPS, nie loguj się do banku i nie rób płatności. Jeśli musisz, użyj sieci komórkowej w telefonie albo zaufanego VPN."
  },
  {
    question: "Czym różni się deep web od dark webu?",
    answer: "Deep web to wszystko, czego nie znajdziesz w wyszukiwarce, np. twoja poczta czy konto bankowe. Dark web to niewielka część internetu dostępna przez specjalne programy, takie jak Tor. Zwykle korzystasz z deep webu codziennie, nawet o tym nie wiedząc."
  }
];
