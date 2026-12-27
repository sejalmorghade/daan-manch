export const PROGRESS_MILESTONES = [
  { key: 'donation_created', label: 'Donation Created' },
  { key: 'request_accepted', label: 'Request Accepted' },
  { key: 'pickup_scheduled', label: 'Pickup Scheduled' },
  { key: 'collected', label: 'Collected' },
  { key: 'distributed', label: 'Distributed' }
];

export const PICKUP_TIME_SLOTS = [
  '09:00 AM - 12:00 PM',
  '12:00 PM - 03:00 PM',
  '03:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM'
];

export const ITEM_UNITS = ['pieces', 'pairs', 'sets', 'boxes', 'bags', 'kg'];

export const ITEM_CONDITIONS = ['Like New', 'Good', 'Usable'];

export const NGO_DOCUMENT_LABELS = {
  registration_certificate: 'Organization Registration Certificate (Trust / Society / Section 8)',
  organization_pan: 'Organization PAN Card',
  address_proof: 'Organization Address Proof',
  representative_id: 'Authorized Representative Government ID',
  authorization_letter: 'Authorization Letter'
};

export const BENEFICIARY_DOCUMENT_LABELS = {
  identity_proof: 'Government Identity Proof',
  address_proof: 'Current Address Proof'
};

export const BENEFICIARY_ID_OPTIONS = ['Voter ID', 'Passport', 'Driving Licence', 'Masked Aadhaar'];
export const BENEFICIARY_ADDRESS_OPTIONS = [
  'Voter ID',
  'Passport',
  'Driving Licence',
  'Masked Aadhaar',
  'Recent Utility Bill'
];
