const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/environment');
const categoryController = require('../controllers/categoryController');
const { protect, COOKIE_NAME } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');

// Optional auth attach for GET routes so Admin can pass ?includeInactive=true
const optionalAuth = async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return next();
  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.id).select('role accountStatus');
    if (user && user.accountStatus === 'active') {
      req.user = user;
    }
  } catch {
    // ignore invalid token for public category read
  }
  next();
};

router.get('/', optionalAuth, categoryController.getCategories);
router.get('/with-subcategories', optionalAuth, categoryController.getCategoriesWithSubcategories);
router.get('/:categoryId/subcategories', optionalAuth, categoryController.getSubcategoriesByCategory);

router.post('/', protect, allowRoles('admin'), categoryController.createCategory);
router.put('/:categoryId', protect, allowRoles('admin'), categoryController.updateCategory);
router.patch('/:categoryId/status', protect, allowRoles('admin'), categoryController.toggleCategoryStatus);

router.post('/subcategories', protect, allowRoles('admin'), categoryController.createSubcategory);
router.put(
  '/subcategories/:subcategoryId',
  protect,
  allowRoles('admin'),
  categoryController.updateSubcategory
);
router.patch(
  '/subcategories/:subcategoryId/status',
  protect,
  allowRoles('admin'),
  categoryController.toggleSubcategoryStatus
);

module.exports = router;
