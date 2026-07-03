const API_KEY = "638a4078a012bc589cc66a626203c5e0";
const cityName = document.getElementById("cityName");
const searchBtn = document.getElementById("searchBtn");
const currentLocationBtn = document.getElementById("currLoc");
const secondDiv = document.getElementById("secondDiv");

function showLoading() {
    secondDiv.innerHTML = `
        <div class="loading">
            Loading Weather...
        </div>
    `;
}

function showError(message) {
    secondDiv.innerHTML = `
        <div class="error">
            ${message}
        </div>
    `;
}

async function fetchDataByCity(city) {
    if (!city.trim()) {
        showError("Please Enter a City Name");
        return;
    }
    try {
        showLoading();
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();
        if (data.cod != 200) {
            showError(data.message);
            return;
        }
        displayWeather(data);
        cityName.value = "";
    } catch (error) {
        console.log(error);
        showError("Something went wrong");
    }
}

async function fetchDataByCoordinate(lat, lon) {
    try {
        showLoading();
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();
        if (data.cod != 200) {
            showError(data.message);
            return;
        }
        displayWeather(data);
    } catch (error) {
        console.log(error);
        showError("Unable to fetch weather");
    }
}

function displayWeather(data) {
    secondDiv.innerHTML = `

    <div id="weatherInfo">
        <img
            id="weatherIcon"
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png"
            alt="Weather Icon"
        >
        <h2 id="city">
            ${data.name}
        </h2>
        <h1 id="temp">
            ${Math.round(data.main.temp)}°C
        </h1>
        <p id="description">
            ${data.weather[0].description}
        </p>
        <div class="otherINfo">
            <div class="info">
                <p>💨 Wind</p>
                <p>${data.wind.speed} m/s</p>
            </div>
            <div class="info">
                <p>💧 Humidity</p>
                <p>${data.main.humidity}%</p>
            </div>
            <div class="info">
                <p>🌡 Feels Like</p>
                <p>${Math.round(data.main.feels_like)}°C</p>
            </div>
            <div class="info">
                <p>📈 Pressure</p>
                <p>${data.main.pressure} hPa</p>
            </div>
            <div class="info">
                <p>🔥 Max Temp</p>
                <p>${Math.round(data.main.temp_max)}°C</p>
            </div>
            <div class="info">
                <p>❄ Min Temp</p>
                <p>${Math.round(data.main.temp_min)}°C</p>
            </div>
        </div>
    </div>
    `;
}

searchBtn.addEventListener("click", () => {
    fetchDataByCity(cityName.value);
});

cityName.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        fetchDataByCity(cityName.value);
    }
});

currentLocationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        showError("Geolocation is not supported");
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchDataByCoordinate(lat, lon);
        },
        () => {
            showError("Location Permission Denied");
        }
    );
});