export const MIN_PASSWORD_LENGTH = 8;
export const INVALID_PASSWORD_MESSAGE = 'La contrasena debe ser un texto';

export function validatePassword(password) {
  if (typeof password !== 'string') {
    throw new TypeError(INVALID_PASSWORD_MESSAGE);
  }

  const hasMinimumLength = password.length >= MIN_PASSWORD_LENGTH;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);

  return {
    hasMinimumLength,
    hasUppercase,
    hasNumber,
    isValid: hasMinimumLength && hasUppercase && hasNumber,
  };
}
