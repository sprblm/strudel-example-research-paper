import { WineDataSet } from '../types/wine';
import { WineDataPoint } from '../types/wine.types';

export const RESEARCH_DATASET_SUMMARY = {
  sampleSizes: {
    red: 1599,
    white: 4898,
  } satisfies Record<WineDataSet, number>,
  uciDatasetUrl: 'https://archive.ics.uci.edu/dataset/186/wine+quality',
  uciRepositoryUrl: 'https://github.com/uci-ml-repo/ucimlrepo',
};

export interface AttributeSummary {
  id: keyof Omit<WineDataPoint, 'quality'>;
  label: string;
  description: string;
}

export interface QualityNote {
  description: string;
  citationLabel: string;
  citationUrl: string;
}

export const PHYSICOCHEMICAL_ATTRIBUTES: AttributeSummary[] = [
  {
    id: 'fixedAcidity',
    label: 'Fixed acidity',
    description:
      'Tartaric acid (g/dm3) captured from the must prior to fermentation.',
  },
  {
    id: 'volatileAcidity',
    label: 'Volatile acidity',
    description:
      'Acetic acid (g/dm3); higher levels often correlate with sensory faults.',
  },
  {
    id: 'citricAcid',
    label: 'Citric acid',
    description:
      'Natural preservative (g/dm3) contributing to freshness and stability.',
  },
  {
    id: 'residualSugar',
    label: 'Residual sugar',
    description: 'Remaining sugars (g/dm3) that shape perceived sweetness.',
  },
  {
    id: 'chlorides',
    label: 'Chlorides',
    description:
      'Sodium chloride concentration (g/dm3), influenced by production water.',
  },
  {
    id: 'freeSulfurDioxide',
    label: 'Free sulfur dioxide',
    description:
      'SO2 (mg/dm3) actively available to suppress microbial growth.',
  },
  {
    id: 'totalSulfurDioxide',
    label: 'Total sulfur dioxide',
    description: 'Combined bound and free SO2 (mg/dm3) present in the wine.',
  },
  {
    id: 'density',
    label: 'Density',
    description:
      'Overall wine density (g/cm3), closely tied to sugar and alcohol levels.',
  },
  {
    id: 'pH',
    label: 'pH',
    description:
      'Acidity strength; lower values indicate sharper, more acidic wines.',
  },
  {
    id: 'sulphates',
    label: 'Sulphates',
    description:
      'Potassium sulphate (g/dm3) promoting antimicrobial and antioxidant effects.',
  },
  {
    id: 'alcohol',
    label: 'Alcohol',
    description:
      'Ethanol percentage by volume influencing body, aroma, and finish.',
  },
];

export const QUALITY_SCORE_CONTEXT: QualityNote = {
  description:
    'Quality scores range from 0-10 and were assigned by sensory panels evaluating each vintage.',
  citationLabel: 'Cortez et al. (2009)',
  citationUrl:
    'https://repositorium.uminho.pt/server/api/core/bitstreams/f3dd2aa2-9eda-4eba-b50e-6306a0bd0c66/content',
};
