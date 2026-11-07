// Renders the current-conditions card from the latest observation.
window.Weather = window.Weather || {};

Weather.renderCurrentConditions = function (container) {
  const reading = Weather.current;
  const tempF = Math.round(reading.tempC * (9 / 5) + 32);

  container.innerHTML = `
    <h2>Right now in ${Weather.CITY}</h2>
    <div class="conditions-card">
      <div class="reading-temp">${tempF}°F</div>
      <div class="reading-details">
        <div class="reading-condition">${reading.condition}</div>
        <div class="reading-wind">Wind ${reading.windKph} km/h ${reading.windFrom}</div>
      </div>
    </div>
  `;
};
