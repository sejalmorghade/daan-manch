const EmptyState = ({ icon = 'bi-inbox', title = 'No records found', description = '', action = null }) => {
  return (
    <div className="dm-card p-4 p-md-5 text-center">
      <i className={`bi ${icon} display-5 text-muted mb-3 d-block`} />
      <h5 className="mb-2">{title}</h5>
      {description && <p className="text-muted mb-3">{description}</p>}
      {action}
    </div>
  );
};

export default EmptyState;
