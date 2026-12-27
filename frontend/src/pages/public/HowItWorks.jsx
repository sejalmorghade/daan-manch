import { Link } from 'react-router-dom';

const STEPS = [
  'Donor registers on Daan Manch and adds a pickup address in Nagpur.',
  'Donor lists clean, reusable clothes or household items with quantities and optional photos.',
  'Donor selects exactly one admin-verified NGO or Individual Beneficiary.',
  'Donor chooses a preferred pickup date and time slot, reviews details, and submits.',
  'The selected recipient receives a notification and accepts the donation request.',
  'Donor and recipient coordinate and confirm or reschedule the pickup schedule.',
  'The NGO representative or Individual Beneficiary collects the items from the pickup location.',
  'The recipient updates the status to Collected and later to Distributed; the donor can then submit feedback.'
];

const HowItWorks = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '900px' }}>
      <h1 className="fw-bold mb-3">How It Works</h1>
      <p className="text-muted mb-4">
        Follow these simple steps to donate or receive reusable items on Daan Manch.
      </p>

      <div className="dm-card p-4 mb-4">
        <ol className="mb-0 d-flex flex-column gap-3">
          {STEPS.map((step, i) => (
            <li key={i} className="ps-2">
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2" />
        <strong>Important:</strong> Daan Manch facilitates coordination between donors and
        recipients. It does not provide transportation or courier services.
      </div>

      <div className="mt-4">
        <Link to="/register" className="btn btn-dm-primary">
          Register to Get Started
        </Link>
      </div>
    </div>
  );
};

export default HowItWorks;
