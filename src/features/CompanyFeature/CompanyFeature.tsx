import React from 'react';
import styled from 'styled-components';
import type { FeatureComponentProps } from '../../types';
import { useAppData } from '../../context/AppDataContext';
import { Avatar, Card, MutedText } from '../../components/ui';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CompanyCard = styled(Card)`
  background: var(--color-bg);
`;

const CompanyName = styled.h3`
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text);
`;

const Members = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Member = styled.li`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
`;

export const CompanyFeature: React.FC<FeatureComponentProps> = ({ userId }) => {
  const { companies: { data: companies, loading: companiesLoading }, users: { data: users, loading: usersLoading } } = useAppData();

  if (companiesLoading || usersLoading) {
    return <MutedText>Ładowanie...</MutedText>;
  }

  if (!companies || !users) return null;

  const userCompanies = companies.filter((c) => c.userIds.includes(userId));

  if (userCompanies.length === 0) {
    return <MutedText>Nie znaleziono firm.</MutedText>;
  }

  return (
    <List>
      {userCompanies.map((company) => {
        const members = company.userIds
          .map((uid) => users.find((u) => u.id === uid))
          .filter((u): u is NonNullable<typeof u> => u !== undefined);

        return (
          <CompanyCard key={company.id}>
            <CompanyName>{company.name}</CompanyName>
            <Members>
              {members.map((member) => (
                <Member key={member.id}>
                  <Avatar src={member.avatar} alt="" $size={24} />
                  <span>{member.name}</span>
                </Member>
              ))}
            </Members>
          </CompanyCard>
        );
      })}
    </List>
  );
};
