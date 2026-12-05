// Get the current year
const today = new Date();
const currentYear = today.getFullYear();

// Put the year in the footer span
document.querySelector("#currentyear").textContent = currentYear;
