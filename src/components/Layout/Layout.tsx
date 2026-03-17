import React from 'react';
import { Link, Outlet, useMatch, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-muted);
  padding: 0.25rem;
  border-radius: var(--radius-md);
  transition: color 0.15s, background 0.15s;

  &:hover {
    color: var(--color-primary);
    background: var(--color-selected-bg);
  }
`;

const Title = styled(Link)`
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Main = styled.main`
  flex: 1;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
`;

const Layout: React.FC = () => {
  const onUserPage = useMatch('/users/:userId');
  const navigate = useNavigate();

  return (
    <Page>
      <Header>
        {onUserPage && (
          <BackButton onClick={() => navigate('/')} aria-label="Wróć do listy użytkowników">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </BackButton>
        )}
        <Title to="/">Dostęp do Funkcji</Title>
      </Header>
      <Main>
        <Outlet />
      </Main>
    </Page>
  );
};

export default Layout;
