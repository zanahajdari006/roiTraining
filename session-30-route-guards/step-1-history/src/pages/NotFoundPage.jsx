// Session 30 · Step 1 (slide 9): one step back in the history
import { Link, useNavigate } from 'react-router';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>Page not found</h2>
      <p>There is nothing at this address.</p>
      {/* A number instead of an address: -1 is one step back, like the browser's Back button */}
      <button onClick={() => navigate(-1)}>Go back</button> <Link to="/">Back to Home</Link>
    </section>
  );
}

export default NotFoundPage;
