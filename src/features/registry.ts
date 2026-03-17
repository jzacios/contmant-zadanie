import type { ComponentType } from 'react';
import type { FeatureId, FeatureComponentProps } from '../types';
import { KittensFeature } from './KittensFeature/KittensFeature';
import { RandomNumberFeature } from './RandomNumberFeature/RandomNumberFeature';
import { CompanyFeature } from './CompanyFeature/CompanyFeature';

export interface FeatureRegistryEntry {
  label: string;
  component: ComponentType<FeatureComponentProps>;
}

export const featureRegistry = new Map<FeatureId, FeatureRegistryEntry>([
  ['kittens', { label: 'Kotki', component: KittensFeature }],
  ['random-number', { label: 'Losowa liczba', component: RandomNumberFeature }],
  ['company', { label: 'Moje firmy', component: CompanyFeature }],
]);
