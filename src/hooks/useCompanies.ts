import { useState, useEffect } from 'react';
import { fetchCompanies } from '../api/companies.api';
import type { Company, AsyncState } from '../types';

export function useCompanies(): AsyncState<Company[]> {
  const [state, setState] = useState<AsyncState<Company[]>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetchCompanies()
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error: Error) => {
        if (!cancelled) setState({ data: null, loading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
