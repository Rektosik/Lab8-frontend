import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../auth/useAuth.js';

function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname ?? '/control';

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const success = login({ username, password });

    if (!success) {
      setError('Неправильне ім’я користувача або пароль.');
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto w-full max-w-md bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">Вхід</h1>

        {location.state?.from && (
          <p role="status" className="text-sm text-base-content/70">
            Щоб відкрити сторінку керування, потрібно увійти.
          </p>
        )}

        <div className="flex flex-col gap-1">
          <label className="label" htmlFor="username">
            Ім’я користувача
          </label>
          <input
            id="username"
            name="username"
            className="input w-full"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="label" htmlFor="password">
            Пароль
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="input w-full"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error && (
          <div role="alert" className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        <button type="submit" className="btn btn-primary">
          Увійти
        </button>

        <p className="text-sm text-base-content/70">
          Навчальний користувач: student / traffic.
        </p>
      </div>
    </form>
  );
}

export default LoginPage;