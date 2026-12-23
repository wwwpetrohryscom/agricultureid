import type { CultivarContent } from '@/types/content';

export const btx642Sorghum: CultivarContent = {
  id: 'btx642-sorghum',
  slug: 'btx642-sorghum',
  contentType: 'cultivar',
  title: 'BTx642 (B35)',
  acceptedName: 'BTx642',
  alternativeNames: ['B35', 'B Tx 642'],
  category: 'Sorghum inbred line',
  parentCrop: { type: 'crop', slug: 'sorghum' },
  botanicalTaxon: 'Sorghum bicolor',
  cultivarType: 'Inbred line',
  breedingType: 'Pedigree selection',
  originCountry: 'United States',
  originRegion: 'Texas',
  breederOrInstitution: 'Texas Agricultural Experiment Station',
  registrationStatus: 'unknown',
  growthHabit: 'Short grain sorghum with an erect, semi-compact panicle',
  intendedUse: [
    'Maintainer line in grain sorghum breeding',
    'Research on post-flowering drought response',
  ],
  climateAdaptation:
    'The Texas report treats stress before and after flowering separately. Site and timing affect the response.',
  qualityTraits: ['Lemon-yellow pericarp', 'Nearly round grain'],
  summary:
    'BTx642, tested as B35, is a Texas grain sorghum maintainer line. It is a reference for the stay-green trait after flowering and the counterpart of ATx642.',
  introduction: [
    {
      type: 'paragraph',
      text: 'B35 and BTx642 appear in different parts of the Texas release report. Table 3 explicitly connects the two names. The B designation identifies the maintainer, while ATx642 is the corresponding male-sterile line. A hybrid that lists this family in its pedigree needs its own performance record.',
    },
  ],
  keyFacts: [
    { label: 'Parent crop', value: 'Grain sorghum' },
    { label: 'Earlier designation', value: 'B35' },
    { label: 'Paired line', value: 'ATx642' },
    { label: 'Location of original selection', value: 'Chillicothe, Texas' },
    {
      label: 'Documented use',
      value: 'Study of leaf retention after flowering',
    },
  ],
  sections: [
    {
      id: 'line-history',
      heading: 'Where did the B35 name come from?',
      body: [
        {
          type: 'paragraph',
          text: 'Rosenow and colleagues trace the line to material selected at Chillicothe through the cooperative Texas and USDA sorghum conversion program. Their pedigree includes IS 12555, a Durra accession from Ethiopia. The report describes further selection and evaluation at Lubbock in Texas and Mayagüez in Puerto Rico.',
        },
        {
          type: 'paragraph',
          text: 'In a trial spreadsheet, keep both the original identifier and the normalized line name. Counting B35 and BTx642 as independent entries would duplicate a parent. Collapsing ATx642 into the same row would lose the distinction between the two parental roles.',
        },
      ],
    },
    {
      id: 'stay-green',
      heading: 'When does the stay-green description apply?',
      body: [
        {
          type: 'paragraph',
          text: 'The release note describes a capacity to retain green leaf area under stress after flowering. It also reports susceptibility to drought before flowering and possible delays in flowering under hot, dry conditions. A general drought label loses the timing that makes the observation useful.',
        },
        {
          type: 'paragraph',
          text: 'A separate California field study compared BTx642 with RTx430 under control conditions and drought after flowering. The researchers observed a response in BTx642 that helps protect leaves from excess light. That experiment examined how leaves function during stress. It used a different comparison line from the Texas flowering trials.',
        },
        {
          type: 'paragraph',
          text: 'For field records, attach a growth stage to each stress observation and keep the flowering date beside the leaf rating. A later-flowering line may still have green leaves on a calendar date when an earlier line has progressed further through grain filling.',
        },
      ],
    },
    {
      id: 'trial-records',
      heading: 'When did BTx642 flower at the Texas sites?',
      body: [
        {
          type: 'paragraph',
          text: 'Table 3 reports 71 days to anthesis at Lubbock and 80 at Corpus Christi. Plant height was 96.5 cm at both sites. BTx623 flowered earlier in both comparisons, but the difference narrowed from seven days to two.',
        },
        {
          type: 'paragraph',
          text: 'Hold the site constant when comparing these lines. For a season plan, the interval from flowering to harvest still needs a local observation. The report supplies no calendar date that can be transferred to another field.',
        },
      ],
    },
  ],
  connections: [{ type: 'crop', slug: 'sorghum' }],
  glossaryTerms: ['cultivar', 'annual-crop', 'yield'],
  geographicScope:
    'Texas, United States, with documented evaluation in Puerto Rico.',
  climateContext:
    'The reported Texas field results describe named locations and parental lines.',
  limitations: [
    'The 2002 report documents research and release history. Current registration, legal protection and seed availability require separate verification.',
    'The parental line measurements apply to the reported trials. Commercial hybrids can perform differently.',
  ],
  sourceReferences: [
    {
      sourceId: 'texas-sorghum-parents',
      citedFor:
        'Pages 24–27, breeding history and line roles. Table 3 links BTx642 with B35 and reports flowering and height by location.',
    },
    {
      sourceId: 'sorghum-post-flowering-field',
      citedFor:
        'California field comparison with RTx430 and the photoprotective response of BTx642 during drought after flowering.',
    },
  ],
  reviewedAt: '2026-12-23',
  updatedAt: '2026-12-23',
  editorialStatus: 'published',
  seo: {
    title: 'BTx642 (B35) sorghum maintainer line',
    description:
      'Identify BTx642 as B35, distinguish it from ATx642 and read Texas flowering times alongside the limits of its post-flowering stay-green description.',
    keywords: ['B35 sorghum', 'BTx642', 'Texas sorghum', 'stay-green'],
  },
  structuredData: { article: true },
};
