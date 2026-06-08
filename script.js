// Weather API configuration
const API_KEY = '42b78cfb598492882237195cb03e5d30'; // OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const themeToggle = document.getElementById('theme-toggle');
const cityName = document.getElementById('city-name');
const dateElement = document.getElementById('date');
const tempElement = document.getElementById('temp');
const weatherIcon = document.getElementById('weather-icon');
const weatherDesc = document.getElementById('weather-desc');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');
const forecastContainer = document.getElementById('forecast-container');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const weatherDisplay = document.querySelector('.weather-display');
const cityButtons = document.querySelectorAll('.city-button');

const DEFAULT_CITY = 'Addis Ababa';

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
    restoreTheme();
    updateDate();
    showLoading();
    getCurrentLocationWeather();

    searchBtn.addEventListener('click', searchWeather);
    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            searchWeather();
        }
    });
    cityButtons.forEach((button) => {
        button.addEventListener('click', () => {
            cityInput.value = button.dataset.city;
            searchWeather();
        });
    });
    themeToggle.addEventListener('click', toggleTheme);
});

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('weatherAppTheme', nextTheme);
}

function restoreTheme() {
    const storedTheme = localStorage.getItem('weatherAppTheme') || 'light';
    document.documentElement.setAttribute('data-theme', storedTheme);
    themeToggle.textContent = storedTheme === 'dark' ? '☀️' : '🌙';
}

function showLoading() {
    loadingElement.style.display = 'block';
    weatherDisplay.style.opacity = '0.5';
    hideError();
}

function hideLoading() {
    loadingElement.style.display = 'none';
    weatherDisplay.style.opacity = '1';
}

function showError(message = 'Unable to load weather data. Please try again.') {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    hideLoading();
}

function hideError() {
    errorElement.style.display = 'none';
}

function updateDate() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}

function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoordinates(latitude, longitude);
            },
            (error) => {
                console.warn('Geolocation error:', error);
                getWeatherByCity(DEFAULT_CITY);
            },
            { timeout: 8000 }
        );
    } else {
        getWeatherByCity(DEFAULT_CITY);
    }
}

function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name.');
        return;
    }
    showLoading();
    getWeatherByCity(city);
}

async function getWeatherByCity(city) {
    try {
        const [weatherData, forecastData] = await Promise.all([
            fetchWeatherData(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
            fetchWeatherData(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`)
        ]);

        displayWeather(weatherData);
        displayForecast(forecastData);
        hideLoading();
        hideError();
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError('City not found or network issue. Please try another city.');
    }
}

async function getWeatherByCoordinates(lat, lon) {
    try {
        const [weatherData, forecastData] = await Promise.all([
            fetchWeatherData(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
            fetchWeatherData(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
        ]);

        displayWeather(weatherData);
        displayForecast(forecastData);
        hideLoading();
        hideError();
    } catch (error) {
        console.error('Error fetching weather by coordinates:', error);
        showError('Unable to load weather for your location. Showing default city.');
        getWeatherByCity(DEFAULT_CITY);
    }
}

async function fetchWeatherData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        const message = response.status === 401
            ? 'Invalid API key. Please update script.js with a valid OpenWeatherMap API key.'
            : `HTTP error ${response.status}. Please try again.`;
        throw new Error(message);
    }
    return await response.json();
}

function displayWeather(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    tempElement.textContent = Math.round(data.main.temp);
    weatherDesc.textContent = data.weather[0].description;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    weatherIcon.style.display = 'block';

    updateBackground(data.weather[0].main);
}

function displayForecast(data) {
    forecastContainer.innerHTML = '';
    const dailyForecasts = [];
    const seenDays = new Set();

    data.list.forEach((item) => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toLocaleDateString('en-US', { weekday: 'short' });
        if (!seenDays.has(dayKey) && date.getHours() === 12) {
            seenDays.add(dayKey);
            dailyForecasts.push(item);
        }
    });

    if (dailyForecasts.length < 5) {
        data.list.forEach((item) => {
            if (dailyForecasts.length >= 5) return;
            const date = new Date(item.dt * 1000);
            const dayKey = date.toLocaleDateString('en-US', { weekday: 'short' });
            if (!seenDays.has(dayKey)) {
                seenDays.add(dayKey);
                dailyForecasts.push(item);
            }
        });
    }

    if (dailyForecasts.length === 0) {
        forecastContainer.innerHTML = '<p class="forecast-empty">No forecast available.</p>';
        return;
    }

    dailyForecasts.slice(0, 5).forEach((forecast) => {
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const iconCode = forecast.weather[0].icon;
        const temp = Math.round(forecast.main.temp);

        const forecastElement = document.createElement('div');
        forecastElement.className = 'forecast-item';
        forecastElement.innerHTML = `
            <div class="forecast-date">${dayName}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="${forecast.weather[0].description}">
            </div>
            <div class="forecast-temp">${temp}°C</div>
        `;

        forecastContainer.appendChild(forecastElement);
    });
}

function updateBackground(weatherMain) {
    const body = document.body;
    const classes = ['clear-weather', 'cloudy-weather', 'rainy-weather', 'stormy-weather', 'snowy-weather'];
    body.classList.remove(...classes);

    switch (weatherMain.toLowerCase()) {
        case 'clear':
            body.classList.add('clear-weather');
            break;
        case 'clouds':
        case 'mist':
        case 'fog':
        case 'haze':
            body.classList.add('cloudy-weather');
            break;
        case 'rain':
        case 'drizzle':
            body.classList.add('rainy-weather');
            break;
        case 'thunderstorm':
            body.classList.add('stormy-weather');
            break;
        case 'snow':
            body.classList.add('snowy-weather');
            break;
        default:
            body.classList.add('clear-weather');
    }
}
