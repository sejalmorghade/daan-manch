import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-vh-100 d-flex flex-column bg-dm-cream">
      <header className="py-3 px-4 bg-white border-bottom">
        <div className="container d-flex justify-content-between align-items-center">
          <Link to="/" className="text-decoration-none d-flex align-items-center gap-2">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
              style={{ width: 32, height: 32, backgroundColor: 'var(--dm-primary-green)' }}
            >
              <i className="bi bi-heart-fill" style={{ fontSize: '0.85rem' }} />
            </span>
            <span className="fw-bold text-dm-dark fs-5">Daan Manch</span>
          </Link>
          <Link to="/" className="btn btn-sm btn-outline-secondary">
            <i className="bi bi-arrow-left me-1" /> Back to Home
          </Link>
        </div>
      </header>
      <main className="flex-grow-1 d-flex align-items-center py-4">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
