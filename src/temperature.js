// Temperature helpers. Observations are stored in Celsius; the page displays
// Fahrenheit. Everything that turns a reading into display text lives here.
window.Weather = window.Weather || {};

// Convert a Celsius reading to Fahrenheit.
Weather.celsiusToFahrenheit = function (celsius) {
  return celsius * (9 / 5) + 32;
};

// Format a Celsius reading for display, converted to Fahrenheit and rounded
// to the nearest whole degree.
Weather.formatTemperature = function (celsius) {
  return Math.round(Weather.celsiusToFahrenheit(celsius)) + '°F';
};

// TODO: add a "feels like" number. The standard wind chill formula (for
// Fahrenheit and mph) is:
//
//   35.74 + 0.6215*T - 35.75*V^0.16 + 0.4275*T*V^0.16
//
// where T is the temperature in Fahrenheit and V is the wind speed in mph.
// Careful: the observations store wind speed in km/h.
