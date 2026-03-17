import { useState, useEffect } from 'react';
import { fetchUsers } from '../api/users.api';
import type { User, AsyncState } from '../types';

export function useUsers(): AsyncState<User[]> {
  const [state, setState] = useState<AsyncState<User[]>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetchUsers()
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
