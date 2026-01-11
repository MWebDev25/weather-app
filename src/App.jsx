import { useState } from "react";
export default function App() {
  const [WeatherSearch, setWeatherSearch] = useState("");
  const [WeatherData, setWeatherData] = useState();


  async function getApi() {
    if (!WeatherSearch.trim()) {
      alert("Enter a city name to check the weather 🌤️");
      return;
    }

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

console.log(import.meta.env.VITE_WEATHER_API_KEY);


    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${WeatherSearch}&units=metric&appid=${apiKey}`
    );
    let data = await response.json();
    if (data.cod !== 200) {
      alert("City not found. Please enter a valid city 🌍");
      return;
    }

    console.log(data);
    console.log(WeatherData);
    setWeatherData(data);

    setWeatherSearch("");
  }

  const description =
    WeatherData?.weather?.[0]?.description?.toLowerCase() || "";

  function isDayTime(dt, sunrise, sunset) {
    return dt >= sunrise && dt < sunset;
  }

  const isDay = WeatherData
    ? isDayTime(WeatherData.dt, WeatherData.sys.sunrise, WeatherData.sys.sunset)
    : true;

  function getWeatherIcon(description, isDay) {
    if (description.includes("thunder"))
      return isDay ? "fa-cloud-sun-bolt" : "fa-cloud-moon-bolt";

    if (description.includes("rain") || description.includes("drizzle"))
      return isDay ? "fa-cloud-sun-rain" : "fa-cloud-moon-rain";

    if (description.includes("snow")) return "fa-snowflake";

    if (description.includes("cloud"))
      return isDay ? "fa-cloud-sun" : "fa-cloud-moon";

    return isDay ? "fa-sun" : "fa-moon";
  }

  const weatherIcon = getWeatherIcon(description, isDay);


  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* <!-- Header --> */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center">
              <i className="fas fa-cloud-sun text-blue-500 mr-3"></i> SkyCast
            </h1>
            <p className="text-gray-600 mt-1">Real-time weather forecast</p>
          </div>

          <div className="w-full md:w-auto">
            <div className="relative">
              {/* INPUT+++++++++ */}
              <input
                type="text"
                value={WeatherSearch}
                onChange={(e) => setWeatherSearch(e.target.value)}
                placeholder="Search city..."
                className="w-full md:w-80 pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              />
              <i className="fas fa-search absolute left-4 top-1/2  transform -translate-y-1/2 text-gray-400"></i>
              <button
                onClick={getApi}
                onKeyDown={(e) => e.key === "Enter" && getApi()}
                className=" absolute right-3 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition duration-200"
              >
                <i className="fas fa-location-arrow px-1"></i>
              </button>
            </div>
          </div>
        </header>
        {WeatherData ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* <!-- Left Column - Current Weather --> */}
            <div className="lg:col-span-2">
            
              {/* <!-- Current Weather Card --> */}
              <div className="weather-card rounded-2xl shadow-xl p-6 md:p-8 text-white mb-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-6 md:mb-0 md:mr-8">
                    <div className="flex items-center mb-2">
                      <h2 className="text-2xl md:text-3xl font-bold">

                          {WeatherData.name},{WeatherData.sys.country}

                      </h2>
                      <i className="fas fa-map-marker-alt ml-3 text-yellow-300"></i>
                    </div>
                    <p>
                      {new Date(
                        (WeatherData.dt + WeatherData.timezone) * 1000
                      ).toLocaleDateString("en-US", {
                        timeZone: "UTC",
                        weekday: "long",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                    <div className="flex items-center">
                      <div className="text-6xl md:text-7xl font-bold">
                        {Math.floor(WeatherData.main.temp)}°
                      </div>
                      <div className="ml-4">
                        <div className="text-xl">
                          {WeatherData.weather[0].description}
                        </div>
                        <div className="text-blue-100">
                          Feels like {Math.floor(WeatherData.main.feels_like)}°
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <div className="text-8xl md:text-9xl animate-float">
                      <i className={`fa-solid ${weatherIcon} `}></i>
                    </div>
                    <p className="mt-4 text-blue-100">
                      H: {Math.floor(WeatherData.main.temp_max)}° • L:
                      {Math.floor(WeatherData.main.temp_min)}°
                    </p>
                  </div>
                </div>

                {/* <!-- Weather Details --> */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  <div className="today-highlight rounded-xl p-4 text-center">
                    <i className="fas fa-wind text-2xl mb-2"></i>
                    <p className="font-medium">Wind</p>
                    <p className="text-xl font-bold">
                      {Math.round(WeatherData.wind.speed * 3.6)} km/h
                    </p>
                  </div>
                  <div className="today-highlight rounded-xl p-4 text-center">
                    <i className="fas fa-tint text-2xl mb-2"></i>
                    <p className="font-medium">Humidity</p>
                    <p className="text-xl font-bold">
                      {WeatherData.main.humidity}%
                    </p>
                  </div>

                  <div className="today-highlight rounded-xl p-4 text-center">
                    <i className="fas fa-compress-alt text-2xl mb-2"></i>
                    <p className="font-medium">Pressure</p>
                    <p className="text-xl font-bold">
                      {WeatherData.main.pressure} hPa
                    </p>
                  </div>

                  <div className="today-highlight rounded-xl p-4 text-center">
                    <i className="fas fa-eye text-2xl mb-2"></i>
                    <p className="font-medium">Visibility</p>
                    <p className="text-xl font-bold">
                      {Math.round(WeatherData.visibility / 1000)} km
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p>Search a city to see weather 🌤</p>
        )}
      </div>
    </div>
  );
}
