import React from 'react';
import styled from 'styled-components';
import type { User, Company } from '../../types';
import { Avatar } from '../ui';

interface Props {
  users: User[];
  companies: Company[];
  onSelect: (userId: string) => void;
}

const Section = styled.section`
  margin-bottom: 2rem;
`;

const Heading = styled.h2`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin: 0 0 0.75rem;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 1rem 0.625rem 0.625rem;
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
  text-align: left;
  color: var(--color-text);

  &:hover {
    border-color: var(--color-primary);
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const Name = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
`;

const Companies = styled.span`
  font-size: 0.75rem;
  color: var(--color-text-muted);
`;

export const UserSelector: React.FC<Props> = ({ users, companies, onSelect }) => {
  return (
    <Section>
      <Heading>Wybierz użytkownika</Heading>
      <List>
        {users.map((user) => {
          const userCompanies = companies
            .filter((c) => c.userIds.includes(user.id))
            .map((c) => c.name)
            .join(', ');

          return (
            <Button key={user.id} onClick={() => onSelect(user.id)}>
              <Avatar src={user.avatar} alt="" $size={40} />
              <Info>
                <Name>{user.name}</Name>
                {userCompanies && <Companies>{userCompanies}</Companies>}
              </Info>
            </Button>
          );
        })}
      </List>
    </Section>
  );
};
