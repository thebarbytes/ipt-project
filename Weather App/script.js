const citySelect = document.getElementById("city-select");
const getWeatherBtn = document.getElementById("get-weather-btn");
const weatherDisplay = document.getElementById("weather-display");
const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationEl = document.getElementById("location");

const formatValue = (value, suffix = "") => {
    if (value === undefined || value === null) {
        return "N/A";
    }
    return `${value}${suffix}`;
};

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://weather-proxy.freecodecamp.rocks/api/city/${encodeURIComponent(city)}`,
        );
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.log(error);
    }
}

async function showWeather(city) {
    const data = await getWeather(city);

    if (!data) {
        alert("Something went wrong, please try again later");
        return;
    }

    weatherDisplay.classList.add("visible");

    locationEl.textContent = formatValue(data.name);

    const primaryWeather = Array.isArray(data.weather)
        ? data.weather[0]
        : undefined;
    weatherMain.textContent = formatValue(primaryWeather?.main);

    if (primaryWeather?.icon) {
        weatherIcon.src = primaryWeather.icon;
        weatherIcon.alt = formatValue(
            primaryWeather.description || primaryWeather.main,
            " icon",
        );
    } else {
        weatherIcon.src = "";
        weatherIcon.alt = "N/A";
    }

    mainTemperature.textContent = formatValue(data.main?.temp, " °C");
    feelsLike.textContent = formatValue(data.main?.feels_like, " °C");
    humidity.textContent = formatValue(data.main?.humidity, "%");
    wind.textContent = formatValue(data.wind?.speed, " m/s");
    windGust.textContent = formatValue(data.wind?.gust, " m/s");
}

getWeatherBtn.addEventListener("click", () => {
    const selectedCity = citySelect.value;
    if (!selectedCity) {
        return;
    }
    showWeather(selectedCity);
});
