import { useEffect, useState, useCallback } from 'react';
import { categoryService } from '../../services/categoryService';
import Loader from '../../components/common/Loader';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [catNameError, setCatNameError] = useState('');
  const [subNameError, setSubNameError] = useState('');

  const [subParent, setSubParent] = useState('');
  const [subName, setSubName] = useState('');
  const [subDesc, setSubDesc] = useState('');
  const [editingSubId, setEditingSubId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await categoryService.getWithSubcategories({ includeInactive: true });
      const list = res.data?.data?.categories || [];
      setCategories(list);
      if (!subParent && list.length > 0) setSubParent(list[0]._id);
    } catch (err) {
      setError(err.message || 'Failed to load categories.');
    } finally {
      setLoading(false);
    }
  }, [subParent]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (!catName.trim()) {
      setCatNameError('Category name is required.');
      return;
    }
    setCatNameError('');
    try {
      if (editingCatId) {
        await categoryService.updateCategory(editingCatId, {
          name: catName,
          description: catDesc
        });
        setMsg('Category updated successfully.');
        setEditingCatId(null);
      } else {
        await categoryService.createCategory({ name: catName, description: catDesc });
        setMsg('Category added.');
      }
      setCatName('');
      setCatDesc('');
      load();
    } catch (err) {
      setError(err.message || 'Failed to save category.');
    }
  };

  const handleEditCategory = (cat) => {
    setEditingCatId(cat._id);
    setCatName(cat.name || '');
    setCatDesc(cat.description || '');
    setMsg('');
    setError('');
  };

  const handleSubcategorySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (!subParent || !subName.trim()) {
      setSubNameError(!subName.trim() ? 'Subcategory name is required.' : 'Parent category is required.');
      return;
    }
    setSubNameError('');
    try {
      if (editingSubId) {
        await categoryService.updateSubcategory(editingSubId, {
          categoryId: subParent,
          name: subName,
          description: subDesc
        });
        setMsg('Subcategory updated successfully.');
        setEditingSubId(null);
      } else {
        await categoryService.createSubcategory({
          categoryId: subParent,
          name: subName,
          description: subDesc
        });
        setMsg('Subcategory added.');
      }
      setSubName('');
      setSubDesc('');
      load();
    } catch (err) {
      setError(err.message || 'Failed to save subcategory.');
    }
  };

  const handleEditSubcategory = (cat, sub) => {
    setEditingSubId(sub._id);
    setSubParent(cat._id);
    setSubName(sub.name || '');
    setSubDesc(sub.description || '');
    setMsg('');
    setError('');
  };

  const toggleCategory = async (cat) => {
    try {
      await categoryService.toggleCategoryStatus(cat._id, !cat.isActive);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleSubcategory = async (sub) => {
    try {
      await categoryService.toggleSubcategoryStatus(sub._id, !sub.isActive);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-1">Category & Subcategory Management</h3>
      <p className="text-muted small mb-4">
        Only active categories and subcategories are available for new donations. Existing
        donations retain their historical category snapshots.
      </p>

      {msg && <div className="alert alert-success py-2 small">{msg}</div>}
      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5 className="mb-3">{editingCatId ? 'Edit Category' : 'Add Category'}</h5>
            <form onSubmit={handleCategorySubmit} noValidate>
              <div className="mb-2">
                <label className="form-label small">Category Name *</label>
                <input
                  type="text"
                  className={`form-control form-control-sm ${catNameError ? 'is-invalid' : ''}`}
                  value={catName}
                  onChange={(e) => {
                    setCatName(e.target.value);
                    if (catNameError) setCatNameError('');
                  }}
                  required
                />
                {catNameError && <div className="invalid-feedback">{catNameError}</div>}
              </div>
              <div className="mb-3">
                <label className="form-label small">Description</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-sm btn-dm-primary">
                  {editingCatId ? 'Update Category' : 'Add Category'}
                </button>
                {editingCatId && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setEditingCatId(null);
                      setCatName('');
                      setCatDesc('');
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-6">
          <div className="dm-card p-4 h-100">
            <h5 className="mb-3">{editingSubId ? 'Edit Subcategory' : 'Add Subcategory'}</h5>
            <form onSubmit={handleSubcategorySubmit} noValidate>
              <div className="mb-2">
                <label className="form-label small">Parent Category *</label>
                <select
                  className="form-select form-select-sm"
                  value={subParent}
                  onChange={(e) => setSubParent(e.target.value)}
                  required
                >
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-2">
                <label className="form-label small">Subcategory Name *</label>
                <input
                  type="text"
                  className={`form-control form-control-sm ${subNameError ? 'is-invalid' : ''}`}
                  value={subName}
                  onChange={(e) => {
                    setSubName(e.target.value);
                    if (subNameError) setSubNameError('');
                  }}
                  required
                />
                {subNameError && <div className="invalid-feedback">{subNameError}</div>}
              </div>
              <div className="mb-3">
                <label className="form-label small">Description</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={subDesc}
                  onChange={(e) => setSubDesc(e.target.value)}
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-sm btn-dm-primary">
                  {editingSubId ? 'Update Subcategory' : 'Add Subcategory'}
                </button>
                {editingSubId && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setEditingSubId(null);
                      setSubName('');
                      setSubDesc('');
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="d-flex flex-column gap-3">
        {categories.map((cat) => (
          <div className="dm-card p-3" key={cat._id}>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <div>
                <h6 className="mb-0 d-inline me-2">{cat.name}</h6>
                <span className={`badge ${cat.isActive ? 'bg-success' : 'bg-secondary'}`}>
                  {cat.isActive ? 'Active' : 'Inactive'}
                </span>
                {cat.description && (
                  <div className="small text-muted mt-1">{cat.description}</div>
                )}
              </div>
              <div className="d-flex gap-2">
                <button
                  onClick={() => handleEditCategory(cat)}
                  className="btn btn-sm btn-dm-outline"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleCategory(cat)}
                  className="btn btn-sm btn-outline-secondary"
                >
                  {cat.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
            {cat.subcategories?.length > 0 ? (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {cat.subcategories.map((sub) => (
                  <div
                    key={sub._id}
                    className="border rounded px-2 py-1 small d-flex align-items-center gap-2 bg-light"
                  >
                    <span className={!sub.isActive ? 'text-decoration-line-through text-muted' : ''}>
                      {sub.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleEditSubcategory(cat, sub)}
                      className="btn btn-link btn-sm p-0 text-decoration-none text-dm-green"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSubcategory(sub)}
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                    >
                      {sub.isActive ? 'Disable' : 'Enable'}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <small className="text-muted">No subcategories yet.</small>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryManagement;
