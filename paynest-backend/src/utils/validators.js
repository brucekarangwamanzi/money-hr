// src/utils/validators.js
exports.isEmail = (email) => /\S+@\S+\.\S+/.test(email);

exports.isStrongPassword = (password) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /[0-9]/.test(password);

exports.isNonEmptyString = (str) =>
  typeof str === 'string' && str.trim().length > 0;
