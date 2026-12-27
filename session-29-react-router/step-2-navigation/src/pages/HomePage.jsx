// Session 29 · Step 2 (slide 10): Link changes the URL without reloading the page
import { Link } from 'react-router';

function HomePage() {
  return (
    <section>
      <h2>Welcome</h2>
      <p>Plan your shopping before you leave the house.</p>
      <Link to="/items">Open the list</Link>
    </section>
  );
}

export default HomePage;
