import type { FeatureLesson } from '../types';
import { FEATURES_PART_1 } from './featuresPart1';
import { FEATURES_PART_2 } from './featuresPart2';

export const FEATURES: FeatureLesson[] = [...FEATURES_PART_1, ...FEATURES_PART_2];

export const getFeatureById = (id: string): FeatureLesson | undefined =>
  FEATURES.find((f) => f.id === id);

export const getFeaturesByModule = (moduleId: string): FeatureLesson[] =>
  FEATURES.filter((f) => f.moduleId === moduleId);

export const getAdjacentFeatures = (
  id: string
): { prev: FeatureLesson | null; next: FeatureLesson | null } => {
  const index = FEATURES.findIndex((f) => f.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? FEATURES[index - 1] : null,
    next: index < FEATURES.length - 1 ? FEATURES[index + 1] : null,
  };
};
