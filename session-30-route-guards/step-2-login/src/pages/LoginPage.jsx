// Session 30 · Step 2 (slide 10): check the user, then navigate
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!login(name, password)) {
      setError('Wrong name or password.');
      return;
    }

    // replace: after the login, Back doesn't return to the login form
    navigate('/items', { replace: true });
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
        {error && <p className="error">{error}</p>}
        <button>Log in</button>
      </form>
    </section>
  );
}

export default LoginPage;
