import { renderHook } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useUserFeatures } from './useUserFeatures';
import type { Company } from '../types';

const companies: Company[] = [
  { id: '1', name: 'Firma A', features: ['kittens'], userIds: ['1'] },
  { id: '2', name: 'Firma B', features: ['random-number'], userIds: ['1', '2'] },
  { id: '3', name: 'Firma C', features: ['company'], userIds: ['2'] },
  { id: '4', name: 'Firma D', features: [], userIds: ['3'] },
];

describe('useUserFeatures', () => {
  it('zwraca puste gdy userId jest null', () => {
    const { result } = renderHook(() => useUserFeatures(null, companies));
    expect(result.current).toEqual([]);
  });

  it('zwraca puste gdy companies są null', () => {
    const { result } = renderHook(() => useUserFeatures('1', null));
    expect(result.current).toEqual([]);
  });

  it('zwraca deduplikowane featury ze wszystkich firm usera', () => {
    const { result } = renderHook(() => useUserFeatures('1', companies));
    expect(result.current).toEqual(['kittens', 'random-number']);
  });

  it('zwraca tylko featury firm danego usera', () => {
    const { result } = renderHook(() => useUserFeatures('2', companies));
    expect(result.current).toEqual(['random-number', 'company']);
  });

  it('zwraca puste gdy user nie należy do żadnej firmy', () => {
    const { result } = renderHook(() => useUserFeatures('99', companies));
    expect(result.current).toEqual([]);
  });

  it('zwraca puste gdy firma usera nie ma featur', () => {
    const { result } = renderHook(() => useUserFeatures('3', companies));
    expect(result.current).toEqual([]);
  });
});
