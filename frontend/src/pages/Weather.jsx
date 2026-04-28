import { useState, useEffect } from "react";
import {
  Cloud,
  MapPin,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  CloudRain,
  Sun,
} from "lucide-react";

export default function Weather() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [activeTab, setActiveTab] = useState("hourly");

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get user's location
      if (!navigator.geolocation) {
        throw new Error("Geolocation is not supported by your browser");
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          // Call your backend API
          const response = await fetch(
            `http://127.0.0.1:5000/api/weather?lat=${latitude}&lon=${longitude}`
          );

          if (!response.ok) {
            throw new Error("Failed to fetch weather data");
          }

          const data = await response.json();
          setWeatherData(data);
          setLoading(false);
        },
        (err) => {
          setError(
            "Unable to retrieve your location. Please enable location access."
          );
          setLoading(false);
        }
      );
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: Sun,
      Clouds: Cloud,
      Rain: CloudRain,
      Drizzle: CloudRain,
      Thunderstorm: CloudRain,
      Snow: Cloud,
      Mist: Cloud,
      Smoke: Cloud,
      Haze: Cloud,
      Dust: Cloud,
      Fog: Cloud,
      Sand: Cloud,
      Ash: Cloud,
      Squall: Wind,
      Tornado: Wind,
    };
    return icons[condition] || Cloud;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md text-center">
          <p className="text-red-600 text-xl mb-4">{error}</p>
          <button
            onClick={fetchWeatherData}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!weatherData) return null;

  const { current, hourly, daily, location } = weatherData;
  const WeatherIcon = getWeatherIcon(current.condition);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Current Weather */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-6 text-white">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5" />
            <h2 className="text-2xl font-semibold">{location}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <WeatherIcon className="w-24 h-24" />
                <div>
                  <div className="text-6xl font-bold">
                    {Math.round(current.temp)}°C
                  </div>
                  <div className="text-xl capitalize">
                    {current.description}
                  </div>
                </div>
              </div>
              <div className="text-lg">
                Feels like {Math.round(current.feels_like)}°C
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-5 h-5" />
                  <span className="text-sm">Humidity</span>
                </div>
                <div className="text-2xl font-bold">{current.humidity}%</div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="w-5 h-5" />
                  <span className="text-sm">Wind Speed</span>
                </div>
                <div className="text-2xl font-bold">
                  {current.wind_speed} m/s
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5" />
                  <span className="text-sm">Visibility</span>
                </div>
                <div className="text-2xl font-bold">
                  {(current.visibility / 1000).toFixed(1)} km
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Gauge className="w-5 h-5" />
                  <span className="text-sm">Pressure</span>
                </div>
                <div className="text-2xl font-bold">{current.pressure} hPa</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("hourly")}
            className={`px-6 py-3 rounded-xl font-semibold transition ${
              activeTab === "hourly"
                ? "bg-white text-blue-600 shadow-lg"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Hourly Forecast
          </button>
          <button
            onClick={() => setActiveTab("daily")}
            className={`px-6 py-3 rounded-xl font-semibold transition ${
              activeTab === "daily"
                ? "bg-white text-blue-600 shadow-lg"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            5-Day Forecast
          </button>
        </div>

        {/* Hourly Forecast */}
        {activeTab === "hourly" && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Next 24 Hours
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {hourly.map((hour, idx) => {
                const HourIcon = getWeatherIcon(hour.condition);
                return (
                  <div
                    key={idx}
                    className="bg-white/10 rounded-xl p-4 text-white text-center"
                  >
                    <div className="font-semibold mb-2">{hour.time}</div>
                    <HourIcon className="w-10 h-10 mx-auto mb-2" />
                    <div className="text-2xl font-bold mb-1">
                      {Math.round(hour.temp)}°
                    </div>
                    <div className="text-xs opacity-80 capitalize">
                      {hour.description}
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-2 text-xs">
                      <Droplets className="w-3 h-3" />
                      <span>{hour.humidity}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Daily Forecast */}
        {activeTab === "daily" && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              10-Day Forecast
            </h3>
            <div className="space-y-3">
              {daily.map((day, idx) => {
                const DayIcon = getWeatherIcon(day.condition);
                return (
                  <div
                    key={idx}
                    className="bg-white/10 rounded-xl p-4 text-white"
                  >
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-4 items-center">
                      <div className="font-semibold">{day.date}</div>
                      <div className="flex items-center gap-2">
                        <DayIcon className="w-8 h-8" />
                        <span className="hidden md:block capitalize text-sm">
                          {day.description}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4" />
                        <span>{day.humidity}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4" />
                        <span>{day.wind_speed} m/s</span>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">
                          {Math.round(day.temp_max)}°
                        </div>
                        <div className="text-sm opacity-80">
                          {Math.round(day.temp_min)}°
                        </div>
                      </div>
                      <div className="text-right hidden md:block">
                        <div className="text-sm">High / Low</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
