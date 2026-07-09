export interface Region {
  name: string
  description: string
}

export interface Season {
  emoji: string
  name: string
  months: string
  description: string
  regions: Region[]
}

export const seasons: Season[] = [
  {
    emoji: '☀️',
    name: 'Sommer (høysesong)',
    months: 'November – April',
    description:
      'Varm og fuktig med temperaturer mellom 25–35 °C. Den tropiske sommeren har høyere sjanse for regn og sykloner, særlig i januar–februar. Perfekt for deg som elsker varme og ikke har noe imot en tropisk regnskur innimellom.',
    regions: [
      { name: 'Nordkysten (Grand Baie, Mont Choisy)', description: 'Beskyttet mot vind, varmere og mindre regn enn ellers. Ideelt for bading og vannsport.' },
      { name: "Østkysten (Belle Mare, Trou d'Eau Douce)", description: 'Varmere, men vindutsatt. Fantastiske strender — vær forberedt på passatvinder.' },
      { name: 'Vestkysten (Flic en Flac, Tamarin)', description: 'Varmere og tørrere enn østkysten. Gode forhold for snorkling og dykking med roligere hav.' },
      { name: 'Sørkysten (Le Morne, Blue Bay)', description: 'Varmere, men vindutsatt. Dramatiske landskap og gode surfemuligheter ved Le Morne.' },
    ],
  },
  {
    emoji: '🌤️',
    name: 'Vinter (lavsesong)',
    months: 'Mai – Oktober',
    description:
      'Tørre, milde dager med behagelige temperaturer mellom 18–25 °C. Den ideelle tiden for de som vil unngå høy fuktighet og varme — perfekt for utendørsaktiviteter og utforskning av øya.',
    regions: [
      { name: 'Nordkysten (Grand Baie, Mont Choisy)', description: 'Behagelige temperaturer og lite regn. Perfekt for alle typer aktiviteter og strandliv.' },
      { name: "Østkysten (Belle Mare, Trou d'Eau Douce)", description: 'Kjøligere med sterkere vind. Ta med genser til kveldene, særlig i juli–august.' },
      { name: 'Vestkysten (Flic en Flac, Tamarin)', description: 'Varmere og mer beskyttet. Juni og juli er perfekte med tørre, milde dager.' },
      { name: 'Sørkysten (Le Morne, Blue Bay)', description: 'Kjøligere, men behagelig. Gode forhold for vandring og nasjonalparker.' },
    ],
  },
  {
    emoji: '🌈',
    name: 'Skuldersesong',
    months: 'Mai–juni & sept–okt',
    description:
      'Overgangen mellom høy- og lavsesong gir ofte den beste kombinasjonen av vær og priser. Temperaturene er behagelige (22–28 °C) og det er færre turister.',
    regions: [
      { name: 'Nordkysten (Grand Baie, Mont Choisy)', description: 'Ideelle forhold med behagelige temperaturer, lite regn og roligere atmosfære.' },
      { name: "Østkysten (Belle Mare, Trou d'Eau Douce)", description: 'Mai–juni har mildere vind; sept–okt begynner å bli varmere. Gode tider for vannsport.' },
      { name: 'Vestkysten (Flic en Flac, Tamarin)', description: 'Perfekte forhold med behagelige temperaturer og klart vann for snorkling.' },
      { name: 'Sørkysten (Le Morne, Blue Bay)', description: 'Behagelig for vandring og naturreservater. Sept–okt er spesielt bra for hvalsafari.' },
    ],
  },
]
