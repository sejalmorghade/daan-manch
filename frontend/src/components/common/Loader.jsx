const Loader = ({ fullPage = false, message = 'Loading...' }) => {
  const content = (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div className="spinner-border text-dm-green mb-2" role="status">
        <span className="visually-hidden">{message}</span>
      </div>
      <span className="text-muted small">{message}</span>
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dm-cream">
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;
