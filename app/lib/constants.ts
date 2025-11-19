// Life areas for Neuro-Vision 2026
export const LIFE_AREAS = [
  { id: 'health', label: 'Health' },
  { id: 'relationships', label: 'Relationships' },
  { id: 'career', label: 'Career' },
  { id: 'finances', label: 'Finances' },
  { id: 'spiritual', label: 'Spiritual' },
  { id: 'travel', label: 'Travel' },
  { id: 'lifestyle', label: 'Lifestyle' },
] as const;

export type LifeAreaId = typeof LIFE_AREAS[number]['id'];

export interface VisionImage {
  id: LifeAreaId;
  file: File;
  preview: string;
}

export const MIN_IMAGES = 5;
export const MAX_IMAGES = 7;
