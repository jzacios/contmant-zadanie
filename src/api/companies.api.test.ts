import { describe, it, expect, vi } from 'vitest';

vi.mock('../data/companies.json', () => ({
  default: [
    { id: '1', name: 'Pełna firma', features: ['kittens'], users: ['1', '2'] },
    { id: '2', name: 'Bez pól opcjonalnych' },
    { id: '3', name: 'Puste pola', features: [], users: [] },
  ],
}));

const { fetchCompanies } = await import('./companies.api');

describe('fetchCompanies / normalize', () => {
  it('mapuje users → userIds', async () => {
    const companies = await fetchCompanies();
    expect(companies[0].userIds).toEqual(['1', '2']);
  });

  it('mapuje features poprawnie', async () => {
    const companies = await fetchCompanies();
    expect(companies[0].features).toEqual(['kittens']);
  });

  it('wypełnia brakujące features pustą tablicą', async () => {
    const companies = await fetchCompanies();
    expect(companies[1].features).toEqual([]);
  });

  it('wypełnia brakujące userIds pustą tablicą', async () => {
    const companies = await fetchCompanies();
    expect(companies[1].userIds).toEqual([]);
  });

  it('zachowuje id i name', async () => {
    const companies = await fetchCompanies();
    expect(companies[0].id).toBe('1');
    expect(companies[0].name).toBe('Pełna firma');
  });
});
