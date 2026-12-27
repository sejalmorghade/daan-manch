import api from './api';

export const categoryService = {
  getCategories: (params) => api.get('/categories', { params }),
  getWithSubcategories: (params) => api.get('/categories/with-subcategories', { params }),
  getSubcategories: (categoryId, params) =>
    api.get(`/categories/${categoryId}/subcategories`, { params }),
  createCategory: (payload) => api.post('/categories', payload),
  updateCategory: (categoryId, payload) => api.put(`/categories/${categoryId}`, payload),
  toggleCategoryStatus: (categoryId, isActive) =>
    api.patch(`/categories/${categoryId}/status`, { isActive }),
  createSubcategory: (payload) => api.post('/categories/subcategories', payload),
  updateSubcategory: (subcategoryId, payload) =>
    api.put(`/categories/subcategories/${subcategoryId}`, payload),
  toggleSubcategoryStatus: (subcategoryId, isActive) =>
    api.patch(`/categories/subcategories/${subcategoryId}/status`, { isActive })
};
