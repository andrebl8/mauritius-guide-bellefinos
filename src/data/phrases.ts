export interface Phrase {
  /** Frasen på kreol morisien */
  creole: string
  /** Uttale skrevet med norsk lydverdi, trykksterk stavelse i STORE bokstaver */
  pronunciation: string
  /** Norsk oversettelse */
  norwegian: string
  /** Kort kontekst — når og hvordan frasen brukes */
  note?: string
}

export interface PhraseCategory {
  id: string
  label: string
  emoji: string
  intro: string
  phrases: Phrase[]
}

export const phraseCategories: PhraseCategory[] = [
  {
    id: 'hilsener',
    label: 'Hilsener',
    emoji: '👋',
    intro: 'Start alltid med en hilsen — mauritiere setter pris på det, og samtalen blir straks varmere.',
    phrases: [
      {
        creole: 'Bonzour',
        pronunciation: 'bon-SUR',
        norwegian: 'God dag / hei',
        note: 'Brukes hele dagen, fra morgen til ettermiddag.',
      },
      {
        creole: 'Bonswar',
        pronunciation: 'bon-SVAR',
        norwegian: 'God kveld',
      },
      {
        creole: 'Ki manyer?',
        pronunciation: 'ki man-YER',
        norwegian: 'Hvordan går det?',
        note: 'Den vanligste måten å spørre på. Du hører også «Ki pozisyon?» (mer uformelt).',
      },
      {
        creole: 'Mo byen, mersi',
        pronunciation: 'mo bi-EN, mer-SI',
        norwegian: 'Jeg har det bra, takk',
      },
      {
        creole: 'Korek',
        pronunciation: 'ko-REK',
        norwegian: 'Alt i orden / helt fint',
        note: 'Superord på Mauritius — svar på «ki manyer?», bekreftelse og «ok» i ett.',
      },
      {
        creole: 'Orevwar',
        pronunciation: 'o-re-VVAR',
        norwegian: 'Ha det',
      },
      {
        creole: 'A plitar',
        pronunciation: 'a pli-TAR',
        norwegian: 'Vi ses senere',
      },
    ],
  },
  {
    id: 'hoflighet',
    label: 'Høflighet',
    emoji: '🙏',
    intro: 'Fem ord som tar deg overraskende langt i butikker, på markeder og på hotellet.',
    phrases: [
      {
        creole: 'Mersi boukou',
        pronunciation: 'mer-SI bu-KU',
        norwegian: 'Tusen takk',
      },
      {
        creole: 'Silvouple',
        pronunciation: 'sil-vu-PLE',
        norwegian: 'Vær så snill',
      },
      {
        creole: 'Eskiz mwa',
        pronunciation: 'es-KIS mwa',
        norwegian: 'Unnskyld meg',
        note: 'Brukes både for å be om unnskyldning og for å få oppmerksomhet.',
      },
      {
        creole: 'Wi / Non',
        pronunciation: 'vi / non',
        norwegian: 'Ja / nei',
      },
      {
        creole: 'Pena problem',
        pronunciation: 'pe-NA pro-BLEM',
        norwegian: 'Ingen problem / bare hyggelig',
      },
      {
        creole: 'Bonn zourne',
        pronunciation: 'bon sur-NE',
        norwegian: 'Ha en fin dag',
      },
    ],
  },
  {
    id: 'blikjent',
    label: 'Bli kjent',
    emoji: '💬',
    intro: 'Kreolsk er hverdagsspråket, mens engelsk og fransk brukes i skole og forvaltning. Disse frasene åpner praten.',
    phrases: [
      {
        creole: 'Mo apel ...',
        pronunciation: 'mo a-PEL ...',
        norwegian: 'Jeg heter ...',
      },
      {
        creole: 'Ki ou nom?',
        pronunciation: 'ki u NOM',
        norwegian: 'Hva heter du?',
        note: '«Ou» er den høflige formen. Med venner sier man «Ki to nom?».',
      },
      {
        creole: 'Mo sorti Norvez',
        pronunciation: 'mo sor-TI nor-VES',
        norwegian: 'Jeg kommer fra Norge',
      },
      {
        creole: 'Kontan zwenn ou',
        pronunciation: 'kon-TAN swenn u',
        norwegian: 'Hyggelig å møte deg',
      },
      {
        creole: 'Eski ou koz angle?',
        pronunciation: 'es-KI u kos an-GLE',
        norwegian: 'Snakker du engelsk?',
      },
      {
        creole: 'Mo pa konpran',
        pronunciation: 'mo pa kon-PRAN',
        norwegian: 'Jeg forstår ikke',
      },
      {
        creole: 'Koz dousman, silvouple',
        pronunciation: 'kos dus-MAN, sil-vu-PLE',
        norwegian: 'Kan du snakke saktere?',
      },
    ],
  },
  {
    id: 'mat',
    label: 'Mat & drikke',
    emoji: '🍛',
    intro: 'På matbilene og i de små bodene er kreolsk hovedspråket. Disse frasene gir deg riktig rett — og riktig styrke.',
    phrases: [
      {
        creole: 'Mo grangou',
        pronunciation: 'mo gran-GU',
        norwegian: 'Jeg er sulten',
      },
      {
        creole: 'Mo swaf',
        pronunciation: 'mo SVAF',
        norwegian: 'Jeg er tørst',
      },
      {
        creole: 'Enn dite, silvouple',
        pronunciation: 'enn di-TE, sil-vu-PLE',
        norwegian: 'En te, takk',
        note: 'Bytt ut med «delo» (vann), «dipin» (brød) eller «diri» (ris).',
      },
      {
        creole: 'Pa tro pima!',
        pronunciation: 'pa tro pi-MA',
        norwegian: 'Ikke for sterkt!',
        note: 'Verdt å lære utenat. Lokal chili er atskillig sterkere enn norsk.',
      },
      {
        creole: 'Li bien bon!',
        pronunciation: 'li bi-EN bon',
        norwegian: 'Det smaker veldig godt!',
      },
      {
        creole: 'Mari bon!',
        pronunciation: 'ma-RI bon',
        norwegian: 'Kjempegodt!',
        note: '«Mari» betyr «veldig» i muntlig kreolsk — hyppig brukt og alltid positivt.',
      },
      {
        creole: 'Adisyon, silvouple',
        pronunciation: 'a-di-SJON, sil-vu-PLE',
        norwegian: 'Regningen, takk',
      },
    ],
  },
  {
    id: 'marked',
    label: 'På markedet',
    emoji: '🛍️',
    intro: 'Prutting er normalt på markeder som Port Louis og Quatre Bornes — med et smil, og gjerne på kreolsk.',
    phrases: [
      {
        creole: 'Komye sa?',
        pronunciation: 'kom-YE sa',
        norwegian: 'Hva koster dette?',
      },
      {
        creole: 'Li tro ser',
        pronunciation: 'li tro SER',
        norwegian: 'Det er for dyrt',
      },
      {
        creole: 'Ou kapav bes pri?',
        pronunciation: 'u ka-PAV bes PRI',
        norwegian: 'Kan du senke prisen?',
      },
      {
        creole: 'Mo pran sa',
        pronunciation: 'mo pran SA',
        norwegian: 'Jeg tar denne',
      },
      {
        creole: 'Mo pe get zis',
        pronunciation: 'mo pe get SIS',
        norwegian: 'Jeg bare kikker',
      },
    ],
  },
  {
    id: 'praktisk',
    label: 'Praktisk',
    emoji: '🧭',
    intro: 'Til bussen, stranden og de gangene kartet svikter.',
    phrases: [
      {
        creole: 'Kot twalet ete?',
        pronunciation: 'kot twa-LET e-TE',
        norwegian: 'Hvor er toalettet?',
        note: 'Mønsteret «Kot ... ete?» fungerer for alt: «Kot laplaz ete?» (stranden), «Kot bis-stop ete?».',
      },
      {
        creole: 'Mo finn perdi',
        pronunciation: 'mo finn per-DI',
        norwegian: 'Jeg har gått meg bort',
      },
      {
        creole: 'Ed mwa, silvouple',
        pronunciation: 'ed MVA, sil-vu-PLE',
        norwegian: 'Kan du hjelpe meg?',
      },
      {
        creole: 'Ki ler bis-la arive?',
        pronunciation: 'ki ler BIS-la a-ri-VE',
        norwegian: 'Når kommer bussen?',
      },
      {
        creole: 'Lapli pe tonbe',
        pronunciation: 'la-PLI pe ton-BE',
        norwegian: 'Det regner',
        note: 'Tropiske regnskyll går som regel over på et kvarter.',
      },
      {
        creole: 'Ayo!',
        pronunciation: 'a-YO',
        norwegian: 'Oi! / Uff da!',
        note: 'Øyas mest brukte utrop — dekker alt fra overraskelse til medfølelse.',
      },
    ],
  },
]

export const PHRASE_COUNT = phraseCategories.reduce((sum, c) => sum + c.phrases.length, 0)
