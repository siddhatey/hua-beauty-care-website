export type SerumConcern = 'all' | 'pigmentation' | 'oil-pores' | 'radiance' | 'spot-care';

export interface SerumProduct {
  id: string;
  code: string;
  shortName: string;
  fullName: string;
  subtitle: string;
  activeConcentration: string;
  categoryLabel: string;
  concerns: SerumConcern[];
  priceInr: number;
  volume: string;
  weight: string;
  asin: string;
  mpn: string;
  amazonUrl: string;
  image: string;
  bandColor: string;
  skinTypes: string;
  textureFinish: string;
  freeFrom: string[];
  summary: string;
  description: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  usageSteps: string;
  indications: string;
}

export interface RoutineRecommendation {
  id: string;
  concernTitle: string;
  concernSummary: string;
  amSerumId: string;
  pmSerumId: string;
  amNote: string;
  pmNote: string;
}

export const SERUMS: SerumProduct[] = [
  {
    id: 'alpha-arbutin',
    code: '01',
    shortName: '2% Alpha Arbutin Serum',
    fullName:
      'HUA Beauty Care 2% Alpha Arbutin Serum for Face, Dark Spots & Pigmentation',
    subtitle: 'For Pigmentation & Dark Spots',
    activeConcentration: '2% Alpha Arbutin',
    categoryLabel: 'Melanin Inhibition',
    concerns: ['pigmentation', 'radiance', 'spot-care'],
    priceInr: 299,
    volume: '30 ml (1.01 fl. oz.)',
    weight: '35 g',
    asin: 'B0HJ2TPW4R',
    mpn: 'Hua-aas-2p-30ml',
    amazonUrl: 'https://amzn.in/d/03g8lCVt',
    image: '/assets/aistudio/alpha-arbutin_be7c9acb.jpg',
    bandColor: '#9B5DE5',
    skinTypes: 'Combination, Dry, Normal, Oily, Sensitive',
    textureFinish: 'Non-greasy, fast-absorbing fluid',
    freeFrom: ['Paraben Free', 'Sulphate Free', 'Cruelty Free', 'Unscented'],
    summary:
      'High-purity 2% Alpha Arbutin inhibits excess tyrosinase activity to curb melanin production at the source and visibly fade stubborn dark spots.',
    description:
      "Achieve a brighter, more even complexion with HUA Beauty Care's 2% Alpha Arbutin Serum. Specifically formulated to target pigmentation, melasma, and hyperpigmentation, this lightweight liquid absorbs cleanly without greasy residue. Dermatologist-tested for daily AM/PM application across all skin types, including sensitive skin.",
    highlights: [
      {
        title: 'Targeted Brightening',
        detail:
          'Contains 2% Alpha Arbutin to actively target pigmentation, dark spots, and uneven skin tone.',
      },
      {
        title: 'Sensitive-Skin Safe',
        detail:
          'Gentle, unscented liquid formulation works effectively across combination, dry, oily, and sensitive skin.',
      },
      {
        title: 'Hygienic Precision Dropper',
        detail:
          'Controlled glass pipette dispenses measured drops directly to areas of concern without mess.',
      },
    ],
    usageSteps:
      'Apply a few drops to cleansed skin before moisturising, both morning and night. Follow with broad-spectrum sunscreen during daytime.',
    indications: 'Pigmentation · Dark Spots · Uneven Skin Tone · Hyperpigmentation',
  },
  {
    id: 'vitamin-c',
    code: '02',
    shortName: '10% Vitamin C Serum',
    fullName:
      'HUA Beauty Care 10% Vitamin C Skin Brightening Face Serum',
    subtitle: 'For Oil Control & Refined Pores',
    activeConcentration: '10% Vitamin C',
    categoryLabel: 'Antioxidant Radiance',
    concerns: ['radiance', 'oil-pores', 'pigmentation'],
    priceInr: 299,
    volume: '30 ml (1.01 fl. oz.)',
    weight: '35 g',
    asin: 'B0HJ2QT9MS',
    mpn: 'Hua-vcs-10-30ml',
    amazonUrl: 'https://amzn.in/d/0fWmPFK2',
    image: '/assets/aistudio/vitamin-c_cb53186c.jpg',
    bandColor: '#EF961A',
    skinTypes: 'All Skin Types (Ideal for Oily & Combination)',
    textureFinish: 'Water-light, zero sticky residue',
    freeFrom: ['Paraben Free', 'Unscented'],
    summary:
      'Potent 10% Vitamin C concentration delivers antioxidant defense to brighten dull skin, fade surface spots, and refine enlarged pores.',
    description:
      "Elevate your daily regimen with HUA Beauty Care's 10% Vitamin C Serum. Engineered to revitalize dullness while controlling excess T-zone oil and minimizing enlarged pores, this fast-absorbing serum sinks deep into cleansed skin for an even-toned, luminous finish without heaviness.",
    highlights: [
      {
        title: '10% Vitamin C Concentration',
        detail:
          'Provides robust daily antioxidant support for visible brightening and healthier skin clarity.',
      },
      {
        title: 'Oil Control & Pore Refinement',
        detail:
          'Targets excess sebum production and refines the appearance of enlarged pores for smoother texture.',
      },
      {
        title: 'Travel-Ready 30 ml Glass',
        detail:
          'Compact 1.01 fl. oz. dropper bottle designed for consistent everyday use at home or on the move.',
      },
    ],
    usageSteps:
      'Apply 2–3 drops onto cleansed skin each morning before moisturiser and sunscreen for radiant, shine-free balance.',
    indications: 'Dullness · Pigmentation · Excess T-Zone Oil · Enlarged Pores',
  },
  {
    id: 'niacinamide',
    code: '03',
    shortName: '5% Niacinamide Serum',
    fullName:
      'HUA Beauty Care 5% Niacinamide Face Serum for Oil Control & Refined Pores',
    subtitle: 'For Oil Control & Refined Pores',
    activeConcentration: '5% Niacinamide (B3)',
    categoryLabel: 'Sebum & Barrier Balance',
    concerns: ['oil-pores', 'radiance'],
    priceInr: 299,
    volume: '30 ml (1.01 fl. oz.)',
    weight: '35 g',
    asin: 'B0HJ8QKPS2',
    mpn: 'Hua-niac-5-30ml',
    amazonUrl: 'https://amzn.in/d/0c3goymR',
    image: '/assets/aistudio/niacinamide_5947fcfc.jpg',
    bandColor: '#00A396',
    skinTypes: 'All Skin Types (Oily, Combination, Acne-Prone, Sensitive)',
    textureFinish: 'Imperceptible, water-light matte finish',
    freeFrom: ['Paraben Free', 'Unscented'],
    summary:
      'Optimal 5% Vitamin B3 regulates sebum overproduction, tightens the appearance of enlarged pores, and strengthens the skin moisture barrier.',
    description:
      'Formulated with an optimal 5% Niacinamide concentration, this calming daily serum balances sebum levels and smooths uneven skin texture without stripping hydration. An everyday staple for oily, combination, and blemish-prone complexions seeking refined, balanced clarity.',
    highlights: [
      {
        title: '5% Vitamin B3 Balance',
        detail:
          'Regulates excess sebum overproduction while reinforcing the natural epidermal barrier.',
      },
      {
        title: 'Visible Pore Refinement',
        detail:
          'Smooths surface irregularities and softens the appearance of congested, enlarged pores.',
      },
      {
        title: 'Featherlight Matte Absorption',
        detail:
          'Leaves zero tackiness, layering effortlessly beneath sunscreens and moisturisers AM and PM.',
      },
    ],
    usageSteps:
      'Dispense a few drops onto clean, slightly damp skin morning and night before locking in with your daily moisturiser.',
    indications: 'Excess Sebum · Enlarged Pores · Uneven Texture · Oily T-Zone',
  },
  {
    id: 'skin-brightening',
    code: '04',
    shortName: 'Skin Brightening Serum',
    fullName:
      'HUA Beauty Care Skin Brightening Face Serum for Pigmentation & Dark Spots',
    subtitle: 'For Pigmentation & Dark Spots',
    activeConcentration: 'Brightening Complex',
    categoryLabel: 'Daily Tone Luminosity',
    concerns: ['radiance', 'pigmentation'],
    priceInr: 299,
    volume: '30 ml (1.01 fl. oz.)',
    weight: '35 g',
    asin: 'B0HJ2TQS3G',
    mpn: 'Hua-sbs-30ml',
    amazonUrl: 'https://amzn.in/d/01oTk6C4',
    image: '/assets/aistudio/skin-brightening_3b436aaa.jpg',
    bandColor: '#2E9E5B',
    skinTypes: 'All Skin Types (Normal, Dry, Oily, Combination, Sensitive)',
    textureFinish: 'Sheer, breathable hydration',
    freeFrom: ['Paraben Free', 'Unscented'],
    summary:
      'Everyday facial brightening serum crafted to restore luminosity, soften sun-induced pigmentation, and promote an even-looking skin tone.',
    description:
      'Your dependable daily essential for tackling sun-induced pigmentation, post-blemish marks, and overall dullness. The HUA Beauty Care Skin Brightening Face Serum blends effortlessly into all skin types to restore natural clarity and luminous tone with consistent daily use.',
    highlights: [
      {
        title: 'Daily Luminosity Formula',
        detail:
          'Helps restore natural radiance and promote a more uniform complexion over consistent use.',
      },
      {
        title: 'Gentle on Every Skin Type',
        detail:
          'Balanced, paraben-free liquid texture integrates seamlessly into minimal or multi-step routines.',
      },
      {
        title: 'Controlled Dropper Dosage',
        detail:
          'Precision glass pipette delivers exact drops with zero product waste.',
      },
    ],
    usageSteps:
      'Apply a few drops to cleansed face and neck daily; allow the lightweight serum to absorb completely before moisturising.',
    indications: 'Sun-Induced Pigmentation · Post-Blemish Marks · Dull Complexion',
  },
  {
    id: 'spot-clear',
    code: '05',
    shortName: 'Spot Removal Serum — Spot Clear',
    fullName:
      'HUA Beauty Care Spot Removal Face Serum (Spot Clear) for Dark Spots & Uneven Skin Tone',
    subtitle: 'For Dark Spots & Uneven Skin Tone',
    activeConcentration: 'Targeted Spot Complex',
    categoryLabel: 'Localized Spot Care',
    concerns: ['spot-care', 'pigmentation'],
    priceInr: 299,
    volume: '30 ml (1.01 fl. oz.)',
    weight: '35 g',
    asin: 'B0HJ2JPKF6',
    mpn: 'Hua-spotclear-30ml',
    amazonUrl: 'https://amzn.in/d/0ftstJEu',
    image: '/assets/aistudio/spot-clear-removal_c04444a4.jpg',
    bandColor: '#C9EC29',
    skinTypes: 'All Skin Types (Dry, Oily, Combination, Sensitive)',
    textureFinish: 'Clean, instant surface wettability',
    freeFrom: ['Paraben Free', 'Unscented'],
    summary:
      'Precision spot-correcting serum designed to target stubborn post-acne marks, localized sun spots, and uneven discolouration.',
    description:
      'Specifically engineered for targeted blemish recovery and localized dark spots, the HUA Beauty Care Spot Clear Serum works directly on post-acne discolouration and sun patches without irritating surrounding skin. Use across the face or pinpoint problem zones with the glass dropper.',
    highlights: [
      {
        title: 'Targeted Spot Removal',
        detail:
          'Formulated to visibly lighten stubborn post-acne marks, sun spots, and localized discolouration.',
      },
      {
        title: 'Pinpoint or Full-Face Use',
        detail:
          'Precision dropper allows direct spot placement on lingering marks before layering moisturiser.',
      },
      {
        title: 'Clean, Non-Irritating Base',
        detail:
          'Unscented and paraben-free composition suited for daily morning and evening consistency.',
      },
    ],
    usageSteps:
      'Apply directly onto areas of concern or across cleansed skin once or twice daily, followed by moisturiser.',
    indications: 'Post-Acne Marks · Localized Brown Spots · Uneven Patches',
  },
];

