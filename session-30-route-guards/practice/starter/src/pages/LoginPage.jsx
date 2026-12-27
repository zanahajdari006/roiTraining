// Task 2: make the form work. Task 3: go back to the page the visitor asked for.
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    // Task 2: login(name, password) gives back true or false.
    // TODO: if it gives back false, show 'Wrong name or password.' with setError and stop.
    // TODO: if it gives back true, go to /movies with navigate, and use replace.

    // Task 3: read the address from location.state (useLocation), and go there instead of /movies.
  }

  return (
    <section className="login">
      <h2>Log in</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button>Log in</button>
      </form>
    </section>
  );
}

export default LoginPage;
