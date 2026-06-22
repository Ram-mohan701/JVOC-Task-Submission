const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const weatherContainer = document.getElementById("weatherContainer");
const errorMessage = document.getElementById("errorMessage");

const API_KEY = "2201c390d0aad4af3f7813e52286fa18";

async function fetchWeather() {
  const city = searchInput.value.trim();

  if (!city) {
    errorMessage.textContent = "Please enter a city";
    return;
  }

  try {
    errorMessage.textContent = "";
    weatherContainer.innerHTML = "Loading...";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    console.log(data);

    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    weatherContainer.innerHTML = `
      <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>

        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>☁ Condition: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (err) {
    weatherContainer.innerHTML = "";
    errorMessage.textContent = err.message;
  }
}

searchBtn.addEventListener("click", fetchWeather);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    fetchWeather();
  }
});