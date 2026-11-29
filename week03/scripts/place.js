
// Display the current year
const currentYear = new Date().getFullYear();
document.querySelector("#currentyear").textContent = currentYear;

// Display the last modified date
document.querySelector("#lastModified").textContent = document.lastModified;


/* WEATHER values*/
const temperature = 26;
const windSpeed = 12;


/*WInd chill calcultions*/
function calculateWindChill(temp, wind) {
    return 13.12 + (0.6215 * temp) - (11.37 * Math.pow(wind, 0.16)) + (0.3965 * temp * Math.pow(wind, 0.16));
}


// Check if the conditions allow a wind chill calculation
if (temperature <= 10 && windSpeed > 4.8) {

    const windChill = calculateWindChill(temperature, windSpeed);

    document.querySelector("#windchill").textContent = `${windChill.toFixed(1)} °C`;

} else {

    document.querySelector("#windchill").textContent = "N/A";
}