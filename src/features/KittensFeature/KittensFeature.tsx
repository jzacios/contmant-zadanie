import React, { useState } from 'react';
import styled from 'styled-components';
import type { FeatureComponentProps } from '../../types';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const Image = styled.img`
  border-radius: var(--radius-md);
  max-width: 100%;
  height: auto;
  display: block;
`;

const RerollButton = styled.button`
  padding: 0.5rem 1.25rem;
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-primary);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: var(--color-primary);
    color: #fff;
  }
`;

export const KittensFeature: React.FC<FeatureComponentProps> = () => {
  const [seed, setSeed] = useState(() => Date.now());

  return (
    <Container>
      <Image src={`https://placekittens.com/400/300?t=${seed}`} alt="Kotek" />
      <RerollButton onClick={() => setSeed(Date.now())}>Nowy kotek</RerollButton>
    </Container>
  );
};
