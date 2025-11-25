function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const resultDiv = document.getElementById('result');

  if (!city) {
    resultDiv.innerHTML = "<p>Please enter a city name!</p>";
    return;
  }

  const weatherData = generateFakeWeather(city);
  displayWeather(weatherData);
}

// 🌤 Weather condition → icon mapping
const weatherIcons = {
  Sunny: "☀",
  Cloudy: "☁",
  Rainy: "🌧",
  Windy: "💨",
  Stormy: "⛈",
  Foggy: "🌫"
};

function displayWeather(weatherData) {
  const resultDiv = document.getElementById('result');
  
  // 🖼 Get corresponding icon
  const todayIcon = weatherIcons[weatherData.today.condition] || "🌈";

  let html = `
    <p><strong>City:</strong> ${weatherData.city}</p>
    <p><strong>Temperature:</strong> ${weatherData.today.temperature}°C</p>
    <p><strong>Condition:</strong> ${weatherData.today.condition} ${todayIcon}</p>
    <p><strong>Humidity:</strong> ${weatherData.today.humidity}%</p>
    <h3>Next 3 Days Forecast:</h3>
  `;

  weatherData.forecast.forEach(day => {
    const icon = weatherIcons[day.condition] || "🌈";
    html += `
      <p><strong>${day.day}:</strong> ${day.condition} ${icon}, ${day.temperature}°C, Humidity ${day.humidity}%</p>
    `;
  });

  resultDiv.innerHTML = html;
}

function useMyLocation() {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = "<p>Detecting your location...</p>";

  setTimeout(() => {
    const fakeLocations = [
      { city: "Kolkata", lat: "22.5726° N", lon: "88.3639° E" },
      { city: "Delhi", lat: "28.6139° N", lon: "77.2090° E" },
      { city: "Mumbai", lat: "19.0760° N", lon: "72.8777° E" },
      { city: "Chennai", lat: "13.0827° N", lon: "80.2707° E" },
      { city: "Bangalore", lat: "12.9716° N", lon: "77.5946° E" },
      { city: "Hyderabad", lat: "17.3850° N", lon: "78.4867° E" }
    ];

    const randomLoc = fakeLocations[Math.floor(Math.random() * fakeLocations.length)];
    const weatherData = generateFakeWeather(randomLoc.city);

    resultDiv.innerHTML = `
      <p><strong>Detected Location:</strong> ${randomLoc.city}</p>
      <p><strong>Latitude:</strong> ${randomLoc.lat}</p>
      <p><strong>Longitude:</strong> ${randomLoc.lon}</p>
    `;

    setTimeout(() => displayWeather(weatherData), 800);
  }, 1500);
}

function generateFakeWeather(city) {
  const conditions = ["Sunny", "Cloudy", "Rainy", "Windy", "Stormy", "Foggy"];
  const randomCondition = () => conditions[Math.floor(Math.random() * conditions.length)];
  const randomTemp = () => (Math.random() * 15 + 15).toFixed(1);
  const randomHumidity = () => Math.floor(Math.random() * 40 + 40);

  const today = {
    temperature: randomTemp(),
    condition: randomCondition(),
    humidity: randomHumidity()
  };

  const forecast = ["Tomorrow", "Day 2", "Day 3"].map(day => ({
    day,
    temperature: randomTemp(),
    condition: randomCondition(),
    humidity: randomHumidity()
  }));

  return { city, today, forecast };
}