// Reusable functions for the weather page

// Your OpenWeather API key goes between the quotes
const apiKey = "4a3ea990a0008d9b2d41efd4357d3fd1";

// ==========================================
// Park name and background photo
// ==========================================

// Two parameters: the park name and the photo file name
export function showPark(parkName, parkImage) {
  document.querySelector("#park-name").innerText = parkName;
  document.body.style.backgroundImage = `url(images/${parkImage})`;
}

// ==========================================
// Get the current weather from OpenWeather
// ==========================================

// Two parameters: latitude and longitude
export async function getCurrentWeather(lat, lon) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.log(error);
  }
}

// ==========================================
// Show the weather on the page
// ==========================================

function displayWeather(weather) {
  // Big current temperature at the top
  document.querySelector("#current-temp").innerHTML = `${Math.round(weather.main.temp)}&deg;`;

  // Icon path from the OpenWeather icon code (like 01d)
  const iconPath = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  // The rest of the weather report
  document.querySelector("#weather").innerHTML = `
    <img src="${iconPath}" alt="${weather.weather[0].description}" width="100" height="100">
    <p class="description">${weather.weather[0].description}</p>
    <p>Low: ${Math.round(weather.main.temp_min)}&deg; | High: ${Math.round(weather.main.temp_max)}&deg;</p>
    <p>Wind Speed: ${weather.wind.speed} mph</p>
    <p>Sunrise: ${convertTime(weather.sys.sunrise)} AM</p>
    <p>Sunset: ${convertTime(weather.sys.sunset)} PM</p>
  `;
}

// ==========================================
// Turn seconds since 1970 into hours:minutes
// ==========================================

function convertTime(ts) {
  // Date wants milliseconds, so multiply the seconds by 1000
  const sunTime = new Date(ts * 1000);

  // Hours 13 and higher subtract 12 to get PM time (ternary operator)
  const h = sunTime.getHours() > 12 ? sunTime.getHours() - 12 : sunTime.getHours();

  // Minutes always show two digits, so 6:05 instead of 6:5
  const m = sunTime.getMinutes().toString().padStart(2, "0");

  // Send the finished time back to where it was called
  return `${h}:${m}`;
}
