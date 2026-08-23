import { Component, type ReactNode } from 'react';
import { ErrorBoundaryFallback } from '@/pages/ErrorPage';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
  error: Error | null;
}

/** Catches render-time errors in the route subtree and shows a recovery UI. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Unhandled UI error:', error, info);
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError) {
      return <ErrorBoundaryFallback error={this.state.error} onReset={this.reset} />;
    }
    return this.props.children;
  }
}
