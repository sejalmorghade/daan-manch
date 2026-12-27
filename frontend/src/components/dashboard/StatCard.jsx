const StatCard = ({ title, value, icon, subtitle = '' }) => {
  return (
    <div className="dm-stat-card">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="dm-stat-label mb-1">{title}</div>
          <div className="dm-stat-value">{value}</div>
          {subtitle && <div className="small text-muted mt-1">{subtitle}</div>}
        </div>
        {icon && (
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 42,
              height: 42,
              backgroundColor: 'var(--dm-light-sage)',
              color: 'var(--dm-primary-green)'
            }}
          >
            <i className={`bi ${icon} fs-5`} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
