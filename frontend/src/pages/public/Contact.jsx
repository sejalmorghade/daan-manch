const Contact = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '850px' }}>
      <h1 className="fw-bold mb-3">Contact Us</h1>
      <p className="text-muted mb-4">
        Have a general enquiry about Daan Manch? Reach out using the details below.
      </p>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>
              <i className="bi bi-envelope text-dm-green me-2" /> General Enquiries
            </h5>
            <p className="text-muted small mb-2">
              For platform information, NGO onboarding questions, or general support:
            </p>
            <p className="fw-semibold mb-1">
              <a
                href="mailto:supportdaanmanch@gmail.com"
                className="text-decoration-underline"
                aria-label="Email Daan Manch Support at supportdaanmanch@gmail.com"
              >
                supportdaanmanch@gmail.com
              </a>
            </p>
            <p className="text-muted small mb-0">Operating City: Nagpur, Maharashtra, India</p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>
              <i className="bi bi-exclamation-circle text-dm-green me-2" /> Donation Complaints
            </h5>
            <p className="text-muted small mb-0">
              Registered donors, NGOs, and Individual Beneficiaries must use the{' '}
              <strong>Complaints</strong> section inside their authenticated dashboard to report
              and track donation-related issues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
