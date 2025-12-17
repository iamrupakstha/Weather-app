const apiKey = 'e470d58fd235f9fe81bf1db4c79edb8e';

// =============================================
// CORRECTION 1: Missing dots in document.getElementById
// =============================================
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const weatherIcon = document.getElementById("weather-icon");
const tempElement = document.getElementById("temp");
const cityElement = document.getElementById("city");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const errorElement = document.getElementById("error");

const cityButtons = document.querySelectorAll('.city-btn');

// =============================================
// CORRECTION 2: Fixed typo in "Thunderstorm"
// =============================================
const weatherIcons = {
    "Clear": "images/sun.png",
    "Clouds": "images/clouds.png", 
    "Rain": "images/rain.png",
    "Drizzle": "images/drizzle.png",
    "Mist": "images/mist.png",
    "Snow": "images/snow.png",
    "Thunderstorm": "images/thunderstorm.png", // Fixed spelling
}

// =============================================
// CORRECTION 3: Fixed function name (chackWeather → checkWeather)
// =============================================
async function checkWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();

        // =============================================
        // CORRECTION 4: Fixed variable name (watherIcons → weatherIcons)
        // CORRECTION 5: Fixed default image path
        // =============================================
        
        // updating the UI with weather data
        cityElement.textContent = data.name;
        tempElement.textContent = `${Math.round(data.main.temp)}°C`;
        humidityElement.textContent = `${data.main.humidity}%`;
        windElement.textContent = `${data.wind.speed} km/h`;

        const weatherMain = data.weather[0].main;
        weatherIcon.src = weatherIcons[weatherMain] || "images/clouds.png"; // Fixed variable name and path

        errorElement.style.display = "none";

    } catch (error) {
        errorElement.style.display = "block";
        console.error("Error fetching weather data:", error);
    }
}

// =============================================
// CORRECTION 6: Added missing parameter 'e' in keypress event
// =============================================
searchBtn.addEventListener('click', () => {
    const city = searchInput.value.trim();

    if (city) {
        checkWeather(city);
    } else {
        alert('Please enter a city name');
    }
});

searchInput.addEventListener('keypress', (e) => { // Added 'e' parameter
    if (e.key === 'Enter') {
        const city = searchInput.value.trim();
        if (city) {
            checkWeather(city);
        } else {
            alert("Please enter a city name");
        }
    }
});

// =============================================
// CORRECTION 7: Fixed typo in comment
// =============================================
// city buttons
cityButtons.forEach(button => {
    button.addEventListener('click', () => {
        const city = button.getAttribute('data-city');
        searchInput.value = city;
        checkWeather(city);
    });
});

// =============================================
// CORRECTION 8: Removed extra word after function call
// =============================================
// default city on load
window.addEventListener('load', () => {
    checkWeather('Kathmandu');
}); // Removed "check cde"