export const CONCERN_FILTERS: { id: SerumConcern; label: string }[] = [
  { id: 'all', label: 'All Serums (5)' },
  { id: 'pigmentation', label: 'Pigmentation & Melasma' },
  { id: 'oil-pores', label: 'Oil & Pore Control' },
  { id: 'radiance', label: 'Brightening & Glow' },
  { id: 'spot-care', label: 'Post-Acne Spot Care' },
];

export const ROUTINE_RECOMMENDATIONS: RoutineRecommendation[] = [
  {
    id: 'pigment-fade',
    concernTitle: 'Dark Spots & Pigmentation',
    concernSummary:
      'Pair morning antioxidant protection with evening melanin inhibition to visibly fade stubborn patches.',
    amSerumId: 'vitamin-c',
    pmSerumId: 'alpha-arbutin',
    amNote: 'Defends against UV-induced free radicals and brightens dull tone before sunscreen.',
    pmNote: 'Curbs excess melanin synthesis overnight to fade hyperpigmentation and melasma.',
  },
  {
    id: 'oil-balance',
    concernTitle: 'Excess Oil & Enlarged Pores',
    concernSummary:
      'Regulate T-zone sebum around the clock without stripping moisture or leaving greasy shine.',
    amSerumId: 'niacinamide',
    pmSerumId: 'vitamin-c',
    amNote: 'Delivers a matte, pore-refined base that keeps afternoon oiliness in check.',
    pmNote: 'Refines pore walls overnight while revitalizing tired, congested skin.',
  },
  {
    id: 'post-blemish',
    concernTitle: 'Post-Acne Marks & Texture',
    concernSummary:
      'Calm pore congestion while targeting localized post-inflammatory spots for clearer skin.',
    amSerumId: 'niacinamide',
    pmSerumId: 'spot-clear',
    amNote: 'Balances sebum and supports the skin moisture barrier against new breakouts.',
    pmNote: 'Targets lingering post-acne discolouration directly via precision dropper application.',
  },
  {
    id: 'daily-glow',
    concernTitle: 'Dullness & Uneven Tone',
    concernSummary:
      'Restore luminous clarity gently across normal, dry, or sensitive skin types.',
    amSerumId: 'skin-brightening',
    pmSerumId: 'alpha-arbutin',
    amNote: 'Provides breathable, lightweight brightness under daily moisturiser and SPF.',
    pmNote: 'Deepens evening tone correction for smoother, more uniform morning radiance.',
  },
];
