// Bring in the reusable functions from the module file
import { showPark, getCurrentWeather } from "../modules/weather.mjs";

// Wayfinding: highlight the park button that was clicked
function updateNav(buttonId) {
  document.querySelectorAll("nav button").forEach((button) => {
    button.className = "";
  });
  document.querySelector(`#${buttonId}`).className = "active";
}

// Zion
document.querySelector("#zion").addEventListener("click", (el) => {
  showPark("Zion", "zion.webp");
  getCurrentWeather(37.2982, -113.0263);
  updateNav(el.currentTarget.id);
});

// Arches
document.querySelector("#arches").addEventListener("click", (el) => {
  showPark("Arches", "arches.webp");
  getCurrentWeather(38.7331, -109.5925);
  updateNav(el.currentTarget.id);
});

// Bryce Canyon
document.querySelector("#bryce").addEventListener("click", (el) => {
  showPark("Bryce Canyon", "bryce.webp");
  getCurrentWeather(37.5930, -112.1871);
  updateNav(el.currentTarget.id);
});

// Yosemite
document.querySelector("#yosemite").addEventListener("click", (el) => {
  showPark("Yosemite", "yosemite.webp");
  getCurrentWeather(37.8651, -119.5383);
  updateNav(el.currentTarget.id);
});

// Show Zion by default when the page loads
showPark("Zion", "zion.webp");
getCurrentWeather(37.2982, -113.0263);
updateNav("zion");
