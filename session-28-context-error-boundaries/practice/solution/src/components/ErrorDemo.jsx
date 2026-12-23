import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

function Preview({ shouldCrash }) {
  if (shouldCrash) {
    throw new Error('Movie preview could not render.');
  }
  return <p className="preview">Movie preview is ready.</p>;
}

function ErrorDemo() {
  const [shouldCrash, setShouldCrash] = useState(false);

  return (
    <section className="error-demo">
      <h2>Error Boundary practice</h2>
      <p>Trigger a render error. The movie list above should stay available.</p>
      <button onClick={() => setShouldCrash(true)}>Trigger render error</button>
      <button onClick={() => setShouldCrash(false)}>Reset</button>
      <ErrorBoundary key={shouldCrash ? 'broken' : 'working'}>
        <Preview shouldCrash={shouldCrash} />
      </ErrorBoundary>
    </section>
  );
}

export default ErrorDemo;
