const languages = {
  en: {
    locale: "en-US", tabs: ["Alphabet", "Colors", "Animals", "Numbers"],
    titles: ["Meet the letters", "Explore colors", "Meet the animals", "Count to ten"],
    numbers: "One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten",
    gameControls: "Game controls", menu: "Menu",
    pauseGarden: "Pause garden motion",
    audioCredits: "Animal sound credits",
    close: "Close", replay: "Play again",
    instruction: "Tap a card to hear it.", back: "Back", next: "Next", sound: "Sound",
    on: "Sound on", off: "Sound off", unavailable: "Voice unavailable on this device",
    page: (current, total) => `Page ${current} of ${total}`,
    letters: "A:Apple:🍎|B:Bee:🐝|C:Cat:🐱|D:Dog:🐶|E:Elephant:🐘|F:Fish:🐟|G:Grapes:🍇|H:Hat:👒|I:Ice cream:🍦|J:Jellyfish:🪼|K:Kite:🪁|L:Lion:🦁|M:Moon:🌙|N:Nest:🪺|O:Orange:🍊|P:Penguin:🐧|Q:Queen:👑|R:Rabbit:🐰|S:Sun:☀️|T:Turtle:🐢|U:Umbrella:☂️|V:Violin:🎻|W:Whale:🐳|X:Xylophone:🎶|Y:Yo-yo:🪀|Z:Zebra:🦓",
    letterSpeech: (letter, word) => `${letter} is for ${word}`,
    colors: "Red|Yellow|Blue|Green|Orange|Purple|Pink|Brown|Black",
    animals: "Cat|Dog|Cow|Duck|Pig|Sheep|Lion|Monkey|Elephant|Rabbit|Turtle|Penguin"
  },
  de: {
    locale: "de-DE", tabs: ["Alphabet", "Farben", "Tiere", "Zahlen"],
    titles: ["Entdecke die Buchstaben", "Entdecke die Farben", "Lerne die Tiere kennen", "Zähl bis zehn"],
    numbers: "Eins|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun|Zehn",
    gameControls: "Spieleinstellungen", menu: "Menü",
    pauseGarden: "Gartenanimation pausieren",
    audioCredits: "Quellen der Tierstimmen",
    close: "Schließen", replay: "Noch einmal",
    instruction: "Tippe auf eine Karte und hör zu.", back: "Zurück", next: "Weiter", sound: "Ton",
    on: "Ton an", off: "Ton aus", unavailable: "Keine passende Stimme verfügbar",
    page: (current, total) => `Seite ${current} von ${total}`,
    letters: "A:Apfel:🍎|B:Biene:🐝|C:Clown:🤡|D:Delfin:🐬|E:Elefant:🐘|F:Fisch:🐟|G:Giraffe:🦒|H:Hund:🐶|I:Igel:🦔|J:Jacke:🧥|K:Katze:🐱|L:Löwe:🦁|M:Mond:🌙|N:Nest:🪺|O:Orange:🍊|P:Pinguin:🐧|Q:Qualle:🪼|R:Regenbogen:🌈|S:Sonne:☀️|T:Tiger:🐯|U:Uhr:🕒|V:Vogel:🐦|W:Wal:🐳|X:Xylophon:🎶|Y:Yoga:🧘|Z:Zebra:🦓|Ä:Äpfel:🍎|Ö:Öl:🫒|Ü:Überraschung:🎁|ß:Fuß:🦶",
    letterSpeech: (letter, word) => letter === "ß" ? "Eszett. Fuß." : `${letter} wie ${word}`,
    colors: "Rot|Gelb|Blau|Grün|Orange|Lila|Rosa|Braun|Schwarz",
    animals: "Katze|Hund|Kuh|Ente|Schwein|Schaf|Löwe|Affe|Elefant|Kaninchen|Schildkröte|Pinguin"
  },
  cs: {
    locale: "cs-CZ", tabs: ["Abeceda", "Barvy", "Zvířata", "Čísla"],
    titles: ["Poznej písmena", "Objevuj barvy", "Seznam se se zvířaty", "Počítej do deseti"],
    numbers: "Jedna|Dva|Tři|Čtyři|Pět|Šest|Sedm|Osm|Devět|Deset",
    gameControls: "Nastavení hry", menu: "Nabídka",
    pauseGarden: "Pozastavit pohyb v zahradě",
    audioCredits: "Zdroje zvířecích zvuků",
    close: "Zavřít", replay: "Přehrát znovu",
    instruction: "Klepni na kartičku a poslouchej.", back: "Zpět", next: "Další", sound: "Zvuk",
    on: "Zvuk zapnutý", off: "Zvuk vypnutý", unavailable: "V zařízení není dostupný český hlas",
    page: (current, total) => `Strana ${current} z ${total}`,
    letters: "A:Auto:🚗|Á:Kráva:🐮|B:Banán:🍌|C:Citron:🍋|Č:Čáp:🐦:calls/stork|D:Dům:🏠|Ď:Ďábel:👹|E:Emu:🐦:calls/emu|É:Krém:🧴|Ě:Květina:🌷|F:Flétna:🪈|G:Gorila:🦍|H:Hroch:🦛|CH:Chobotnice:🐙|I:Ibis:🐦:calls/ibis|Í:Míč:⚽|J:Jablko:🍎|K:Kočka:🐱|L:Lev:🦁|M:Motýl:🦋|N:Nos:👃|Ň:Kůň:🐴|O:Oko:👁️|Ó:Gól:⚽|P:Pes:🐶|Q:Quinoa:🌾|R:Ryba:🐟|Ř:Řepa:🫜|S:Slon:🐘|Š:Šnek:🐌|T:Tygr:🐯|Ť:Síť:🥅|U:Ucho:👂|Ú:Úsměv:😊|Ů:Dům:🏠|V:Včela:🐝|W:Wi-Fi:📶|X:Xylofon:🎶|Y:Yeti:❄️|Ý:Sýr:🧀|Z:Zebra:🦓|Ž:Žába:🐸",
    letterSpeech: (letter, word) => {
      const names = {A:"á",B:"bé",C:"cé",Č:"čé",D:"dé",Ď:"ďé",E:"é",Ě:"é s háčkem",F:"ef",G:"gé",H:"há",CH:"chá",I:"í",J:"jé",K:"ká",L:"el",M:"em",N:"en",Ň:"eň",O:"ó",P:"pé",Q:"kvé",R:"er",Ř:"eř",S:"es",Š:"eš",T:"té",Ť:"ťé",U:"ú",Ů:"ú s kroužkem",V:"vé",W:"dvojité vé",X:"iks",Y:"ypsilon",Ý:"dlouhé ypsilon",Z:"zet",Ž:"žet"};
      return `${names[letter] ?? letter}. ${word}.`;
    },
    colors: "Červená|Žlutá|Modrá|Zelená|Oranžová|Fialová|Růžová|Hnědá|Černá",
    animals: "Kočka|Pes|Kráva|Kachna|Prase|Ovce|Lev|Opice|Slon|Králík|Želva|Tučňák"
  },
  tl: {
    locale: "fil-PH", tabs: ["Alpabeto", "Mga kulay", "Mga hayop", "Mga numero"],
    titles: ["Kilalanin ang mga letra", "Tuklasin ang mga kulay", "Kilalanin ang mga hayop", "Magbilang hanggang sampu"],
    numbers: "Isa|Dalawa|Tatlo|Apat|Lima|Anim|Pito|Walo|Siyam|Sampu",
    gameControls: "Mga kontrol ng laro", menu: "Menu",
    pauseGarden: "I-pause ang galaw sa hardin",
    audioCredits: "Mga sanggunian ng tunog ng hayop",
    close: "Isara", replay: "Ulitin",
    instruction: "Pindutin ang isang kard at makinig.", back: "Bumalik", next: "Susunod", sound: "Tunog",
    on: "May tunog", off: "Walang tunog", unavailable: "Walang boses sa Tagalog sa device na ito",
    page: (current, total) => `Pahina ${current} sa ${total}`,
    letters: "A:Aso:🐶|B:Baka:🐮|C:Cake:🎂|D:Dahon:🍃|E:Elepante:🐘|F:Flamingo:🦩|G:Gatas:🥛|H:Halaman:🪴|I:Isda:🐟|J:Jeep:🚙|K:Kuneho:🐰|L:Lobo:🎈|M:Mangga:🥭|N:Niyog:🥥|Ñ:Piñata:🪅|NG:Ngipin:🦷|O:Oso:🐻|P:Pusa:🐱|Q:Quesadilla:🫓|R:Rosas:🌹|S:Saging:🍌|T:Talon:🏞️|U:Ubas:🍇|V:Volleyball:🏐|W:Watawat:🇵🇭|X:Xylophone:🎶|Y:Yoyo:🪀|Z:Zebra:🦓",
    letterSpeech: (letter, word) => `${({Ñ:"enye",NG:"nga"})[letter] ?? letter}. ${word}.`,
    colors: "Pula|Dilaw|Asul|Berde|Kahel|Lila|Rosas|Kayumanggi|Itim",
    animals: "Pusa|Aso|Baka|Pato|Baboy|Tupa|Leon|Unggoy|Elepante|Kuneho|Pagong|Penguin"
  }
};
