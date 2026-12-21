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
      <button onClick={() => setShouldCrash(true)}>Trigger render error</button>
      <button onClick={() => setShouldCrash(false)}>Reset</button>
      {/* TODO: wrap Preview with ErrorBoundary. Change the key when shouldCrash changes to reset it. */}
      <Preview shouldCrash={shouldCrash} />
    </section>
  );
}

export default ErrorDemo;
