const INVALID_TEMPERATURE_MESSAGE = 'La temperatura debe ser un numero valido';

function assertIsValidTemperature(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(INVALID_TEMPERATURE_MESSAGE);
  }
}

export function celsiusToFahrenheit(celsius) {
  assertIsValidTemperature(celsius);
  return (celsius * 9) / 5 + 32;
}

export function fahrenheitToCelsius(fahrenheit) {
  assertIsValidTemperature(fahrenheit);
  return ((fahrenheit - 32) * 5) / 9;
}

export { INVALID_TEMPERATURE_MESSAGE };
