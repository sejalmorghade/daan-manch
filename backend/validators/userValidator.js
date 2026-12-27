const { body } = require('express-validator');

const updateProfileValidator = [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.')
    .custom((val) => /\p{L}/u.test(val) && !/^\d+$/.test(val.replace(/\s+/g, '')))
    .withMessage('Full name must contain letters and cannot be numeric only.'),
  body('phone')
    .optional()
    .trim()
    .matches(/^\d{10}$/)
    .withMessage('Mobile number must be exactly 10 digits (digits only).')
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Mobile number must be a valid 10-digit Indian mobile number.')
];

const changePasswordValidator = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long')
    .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .withMessage('New password must contain at least one letter and one number')
];

const addressValidator = [
  body('label')
    .optional()
    .isIn(['Home', 'Office', 'Other'])
    .withMessage('Address label must be Home, Office, or Other'),
  body('fullAddress').trim().notEmpty().withMessage('Full address is required'),
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required')
    .custom((val) => val.toLowerCase() === 'nagpur')
    .withMessage('Currently only Nagpur city is active for Phase 1'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('postalCode')
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Postal code must be a valid 6-digit PIN code')
];

const reminderSettingsValidator = [
  body('enabled').isBoolean().withMessage('Enabled must be true or false'),
  body('intervalMonths')
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage('Interval months must be between 1 and 12')
];

module.exports = {
  updateProfileValidator,
  changePasswordValidator,
  addressValidator,
  reminderSettingsValidator
};
