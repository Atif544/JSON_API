async function verifyEmail() {
  const email = document.getElementById("email").value;
  const apiKey = "f7a90b5c74634b4dbf9cf0220aa66a96";

  const url = `https://emailreputation.abstractapi.com/v1/?api_key=${apiKey}&email=${encodeURIComponent(email)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.email_deliverability.status === "deliverable") {
      document.getElementById("emailResult").innerText = "Valid Email";
    } else {
      document.getElementById("emailResult").innerText = "Oops! Please enter a valid email";
    }
  } catch (error) {
    document.getElementById("emailResult").innerText = "Error checking email";
  }
}

async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "005fdc53d70955a87fb2edcb9cb0cee0";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      document.getElementById("weatherResult").innerText =
        `🌡 Temperature: ${data.main.temp}°C | ☁️ ${data.weather[0].description}`;
    } else {
      document.getElementById("weatherResult").innerText = "City not found";
    }
  } catch (error) {
    document.getElementById("weatherResult").innerText = "⚠️ Error fetching weather";
  }
}
