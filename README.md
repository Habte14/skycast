# Beautiful Weather Web App

A stunning, responsive weather application built with HTML, CSS, and JavaScript that provides real-time weather information with a beautiful user interface.

## Features

✨ **Beautiful Design**
- Modern gradient backgrounds that change based on weather conditions
- Smooth animations and transitions
- Responsive layout that works on all devices
- Clean, intuitive user interface

🌤️ **Weather Features**
- Real-time current weather information
- 5-day weather forecast
- Temperature in Celsius
- Feels-like temperature
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Weather icons and descriptions

📍 **Location Services**
- Automatic location detection
- City search functionality
- Geolocation fallback

🎨 **Theme Support**
- Light and dark mode toggle
- Theme persists across sessions
- Automatic theme adjustment based on system preferences

## How to Use

1. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key
   - Replace `YOUR_API_KEY_HERE` in `script.js` with your actual API key

2. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - The app will automatically detect your location and show local weather
   - Or search for any city using the search bar

3. **Features Usage**
   - **Search**: Type a city name and press Enter or click the search button
   - **Theme Toggle**: Click the moon/sun icon in the top-right corner
   - **Current Location**: The app automatically uses your location on first load

## File Structure

```
weather-web-app/
├── index.html          # Main HTML structure
├── styles.css          # Styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

You can easily customize the app by modifying:

- **Colors**: Change gradient values in `styles.css`
- **Animations**: Modify animation durations and effects
- **Layout**: Adjust grid templates and spacing
- **Weather Data**: Modify the data display in `script.js`

## API Information

This app uses the OpenWeatherMap API:
- Current Weather Data API
- 5 Day / 3 Hour Forecast API
- Geocoding API (for location detection)

## Demo Data

For testing without an API key, you can uncomment the mock data section at the bottom of `script.js`.

## License

This project is open source and available under the MIT License.