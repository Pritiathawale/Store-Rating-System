// Centralised validation rules matching the assessment spec exactly.
exports.isValidName = (name) =>
  typeof name === 'string' && name.trim().length >= 20 && name.trim().length <= 60;

exports.isValidAddress = (address) =>
  address === undefined || address === null || (typeof address === 'string' && address.length <= 400);

exports.isValidEmail = (email) =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// 8-16 chars, at least one uppercase letter, at least one special character
exports.isValidPassword = (password) =>
  typeof password === 'string' &&
  /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/.test(password);
