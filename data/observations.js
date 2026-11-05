// Canned weather readings for Fairview. A real site would fetch these from a
// weather service; keeping them as plain data means the page works anywhere,
// with no network and no API key.
window.Weather = window.Weather || {};

Weather.CITY = 'Fairview';

// The latest reading from the (fictional) rooftop station. Temperatures are
// stored in Celsius everywhere in this project; conversion to display units
// happens in src/temperature.js.
Weather.current = {
  tempC: 12.5,
  condition: 'Partly cloudy',
  humidity: 62, // percent
  windKph: 14,
  windFrom: 'NW',
};

// One entry per day, starting today.
Weather.daily = [
  { day: 'Today', highC: 14, lowC: 7, condition: 'Partly cloudy', humidity: 62, windKph: 14 },
  { day: 'Tomorrow', highC: 16, lowC: 8, condition: 'Sunny', humidity: 48, windKph: 9 },
  { day: 'Wednesday', highC: 11, lowC: 5, condition: 'Rain showers', humidity: 84, windKph: 22 },
  { day: 'Thursday', highC: 9, lowC: 3, condition: 'Overcast', humidity: 77, windKph: 18 },
  { day: 'Friday', highC: 13, lowC: 6, condition: 'Sunny', humidity: 51, windKph: 11 },
];
