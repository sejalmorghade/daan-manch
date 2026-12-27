const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { validateRequest } = require('../middleware/validationMiddleware');
const { createFeedbackValidator } = require('../validators/feedbackValidator');

router.use(protect);

router.post(
  '/',
  allowRoles('donor'),
  createFeedbackValidator,
  validateRequest,
  feedbackController.submitFeedback
);

router.get('/my-feedback', allowRoles('donor'), feedbackController.getMyFeedback);
router.get('/admin/all', allowRoles('admin'), feedbackController.getAllFeedbackAdmin);

module.exports = router;
