import { useMemo } from 'react';
import type { Company, FeatureId } from '../types';

export function useUserFeatures(
  userId: string | null,
  companies: Company[] | null,
): FeatureId[] {
  return useMemo(() => {
    if (!userId || !companies) return [];

    const featureSet = new Set<FeatureId>();

    for (const company of companies) {
      if (company.userIds.includes(userId)) {
        for (const feature of company.features) {
          featureSet.add(feature);
        }
      }
    }

    return Array.from(featureSet);
  }, [userId, companies]);
}
