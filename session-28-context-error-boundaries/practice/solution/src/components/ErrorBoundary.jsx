import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Movie preview failed:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="boundary-fallback" role="alert">
          <strong>The movie preview is unavailable.</strong>
          <p>Your movie list is still safe.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
