// Session 30 · Step 2 (slide 10): who is logged in? The whole app can ask.
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { users } from '../data/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // null means nobody is logged in. The hook keeps the user after a reload.
  const [user, setUser] = useLocalStorage('user', null);

  // Gives back true or false, so the login page knows what to do next
  function login(name, password) {
    const found = users.find((user) => user.name === name && user.password === password);
    if (!found) return false;
    setUser({ name: found.name, role: found.role }); // never save the password
    return true;
  }

  function logout() {
    setUser(null);
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
}

export function useAuth() {
  return useContext(AuthContext);
}
