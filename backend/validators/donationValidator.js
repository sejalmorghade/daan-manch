const { body } = require('express-validator');

const pickupScheduleValidator = [
  body('date')
    .notEmpty()
    .withMessage('Pickup date is required')
    .isISO8601()
    .withMessage('Pickup date must be a valid date'),
  body('timeSlot')
    .trim()
    .notEmpty()
    .withMessage('Pickup time slot is required'),
  body('reason')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Reason cannot exceed 300 characters')
];

const statusNoteValidator = [
  body('note')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Note cannot exceed 300 characters')
];

module.exports = {
  pickupScheduleValidator,
  statusNoteValidator
};
