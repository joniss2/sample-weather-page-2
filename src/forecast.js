// The five-day forecast strip. Half-built: the data and the styles are ready,
// the rendering is not.
window.Weather = window.Weather || {};

// TODO: finish the five-day forecast. Build one card per entry in
// Weather.daily: the day name, the condition, and the high/low temperatures
// (use Weather.formatTemperature). The styles in styles.css are already
// written; a finished card looks like:
//
//   <div class="forecast-card">
//     <div class="forecast-day">Tomorrow</div>
//     <div class="forecast-condition">Sunny</div>
//     <div class="forecast-temps">61&#176;F / 46&#176;F</div>
//   </div>
Weather.renderForecast = function (container) {
  container.innerHTML = `
    <h2>Next five days</h2>
    <p class="forecast-placeholder">The five-day forecast isn't built yet.</p>
  `;
};
