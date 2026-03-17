import React from 'react';
import styled from 'styled-components';
import type { FeatureId } from '../../types';
import { featureRegistry } from '../../features/registry';
import { ErrorBoundary } from '../ErrorBoundary/ErrorBoundary';
import { Card } from '../ui';

interface Props {
  featureId: FeatureId;
  userId: string;
}

const FeatureCard = styled(Card).attrs({ as: 'section' })`
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: 1.5rem;
`;

const CardTitle = styled.h2`
  margin: 0 0 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
`;

export const FeaturePanel: React.FC<Props> = ({ featureId, userId }) => {
  const entry = featureRegistry.get(featureId);
  if (!entry) return null;

  const { label, component: FeatureComponent } = entry;

  return (
    <FeatureCard>
      <CardTitle>{label}</CardTitle>
      <ErrorBoundary featureId={featureId}>
        <FeatureComponent userId={userId} />
      </ErrorBoundary>
    </FeatureCard>
  );
};
