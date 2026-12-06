export type Pub = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  status?: string;
  url?: string;
  pdf?: string;
  abstract?: string;
  kind: 'journal' | 'conference' | 'other';
  featured?: boolean;
};

export const publications: Pub[] = [
  {
    title: 'From extraction to recovery: Geomorphic and social transformations of gravel mining in the Lubhachorra River, Northeast Bangladesh',
    authors: 'Chyon, M. S. A., Best, J., Haq, S. M. A.',
    venue: 'Cell Reports Sustainability 3(1), 100605',
    year: 2026,
    url: 'https://doi.org/10.1016/j.crsus.2025.100605',
    abstract:
      'A mixed-methods study combining remote sensing and resident interviews to track four periods of gravel mining, the faster recovery of the active channel than of abandoned channels and the floodplain, and six policy recommendations for sustainable sediment extraction.',
    kind: 'journal',
    featured: true,
  },
  {
    title: 'River sand and gravel mining: Global drivers, impacts, and pathways for sustainable management',
    authors: 'Park, E., Hackney, C. R., Tran, D. D., Bendixen, M., Best, J., Yuen, K. W., Runeckles, H., Chyon, M. S. A., et al.',
    venue: 'Reviews of Geophysics 64, e2024RG000868',
    year: 2026,
    url: 'https://doi.org/10.1029/2024RG000868',
    kind: 'journal',
  },
  {
    title: 'Estimating soil organic carbon by integrating mid-infrared spectroscopy with explainable machine learning',
    authors: 'Khatun, M. M., Hasan, M. A., Chyon, M. S. A., et al.',
    venue: 'Results in Chemistry 26, 103386',
    year: 2026,
    kind: 'journal',
  },
  {
    title: 'Comparative analysis of explainable machine learning integrated with hyperspectral imaging for early prediction of wheat yield',
    authors: 'Islam, M. Z., Khatun, M. M., Chyon, M. S. A., et al.',
    venue: 'Talanta 308, 129955',
    year: 2026,
    kind: 'journal',
  },
  {
    title: 'The full impact chain of sand mining on the Someshwari River, Bangladesh (1988-2025)',
    authors: 'Chyon, M. S. A., Best, J., et al.',
    venue: 'Water Resources Research',
    year: 2026,
    status: 'In review',
    kind: 'other',
  },
  {
    title: 'The impunity trap: Recognized harm without regulatory consequence in Bangladesh’s river sand economy',
    authors: 'Chyon, M. S. A., et al.',
    venue: 'Global Environmental Change',
    year: 2026,
    status: 'In review',
    kind: 'other',
  },
  {
    title: 'Integrated assessment of flood risk in Arial Khan floodplain of Bangladesh under changing climate and socioeconomic conditions',
    authors: 'Chyon, M. S. A., Biswas, S., Mondal, M. S., Roy, B., Rahman, A.',
    venue: 'Journal of Flood Risk Management 16(2), e12876',
    year: 2023,
    url: 'https://doi.org/10.1111/jfr3.12876',
    pdf: 'https://onlinelibrary.wiley.com/doi/epdf/10.1111/jfr3.12876',
    kind: 'journal',
  },
  {
    title: 'Book Review: Water Use and Poverty Reduction, by Md. Fakhrul Islam',
    authors: 'Chyon, M. S. A.',
    venue: 'SAWAS Journal 8(1)',
    year: 2018,
    kind: 'other',
  },
  {
    title: 'Comparative study on hydrodynamic performance of porous and non-porous submerged breakwater',
    authors: 'Chyon, M. S. A., Rahman, A., Rahman, M. A.',
    venue: 'Procedia Engineering 194, 203-210',
    year: 2017,
    url: 'https://doi.org/10.1016/j.proeng.2017.08.136',
    kind: 'journal',
  },
  {
    title: 'Hydrodynamic and morphological impact of hydraulic structural interventions: An investigative case study on Feni-Muhuri river system of Bangladesh',
    authors: 'Chyon, M. S. A., Rahman, A.',
    venue: 'Journal of Water Resources and Pollution Studies 2(2), 52-66',
    year: 2017,
    url: 'https://matjournals.co.in/index.php/JoWRPS/article/view/481',
    pdf: 'https://matjournals.co.in/index.php/JoWRPS/article/view/6853',
    kind: 'journal',
  },
  {
    title: 'Assessment of different dimensions of irrigation water security in a coastal polder of Bangladesh',
    authors: 'Nourin, F. T. J., Mahmood, S., Chyon, M. S. A., Siddika, A., Khan, M. S. A.',
    venue: '6th International Conference on Water & Flood Management, Dhaka',
    year: 2017,
    kind: 'conference',
  },
  {
    title: 'Gender analysis of irrigation projects: A comparative analysis on Mahaweli irrigation project and Carchi irrigation project',
    authors: 'Chyon, M. S. A., Rahman, A., Samarakoon, S. M. L. D.',
    venue: '6th International Conference on Water & Flood Management, Dhaka',
    year: 2017,
    kind: 'conference',
  },
  {
    title: 'Laboratory study on performance of horizontal slotted submerged breakwater',
    authors: 'Chyon, M. S. A., Rahman, A.',
    venue: '3rd International Conference on Civil Engineering for Sustainable Development (ICCESD), Khulna',
    year: 2016,
    kind: 'conference',
  },
];
