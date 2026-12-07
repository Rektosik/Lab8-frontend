import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../auth/useAuth.js';

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `btn btn-sm btn-ghost ${isActive ? 'btn-active' : ''}`
      }
    >
      {children}
    </NavLink>
  );
}

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-wrap gap-2 px-4">
          <div className="flex-1">
            <Link to="/" className="text-base font-semibold sm:text-lg">
              Traffic Lights
            </Link>
          </div>

          <nav
            className="flex flex-wrap items-center gap-1"
            aria-label="Основна навігація"
          >
            <NavItem to="/traffic-light">Світлофор</NavItem>
            <NavItem to="/stats">Статистика</NavItem>

            {isAuthenticated ? (
              <>
                <NavItem to="/control">Керування</NavItem>
                <NavItem to="/f1-traffic-light">Світлофор F1</NavItem>
                <span className="px-2 text-sm">{user.name}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={handleLogout}
                >
                  Вийти
                </button>
              </>
            ) : (
              <NavItem to="/login">Увійти</NavItem>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;