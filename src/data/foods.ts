export interface Food {
  name: string
  short: string
  full: string
  emoji: string
}

const FOOD_EMOJI = ['🫓', '🥘', '🍲', '🍚', '🍜', '🥗', '🍱', '🥜']

const rawFoods: Omit<Food, 'emoji'>[] = [
  {
    name: 'Gâteau Patate (søtpotetkaker)',
    short: 'Halvmåneformede kaker av most søtpotet — en søt og aromatisk dessert.',
    full: 'Disse halvmåneformede kakene lages av most søtpotet tilsatt sukker, revet kokos og vanilje (noen ganger kardemomme) før de friteres til gyllen perfeksjon. Resultatet er en søt og aromatisk dessert med en mild og tilfredsstillende smak.',
  },
  {
    name: 'Gâteau Arouille (tarofritters)',
    short: 'Sprø frityrstekte kaker av revet taro — en salt godbit med varme fra ingefær.',
    full: 'Disse sprø kakene lages av revet taro (arouille) blandet med urter, ingefær og stivelse før fritering. Sprø utenpå og myk inni, med litt varme fra ingefæren. Serveres ofte som en salt snack sammen med chutney.',
  },
  {
    name: 'Gâteau Bringelle (auberginekaker)',
    short: 'Tynne skiver aubergine dyppet i kikertmelrøre og fritert til gyllen sprøhet.',
    full: 'Delikate kaker av tynne skiver aubergine dyppet i kikertmelrøre og fritert til de blir gylne og sprø. Serveres ofte med grønn koriander-chutney eller lokal chili-pasta (mazavarou) som gir et friskt, pikant tilskudd.',
  },
  {
    name: 'Napolitaine / Gato Zinzli',
    short: 'To søte kinesisk-mauritiske bakstvarianter — perfekte som dessert eller med te.',
    full: 'Napolitaine er små sablé-kjeks med syltetøy og rosa glasur, populære i små bakerier og markeder. Gato Zinzli er søte sesamruller basert på rismel og røde bønner, med kinesiske røtter. Begge nytes som dessert eller med te.',
  },
  {
    name: 'Dhal Puri',
    short: 'En av øyas mest elskede gatematretter — og det med god grunn.',
    full: 'En myk hvetepannekake fylt med moste gule splitterter, servert med kremet karri, frisk rougaille og syrlig chutney. Smaken er en nydelig balanse mellom mildt krydret varme, myke teksturer og en subtil sødme.',
  },
  {
    name: 'Roti',
    short: 'En myk, delikat flatbrødvariant — en essensiell del av øyas gatematkultur.',
    full: 'Denne indisk-inspirerte lefsevarianten har en perfekt balanse mellom seighet og mykhet. Serveres med et utvalg sauser og karriretter som kyllingkarri, vindaye (syrlig marinade) og achard (syltede grønnsaker).',
  },
  {
    name: 'Gâteau Piment (chilikaker)',
    short: 'Små frityrstekte kuler av chana dal, chili og kryddere — sprø utenpå, myke inni.',
    full: 'Små frityrstekte kuler av «chana dal» (split peas), chili, koriander, løk og kryddere. Friteres til de blir gylne og sprø, men forblir myke inni. Serveres varme, ofte i baguette med smør og chili-paté. Populært til frokost, ettermiddag eller med te.',
  },
  {
    name: 'Briani',
    short: 'Den mauritiske versjonen av biryani — en festlig risrett i lag.',
    full: 'Mauritisk briani tilberedes i lag med aromatisk basmatiris, marinert kjøtt, stekte poteter og friske urter. Den unike krydderblandingen inkluderer kardemomme, kanel, nellik og safran. Serveres med raita, achard og chutney.',
  },
  {
    name: 'Mine frire',
    short: 'Stekte nudler med kinesiske røtter — best på stranden med hvitløksvann.',
    full: 'Tynne eggnudler stekes raskt med grønnsaker og kjøtt, smaksatt med soyasaus. Det spesielle er «di leau lay» (hvitløksvann) — en blanding av presset hvitløk, chili og vann som serveres ved siden av og gir retten et friskt, pikant løft.',
  },
  {
    name: 'Bol renversé',
    short: 'Den «omvendte bollen» — en teatralsk kinesisk-mauritisk spesialitet.',
    full: 'Også kjent som «Magic Bowl». Retten bygges opp i omvendt rekkefølge i en bolle — først saus og grønnsaker, så kjøtt, til slutt ris. Når bollen snus på en tallerken, avdekkes et «tårn» av ris med ingrediensene på toppen, ofte pyntet med et stekt egg.',
  },
  {
    name: 'Dim Sum',
    short: 'Øyas kinesiske arv med lokal vri — en del av helgebrunch-kulturen.',
    full: 'For mange mauritiske familier er dim sum-brunch på søndager en viktig tradisjon. Klassikere som har gow (rekedumplings), siu mai (kjøttdumplings) og char siu bao (bbq-svinekjøttboller), samt unike mauritiske varianter med lokale ingredienser og kreolske krydder.',
  },
  {
    name: 'Kokte peanøtter',
    short: 'En enkel, men uimotståelig gatematsnack — perfekt på markeder og strender.',
    full: 'I motsetning til ristede peanøtter blir mauritiske peanøtter kokt i saltvann med skallet på, ofte med stjerneanis og kanel. Det gir dem en myk, nesten kremet tekstur og en dyp, kompleks smak. Serveres varme i papirposer med litt salt og chili.',
  },
]

export const foods: Food[] = rawFoods.map((f, i) => ({ ...f, emoji: FOOD_EMOJI[i % FOOD_EMOJI.length] }))
