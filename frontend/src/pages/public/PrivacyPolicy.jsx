const PrivacyPolicy = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '850px' }}>
      <h1 className="fw-bold mb-3">Privacy Policy</h1>
      <div className="dm-card p-4">
        <h5>1. Information We Collect</h5>
        <p>
          We collect only the minimum information required to coordinate donations and verify
          recipients: name, email, mobile number, pickup/organization addresses, and required
          verification documents. Full Aadhaar numbers are never collected or stored.
        </p>
        <h5>2. Private Verification Documents</h5>
        <p>
          NGO and Individual Beneficiary verification documents are stored in private, non-public
          storage and are accessible only to the document owner and authorized Platform
          Administrators.
        </p>
        <h5>3. Donation Photos & Complaint Attachments</h5>
        <p>
          Optional item photos and complaint attachments are accessible only to authorized users
          associated with the record and Administrators.
        </p>
        <h5>4. Data Protection</h5>
        <p className="mb-0">
          Passwords are securely hashed, sessions use HTTP-only cookies, and personal contact
          details are never exposed publicly.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
