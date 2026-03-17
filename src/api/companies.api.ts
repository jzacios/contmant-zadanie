import rawData from '../data/companies.json';
import type { Company } from '../types';

interface RawCompany {
  id: string;
  name: string;
  features?: string[];
  users?: string[];
}

function normalize(raw: RawCompany): Company {
  return {
    id: raw.id,
    name: raw.name,
    features: raw.features ?? [],
    userIds: raw.users ?? [],
  };
}

export async function fetchCompanies(): Promise<Company[]> {
  return (rawData as RawCompany[]).map(normalize);
}
