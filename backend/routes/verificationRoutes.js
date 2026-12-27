const express = require('express');
const router = express.Router();
const verificationController = require('../controllers/verificationController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { uploadVerificationDocs, validateUploadedMagicBytes } = require('../middleware/uploadMiddleware');
const { submissionLimiter } = require('../middleware/rateLimitMiddleware');

router.use(protect);

router.get('/status', allowRoles('ngo', 'beneficiary'), verificationController.getOwnVerificationStatus);
router.post(
  '/documents',
  allowRoles('ngo', 'beneficiary'),
  submissionLimiter,
  uploadVerificationDocs.fields([
    { name: 'registration_certificate', maxCount: 1 },
    { name: 'organization_pan', maxCount: 1 },
    { name: 'address_proof', maxCount: 1 },
    { name: 'representative_id', maxCount: 1 },
    { name: 'authorization_letter', maxCount: 1 },
    { name: 'identity_proof', maxCount: 1 }
  ]),
  validateUploadedMagicBytes,
  verificationController.resubmitVerificationDocuments
);
router.get('/documents/:userId/:docId', verificationController.downloadVerificationDocument);

router.get('/ngos', allowRoles('admin'), verificationController.listNgoVerifications);
router.get('/beneficiaries', allowRoles('admin'), verificationController.listBeneficiaryVerifications);
router.get('/ngos/:userId', allowRoles('admin'), verificationController.getVerificationDetails);
router.get('/beneficiaries/:userId', allowRoles('admin'), verificationController.getVerificationDetails);

router.patch('/ngos/:userId/approve', allowRoles('admin'), verificationController.approveNgo);
router.patch('/ngos/:userId/reject', allowRoles('admin'), verificationController.rejectNgo);
router.patch('/ngos/:userId/suspend', allowRoles('admin'), verificationController.suspendNgo);

router.patch(
  '/beneficiaries/:userId/approve',
  allowRoles('admin'),
  verificationController.approveBeneficiary
);
router.patch(
  '/beneficiaries/:userId/reject',
  allowRoles('admin'),
  verificationController.rejectBeneficiary
);
router.patch(
  '/beneficiaries/:userId/suspend',
  allowRoles('admin'),
  verificationController.suspendBeneficiary
);

module.exports = router;
