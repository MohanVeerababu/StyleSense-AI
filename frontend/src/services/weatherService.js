import axios from 'axios';

export const weatherService = {
  // Get user latitude and longitude via browser Geolocation API
  getUserCoordinates() {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        // Fallback default coordinates (Mumbai / Central)
        resolve({ lat: 19.0760, lon: 72.8777, isDefault: true });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            isDefault: false
          });
        },
        (error) => {
          console.warn("Geolocation permission denied or unavailable, using default location.", error);
          resolve({ lat: 19.0760, lon: 72.8777, isDefault: true });
        },
        { timeout: 8000 }
      );
    });
  },

  // Fetch live weather data from Open-Meteo API (Free, zero API key required)
  async getLiveWeather() {
    try {
      const coords = await this.getUserCoordinates();
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code`;
      
      const response = await axios.get(url);
      const current = response.data?.current || {};

      const temp = current.temperature_2m !== undefined ? Math.round(current.temperature_2m) : 24;
      const humidity = current.relative_humidity_2m !== undefined ? current.relative_humidity_2m : 65;
      const rain = current.rain !== undefined ? current.rain : (current.precipitation || 0);

      let locationName = coords.isDefault ? "Mumbai (Default)" : `Detected (${coords.lat.toFixed(2)}°N, ${coords.lon.toFixed(2)}°E)`;

      // Try reverse geocoding for city name if available
      try {
        const geoResp = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lon}`, { timeout: 3000 });
        if (geoResp.data?.address) {
          const addr = geoResp.data.address;
          locationName = addr.city || addr.town || addr.suburb || addr.state || locationName;
        }
      } catch (e) {
        // Ignore reverse geocode failures
      }

      return {
        temperature_c: temp,
        humidity_pct: humidity,
        rain_mm: rain,
        location_name: locationName,
        is_rainy: rain > 0,
        is_hot: temp > 26,
        is_cold: temp < 16
      };
    } catch (err) {
      console.error("Failed to fetch live weather data", err);
      return {
        temperature_c: 24,
        humidity_pct: 65,
        rain_mm: 0,
        location_name: "Detected Location",
        is_rainy: false,
        is_hot: false,
        is_cold: false
      };
    }
  }
};
