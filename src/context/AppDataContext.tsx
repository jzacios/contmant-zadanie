import React, { createContext, useContext } from 'react';
import { useUsers } from '../hooks/useUsers';
import { useCompanies } from '../hooks/useCompanies';
import type { AsyncState, User, Company } from '../types';

export interface AppDataContextValue {
  users: AsyncState<User[]>;
  companies: AsyncState<Company[]>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const users = useUsers();
  const companies = useCompanies();

  return (
    <AppDataContext.Provider value={{ users, companies }}>
      {children}
    </AppDataContext.Provider>
  );
};

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
