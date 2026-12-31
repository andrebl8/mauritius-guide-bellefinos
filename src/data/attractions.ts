export interface Attraction {
  name: string
  emoji: string
  description: string
  /** Practical warning, shown highlighted on the card */
  warning?: string
  links?: { label: string; url: string }[]
}

export const attractions: Attraction[] = [
  {
    name: 'Chamarel',
    emoji: '🌈',
    description: 'Det unike fargede jordsmonnet og fossefallene — sanddyner i syv forskjellige farger, et ekte naturfenomen.',
    links: [{ label: 'Chamarel i Google Maps', url: 'https://maps.app.goo.gl/r2kqjPcfXnu7WR8a9' }],
  },
  {
    name: 'Black River Gorges',
    emoji: '🌳',
    description: 'Nasjonalpark med gode fotturer. Den beskyttede skogen er hjem for sjeldne og utrydningstruede fuglearter.',
    links: [
      {
        label: 'Black River Gorges i Google Maps',
        url: 'https://www.google.com/maps/search/?api=1&query=Black+River+Gorges+National+Park%2C+Mauritius',
      },
    ],
  },
  {
    name: 'Grand Bassin',
    emoji: '🛕',
    description: 'Også kjent som Ganga Talao — en hellig hinduistisk innsjø med imponerende templer, statuer og rolig atmosfære.',
    links: [{ label: 'Grand Bassin i Google Maps', url: 'https://maps.app.goo.gl/a77bbxrTdtKMj7EG8' }],
  },
  {
    name: 'Port Louis Marked',
    emoji: '🛍️',
    description: 'Krydder, lokal mat og håndverk. Opplev den livlige atmosfæren i hovedstadens sentrale marked. Etterpå er restauranten Wapalapam La Place i Sir William Newton Street et fint sted å slappe av.',
    warning: 'Pass på lommetyver, og prut alltid på prisen.',
    links: [
      { label: 'Markedet i Google Maps', url: 'https://maps.app.goo.gl/yAbGmAmcHHXPTCgr9' },
      { label: 'Wapalapam La Place i Google Maps', url: 'https://maps.app.goo.gl/4Mm79t91d1LjJx9N6' },
    ],
  },
  {
    name: 'Caudan Waterfront',
    emoji: '⚓',
    description: 'Havnepromenaden i Port Louis — bra for shopping, barer og mat, med egen food court.',
    links: [{ label: 'Caudan Waterfront i Google Maps', url: 'https://maps.app.goo.gl/ZQU1sw8N3HyF2DLE7' }],
  },
  {
    name: "L'Aventure du Sucre",
    emoji: '🏛️',
    description: 'Sukkermuseum med lærerikt innblikk i øyas historie og sukkerproduksjon.',
    links: [
      {
        label: "L'Aventure du Sucre i Google Maps",
        url: 'https://maps.google.com/?q=L%27Aventure+du+Sucre%2C+Pamplemousses%2C+Mauritius&ftid=0x217c546651215c71:0x3672bb151708aa43',
      },
    ],
  },
  {
    name: 'Belle Mare',
    emoji: '🏖️',
    description: 'De fineste strendene på hele øya — mange av postkortbildene er tatt her. Ta med genser i lavsesong pga. vind.',
    links: [
      {
        label: 'Belle Mare i Google Maps',
        url: 'https://maps.google.com/?q=Belle+Mare+Beach%2C+Mauritius&ftid=0x217cfbed872a0ee9:0xd7127251182dd2cc',
      },
    ],
  },
  {
    name: 'Le Morne',
    emoji: '🏔️',
    description: 'UNESCO-verdensarvsted med historisk betydning og spektakulær utsikt fra toppen.',
    links: [
      {
        label: 'Le Morne i Google Maps',
        url: 'https://www.google.com/maps/search/?api=1&query=Le+Morne+Brabant%2C+Mauritius',
      },
    ],
  },
]
