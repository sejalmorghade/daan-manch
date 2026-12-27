import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container py-5 text-center">
      <div className="dm-card p-5 mx-auto" style={{ maxWidth: '520px' }}>
        <h1 className="display-4 fw-bold text-dm-green">404</h1>
        <h4 className="mb-2">Page Not Found</h4>
        <p className="text-muted mb-4">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-dm-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
