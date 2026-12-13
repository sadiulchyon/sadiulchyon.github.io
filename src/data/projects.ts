// Research projects shown on the Research page, in order. The five PhD projects follow the arc of the
// dissertation, one question each: `question` is the plain-language question, `title` the finding,
// `place` the rivers (location only, never the title). Each has a short summary, up to three headline
// numbers taken from the thesis, one field `photo`, one figure, its outputs, and a longer `brief`
// behind the "How we did it" toggle. A figure is a chart drawn from the project's real results
// (`figure`: src/components/explainers/, data in src/data/figures/, each with a `source` note).
// Headline numbers give US units first with metric in parentheses; charts keep the thesis units.
// `pub` picks a paper from publications.ts by the start of its title, so each paper is listed once.

export type Output =
  | { pub: string }
  | { kind: string; title: string; venue: string; year: number; url?: string };

export type Project = {
  id: string;
  question: string; // shown in the story index and above the title
  title: string;
  tier?: 'earlier'; // earlier work is shown as smaller cards
  place: string;
  where: string; // institution and collaborators
  summary: string;
  stats: { value: string; label: string }[];
  methods: string[];
  page?: string; // slug of a longer write-up in src/content/research
  figure: 'footprint' | 'lubhapits' | 'someshwari' | 'stagefall' | 'complaints' | 'flood' | 'breakwater';
  caption: string;
  photo?: { src: string; alt: string; caption: string; width: number; height: number };
  brief: string[];
  outputs: Output[];
};

const THESIS = 'PhD dissertation, University of Illinois Urbana-Champaign';

export const thesis = {
  title: 'From Riverbed to Livelihood: Sand and Gravel Mining, River Response and the Persistence of Sediment Extraction in Northern Bangladesh',
  where: 'PhD dissertation, University of Illinois Urbana-Champaign, 2026 · advisor Jim Best',
  intro: [
    'Sand and gravel are the most mined solid materials on Earth, because concrete is mostly sand and gravel. Much of it is dug from rivers, where almost nobody records how much is taken.',
    'My PhD followed this mining across the rivers of northern Bangladesh with satellite images, river gauge records, and household surveys. It runs as one story in five questions.',
  ],
};

export const tools = [
  { title: 'Northern fringe extraction atlas', note: 'Interactive map of the mining sites dated in the dissertation', url: 'https://sadiulchyon.github.io/northern-fringe-extraction-atlas/' },
  { title: 'Bangladesh Sand Watch', note: 'Archive of press, official, and field evidence on sand mining (pilot)', url: 'https://sadiulchyon.github.io/bangladesh-sand-watch/' },
  { title: 'Dissertation data compendium', note: 'Open data behind the dissertation, on Zenodo', url: 'https://doi.org/10.5281/zenodo.24125087' },
];

