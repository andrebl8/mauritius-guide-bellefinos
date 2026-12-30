import belleMare from '@/assets/photos/belle-mare.jpg'
import chamarel from '@/assets/photos/chamarel.jpg'
import coinDeMire from '@/assets/photos/coin-de-mire.jpg'
import grandBaie from '@/assets/photos/grand-baie.jpg'
import luxBelleMare from '@/assets/photos/lux-belle-mare.jpg'
import posteDeFlacq from '@/assets/photos/poste-de-flacq.jpg'

export interface Photo {
  src: string
  alt: string
  /** Shown on the photo when it depicts the surroundings rather than the place itself */
  caption?: string
  author: string
  authorUrl: string
  license: string
  licenseUrl: string
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

export const heroPhoto: Photo = {
  src: belleMare,
  alt: 'Lagunen og stranden ved Belle Mare sett fra luften',
  // The photographer requires exactly this credit, visible and linked to the licence
  author: 'Arne Müseler / arne-mueseler.com',
  authorUrl: 'http://www.arne-mueseler.com',
  license: 'CC-BY-SA-3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.de',
}

export const chamarelPhoto: Photo = {
  src: chamarel,
  alt: 'Det fargede jordsmonnet i Chamarel',
  author: 'dronepicr',
  authorUrl: commons('Aerial_view_of_the_Seven_Coloured_Earths_Geopark_in_Chamarel,_Mauritius_(53697772636).jpg'),
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
}

/** Keyed by hotel id */
export const hotelPhotos: Record<string, Photo> = {
  'zilwa-attitude': {
    src: coinDeMire,
    alt: 'Øya Coin de Mire utenfor nordkysten av Mauritius',
    caption: 'Coin de Mire, utenfor nordkysten',
    author: 'otterboris',
    authorUrl: commons('COIN_DE_MIRE_NEAR_MAURITIUS_ISLAND_1_-_panoramio.jpg'),
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  },
  'veranda-grand-baie': {
    src: grandBaie,
    alt: 'Stranden i Grand Baie med båter i bukten',
    caption: 'Stranden i Grand Baie',
    author: 'Z thomas',
    authorUrl: commons('Strand_grand-Baie_2019-09-27.jpg'),
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'lux-belle-mare': {
    src: luxBelleMare,
    alt: 'Bassenget og palmene på LUX* Belle Mare',
    author: 'Tejcoomar Luchmun',
    authorUrl: commons('LUX*_Belle_Mare_Hotel_in_Mauritius.jpg'),
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'constance-prince-maurice': {
    src: posteDeFlacq,
    alt: 'Kysten ved Poste de Flacq med stråtekte hytter ved lagunen',
    caption: 'Kysten ved Poste de Flacq',
    author: 'Hansueli Krapf (beskåret)',
    authorUrl: commons('2011-06-26_11-43-37_Mauritius_Flacq_Poste_de_Flacq_8hl.JPG'),
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
}
