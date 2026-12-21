// Exercise 3: finish this class so it catches errors thrown by child components while rendering.
import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  // TODO: add static getDerivedStateFromError and return { hasError: true }.
  // TODO: add componentDidCatch to log the error and component stack.

  render() {
    // TODO: when hasError is true, return a friendly fallback with role="alert".
    return this.props.children;
  }
}

export default ErrorBoundary;
