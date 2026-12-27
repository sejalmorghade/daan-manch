const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

router.use(protect, allowRoles('admin'));

router.get('/dashboard', adminController.getDashboardStats);
router.get('/users', adminController.listUsers);
router.get('/users/:userId', adminController.getUserDetails);
router.patch('/users/:userId/status', adminController.updateUserAccountStatus);
router.get('/donations', adminController.monitorDonations);
router.get('/reports', adminController.getPlatformReports);
router.get('/profile', adminController.getAdminProfile);
router.put('/profile', adminController.updateAdminProfile);

module.exports = router;
