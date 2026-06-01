import {
  INVALID_PASSWORD_MESSAGE,
  MIN_PASSWORD_LENGTH,
  validatePassword,
} from '../../utils/passwordValidator.js';

describe('password validator', () => {
  test(`debe validar una contrasena con minimo ${MIN_PASSWORD_LENGTH} caracteres, mayuscula y numero`, () => {
    expect(validatePassword('Seguro123')).toEqual({
      hasMinimumLength: true,
      hasUppercase: true,
      hasNumber: true,
      isValid: true,
    });
  });

  test('debe detectar cuando falta la mayuscula', () => {
    expect(validatePassword('seguro123')).toEqual({
      hasMinimumLength: true,
      hasUppercase: false,
      hasNumber: true,
      isValid: false,
    });
  });

  test('debe detectar cuando falta el numero', () => {
    expect(validatePassword('Seguraaaa')).toEqual({
      hasMinimumLength: true,
      hasUppercase: true,
      hasNumber: false,
      isValid: false,
    });
  });

  test('debe lanzar error si la contrasena no es un texto', () => {
    expect(() => validatePassword(12345678)).toThrow(
      INVALID_PASSWORD_MESSAGE
    );
  });
});
