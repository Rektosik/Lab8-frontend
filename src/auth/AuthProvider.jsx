import { useState } from 'react';
import { AuthContext } from './AuthContext.js';

const MOCK_USERS = [
  {
    id: 'student',
    username: 'student',
    password: 'traffic',
    name: 'Student',
  },
];

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const isAuthenticated = user !== null;

  function login({ username, password }) {
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === username && candidate.password === password
    );

    if (!matchedUser) {
      return false;
    }

    setUser({ id: matchedUser.id, name: matchedUser.name });
    return true;
  }

  function logout() {
    setUser(null);
  }

  const value = { user, isAuthenticated, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}