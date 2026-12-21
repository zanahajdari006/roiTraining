// An Error Boundary must be a class component in this lesson.
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  // React calls this after a child throws while rendering.
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Log details for developers. Show a simple message to the user instead.
  componentDidCatch(error, info) {
    console.error('A child component failed:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="boundary-fallback" role="alert">
          <strong>This small panel could not be shown.</strong>
          <p>The rest of the shopping list is still available.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
