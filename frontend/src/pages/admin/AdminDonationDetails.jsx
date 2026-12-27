import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { donationService } from '../../services/donationService';
import DonationStatusTimeline from '../../components/donation/DonationStatusTimeline';
import StatusBadge from '../../components/common/StatusBadge';
import Loader from '../../components/common/Loader';
import { formatDate } from '../../utils/formatDate';

const AdminDonationDetails = () => {
  const { donationId } = useParams();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await donationService.getDonationById(donationId);
        setDonation(res.data?.data?.donation);
      } catch (err) {
        setError(err.message || 'Failed to load donation details.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [donationId]);

  if (loading) return <Loader />;
  if (!donation) return <div className="alert alert-danger">{error || 'Donation not found.'}</div>;

  return (
    <div>
      <Link to="/admin/donations" className="small text-muted">
        ← Back to Donation Monitoring
      </Link>
      <div className="d-flex justify-content-between align-items-center mt-1 mb-3">
        <h3 className="fw-bold mb-0">Donation {donation.donationRef}</h3>
        <div className="d-flex gap-2">
          <StatusBadge status={donation.requestStatus} />
          <StatusBadge status={donation.currentProgress} />
        </div>
      </div>

      <div className="dm-card p-4 mb-4">
        <h5>Progress Timeline</h5>
        <DonationStatusTimeline
          currentProgress={donation.currentProgress}
          statusHistory={donation.statusHistory}
        />
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Donor</h5>
            <p className="mb-1 fw-semibold">{donation.donor?.fullName}</p>
            <p className="small text-muted mb-2">
              {donation.donor?.email} | {donation.donor?.phone}
            </p>
            <p className="small mb-0">
              <strong>Pickup Address:</strong> {donation.pickupAddress?.fullAddress},{' '}
              {donation.pickupAddress?.city} - {donation.pickupAddress?.postalCode}
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5>Assigned Recipient</h5>
            <p className="mb-1 fw-semibold">
              {donation.recipient?.ngoProfile?.organizationName || donation.recipient?.fullName}
            </p>
            <p className="small text-muted mb-2">
              Role: {donation.recipientRole} | {donation.recipient?.email}
            </p>
            <p className="small mb-0">
              <strong>Preferred Pickup:</strong> {formatDate(donation.preferredPickup?.date)} (
              {donation.preferredPickup?.timeSlot})
            </p>
          </div>
        </div>
      </div>

      <div className="dm-card p-4">
        <h5>Items ({donation.items?.length || 0})</h5>
        <ul className="mb-0">
          {donation.items?.map((i) => (
            <li key={i._id} className="small mb-1">
              <strong>{i.itemName}</strong> ({i.categoryName} / {i.subcategoryName}) — {i.quantity}{' '}
              {i.unit}, Condition: {i.condition}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDonationDetails;
