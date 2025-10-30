import { describe, it, expect } from 'vitest';
import {
  RESEARCH_DATASET_SUMMARY,
  PHYSICOCHEMICAL_ATTRIBUTES,
  QUALITY_SCORE_CONTEXT,
} from '../../../src/data/researchContext';

describe('researchContext metadata', () => {
  it('exposes canonical sample sizes tied to the UCI wine quality datasets', () => {
    expect(RESEARCH_DATASET_SUMMARY.sampleSizes.red).toBe(1599);
    expect(RESEARCH_DATASET_SUMMARY.sampleSizes.white).toBe(4898);
    expect(RESEARCH_DATASET_SUMMARY.uciDatasetUrl).toContain(
      'archive.ics.uci.edu'
    );
  });

  it('provides the full set of 11 physicochemical attributes with descriptions', () => {
    expect(PHYSICOCHEMICAL_ATTRIBUTES).toHaveLength(11);

    const attributeIds = new Set(
      PHYSICOCHEMICAL_ATTRIBUTES.map((attr) => attr.id)
    );
    expect(attributeIds.size).toBe(11);

    PHYSICOCHEMICAL_ATTRIBUTES.forEach((attribute) => {
      expect(attribute.label).not.toHaveLength(0);
      expect(attribute.description).toMatch(/[a-z]/i);
    });
  });

  it('references the sensory quality scoring range and citation', () => {
    expect(QUALITY_SCORE_CONTEXT.description).toMatch(/0-10/);
    expect(QUALITY_SCORE_CONTEXT.citationLabel).toContain('Cortez');
    expect(QUALITY_SCORE_CONTEXT.citationUrl).toContain('uminho.pt');
  });
});
