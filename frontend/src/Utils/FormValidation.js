// frontend/src/utils/formValidation.js

/**
 * Validates signup form fields.
 * @param {object} fields - The form data { name, email, password, confirmPassword }
 * @returns {object} An object containing errors keyed by field name, or an empty object if valid.
 */
export const validateSignup = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name || name.trim() === "") {
    errors.name = "Name is required.";
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "A valid email address is required.";
  }
  if (!password || password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
};

/**
 * Validates login form fields.
 * @param {object} fields - The form data { email, password }
 * @returns {object} An object containing errors keyed by field name, or an empty object if valid.
 */
export const validateLogin = ({ email, password }) => {
  const errors = {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "A valid email address is required.";
  }
  if (!password || password.length < 6) {
    errors.password = "Password is required.";
  }
  return errors;
};

/**
 * Validates task form fields.
 * @param {object} fields - The form data { title }
 * @returns {object} An object containing errors keyed by field name, or an empty object if valid.
 */
export const validateTask = ({ title }) => {
  const errors = {};
  if (!title || title.trim() === "") {
    errors.title = "Task title cannot be empty.";
  }
  return errors;
};
