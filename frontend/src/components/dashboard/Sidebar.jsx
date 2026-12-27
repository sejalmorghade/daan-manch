import { NavLink, Link } from 'react-router-dom';

const Sidebar = ({ title, subtitle, navItems, isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="dm-sidebar-backdrop d-lg-none" onClick={onClose} />}
      <aside className={`dm-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="dm-sidebar-brand d-flex justify-content-between align-items-center">
          <Link to="/" className="text-white text-decoration-none">
            <div className="fw-bold fs-5">Daan Manch</div>
            <small className="text-white-50">{subtitle || title}</small>
          </Link>
          <button
            type="button"
            className="btn btn-sm text-white d-lg-none"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <nav className="dm-sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => `dm-sidebar-link ${isActive ? 'active' : ''}`}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
