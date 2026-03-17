import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  featureId: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(`[ErrorBoundary] Feature "${this.props.featureId}" crashed:`, error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <p role="alert" style={{ color: 'crimson', fontSize: '0.875rem' }}>
          Nie udało się załadować tej funkcji.
        </p>
      );
    }
    return this.props.children;
  }
}
