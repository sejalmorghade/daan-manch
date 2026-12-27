const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

// GET /api/categories (Public / Authenticated - active categories; Admin can pass ?includeInactive=true)
const getCategories = asyncHandler(async (req, res) => {
  const includeInactive = req.query.includeInactive === 'true' && req.user?.role === 'admin';
  const filter = includeInactive ? {} : { isActive: true };

  const categories = await Category.find(filter).sort({ name: 1 });
  return sendResponse(res, 200, true, 'Categories retrieved.', { categories });
});

// GET /api/categories/:categoryId/subcategories
const getSubcategoriesByCategory = asyncHandler(async (req, res) => {
  const includeInactive = req.query.includeInactive === 'true' && req.user?.role === 'admin';
  const filter = { category: req.params.categoryId };
  if (!includeInactive) {
    filter.isActive = true;
  }

  const subcategories = await Subcategory.find(filter).sort({ name: 1 });
  return sendResponse(res, 200, true, 'Subcategories retrieved.', { subcategories });
});

// GET /api/categories/with-subcategories (convenience for donation form & admin)
const getCategoriesWithSubcategories = asyncHandler(async (req, res) => {
  const includeInactive = req.query.includeInactive === 'true' && req.user?.role === 'admin';
  const catFilter = includeInactive ? {} : { isActive: true };
  const subFilter = includeInactive ? {} : { isActive: true };

  const [categories, subcategories] = await Promise.all([
    Category.find(catFilter).sort({ name: 1 }).lean(),
    Subcategory.find(subFilter).sort({ name: 1 }).lean()
  ]);

  const result = categories.map((cat) => ({
    ...cat,
    subcategories: subcategories.filter(
      (sub) => sub.category.toString() === cat._id.toString()
    )
  }));

  return sendResponse(res, 200, true, 'Categories with subcategories retrieved.', {
    categories: result
  });
});

// POST /api/categories (Admin)
const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  if (!name || !name.trim()) {
    return sendResponse(res, 400, false, 'Category name is required.');
  }

  const category = await Category.create({
    name: name.trim(),
    description: description ? description.trim() : '',
    isActive: true
  });

  return sendResponse(res, 201, true, 'Category created successfully.', { category });
});

// PUT /api/categories/:categoryId (Admin)
const updateCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const category = await Category.findById(req.params.categoryId);

  if (!category) {
    return sendResponse(res, 404, false, 'Category not found.');
  }

  if (name !== undefined && name.trim()) category.name = name.trim();
  if (description !== undefined) category.description = description.trim();

  await category.save();
  return sendResponse(res, 200, true, 'Category updated successfully.', { category });
});

// PATCH /api/categories/:categoryId/status (Admin)
const toggleCategoryStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const category = await Category.findById(req.params.categoryId);

  if (!category) {
    return sendResponse(res, 404, false, 'Category not found.');
  }

  category.isActive = typeof isActive === 'boolean' ? isActive : !category.isActive;
  await category.save();

  return sendResponse(res, 200, true, 'Category status updated.', { category });
});

// POST /api/categories/subcategories (Admin)
const createSubcategory = asyncHandler(async (req, res) => {
  const { categoryId, name, description } = req.body;
  if (!categoryId || !name || !name.trim()) {
    return sendResponse(res, 400, false, 'Parent category and subcategory name are required.');
  }

  const parent = await Category.findById(categoryId);
  if (!parent) {
    return sendResponse(res, 404, false, 'Parent category not found.');
  }

  const subcategory = await Subcategory.create({
    category: categoryId,
    name: name.trim(),
    description: description ? description.trim() : '',
    isActive: true
  });

  return sendResponse(res, 201, true, 'Subcategory created successfully.', { subcategory });
});

// PUT /api/categories/subcategories/:subcategoryId (Admin)
const updateSubcategory = asyncHandler(async (req, res) => {
  const { name, description, categoryId } = req.body;
  const subcategory = await Subcategory.findById(req.params.subcategoryId);

  if (!subcategory) {
    return sendResponse(res, 404, false, 'Subcategory not found.');
  }

  if (categoryId) {
    const parent = await Category.findById(categoryId);
    if (!parent) {
      return sendResponse(res, 404, false, 'Parent category not found.');
    }
    subcategory.category = categoryId;
  }

  if (name !== undefined && name.trim()) subcategory.name = name.trim();
  if (description !== undefined) subcategory.description = description.trim();

  await subcategory.save();
  return sendResponse(res, 200, true, 'Subcategory updated successfully.', { subcategory });
});

// PATCH /api/categories/subcategories/:subcategoryId/status (Admin)
const toggleSubcategoryStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const subcategory = await Subcategory.findById(req.params.subcategoryId);

  if (!subcategory) {
    return sendResponse(res, 404, false, 'Subcategory not found.');
  }

  subcategory.isActive = typeof isActive === 'boolean' ? isActive : !subcategory.isActive;
  await subcategory.save();

  return sendResponse(res, 200, true, 'Subcategory status updated.', { subcategory });
});

module.exports = {
  getCategories,
  getSubcategoriesByCategory,
  getCategoriesWithSubcategories,
  createCategory,
  updateCategory,
  toggleCategoryStatus,
  createSubcategory,
  updateSubcategory,
  toggleSubcategoryStatus
};
