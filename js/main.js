 const API_KEY = "a6d05299c2cea5f7c3dfb54edc0c95da"; // вставте свій ключ
  const CITY = "Kyiv"; // Місто

  async function getWeather() {
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=ua`);
      const data = await res.json();

      document.getElementById("weather").innerHTML = `
        <strong>${data.name}</strong><br>
        Температура: ${data.main.temp}°C<br>
        Відчувається як: ${data.main.feels_like}°C<br>
        Погода: ${data.weather[0].description}
      `;
    } catch (err) {
      document.getElementById("weather").textContent = "Помилка завантаження погоди";
    }
  }

  document.getElementById("refreshBtn").addEventListener("click", getWeather);

  getWeather();