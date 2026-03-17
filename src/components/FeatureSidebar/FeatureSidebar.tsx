import React from 'react';
import styled from 'styled-components';
import type { FeatureId } from '../../types';
import { featureRegistry } from '../../features/registry';

interface Props {
  featureIds: FeatureId[];
  activeFeatureId: FeatureId;
  onSelect: (featureId: FeatureId) => void;
}

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 200px;
  flex-shrink: 0;
`;

const NavButton = styled.button<{ $active: boolean }>`
  text-align: left;
  padding: 0.625rem 0.875rem;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: ${({ $active }) => ($active ? '600' : '400')};
  background: ${({ $active }) => ($active ? 'var(--color-selected-bg)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--color-primary)' : 'var(--color-text)')};
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: var(--color-selected-bg);
    color: var(--color-primary);
  }
`;

export const FeatureSidebar: React.FC<Props> = ({ featureIds, activeFeatureId, onSelect }) => (
  <Nav aria-label="Funkcje">
    {featureIds.map((id) => {
      const entry = featureRegistry.get(id);
      if (!entry) return null;

      return (
        <NavButton
          key={id}
          $active={id === activeFeatureId}
          onClick={() => onSelect(id)}
          aria-current={id === activeFeatureId ? 'page' : undefined}
        >
          {entry.label}
        </NavButton>
      );
    })}
  </Nav>
);
