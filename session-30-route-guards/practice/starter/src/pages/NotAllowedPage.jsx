import { Link } from 'react-router';

function NotAllowedPage() {
  return (
    <section>
      <h2>Not allowed</h2>
      <p>Your account can’t open this page.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}

export default NotAllowedPage;
