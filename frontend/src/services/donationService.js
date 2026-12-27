import api from './api';

export const donationService = {
  createDonation: (formData) =>
    api.post('/donations', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  getMyDonations: (params) => api.get('/donations/my-donations', { params }),
  getRecipientRequests: (params) => api.get('/donations/recipient-requests', { params }),
  getDonationById: (donationId) => api.get(`/donations/${donationId}`),
  acceptRequest: (donationId) => api.patch(`/donations/${donationId}/accept`),
  updatePickupSchedule: (donationId, payload) =>
    api.patch(`/donations/${donationId}/pickup-schedule`, payload),
  markCollected: (donationId, note = '') =>
    api.patch(`/donations/${donationId}/collected`, { note }),
  markDistributed: (donationId, note = '') =>
    api.patch(`/donations/${donationId}/distributed`, { note }),
  getItemPhotoUrl: (donationId, itemId) =>
    `${api.defaults.baseURL}/donations/${donationId}/items/${itemId}/photo`
};
