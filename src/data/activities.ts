export interface Activity {
  name: string
  emoji: string
  description: string
  linkLabel?: string
  url?: string
}

export const activities: Activity[] = [
  {
    name: 'Katamarantur',
    emoji: '⛵',
    description: 'Katamaran med matservering innenfor revet — en av øyas fineste dager på vannet.',
    linkLabel: 'ileauxcerfsleisureisland.com',
    url: 'https://www.ileauxcerfsleisureisland.com/',
  },
  {
    name: 'Bilutleie',
    emoji: '🚗',
    description: 'Leie bil og kjøre rundt på øya er en flott måte å utforske i ditt eget tempo.',
  },
  {
    name: 'Romsmaking',
    emoji: '🥃',
    description: 'Mauritius er kjent for kvalitetsrom. Kjøp flaskene på supermarked (ikke den billigste).',
  },
  {
    name: 'Sega-show',
    emoji: '💃',
    description: 'Opplev en tradisjonell Sega-danseforestilling — den livlige musikk- og danseformen som er innfødt på Mauritius.',
  },
  {
    name: 'Dyptvannsfiske',
    emoji: '🎣',
    description: 'Mauritius er et flott reisemål for entusiaster av dyptvannsfiske.',
  },
  {
    name: 'Dykking & snorkling',
    emoji: '🤿',
    description: 'Utforsk den livlige undervannsverdenen rundt øya — dykking, undervannsklokke eller snorkling. For dykking anbefaler vi Crystal Divers i Bain Boeuf ved Grand Baie, tlf. +230 5803 3263.',
    linkLabel: 'crystaldiversmu.com',
    url: 'https://crystaldiversmu.com/',
  },
  {
    name: 'Table du Château',
    emoji: '🍽️',
    description: 'Et anbefalt lunsjsted med utmerket mat.',
    linkLabel: 'tableduchateau.com',
    url: 'https://www.tableduchateau.com/',
  },
  {
    name: 'Resort dagspass',
    emoji: '🏨',
    description: 'Tilbring en dag på et av søsterhotellene i nærheten — en flott måte å oppleve luksusfasilitetene på.',
  },
]
