const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimitMiddleware');
const { uploadVerificationDocs, validateUploadedMagicBytes } = require('../middleware/uploadMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const {
  donorRegisterValidator,
  ngoRegisterValidator,
  beneficiaryRegisterValidator,
  loginValidator
} = require('../validators/authValidator');

router.get('/csrf-token', authController.getCsrfToken);

router.post(
  '/register/donor',
  authLimiter,
  donorRegisterValidator,
  validateRequest,
  authController.registerDonor
);

router.post(
  '/register/ngo',
  authLimiter,
  uploadVerificationDocs.fields([
    { name: 'registration_certificate', maxCount: 1 },
    { name: 'organization_pan', maxCount: 1 },
    { name: 'address_proof', maxCount: 1 },
    { name: 'representative_id', maxCount: 1 },
    { name: 'authorization_letter', maxCount: 1 }
  ]),
  validateUploadedMagicBytes,
  ngoRegisterValidator,
  validateRequest,
  authController.registerNgo
);

router.post(
  '/register/beneficiary',
  authLimiter,
  uploadVerificationDocs.fields([
    { name: 'identity_proof', maxCount: 1 },
    { name: 'address_proof', maxCount: 1 }
  ]),
  validateUploadedMagicBytes,
  beneficiaryRegisterValidator,
  validateRequest,
  authController.registerBeneficiary
);

router.post('/login', authLimiter, loginValidator, validateRequest, authController.login);
router.post('/logout', protect, authController.logout);
router.get('/me', protect, authController.getMe);

module.exports = router;
