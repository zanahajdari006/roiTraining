import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

function DemoPanel({ shouldCrash }) {
  // This throw happens during render, inside the ErrorBoundary.
  if (shouldCrash) {
    throw new Error('The demo panel failed while rendering.');
  }

  return <p className="demo-panel">The demo panel is working.</p>;
}

function ErrorDemo() {
  const [shouldCrash, setShouldCrash] = useState(false);

  return (
    <section className="error-demo">
      <h2>Error Boundary demo</h2>
      <p>Trigger an error while a child component renders.</p>
      <div className="demo-buttons">
        <button onClick={() => setShouldCrash(true)}>Break the panel</button>
        <button onClick={() => setShouldCrash(false)}>Reset the demo</button>
      </div>
      {/* A new key remounts the boundary so the demo can recover after reset. */}
      <ErrorBoundary key={shouldCrash ? 'broken' : 'working'}>
        <DemoPanel shouldCrash={shouldCrash} />
      </ErrorBoundary>
    </section>
  );
}

export default ErrorDemo;

// Try it: break the panel. Its fallback appears, but the shopping list still works.
// Reset it. Then explain: the click handler changed state; the render error came from DemoPanel.
