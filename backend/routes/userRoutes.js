const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const {
  updateProfileValidator,
  changePasswordValidator,
  addressValidator,
  reminderSettingsValidator
} = require('../validators/userValidator');

router.use(protect);

router.get('/profile', userController.getProfile);
router.put('/profile', updateProfileValidator, validateRequest, userController.updateProfile);
router.put('/password', changePasswordValidator, validateRequest, userController.changePassword);

router.get('/addresses', allowRoles('donor'), userController.getAddresses);
router.post(
  '/addresses',
  allowRoles('donor'),
  addressValidator,
  validateRequest,
  userController.addAddress
);
router.put(
  '/addresses/:addressId',
  allowRoles('donor'),
  addressValidator,
  validateRequest,
  userController.updateAddress
);
router.delete('/addresses/:addressId', allowRoles('donor'), userController.deleteAddress);

router.put(
  '/reminders',
  allowRoles('donor'),
  reminderSettingsValidator,
  validateRequest,
  userController.updateReminders
);

router.get('/recipients', allowRoles('donor'), userController.getEligibleRecipients);

module.exports = router;
