import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { UserSelector } from './UserSelector';
import type { User, Company } from '../../types';

const users: User[] = [
  { id: '1', name: 'Jan Kowalski', avatar: '', createdAt: '' },
  { id: '2', name: 'Anna Nowak', avatar: '', createdAt: '' },
];

const companies: Company[] = [
  { id: '1', name: 'Firma Alpha', features: [], userIds: ['1'] },
  { id: '2', name: 'Firma Beta', features: [], userIds: ['1', '2'] },
];

describe('UserSelector', () => {
  it('renderuje wszystkich userów', () => {
    render(<UserSelector users={users} companies={[]} onSelect={vi.fn()} />);
    expect(screen.getByText('Jan Kowalski')).toBeInTheDocument();
    expect(screen.getByText('Anna Nowak')).toBeInTheDocument();
  });

  it('wywołuje onSelect z poprawnym userId po kliknięciu', async () => {
    const onSelect = vi.fn();
    render(<UserSelector users={users} companies={[]} onSelect={onSelect} />);
    await userEvent.click(screen.getByText('Jan Kowalski'));
    expect(onSelect).toHaveBeenCalledWith('1');
  });

  it('wyświetla nazwy firm przypisanych do usera', () => {
    render(<UserSelector users={users} companies={companies} onSelect={vi.fn()} />);
    expect(screen.getByText('Firma Alpha, Firma Beta')).toBeInTheDocument();
  });

  it('nie wyświetla firm gdy user nie należy do żadnej', () => {
    const usersNoCompany: User[] = [{ id: '99', name: 'Bez Firmy', avatar: '', createdAt: '' }];
    render(<UserSelector users={usersNoCompany} companies={companies} onSelect={vi.fn()} />);
    expect(screen.queryByText(/Firma/)).not.toBeInTheDocument();
  });
});
