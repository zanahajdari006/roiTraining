// Session 30 · Practice solution: task 1
import { useNavigate } from 'react-router';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>Page not found</h2>
      <p>There is nothing at this address.</p>
      {/* A number instead of an address: -1 is one step back, like the browser's Back button */}
      <button onClick={() => navigate(-1)}>Go back</button>
    </section>
  );
}

export default NotFoundPage;
