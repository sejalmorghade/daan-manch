const { body } = require('express-validator');

const commonAuthFields = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.')
    .custom((val) => /\p{L}/u.test(val) && !/^\d+$/.test(val.replace(/\s+/g, '')))
    .withMessage('Full name must contain letters and cannot be numeric only.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .toLowerCase(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Mobile number is required.')
    .matches(/^\d{10}$/)
    .withMessage('Mobile number must be exactly 10 digits (digits only).')
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Mobile number must be a valid 10-digit Indian mobile number.'),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long.')
    .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .withMessage('Password must contain at least one letter and one number.')
];

const donorRegisterValidator = [...commonAuthFields];

const ngoRegisterValidator = [
  ...commonAuthFields,
  body('organizationName')
    .trim()
    .notEmpty()
    .withMessage('Organization name is required')
    .isLength({ max: 150 })
    .withMessage('Organization name cannot exceed 150 characters'),
  body('registrationType')
    .trim()
    .isIn(['Trust', 'Society', 'Section 8'])
    .withMessage('Registration type must be Trust, Society, or Section 8'),
  body('registrationNumber')
    .trim()
    .notEmpty()
    .withMessage('Registration number is required'),
  body('contactPerson')
    .trim()
    .notEmpty()
    .withMessage('Authorized representative name is required'),
  body('fullAddress').trim().notEmpty().withMessage('Organization address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('postalCode')
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Postal code must be a valid 6-digit PIN code')
];

const beneficiaryRegisterValidator = [
  ...commonAuthFields,
  body('purpose')
    .trim()
    .notEmpty()
    .withMessage('Purpose / reason for requesting donations is required')
    .isLength({ min: 10, max: 500 })
    .withMessage('Purpose must be between 10 and 500 characters'),
  body('fullAddress').trim().notEmpty().withMessage('Residential address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('postalCode')
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Postal code must be a valid 6-digit PIN code')
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .toLowerCase(),
  body('password').notEmpty().withMessage('Password is required.')
];

module.exports = {
  donorRegisterValidator,
  ngoRegisterValidator,
  beneficiaryRegisterValidator,
  loginValidator
};
