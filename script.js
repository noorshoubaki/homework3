const form = document.getElementById('rentalForm');
const submitButton = document.getElementById('submitButton');
const validateButton = document.getElementById('validateButton');
const reviewButton = document.getElementById('reviewButton');
const formStatus = document.getElementById('formStatus');
const reviewOutput = document.getElementById('reviewOutput');
const budget = document.getElementById('budget');
const budgetValue = document.getElementById('budgetValue');

const fields = {
  firstName: document.getElementById('firstName'),
  middleInitial: document.getElementById('middleInitial'),
  lastName: document.getElementById('lastName'),
  dobMonth: document.getElementById('dobMonth'),
  dobDay: document.getElementById('dobDay'),
  dobYear: document.getElementById('dobYear'),
  ssn: document.getElementById('ssn'),
  email: document.getElementById('email'),
  address1: document.getElementById('address1'),
  address2: document.getElementById('address2'),
  city: document.getElementById('city'),
  state: document.getElementById('state'),
  zip: document.getElementById('zip'),
  about: document.getElementById('about'),
  userId: document.getElementById('userId'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword')
};

const regex = {
  name: /^[A-Za-z'\-]{1,30}$/,
  middleInitial: /^[A-Za-z]$/,
  city: /^[A-Za-z'\- ]{2,30}$/,
  email: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
  zip: /^\d{5}$/,
  userId: /^[A-Za-z_\-][A-Za-z0-9_\-]{4,19}$/,
  passwordStrong: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  digitsOnly: /^\d+$/
};

function setMessage(fieldOrName, message) {
  const errorBox = document.getElementById(`${fieldOrName}Error`);
  if (errorBox) errorBox.textContent = message;
}

function setFieldState(element, isValid) {
  if (!element) return;
  element.classList.remove('error-field', 'valid-field');
  element.classList.add(isValid ? 'valid-field' : 'error-field');
}

function clearFieldState(element) {
  if (!element) return;
  element.classList.remove('error-field', 'valid-field');
}

function sanitizeTextInput(element) {
  element.value = element.value.replace(/\s{2,}/g, ' ').trimStart();
}

function keepOnlyDigits(element) {
  element.value = element.value.replace(/\D/g, '');
}

function formatSSN() {
  const digits = fields.ssn.value.replace(/\D/g, '').slice(0, 9);
  let formatted = digits;
  if (digits.length > 3 && digits.length <= 5) {
    formatted = `${digits.slice(0, 3)}-${digits.slice(3)}`;
  } else if (digits.length > 5) {
    formatted = `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
  }
  fields.ssn.value = formatted;
}

function updateBudgetDisplay() {
  budgetValue.textContent = `$${Number(budget.value).toLocaleString()} / month`;
}

function validateName(fieldName, required = true) {
  const el = fields[fieldName];
  sanitizeTextInput(el);
  const value = el.value.trim();

  if (!value) {
    if (required) {
      setMessage(fieldName, 'This field is required.');
      setFieldState(el, false);
      return false;
    }
    setMessage(fieldName, '');
    clearFieldState(el);
    return true;
  }

  if (!regex.name.test(value)) {
    setMessage(fieldName, 'Use 1 to 30 letters, apostrophes, or dashes only.');
    setFieldState(el, false);
    return false;
  }

  setMessage(fieldName, '');
  setFieldState(el, true);
  return true;
}

function validateMiddleInitial() {
  const el = fields.middleInitial;
  const value = el.value.trim();

  if (!value) {
    setMessage('middleInitial', '');
    clearFieldState(el);
    return true;
  }

  if (!regex.middleInitial.test(value)) {
    setMessage('middleInitial', 'Enter one letter only, or leave it blank.');
    setFieldState(el, false);
    return false;
  }

  el.value = value.toUpperCase();
  setMessage('middleInitial', '');
  setFieldState(el, true);
  return true;
}

function validateDOB() {
  const mm = fields.dobMonth.value.replace(/\D/g, '').slice(0, 2);
  const dd = fields.dobDay.value.replace(/\D/g, '').slice(0, 2);
  const yyyy = fields.dobYear.value.replace(/\D/g, '').slice(0, 4);

  fields.dobMonth.value = mm;
  fields.dobDay.value = dd;
  fields.dobYear.value = yyyy;

  const dobFields = [fields.dobMonth, fields.dobDay, fields.dobYear];

  if (!mm || !dd || !yyyy) {
    setMessage('dob', 'Complete month, day, and year.');
    dobFields.forEach(field => setFieldState(field, false));
    return false;
  }

  const month = Number(mm);
  const day = Number(dd);
  const year = Number(yyyy);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  const oldest = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());

  const realDate = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;

  if (!realDate) {
    setMessage('dob', 'Enter a real calendar date in MM/DD/YYYY format.');
    dobFields.forEach(field => setFieldState(field, false));
    return false;
  }

  if (date > today) {
    setMessage('dob', 'Date of birth cannot be in the future.');
    dobFields.forEach(field => setFieldState(field, false));
    return false;
  }

  if (date < oldest) {
    setMessage('dob', 'Date of birth cannot be more than 120 years ago.');
    dobFields.forEach(field => setFieldState(field, false));
    return false;
  }

  setMessage('dob', '');
  dobFields.forEach(field => setFieldState(field, true));
  return true;
}

function validateSSN() {
  formatSSN();
  const digits = fields.ssn.value.replace(/\D/g, '');

  if (digits.length !== 9) {
    setMessage('ssn', 'Enter exactly 9 digits.');
    setFieldState(fields.ssn, false);
    return false;
  }

  setMessage('ssn', '');
  setFieldState(fields.ssn, true);
  return true;
}

function validateEmail() {
  const el = fields.email;
  el.value = el.value.trim().toLowerCase();

  if (!el.value) {
    setMessage('email', 'Email is required.');
    setFieldState(el, false);
    return false;
  }

  if (!regex.email.test(el.value)) {
    setMessage('email', 'Enter a valid email like name@domain.tld.');
    setFieldState(el, false);
    return false;
  }

  setMessage('email', '');
  setFieldState(el, true);
  return true;
}

function validateAddress(fieldName, required = true) {
  const el = fields[fieldName];
  sanitizeTextInput(el);
  const value = el.value.trim();

  if (!value) {
    if (required) {
      setMessage(fieldName, 'This field is required.');
      setFieldState(el, false);
      return false;
    }
    setMessage(fieldName, '');
    clearFieldState(el);
    return true;
  }

  if (value.length < 2 || value.length > 30) {
    setMessage(fieldName, 'Use 2 to 30 characters.');
    setFieldState(el, false);
    return false;
  }

  setMessage(fieldName, '');
  setFieldState(el, true);
  return true;
}

function validateCity() {
  const el = fields.city;
  sanitizeTextInput(el);
  const value = el.value.trim();

  if (!value) {
    setMessage('city', 'City is required.');
    setFieldState(el, false);
    return false;
  }

  if (!regex.city.test(value)) {
    setMessage('city', 'Use 2 to 30 letters. Spaces, apostrophes, and dashes are okay.');
    setFieldState(el, false);
    return false;
  }

  setMessage('city', '');
  setFieldState(el, true);
  return true;
}

function validateState() {
  if (!fields.state.value) {
    setMessage('state', 'Please choose a state or territory.');
    setFieldState(fields.state, false);
    return false;
  }

  setMessage('state', '');
  setFieldState(fields.state, true);
  return true;
}

function validateZip() {
  keepOnlyDigits(fields.zip);
  if (!regex.zip.test(fields.zip.value)) {
    setMessage('zip', 'Zip code must be exactly 5 digits.');
    setFieldState(fields.zip, false);
    return false;
  }

  setMessage('zip', '');
  setFieldState(fields.zip, true);
  return true;
}

function validateAbout() {
  const value = fields.about.value.trim();

  if (!value) {
    setMessage('about', 'Please describe your housing needs.');
    setFieldState(fields.about, false);
    return false;
  }

  if (value.length < 10 || value.length > 250) {
    setMessage('about', 'Enter between 10 and 250 characters.');
    setFieldState(fields.about, false);
    return false;
  }

  setMessage('about', '');
  setFieldState(fields.about, true);
  return true;
}

function validateFeatures() {
  const selected = [...document.querySelectorAll('input[name="features"]:checked')];
  if (selected.length === 0) {
    setMessage('features', 'Select at least one feature.');
    return false;
  }
  setMessage('features', '');
  return true;
}

function validateHousingStatus() {
  const selected = document.querySelector('input[name="housingStatus"]:checked');
  if (!selected) {
    setMessage('housingStatus', 'Choose one housing status option.');
    return false;
  }
  setMessage('housingStatus', '');
  return true;
}

function validateBudget() {
  updateBudgetDisplay();
  setMessage('budget', '');
  return true;
}

function validateUserId() {
  const value = fields.userId.value.trim();
  fields.userId.value = value;

  if (!value) {
    setMessage('userId', 'User ID is required.');
    setFieldState(fields.userId, false);
    return false;
  }

  if (!regex.userId.test(value)) {
    setMessage('userId', '5 to 20 characters. Cannot start with a number. Use only letters, numbers, dashes, and underscores.');
    setFieldState(fields.userId, false);
    return false;
  }

  setMessage('userId', '');
  setFieldState(fields.userId, true);
  return true;
}

function validatePassword() {
  const password = fields.password.value;
  const userId = fields.userId.value.trim();

  if (!password) {
    setMessage('password', 'Password is required.');
    setFieldState(fields.password, false);
    return false;
  }

  if (!regex.passwordStrong.test(password)) {
    setMessage('password', 'Use at least 8 characters with one uppercase letter, one lowercase letter, and one number.');
    setFieldState(fields.password, false);
    return false;
  }

  if (userId && password === userId) {
    setMessage('password', 'Password cannot be the same as your user ID.');
    setFieldState(fields.password, false);
    return false;
  }

  setMessage('password', '');
  setFieldState(fields.password, true);
  return true;
}

function validateConfirmPassword() {
  const password = fields.password.value;
  const confirm = fields.confirmPassword.value;

  if (!confirm) {
    setMessage('confirmPassword', 'Please re-enter your password.');
    setFieldState(fields.confirmPassword, false);
    return false;
  }

  if (password !== confirm) {
    setMessage('confirmPassword', 'Passwords do not match.');
    setFieldState(fields.confirmPassword, false);
    return false;
  }

  setMessage('confirmPassword', '');
  setFieldState(fields.confirmPassword, true);
  return true;
}

function validateAll() {
  const checks = [
    validateName('firstName'),
    validateMiddleInitial(),
    validateName('lastName'),
    validateDOB(),
    validateSSN(),
    validateEmail(),
    validateAddress('address1'),
    validateAddress('address2', false),
    validateCity(),
    validateState(),
    validateZip(),
    validateAbout(),
    validateFeatures(),
    validateHousingStatus(),
    validateBudget(),
    validateUserId(),
    validatePassword(),
    validateConfirmPassword()
  ];

  const isValid = checks.every(Boolean);
  submitButton.classList.toggle('hidden', !isValid);

  if (isValid) {
    formStatus.textContent = 'Everything looks good. You can now submit the application.';
    formStatus.style.color = '#146c2e';
  } else {
    formStatus.textContent = 'There are still errors on the page. Fix them, then validate again.';
    formStatus.style.color = '#b42318';
  }

  return isValid;
}

function getCheckedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(item => item.value).join(', ') || 'None selected';
}

function buildReviewTable() {
  const dob = `${fields.dobMonth.value}/${fields.dobDay.value}/${fields.dobYear.value}`;
  const rows = [
    ['First Name', fields.firstName.value || '(blank)'],
    ['Middle Initial', fields.middleInitial.value || '(blank)'],
    ['Last Name', fields.lastName.value || '(blank)'],
    ['Date of Birth', dob === '//' ? '(blank)' : dob],
    ['Social Security', fields.ssn.value ? 'Hidden for privacy (captured)' : '(blank)'],
    ['Email', fields.email.value || '(blank)'],
    ['Address Line 1', fields.address1.value || '(blank)'],
    ['Address Line 2', fields.address2.value || '(blank)'],
    ['City', fields.city.value || '(blank)'],
    ['State', fields.state.value || '(blank)'],
    ['Zip Code', fields.zip.value || '(blank)'],
    ['Housing Needs', fields.about.value || '(blank)'],
    ['Selected Features', getCheckedValues('features')],
    ['Housing Status', document.querySelector('input[name="housingStatus"]:checked')?.value || '(blank)'],
    ['Desired Monthly Rent', `$${Number(fields.budget.value).toLocaleString()}`],
    ['User ID', fields.userId.value || '(blank)'],
    ['Password', fields.password.value ? 'Hidden for privacy' : '(blank)']
  ];

  const html = rows.map(([label, value]) => `<tr><th>${label}</th><td>${value}</td></tr>`).join('');
  reviewOutput.innerHTML = `<table class="review-table"><tbody>${html}</tbody></table>`;
}

function attachTextValidation(field, validator, digitOnly = false) {
  field.addEventListener('input', () => {
    if (digitOnly) keepOnlyDigits(field);
    validator();
    submitButton.classList.add('hidden');
  });
  field.addEventListener('blur', validator);
}

attachTextValidation(fields.firstName, () => validateName('firstName'));
attachTextValidation(fields.middleInitial, validateMiddleInitial);
attachTextValidation(fields.lastName, () => validateName('lastName'));
attachTextValidation(fields.dobMonth, validateDOB, true);
attachTextValidation(fields.dobDay, validateDOB, true);
attachTextValidation(fields.dobYear, validateDOB, true);
fields.ssn.addEventListener('input', () => {
  formatSSN();
  validateSSN();
  submitButton.classList.add('hidden');
});
fields.ssn.addEventListener('blur', validateSSN);
attachTextValidation(fields.email, validateEmail);
attachTextValidation(fields.address1, () => validateAddress('address1'));
attachTextValidation(fields.address2, () => validateAddress('address2', false));
attachTextValidation(fields.city, validateCity);
fields.state.addEventListener('change', () => {
  validateState();
  submitButton.classList.add('hidden');
});
attachTextValidation(fields.zip, validateZip, true);
attachTextValidation(fields.about, validateAbout);
attachTextValidation(fields.userId, () => {
  validateUserId();
  validatePassword();
  validateConfirmPassword();
});
attachTextValidation(fields.password, () => {
  validatePassword();
  validateConfirmPassword();
});
attachTextValidation(fields.confirmPassword, validateConfirmPassword);

document.querySelectorAll('input[name="features"]').forEach(box => {
  box.addEventListener('change', () => {
    validateFeatures();
    submitButton.classList.add('hidden');
  });
});

document.querySelectorAll('input[name="housingStatus"]').forEach(radio => {
  radio.addEventListener('change', () => {
    validateHousingStatus();
    submitButton.classList.add('hidden');
  });
});

budget.addEventListener('input', () => {
  updateBudgetDisplay();
  validateBudget();
  submitButton.classList.add('hidden');
});

validateButton.addEventListener('click', validateAll);
reviewButton.addEventListener('click', () => {
  buildReviewTable();
  validateAll();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (validateAll()) {
    window.location.href = 'thankyou.html';
  }
});

updateBudgetDisplay();
