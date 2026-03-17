import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAppData } from '../context/AppDataContext';
import { useUserFeatures } from '../hooks/useUserFeatures';
import { FeatureSidebar } from '../components/FeatureSidebar/FeatureSidebar';
import { FeaturePanel } from '../components/FeaturePanel/FeaturePanel';
import { MutedText } from '../components/ui';
import type { FeatureId } from '../types';

const Layout = styled.div`
  display: flex;
  gap: 2rem;
  align-items: flex-start;
`;

const Content = styled.div`
  flex: 1;
  min-width: 0;
`;

const UserPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const { users: usersState, companies: companiesState } = useAppData();
  const { data: users, loading: usersLoading } = usersState;
  const { data: companies, loading: companiesLoading } = companiesState;
  const featureIds = useUserFeatures(userId ?? null, companies);
  const [selectedFeatureId, setSelectedFeatureId] = useState<FeatureId | null>(null);

  const activeFeatureId =
    selectedFeatureId !== null && featureIds.includes(selectedFeatureId)
      ? selectedFeatureId
      : (featureIds[0] ?? null);

  if (usersLoading || companiesLoading) return <MutedText>Ładowanie...</MutedText>;

  const userExists = users?.some((u) => u.id === userId);
  if (!userExists) return <Navigate to="/" replace />;

  if (featureIds.length === 0) {
    return <MutedText>Ten użytkownik nie ma włączonych żadnych funkcji.</MutedText>;
  }

  return (
    <Layout>
      <FeatureSidebar
        featureIds={featureIds}
        activeFeatureId={activeFeatureId!}
        onSelect={setSelectedFeatureId}
      />
      <Content>
        <FeaturePanel featureId={activeFeatureId!} userId={userId!} />
      </Content>
    </Layout>
  );
};

export default UserPage;
