// Renders the current-conditions card from the latest observation.
window.Weather = window.Weather || {};

Weather.renderCurrentConditions = function (container) {
  const reading = Weather.current;
  const tempNow = Weather.celsiusToFahrenheit(reading.tempC);

  container.innerHTML = `
    <h2>Right now in ${Weather.CITY}</h2>
    <div class="conditions-card">
      <div class="reading-temp">${Weather.formatTemperature(tempNow)}</div>
      <div class="reading-details">
        <div class="reading-condition">${reading.condition}</div>
        <div class="reading-wind">Wind ${reading.windKph} km/h ${reading.windFrom}</div>
      </div>
    </div>
  `;
  // TODO: show the humidity too. It is already in the reading
  // (reading.humidity, a percentage); add a line like the wind one.
};
