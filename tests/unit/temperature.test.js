import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  INVALID_TEMPERATURE_MESSAGE,
} from '../../utils/temperature.js';

describe('temperature utils', () => {
  test('debe convertir 0 Celsius a 32 Fahrenheit', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  test('debe convertir 100 Celsius a 212 Fahrenheit', () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });

  test('debe convertir 32 Fahrenheit a 0 Celsius', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });

  test('debe lanzar error si recibe un valor no numerico', () => {
    expect(() => celsiusToFahrenheit('hola')).toThrow(
      INVALID_TEMPERATURE_MESSAGE
    );
  });
});
