// Research projects shown on the Research page, in order. Each has a one-line summary, a headline number,
// one figure, its outputs, and a longer `brief` that sits behind the "What we did" toggle. A figure is either a chart drawn from the project's real results
// (`figure`: src/components/explainers/, data in src/data/figures/) or a static `image` in public/images/research/.
// `pub` picks a paper from publications.ts by the start of its title, so each paper is listed once.

export type Output =
  | { pub: string }
  | { kind: string; title: string; venue: string; year: number; url?: string };

export type Project = {
  id: string;
  title: string;
  short: string; // label in the jump index
  tier?: 'earlier'; // earlier work is shown as smaller cards
  where: string;
  summary: string; // one sentence shown on the card
  stat: { value: string; label: string }; // headline number, taken from the project's own results
  methods: string[];
  page?: string; // slug of a longer write-up in src/content/research
  figure?: 'someshwari' | 'footprint' | 'baranomaly' | 'flood' | 'breakwater';
  image?: { src: string; alt: string; width: number; height: number };
  caption: string;
  brief: string[];
  outputs: Output[];
};

export const projects: Project[] = [
  {
    id: 'lubha',
    short: 'Lubhachorra',
    summary: 'Mining moved from the active channel into the floodplain. After it stopped, the channel recovered fastest while the floodplain and residents lagged.',
    stat: { value: '4 phases', label: 'of mining and recovery, 1972 to 2024' },
    methods: ['Satellite imagery', 'Resident interviews'],
    title: 'Gravel mining and river recovery',
    where: 'PhD research, University of Illinois · with Jim Best and Shah Md Atiqul Haq',
    page: 'gravel-mining-recovery',
    image: {
      src: '/images/research/lubha-graphical-abstract.jpg',
      alt: 'Graphical abstract: a timeline of the Lubhachorra River from 1972 to 2024 in four phases (pre-extraction, active channel extraction, abandoned channel and floodplain extraction, recovery), with satellite views and field photos of each phase and curves of gravel extracted from the channel and the floodplain and of the migrant worker population.',
      width: 1200,
      height: 1200,
    },
    caption: 'Graphical abstract of the paper: four phases on the Lubhachorra, from mining in the active channel to the floodplain, then recovery once mining stopped.',
    brief: [
      'We combined satellite imagery across four mining periods with interviews of residents along the Lubhachorra River in northeast Bangladesh. Mining moved from the active channel into abandoned channels and the floodplain, and at times removed more sediment than the river supplies.',
      'Once mining stopped, the active channel recovered fastest, while the floodplain lagged and residents reported lasting hardships. The study closes with six policy recommendations for sustainable sediment extraction.',
    ],
    outputs: [
      { pub: 'From extraction to recovery' },
      { kind: 'Poster', title: 'The rise and demise of gravel mining on the Lubhachorra River', venue: 'AGU Fall Meeting, Washington, DC', year: 2024 },
    ],
  },
  {
    id: 'someshwari',
    short: 'Someshwari',
    summary: 'Sand-bar and water records from 1988 to 2025 tie the river’s response to phases of sand mining.',
    stat: { value: '≈3 m', label: 'fall in dry-season water level after mining began' },
    methods: ['Google Earth Engine', 'Gauge records', 'Drone survey'],
    title: 'The Someshwari River impact chain',
    where: 'PhD research, University of Illinois · with Jim Best',
    page: 'someshwari-impact-chain',
    figure: 'someshwari',
    caption: 'Dry-season (Feb to Apr) mean water level at the upstream and downstream gauges, 1988 to 2025, with the pre-mining means dotted. The river held its level until mining began, then fell by about 3 m. BWDB gauge records.',
    brief: [
      'We reconstructed seasonal sand-bar and water dynamics on the Someshwari River from 1988 to 2025 in Google Earth Engine and tied the channel’s response to phases of sand mining. We also surveyed the river on foot and by drone in 2024.',
      'A companion study follows the social side and its governance, where harm is widely recognized but brings no regulatory consequence.',
    ],
    outputs: [
      { pub: 'The full impact chain of sand mining' },
      { pub: 'The impunity trap' },
    ],
  },
  {
    id: 'mapping',
    short: 'Mapping',
    summary: 'Machine-learning maps of mining across whole watersheds, with a deep-learning model that tracks sand-transport vessels.',
    stat: { value: '79 sites', label: 'mapped along the northern border, 1988 to 2025' },
    methods: ['Landsat', 'Sentinel-2', 'Deep learning'],
    title: 'Mapping mining from space',
    where: 'PhD research, University of Illinois · with Jim Best',
    page: 'extraction-monitoring',
    figure: 'footprint',
    caption: 'Extraction footprint at 79 sites along the northern border, mapped from dry-season Landsat imagery, 1988 to 2025. It kept growing through the 2010 Act and both bans. Dissertation Chapter 4.',
    brief: [
      'This part of my dissertation maps the regional extent of mining with machine-learning image classification and tracks extraction across whole watersheds. Landsat and Sentinel-2 time series in Google Earth Engine are paired with a deep-learning model, trained on high-resolution Planet imagery, that detects and tracks sand-transport vessels.',
      'Vessel detections become extraction-intensity metrics, checked against field surveys and drone imagery. The code is version-controlled so field teams and policy partners can reuse it.',
    ],
    outputs: [
      { kind: 'Poster', title: 'Quantification of alluvial sand mining in Bangladesh through detection and tracking of sand transport vessels', venue: 'AGU Fall Meeting, San Francisco · with J. Best, C. Hackney, M. Smigaj', year: 2023 },
    ],
  },
  {
    id: 'bed-lowering',
    short: 'Bed lowering',
    summary: 'A dissertation chapter on bed lowering in three mined rivers of northeast Bangladesh.',
    stat: { value: '3 rivers', label: 'Jadukata, Piyain, and Sari-Gowain, 1988 to 2026' },
    methods: ['Landsat'],
    title: 'River-bed lowering in three rivers',
    where: 'PhD research, University of Illinois',
    figure: 'baranomaly',
    caption: 'Exposed bar area minus the area expected at the same river stage, from Landsat, 1988 to 2026 (km²). Bars below zero mean bar replaced by deeper water as the bed lowers. Dissertation Chapter 7.',
    brief: [],
    outputs: [],
  },
  {
    id: 'flood-risk',
    short: 'Flood risk',
    tier: 'earlier',
    summary: 'A 2D hydrodynamic model paired with projections of exposure and vulnerability for the Arial Khan floodplain.',
    stat: { value: '62% → 85–91%', label: 'low-risk area, baseline to the 2080s' },
    methods: ['2D hydrodynamic model', 'PCA'],
    title: 'Flood risk under a changing climate',
    where: 'Institute of Water and Flood Management, BUET · with Subir Biswas, M. Shahjahan Mondal, Binata Roy, and Afeefa Rahman',
    page: 'flood-risk',
    figure: 'flood',
    caption: 'From the baseline to the 2080s: the hazard rises, vulnerability falls, and the low-risk area grows.',
    brief: [
      'We assessed flood risk in the Arial Khan floodplain by pairing a two-dimensional hydrodynamic model of the hazard with projections of exposure and vulnerability, weighted with principal component analysis.',
      'Under RCP 2.6 and 8.5, flood depth, duration, and extent grow toward the 2080s. Rising adaptive capacity lowers vulnerability, and the low-risk area expands from 62% to 85 to 91%.',
    ],
    outputs: [{ pub: 'Integrated assessment of flood risk' }],
  },
  {
    id: 'breakwater',
    short: 'Breakwaters',
    tier: 'earlier',
    summary: 'Flume tests of slotted breakwaters at three porosities against a solid one.',
    stat: { value: '21.3 m', label: 'wave flume, three porosities tested' },
    methods: ['Wave flume', 'Field modeling'],
    title: 'Submerged breakwaters and river structures',
    where: 'Undergraduate research, BUET · with Ataur Rahman',
    page: 'breakwater-hydrodynamics',
    figure: 'breakwater',
    caption: 'Waves lose height as they pass over a submerged, slotted breakwater.',
    brief: [
      'In a 21.3 m wave flume, we compared horizontally slotted breakwaters at three porosities with a solid one, measuring wave transmission, reflection, and energy loss. The porous designs cut wave height less than the solid block, a trade-off for low-cost, permeable protection.',
      'A follow-up field study modeled how bridge piers and other structures reshape the Feni-Muhuri river system.',
    ],
    outputs: [
      { pub: 'Comparative study on hydrodynamic performance' },
      { pub: 'Laboratory study on performance of horizontal slotted' },
      { pub: 'Hydrodynamic and morphological impact' },
    ],
  },
];