export const projects: Project[] = [
  {
    id: 'scale',
    question: 'How much mining is there, and where?',
    title: 'Three decades of river mining, mapped from space',
    place: '337 river sites along the northern border of Bangladesh, 1988 to 2025',
    where: 'PhD research, University of Illinois · with Jim Best',
    summary:
      'No agency tracks where sand and gravel leave these rivers. I read 38 years of January satellite images to date where mining began and how far it spread. The mined area grew about fourfold after 2000, and bans moved the mining to other rivers instead of shrinking it.',
    stats: [
      { value: '4×', label: 'growth in mined area, 2000 to 2023' },
      { value: '79', label: 'of 337 sites checked show lasting marks of mining' },
      { value: '15×', label: 'rise in gravel imports as bans closed local quarries, 2014 to 2020' },
    ],
    methods: ['Landsat', 'Sentinel-2', 'Machine learning', 'Fieldwork'],
    figure: 'footprint',
    caption: 'Land visibly dug up at 79 mining sites, in hectares (1 ha is about 2.5 acres). Colors are a conservative count by type of mining. The dashed line is the upper estimate. The area kept growing through the 2010 law and two bans.',
    photo: {
      src: '/images/research/photo-sand-boats.jpg',
      alt: 'Dozens of small wooden boats spread across a wide, shallow river with sand bars, with hills in the distance.',
      caption: 'Sand boats at work on the Jadukata River, January 2023.',
      width: 1200,
      height: 732,
    },
    brief: [
      'Mining turns sand bars into standing water and pits. At 337 fixed sites, I compared the same low-water month, January, in every year of Landsat imagery from 1988 to 2025, so that changes in river level would not be mistaken for mining. Field visits, sharper commercial imagery, and lease records checked the dates.',
      'Mining started in the 1990s in the gravel areas and reached the sand-bed rivers after 2015. When bans halted gravel mining at three sites, gravel imports rose from about 0.5 to 7.5 million tons a year, mining grew on rivers outside the ban, and digging resumed at two banned sites within days of the change of government in August 2024.',
      'A related project trains a deep-learning model to detect sand-transport boats in satellite images.',
    ],
    outputs: [
      { kind: 'Thesis', title: 'Chapter 4: Spatio-temporal development of sand and gravel extraction across the northern fringe in Bangladesh', venue: THESIS, year: 2026 },
      { kind: 'Poster', title: 'Quantification of alluvial sand mining in Bangladesh through detection and tracking of sand transport vessels', venue: 'AGU Fall Meeting, San Francisco · with J. Best, C. Hackney, M. Smigaj', year: 2023 },
    ],
  },
  {
    id: 'stops',
    question: 'What happens when mining stops?',
    title: 'After a ban, the river healed faster than the people',
    place: 'Lubha River, Sylhet, northeast Bangladesh',
    where: 'PhD research, University of Illinois · with Jim Best and Shah Md Atiqul Haq',
    summary:
      'Gravel mining here began, boomed, and was banned within a decade. Monsoon floods refilled the pits in the river channel in about four years. The pits on the floodplain are still open, and nearly every resident surveyed reported hardship and lost work.',
    stats: [
      { value: '36%', label: 'more gravel removed than the river brought in' },
      { value: '≈4 yr', label: 'for floods to refill the pits in the channel' },
      { value: '95%', label: 'of 55 residents reported hardship and unemployment after the ban' },
    ],
    methods: ['Satellite imagery', 'Resident interviews', 'Drone survey'],
    page: 'gravel-mining-recovery',
    figure: 'lubhapits',
    caption: 'Area of mining pits, in hectares (1 ha is about 2.5 acres). After the ban, pits in the river channel filled with new gravel. Pits on the floodplain, which floods rarely reach, have barely changed.',
    photo: {
      src: '/images/research/photo-floodplain-pits.jpg',
      alt: 'Aerial view of a floodplain covered with irregular water-filled pits separated by ridges of gravel.',
      caption: 'Water-filled gravel pits left on the floodplain, two years after the ban. Drone photo, January 2023.',
      width: 1400,
      height: 788,
    },
    brief: [
      'We mapped every mining pit on satellite images from 1972 to 2024 and interviewed residents in 2024. Mining began by hand in the river channel around 2012, then machines moved into old channels and the floodplain from 2016. Pits that refill each monsoon show how much gravel the river supplies, which gave a natural limit to compare extraction against.',
      'Mining brought income, roads, and thousands of migrant workers. The 2021 ban removed that income with nothing to replace it. The paper closes with six recommendations, including rotating extraction zones and restoring floodplain pits.',
    ],
    outputs: [
      { pub: 'From extraction to recovery' },
      { kind: 'Poster', title: 'The rise and demise of gravel mining on the Lubhachorra River', venue: 'AGU Fall Meeting, Washington, DC', year: 2024 },
    ],
  },
  {
    id: 'continues',
    question: 'What happens when mining continues?',
    title: 'Sand mining lowered the river, the wells, and the floods',
    place: 'Someshwari River, Netrakona, northern Bangladesh',
    where: 'PhD research, University of Illinois · with Jim Best',
    summary:
      'Where dredging went on, the damage spread beyond the riverbed. The bed dropped, the dry-season river fell with it, the water table beside the river sank, and monsoon floods stopped reaching the fields. Rainfall and river flow do not explain the change.',
    stats: [
      { value: '33 ft', label: 'deepest lowering of the riverbed (10 m)' },
      { value: '9 ft', label: 'fall in the dry-season river level (2.8 m)' },
      { value: '88%', label: 'less floodplain flooded in 2025 than in 2017 at a similar river flow' },
    ],
    methods: ['Gauge records', 'Google Earth Engine', 'Radar imagery', 'Household survey'],
    page: 'someshwari-impact-chain',
    figure: 'someshwari',
    caption: 'Average dry-season water level at two gauges, 1988 to 2025, in meters above the national datum. Dotted lines are the averages before mining. The level held for 24 years, then fell first at the gauge in the mined reach and later upstream.',
    photo: {
      src: '/images/research/photo-dredge-pipelines.jpg',
      alt: 'A row of dredge pipelines on floats crossing shallow brown water to piles of sand on the bank, with pumps and workers.',
      caption: 'Dredge pipelines pumping sand ashore at Durgapur.',
      width: 1400,
      height: 453,
    },
    brief: [
      'Nobody records how much sand is taken, so we worked from records the government already keeps: daily river levels, river flow, groundwater wells, rainfall, and repeat surveys of the riverbed, together with satellite and radar images from 1988 to 2025.',
      'Each change was then tested against other causes. Less rain, less river flow, and the regional decline in groundwater each fail to reproduce the pattern. Farmers described shallow wells running dry and less fertile silt on their fields. The same tests can be used on any mined river that has routine gauges.',
    ],
    outputs: [{ pub: 'The full impact chain of sand mining' }],
  },
  {
    id: 'pattern',
    question: 'Is it one river, or a pattern?',
    title: 'The same damage, repeated on three more rivers',
    place: 'Jadukata, Piyain, Sari-Gowain, and Lubha rivers, northeast Bangladesh',
    where: 'PhD research, University of Illinois · with Jim Best',
    summary:
      'The same tests on four more rivers show the Someshwari is no special case. Where mining continues, the low-water level at the same river flow fell by up to 13 feet and floods cover less land. On the one river where mining stopped, no lasting drop appears.',
    stats: [
      { value: '13 ft', label: 'largest fall in low-water level at the same flow (3.9 m)' },
      { value: '62%', label: 'less floodplain flooded on the Piyain River, 2025 against 2017' },
      { value: '0', label: 'lasting fall on the Lubha River, where mining ended in 2021' },
    ],
    methods: ['Gauge records', 'Riverbed surveys', 'Landsat', 'Radar imagery'],
    figure: 'stagefall',
    caption: 'How far the low-water level fell at the same river flow, comparing the first decade of gauge records with 2021 to 2026. A river that carries the same flow at a lower level has a lower bed.',
    photo: {
      src: '/images/research/photo-loaded-boat.jpg',
      alt: 'A long wooden boat piled with sand moves through clear blue-green water, with several workers on board.',
      caption: 'A loaded sand boat under way, January 2023.',
      width: 1400,
      height: 819,
    },
    brief: [
      'For each river we used the Bangladesh Water Development Board records of river level and flow, repeat riverbed surveys, Landsat images of sand bars from 1988 to 2026, and radar images of monsoon flooding.',
      'Bed lowering and a lower river level recur on the Jadukata, Piyain, and Sari-Gowain rivers, and surveys confirm the lowered bed. Flooding shrank most clearly on the Piyain. On the Lubha, where the 2021 ban held, the river level dipped at the peak of mining and returned by 2025.',
    ],
    outputs: [
      { kind: 'Thesis', title: 'Chapter 7: The impact chain on four further mined rivers', venue: THESIS, year: 2026 },
    ],
  },
  {
    id: 'persists',
    question: 'Why does it continue?',
    title: 'Everyone sees the harm, and the mining goes on',
    place: 'Someshwari River, Netrakona, northern Bangladesh',
    where: 'PhD research, University of Illinois · with Jim Best',
    summary:
      'Most people here call the mining unsustainable, including those it pays. It continues because the money concentrates with a few owners who hold political protection, and complaints lead nowhere. I call this an impunity trap.',
    stats: [
      { value: '72–90%', label: 'of every job group, miners included, call it unsustainable' },
      { value: '5 of 97', label: 'formal complaints were addressed' },
      { value: '54 vs 11', label: 'of every 100 taka a buyer pays: lease and machine owners vs laborers' },
    ],
    methods: ['Household survey', 'Focus groups', 'Interviews', 'Systems mapping'],
    figure: 'complaints',
    caption: 'Each dot is one of the 97 formal complaints about mining that survey respondents had attempted. Five were addressed. Forty-two met pressure to drop the complaint.',
    photo: {
      src: '/images/research/photo-truck-loading.jpg',
      alt: 'Three workers stand on top of a yellow dump truck heaped with sand, leveling the load with shovels beside a river.',
      caption: 'Laborers level a truckload of sand on the Someshwari River.',
      width: 1400,
      height: 788,
    },
    brief: [
      'We surveyed 347 households and ran focus groups and interviews along the mined reach in January 2024, then mapped how money, access, and enforcement feed each other, with each link tied to its evidence.',
      'Two loops keep mining going. Wages and advance debt hold laborers in the sand economy. Concentrated profits pay for political protection, which secures the leases and blunts enforcement. Unofficial payments (6 of every 100 taka) exceeded the official royalty (4).',
    ],
    outputs: [{ pub: 'The impunity trap' }],
  },
  {
    id: 'flood-risk',
    question: 'Will floods get riskier as the climate warms?',
    tier: 'earlier',
    title: 'Deeper floods, yet more land at low risk',
    place: 'Arial Khan floodplain, south-central Bangladesh',
    where: 'Institute of Water and Flood Management, BUET · with Subir Biswas, M. Shahjahan Mondal, Binata Roy, and Afeefa Rahman',
    summary: 'Floods grow deeper, longer, and wider toward the 2080s. Risk still falls across most of the floodplain, because communities gain the means to cope.',
    stats: [{ value: '62% → 85–91%', label: 'share of land at low risk, today to the 2080s' }],
    methods: ['2D hydrodynamic model', 'PCA'],
    page: 'flood-risk',
    figure: 'flood',
    caption: 'From the baseline to the 2080s: the hazard rises, vulnerability falls, and the low-risk area grows.',
    brief: [
      'We paired a two-dimensional computer model of flooding with projections of who and what is exposed and how vulnerable they are, weighted with principal component analysis, under a low and a high emissions scenario (RCP 2.6 and 8.5).',
    ],
    outputs: [{ pub: 'Integrated assessment of flood risk' }],
  },
  {
    id: 'breakwater',
    question: 'Can a breakwater with gaps still calm waves?',
    tier: 'earlier',
    title: 'Cheaper, slotted breakwaters trade away some protection',
    place: 'Wave flume at BUET, Dhaka',
    where: 'Undergraduate research, BUET · with Ataur Rahman',
    summary: 'Slotted underwater barriers use less material, but they cut wave height less than a solid block. That is the trade-off for low-cost shore protection.',
    stats: [{ value: '70 ft', label: 'wave flume, three slot sizes tested (21.3 m)' }],
    methods: ['Wave flume', 'Field modeling'],
    page: 'breakwater-hydrodynamics',
    figure: 'breakwater',
    caption: 'Waves lose height as they pass over a submerged, slotted breakwater.',
    brief: [
      'In a 21.3 m wave flume, we compared horizontally slotted breakwaters at three porosities with a solid one, measuring how much wave energy passed, bounced back, or was lost.',
      'A follow-up field study modeled how bridge piers and other structures reshape the Feni-Muhuri river system.',
    ],
    outputs: [
      { pub: 'Comparative study on hydrodynamic performance' },
      { pub: 'Laboratory study on performance of horizontal slotted' },
      { pub: 'Hydrodynamic and morphological impact' },
    ],
  },
];
