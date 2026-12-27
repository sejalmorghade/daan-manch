import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { categoryService } from '../../services/categoryService';
import { userService } from '../../services/userService';
import { donationService } from '../../services/donationService';
import Loader from '../../components/common/Loader';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { ITEM_UNITS, ITEM_CONDITIONS, PICKUP_TIME_SLOTS } from '../../utils/constants';
import { focusFirstInvalidField } from '../../utils/validation';

const emptyItem = () => ({
  category: '',
  subcategory: '',
  itemName: '',
  quantity: 1,
  unit: 'pieces',
  condition: 'Good',
  description: '',
  photo: null
});

const CreateDonation = () => {
  const [searchParams] = useSearchParams();
  const preselectedRecipient = searchParams.get('recipientId') || '';

  const [categories, setCategories] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [items, setItems] = useState([emptyItem()]);
  const [recipientId, setRecipientId] = useState(preselectedRecipient);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTimeSlot, setPickupTimeSlot] = useState(PICKUP_TIME_SLOTS[0]);
  const [fieldErrors, setFieldErrors] = useState({});

  const formRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, recRes, addrRes] = await Promise.all([
          categoryService.getWithSubcategories(),
          userService.getEligibleRecipients(),
          userService.getAddresses()
        ]);
        setCategories(catRes.data?.data?.categories || []);
        setRecipients(recRes.data?.data?.recipients || []);
        const savedAddrs = addrRes.data?.data?.addresses || [];
        setAddresses(savedAddrs);
        const def = savedAddrs.find((a) => a.isDefault) || savedAddrs[0];
        if (def) setSelectedAddressId(def._id);
      } catch (err) {
        setError(err.message || 'Failed to load donation form data.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const updateItem = (idx, field, value) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        if (field === 'category') {
          return { ...item, category: value, subcategory: '' };
        }
        return { ...item, [field]: value };
      })
    );
    const errKey = `item_${idx}_${field}`;
    if (fieldErrors[errKey]) {
      setFieldErrors((prev) => ({ ...prev, [errKey]: '' }));
    }
  };

  const addItemRow = () => setItems((prev) => [...prev, emptyItem()]);
  const removeItemRow = (idx) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleReviewClick = (e) => {
    e.preventDefault();
    setError('');

    const errs = {};
    items.forEach((it, i) => {
      if (!it.category) errs[`item_${i}_category`] = 'Category is required.';
      if (!it.subcategory) errs[`item_${i}_subcategory`] = 'Subcategory is required.';
      if (!it.itemName.trim()) errs[`item_${i}_itemName`] = 'Item name is required.';
      if (!it.quantity || Number(it.quantity) <= 0) {
        errs[`item_${i}_quantity`] = 'Quantity must be at least 1.';
      }
    });

    if (!recipientId) {
      errs.recipientId = 'Please select one verified recipient.';
    }
    if (!selectedAddressId) {
      errs.selectedAddressId = 'Please select a pickup address.';
    }
    if (!pickupDate) {
      errs.pickupDate = 'Preferred pickup date is required.';
    }
    if (!pickupTimeSlot) {
      errs.pickupTimeSlot = 'Preferred time slot is required.';
    }

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please complete all required donation fields highlighted below.');
      focusFirstInvalidField(formRef.current);
      return;
    }

    setShowConfirm(true);
  };

  const handleConfirmSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const addrObj = addresses.find((a) => a._id === selectedAddressId);
      const fd = new FormData();
      fd.append('recipientId', recipientId);
      fd.append(
        'pickupAddress',
        JSON.stringify({
          fullAddress: addrObj.fullAddress,
          landmark: addrObj.landmark || '',
          city: addrObj.city,
          state: addrObj.state,
          postalCode: addrObj.postalCode
        })
      );
      fd.append(
        'preferredPickup',
        JSON.stringify({
          date: pickupDate,
          timeSlot: pickupTimeSlot
        })
      );

      const cleanItems = items.map(({ photo, ...rest }) => ({
        ...rest,
        quantity: Number(rest.quantity)
      }));
      fd.append('items', JSON.stringify(cleanItems));

      items.forEach((it, idx) => {
        if (it.photo) {
          fd.append(`photo_${idx}`, it.photo);
        }
      });

      const res = await donationService.createDonation(fd);
      const createdId = res.data?.data?.donation?._id;
      setShowConfirm(false);
      navigate(createdId ? `/donor/donations/${createdId}` : '/donor/donations', {
        replace: true
      });
    } catch (err) {
      setError(err.message || 'Failed to submit donation.');
      setShowConfirm(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div>
      <h3 className="fw-bold mb-1">Create New Donation</h3>
      <p className="text-muted small mb-4">
        List clean, reusable clothes or household items and select one verified recipient in Nagpur.
      </p>

      {error && <div className="alert alert-danger py-2 small">{error}</div>}

      {addresses.length === 0 && (
        <div className="alert alert-warning">
          You need at least one saved Nagpur pickup address before creating a donation.{' '}
          <Link to="/donor/addresses" className="fw-semibold">
            Add Pickup Address
          </Link>
        </div>
      )}

      <form ref={formRef} onSubmit={handleReviewClick} noValidate>
        {/* Section 1: Items */}
        <div className="dm-card p-4 mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">1. Donation Items</h5>
            <button type="button" onClick={addItemRow} className="btn btn-sm btn-dm-outline">
              <i className="bi bi-plus-lg me-1" /> Add Another Item
            </button>
          </div>

          {items.map((item, idx) => {
            const selectedCat = categories.find((c) => c._id === item.category);
            const subcategories = selectedCat?.subcategories || [];

            return (
              <div className="border rounded p-3 mb-3 bg-light" key={idx}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <strong className="small text-dm-dark">Item #{idx + 1}</strong>
                  {items.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeItemRow(idx)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label small">Category *</label>
                    <select
                      className={`form-select form-select-sm ${fieldErrors[`item_${idx}_category`] ? 'is-invalid' : ''}`}
                      value={item.category}
                      onChange={(e) => updateItem(idx, 'category', e.target.value)}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    {fieldErrors[`item_${idx}_category`] && (
                      <div className="invalid-feedback">{fieldErrors[`item_${idx}_category`]}</div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small">Subcategory *</label>
                    <select
                      className={`form-select form-select-sm ${fieldErrors[`item_${idx}_subcategory`] ? 'is-invalid' : ''}`}
                      value={item.subcategory}
                      onChange={(e) => updateItem(idx, 'subcategory', e.target.value)}
                      disabled={!item.category}
                      required
                    >
                      <option value="">Select Subcategory</option>
                      {subcategories.map((sub) => (
                        <option key={sub._id} value={sub._id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                    {fieldErrors[`item_${idx}_subcategory`] && (
                      <div className="invalid-feedback">{fieldErrors[`item_${idx}_subcategory`]}</div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small">Item Name *</label>
                    <input
                      type="text"
                      className={`form-control form-control-sm ${fieldErrors[`item_${idx}_itemName`] ? 'is-invalid' : ''}`}
                      placeholder="e.g. Winter Jackets"
                      value={item.itemName}
                      onChange={(e) => updateItem(idx, 'itemName', e.target.value)}
                      required
                    />
                    {fieldErrors[`item_${idx}_itemName`] && (
                      <div className="invalid-feedback">{fieldErrors[`item_${idx}_itemName`]}</div>
                    )}
                  </div>

                  <div className="col-md-3">
                    <label className="form-label small">Quantity *</label>
                    <input
                      type="number"
                      min="1"
                      className={`form-control form-control-sm ${fieldErrors[`item_${idx}_quantity`] ? 'is-invalid' : ''}`}
                      value={item.quantity}
                      onChange={(e) => updateItem(idx, 'quantity', e.target.value)}
                      required
                    />
                    {fieldErrors[`item_${idx}_quantity`] && (
                      <div className="invalid-feedback">{fieldErrors[`item_${idx}_quantity`]}</div>
                    )}
                  </div>

                  <div className="col-md-3">
                    <label className="form-label small">Unit *</label>
                    <select
                      className="form-select form-select-sm"
                      value={item.unit}
                      onChange={(e) => updateItem(idx, 'unit', e.target.value)}
                    >
                      {ITEM_UNITS.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label small">Condition *</label>
                    <select
                      className="form-select form-select-sm"
                      value={item.condition}
                      onChange={(e) => updateItem(idx, 'condition', e.target.value)}
                    >
                      {ITEM_CONDITIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label small">Optional Photo</label>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      className="form-control form-control-sm"
                      onChange={(e) => updateItem(idx, 'photo', e.target.files[0] || null)}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small">Optional Description</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Age group, size, or helpful notes"
                      value={item.description}
                      onChange={(e) => updateItem(idx, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section 2: Select Exactly One Recipient */}
        <div className="dm-card p-4 mb-4">
          <h5 className="mb-3">2. Select One Verified Recipient</h5>
          {recipients.length === 0 ? (
            <p className="text-muted small mb-0">
              No approved NGOs or Individual Beneficiaries are currently available.
            </p>
          ) : (
            <div className="row g-2">
              <div className="col-12">
                <select
                  className={`form-select ${fieldErrors.recipientId ? 'is-invalid' : ''}`}
                  value={recipientId}
                  onChange={(e) => {
                    setRecipientId(e.target.value);
                    if (fieldErrors.recipientId) setFieldErrors((p) => ({ ...p, recipientId: '' }));
                  }}
                  required
                >
                  <option value="">-- Choose an Approved NGO or Individual Beneficiary --</option>
                  {recipients.map((r) => (
                    <option key={r._id} value={r._id}>
                      [{r.role === 'ngo' ? 'NGO' : 'Beneficiary'}] {r.displayName} — {r.city}
                    </option>
                  ))}
                </select>
                {fieldErrors.recipientId && (
                  <div className="invalid-feedback">{fieldErrors.recipientId}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Pickup Address & Preferred Schedule */}
        <div className="dm-card p-4 mb-4">
          <h5 className="mb-3">3. Pickup Location & Preferred Schedule</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small">Pickup Address *</label>
              <select
                className={`form-select ${fieldErrors.selectedAddressId ? 'is-invalid' : ''}`}
                value={selectedAddressId}
                onChange={(e) => {
                  setSelectedAddressId(e.target.value);
                  if (fieldErrors.selectedAddressId) {
                    setFieldErrors((p) => ({ ...p, selectedAddressId: '' }));
                  }
                }}
                required
              >
                <option value="">Select Saved Address</option>
                {addresses.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.label}: {a.fullAddress}, {a.city} - {a.postalCode}
                  </option>
                ))}
              </select>
              {fieldErrors.selectedAddressId && (
                <div className="invalid-feedback">{fieldErrors.selectedAddressId}</div>
              )}
            </div>
            <div className="col-md-3">
              <label className="form-label small">Preferred Pickup Date *</label>
              <input
                type="date"
                className={`form-control ${fieldErrors.pickupDate ? 'is-invalid' : ''}`}
                min={minDate}
                value={pickupDate}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  if (fieldErrors.pickupDate) setFieldErrors((p) => ({ ...p, pickupDate: '' }));
                }}
                required
              />
              {fieldErrors.pickupDate && (
                <div className="invalid-feedback">{fieldErrors.pickupDate}</div>
              )}
            </div>
            <div className="col-md-3">
              <label className="form-label small">Preferred Time Slot *</label>
              <select
                className="form-select"
                value={pickupTimeSlot}
                onChange={(e) => setPickupTimeSlot(e.target.value)}
              >
                {PICKUP_TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="alert alert-info small">
          <i className="bi bi-info-circle me-2" />
          Once submitted, a donation cannot be edited or cancelled. You can coordinate or reschedule
          pickup after the recipient accepts your request.
        </div>

        <button
          type="submit"
          className="btn btn-dm-primary btn-lg"
          disabled={addresses.length === 0 || recipients.length === 0}
        >
          Review & Submit Donation
        </button>
      </form>

      <ConfirmDialog
        show={showConfirm}
        title="Confirm Donation Submission"
        message="Please confirm your donation details. Submitted donations cannot be edited or cancelled."
        confirmText="Submit Donation"
        loading={submitting}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
};

export default CreateDonation;
