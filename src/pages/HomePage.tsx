import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { UserSelector } from '../components/UserSelector/UserSelector';
import { MutedText } from '../components/ui';

const HomePage: React.FC = () => {
  const { users: { data: users, loading: usersLoading, error }, companies: { data: companies, loading: companiesLoading } } = useAppData();
  const navigate = useNavigate();

  if (usersLoading || companiesLoading) return <MutedText>Ładowanie...</MutedText>;
  if (error || !users) return <MutedText>Nie udało się załadować użytkowników.</MutedText>;

  return (
    <UserSelector
      users={users}
      companies={companies ?? []}
      onSelect={(userId) => navigate(`/users/${userId}`)}
    />
  );
};

export default HomePage;
