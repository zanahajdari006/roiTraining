// Session 30 · Practice solution: tasks 2 and 3, and the bonus
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // The guard sends the address in state. Without the guard, state is null.
  const from = location.state ? location.state.from : '/movies';

  function handleSubmit(event) {
    event.preventDefault();

    if (!login(name, password)) {
      setError('Wrong name or password.');
      return;
    }

    // replace: after the login, Back doesn't return to the login form
    navigate(from, { replace: true });
  }

  // Bonus: somebody who is already logged in doesn't need this page
  if (user) {
    return <Navigate to={from} replace />;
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
