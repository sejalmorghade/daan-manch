import { useEffect, useState } from 'react';
import { feedbackService } from '../../services/feedbackService';
import StatCard from '../../components/dashboard/StatCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const FeedbackManagement = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [summary, setSummary] = useState({ averageRating: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await feedbackService.getAllFeedbackAdmin({ limit: 50 });
        setFeedbacks(res.data?.data?.feedbacks || []);
        setSummary(res.data?.data?.summary || { averageRating: 0, totalRatings: 0 });
      } catch (err) {
        setError(err.message || 'Failed to load feedback.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">Donor Feedback Management</h3>
      <p className="text-muted small mb-4">
        Monitor donor ratings and experience feedback. Original donor ratings cannot be modified.
      </p>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-md-4">
          <StatCard
            title="Average Rating"
            value={`${summary.averageRating} / 5`}
            icon="bi-star-fill"
          />
        </div>
        <div className="col-sm-6 col-md-4">
          <StatCard title="Total Feedbacks" value={summary.totalRatings} icon="bi-chat-heart" />
        </div>
      </div>

      {feedbacks.length === 0 ? (
        <EmptyState
          icon="bi-star"
          title="No feedback submitted yet"
          description="Donor ratings will appear here after donations are distributed."
        />
      ) : (
        <div className="dm-card p-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Donation Ref</th>
                  <th>Donor</th>
                  <th>Recipient</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((fb) => (
                  <tr key={fb._id}>
                    <td className="fw-semibold">{fb.donation?.donationRef}</td>
                    <td className="small">{fb.donor?.fullName}</td>
                    <td className="small">
                      {fb.donation?.recipient?.ngoProfile?.organizationName ||
                        fb.donation?.recipient?.fullName ||
                        '—'}
                    </td>
                    <td className="text-warning">
                      {'★'.repeat(fb.rating)}
                      {'☆'.repeat(5 - fb.rating)}
                    </td>
                    <td className="small text-muted">{fb.comment || '—'}</td>
                    <td className="small text-muted">{formatDate(fb.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackManagement;
