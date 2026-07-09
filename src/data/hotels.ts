export interface HotelFeature {
  emoji: string
  title: string
  description: string
}

export interface ProCon {
  pro: string
  con: string
}

export interface Hotel {
  id: string
  name: string
  location: string
  stars: number
  description: string
  features: HotelFeature[]
  prosAndCons: ProCon[]
  recommendation: string
}

export const hotels: Hotel[] = [
  {
    id: 'zilwa-attitude',
    name: 'Zilwa Attitude',
    location: 'Calodyne, Nord-Mauritius',
    stars: 4,
    description:
      'Et 4-stjerners hotell som tilbyr en autentisk mauritisk opplevelse med fokus på lokal kultur, mat og tradisjoner. «Zilwa» betyr «islender» på kreolsk.',
    features: [
      {
        emoji: '🏝️',
        title: 'Beliggenhet & omgivelser',
        description:
          'På nordkysten med utsikt mot fem øyer, inkludert Coin de Mire. Designet som en tradisjonell mauritisk landsby med rustikk arkitektur og kreolske detaljer.',
      },
      {
        emoji: '🛏️',
        title: 'Rom og fasiliteter',
        description:
          '214 rom i ulike kategorier med moderne komfort og rustikk mauritisk design. Mange med havutsikt, noen med direkte strandtilgang. Lokalt håndverk og naturlige materialer.',
      },
      {
        emoji: '🍽️',
        title: 'Mat og drikke',
        description:
          'Syv restauranter fra mauritisk gatemat til internasjonalt. «Dine Around»-konseptet lar deg prøve flere. «Kot Nou» er populær for kreolsk mat, «Taba-J» for gatemat-favoritter.',
      },
      {
        emoji: '🏄',
        title: 'Service & aktiviteter',
        description:
          'Kulturelle opplevelser som kreolske språkkurs, sega-dansetimer og tradisjonell fisking. Fire bassenger, to strender, vannsport og utflukter. Spa Attitude med lokalt inspirerte behandlinger.',
      },
      {
        emoji: '🌺',
        title: 'Stemning & helhetsinntrykk',
        description:
          'Avslappet og autentisk atmosfære med sterk miljøprofil og støtte til lokalsamfunn. Perfekt for de som vil oppleve ekte mauritisk kultur i komfortable omgivelser.',
      },
    ],
    prosAndCons: [
      { pro: 'Autentisk mauritisk opplevelse med fokus på lokal kultur', con: 'Ikke like luksuriøst som noen 5-stjerners resorter' },
      { pro: 'Fantastisk «Dine Around»-konsept med syv restauranter', con: 'Noen strender kan ha steinete områder ved lavvann' },
      { pro: 'Familievennlig med aktiviteter for alle aldre', con: 'Litt avsidesliggende — krever transport for å utforske øya' },
      { pro: 'Bærekraftig fokus med miljøvennlige praksiser', con: '' },
    ],
    recommendation:
      'Perfekt for reisende som vil oppleve den autentiske mauritiske kulturen og livsstilen, samtidig som de nyter komforten av et 4-stjerners resort. Passer særlig godt for familier, par og grupper som verdsetter kulturelle opplevelser, god mat og en avslappet atmosfære.',
  },
  {
    id: 'veranda-grand-baie',
    name: 'Veranda Grand Baie',
    location: 'Grand Baie',
    stars: 4,
    description:
      'Et 4-stjerners hotell med god beliggenhet rett ved stranden og mange fasiliteter — en koselig, intim base tett på det livlige Grand Baie.',
    features: [
      {
        emoji: '🌴',
        title: 'Beliggenhet & omgivelser',
        description:
          'Rett ved stranden i en rolig bukt, 5–10 min gange til sentrum med butikker, restauranter og uteliv. Frodig tropisk hage i «Creole-Chic»-stil.',
      },
      {
        emoji: '🛏️',
        title: 'Rom og fasiliteter',
        description:
          '95 rom/byhus med terrasse eller balkong, lyse farger, rattan og tre. Mulighet for leiligheter med kjøkken/sovesofa — fint for familier. Rene rom som får skryt for dekor.',
      },
      {
        emoji: '🍽️',
        title: 'Mat og drikke',
        description:
          'To à la carte-restauranter, buffet, strandbar og bassengbar. Frokostbuffeten får god omtale — variert og velsmakende. All-inclusive er tilgjengelig og populært.',
      },
      {
        emoji: '👨‍💼',
        title: 'Service & aktiviteter',
        description:
          'Vennlig og oppmerksomt personale (8,4/10 på service). Kajakk, SUP, glassbåt, tennis, sykling, volleyball, bibliotek, spa og barneklubb. Privatstrand for avslapning.',
      },
      {
        emoji: '✨',
        title: 'Stemning & helhetsinntrykk',
        description:
          'En idyllisk oase — koselig, intim og vakker, med balanse mellom ro og nærhet til livlig lokalsamfunn. Godt vedlikeholdt og gir god verdi for pengene.',
      },
    ],
    prosAndCons: [
      { pro: 'Fantastisk beliggenhet og utsikt', con: 'Innsjekk kan være langsom — «island time» gjelder' },
      { pro: 'Vennlig og imøtekommende personale', con: 'Noen oppgraderingsbehov på standardrom' },
      { pro: 'God mat og drikke, all-inclusive mulig', con: 'Spa har aldersbegrensning (<4 år ikke tillatt)' },
      { pro: 'Mange aktiviteter for både barn og voksne', con: '' },
    ],
    recommendation:
      'Passer svært godt for deg som ønsker en tropisk badeopplevelse i en avslappet, men levende ramme — ideelt for par, vennegjenger og familier som vil kombinere strandliv og lokale opplevelser. Servicen og fellesområdene gjør oppholdet svært behagelig.',
  },
  {
    id: 'lux-belle-mare',
    name: 'LUX* Belle Mare',
    location: 'Belle Mare, Østkysten',
    stars: 5,
    description:
      'Et luksuriøst 5-stjerners resort på østkysten, kjent for sin vakre strand og elegante design signert Kelly Hoppen.',
    features: [
      {
        emoji: '🏝️',
        title: 'Beliggenhet & omgivelser',
        description:
          'Ved den vakre Belle Mare-stranden, omgitt av hvit sand og krystallklart vann. Frodige, velstelte hager og en avslappende atmosfære full av luksus og ro.',
      },
      {
        emoji: '🛏️',
        title: 'Rom og fasiliteter',
        description:
          '174 suiter og villaer, alle med havutsikt og private terrasser. Design av Kelly Hoppen i lys, luftig stil. Villaene har private bassenger og butler-service.',
      },
      {
        emoji: '🍽️',
        title: 'Mat og drikke',
        description:
          'Flere restauranter: Beach Rouge (middelhav), Duck Laundry (kinesisk), Amari by Vineet (indisk) og MIXE (internasjonalt). ICI isbar og kaffeverksted er populære.',
      },
      {
        emoji: '🏄',
        title: 'Service & aktiviteter',
        description:
          'Utmerket, personlig service. Vannsport, dykking, tennis, yoga og sykling. LUX* Me Spa er kjent for luksuriøse behandlinger med sauna, dampbad og oppvarmet basseng.',
      },
      {
        emoji: '✨',
        title: 'Stemning & helhetsinntrykk',
        description:
          'Elegant og sofistikert, men avslappet. Unike konsepter som «Phone Home» (rød telefonkiosk), «Message in a Bottle» og «Tree of Wishes» gir en leken atmosfære.',
      },
    ],
    prosAndCons: [
      { pro: 'Nydelig strand med hvit sand og krystallklart vann', con: 'Høyere prisnivå enn mange andre hoteller på øya' },
      { pro: 'Eksepsjonell mat med flere gourmetrestauranter', con: 'Noen aktiviteter og restauranter krever forhåndsbestilling' },
      { pro: 'Luksuriøse rom og suiter designet av Kelly Hoppen', con: 'Litt isolert — krever transport for å utforske øya' },
      { pro: 'Unike konsepter og opplevelser som skiller seg ut', con: '' },
    ],
    recommendation:
      'Perfekt for deg som søker en luksuriøs, avslappende ferie med høy standard på mat, service og fasiliteter. Passer særlig godt for par som vil ha en romantisk getaway, men er også familievennlig. Verdsetter du design, kvalitet og unike opplevelser — og har budsjett til det — blir dette uforglemmelig.',
  },
  {
    id: 'constance-prince-maurice',
    name: 'Constance Prince Maurice',
    location: 'Poste de Flacq',
    stars: 5,
    description:
      'Et eksklusivt 5-stjerners luksushotell på østkysten, kjent for sin diskrete eleganse og eksepsjonelle service.',
    features: [
      {
        emoji: '🌊',
        title: 'Beliggenhet & omgivelser',
        description:
          'I en beskyttet lagune, omgitt av 60 hektar frodig vegetasjon og palmer. Unik arkitektur med overvannsvillaer på påler over en naturlig fiskedam.',
      },
      {
        emoji: '🛏️',
        title: 'Rom og fasiliteter',
        description:
          '89 suiter og villaer, inkludert overvannsvillaer med direkte lagunetilgang. Luksuriøst innredet med marmorbad. Villaene har private bassenger og butler-service.',
      },
      {
        emoji: '🍷',
        title: 'Mat og drikke',
        description:
          'Tre gourmetrestauranter, inkludert flytende «Le Barachois» på påler over lagunen. «L\'Archipel» for internasjonalt og mauritisk, «Asian» for japansk fusjon. En av regionens største vinkjellere.',
      },
      {
        emoji: '⛳',
        title: 'Service & aktiviteter',
        description:
          'Personlig og diskret service av høyeste standard. Golf (to 18-hulls baner), vannsport, dykking og fiske. U Spa by Constance tilbyr luksusbehandlinger med utsikt over tropiske hager.',
      },
      {
        emoji: '👑',
        title: 'Stemning & helhetsinntrykk',
        description:
          'Sofistikert, rolig og eksklusivt. Intim atmosfære kjent for diskret luksus og oppmerksomhet på detaljer. For deg som søker privatliv, ro og en verden for seg selv.',
      },
    ],
    prosAndCons: [
      { pro: 'Eksepsjonell service og oppmerksomhet på detaljer', con: 'Et av de dyreste hotellene på Mauritius' },
      { pro: 'Unike overvannsvillaer og flytende restaurant', con: 'Formell atmosfære som kan føles stiv for noen' },
      { pro: 'Utmerket mat og en imponerende vinkjeller', con: 'Begrenset natteliv sammenlignet med større resorter' },
      { pro: 'Fredelig og privat — perfekt for par', con: 'Mindre egnet for familier med små barn' },
    ],
    recommendation:
      'Ideelt for deg som søker det ypperste innen luksus og diskret eleganse. Passer best for par som ønsker en romantisk, fredelig ferie med førsteklasses service og gastronomi. Verdsetter du privatliv og eksklusive omgivelser — og er villig til å betale for det beste — gir dette Mauritius på sitt mest luksuriøse.',
  },
]
