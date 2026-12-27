const { body } = require('express-validator');

const createComplaintValidator = [
  body('subject')
    .trim()
    .notEmpty()
    .withMessage('Subject is required')
    .isLength({ min: 5, max: 150 })
    .withMessage('Subject must be between 5 and 150 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('relatedDonation')
    .optional({ nullable: true, checkFalsy: true })
    .isMongoId()
    .withMessage('Invalid related donation ID')
];

const updateComplaintStatusValidator = [
  body('status')
    .isIn(['pending', 'in_progress', 'resolved'])
    .withMessage('Status must be pending, in_progress, or resolved'),
  body('adminNotes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Admin notes cannot exceed 1000 characters')
];

module.exports = {
  createComplaintValidator,
  updateComplaintStatusValidator
};
