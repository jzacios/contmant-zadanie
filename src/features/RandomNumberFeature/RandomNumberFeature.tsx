import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import type { FeatureComponentProps } from '../../types';

const REFRESH_INTERVAL_MS = 10_000;

const Container = styled.div`
  text-align: center;
  padding: 1rem 0;
`;

const Number = styled.p`
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0 0 1.25rem;
  font-variant-numeric: tabular-nums;
`;

const TimerTrack = styled.div`
  height: 4px;
  border-radius: 2px;
  background: var(--color-border);
  overflow: hidden;
  margin-bottom: 0.5rem;
`;

const TimerBar = styled.div<{ $pct: number }>`
  height: 100%;
  width: ${({ $pct }) => $pct}%;
  background: var(--color-primary);
  transition: width 1s linear;
`;

const Hint = styled.p`
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin: 0;
`;

export const RandomNumberFeature: React.FC<FeatureComponentProps> = () => {
  const [value, setValue] = useState(() => Math.floor(Math.random() * 1_000_000));
  const [secondsLeft, setSecondsLeft] = useState(REFRESH_INTERVAL_MS / 1000);

  useEffect(() => {
    const refreshId = setInterval(() => {
      setValue(Math.floor(Math.random() * 1_000_000));
      setSecondsLeft(REFRESH_INTERVAL_MS / 1000);
    }, REFRESH_INTERVAL_MS);

    const tickId = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);

    return () => {
      clearInterval(refreshId);
      clearInterval(tickId);
    };
  }, []);

  const pct = (secondsLeft / (REFRESH_INTERVAL_MS / 1000)) * 100;

  return (
    <Container>
      <Number>{value.toLocaleString()}</Number>
      <TimerTrack>
        <TimerBar $pct={pct} />
      </TimerTrack>
      <Hint>Następne losowanie za {secondsLeft}s</Hint>
    </Container>
  );
};
