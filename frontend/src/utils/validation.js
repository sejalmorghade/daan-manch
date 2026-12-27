export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const validateFullName = (name) => {
  const trimmed = String(name || '').trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 2 || trimmed.length > 100) {
    return 'Full name must be between 2 and 100 characters.';
  }
  const hasLetter = /\p{L}/u.test(trimmed);
  const digitsOnly = /^\d+$/.test(trimmed.replace(/\s+/g, ''));
  if (!hasLetter || digitsOnly) {
    return 'Full name must contain letters and cannot be numeric only.';
  }
  return '';
};

export const validateMobile = (phone) => {
  const trimmed = String(phone || '').trim();
  if (!trimmed) return 'Mobile number is required.';
  if (!/^\d{10}$/.test(trimmed)) {
    return 'Mobile number must be exactly 10 digits (digits only).';
  }
  if (!/^[6-9]\d{9}$/.test(trimmed)) {
    return 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }
  return '';
};

export const validatePasswordPolicy = (password) => {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters long.';
  if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
    return 'Password must contain at least one letter and one number.';
  }
  return '';
};

export const focusFirstInvalidField = (formEl) => {
  if (!formEl) return;
  setTimeout(() => {
    const firstInvalid = formEl.querySelector('.is-invalid');
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof firstInvalid.focus === 'function') {
        firstInvalid.focus({ preventScroll: true });
      }
    }
  }, 0);
};
