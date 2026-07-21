const WeatherCard = ({ data, onRemove }) => {
  const {
    city,
    country,
    temperature,
    description,
    iconUrl,
    humidity,
    windSpeed,
    minTemp,
    maxTemp,
  } = data;

  // Get color based on temperature
  const getTempColor = (temp) => {
    if (temp <= 0) return 'text-blue-400';
    if (temp <= 10) return 'text-blue-500';
    if (temp <= 20) return 'text-green-500';
    if (temp <= 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100 dark:border-gray-700">
      <div className="p-6">
        {/* City Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              {city}, <span className="text-gray-500 dark:text-gray-400">{country}</span>
            </h3>
          </div>
          <button
            onClick={() => onRemove(data.id)}
            className="text-gray-400 hover:text-red-500 transition"
            aria-label="Remove city"
          >
            ✕
          </button>
        </div>

        {/* Weather Icon & Temperature */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            <img src={iconUrl} alt={description} className="w-16 h-16" />
            <div>
              <span className={`text-4xl font-bold ${getTempColor(temperature)}`}>
                {temperature}°
              </span>
              <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                {description}
              </p>
            </div>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Humidity</p>
            <p className="font-semibold text-gray-700 dark:text-gray-300">{humidity}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Wind Speed</p>
            <p className="font-semibold text-gray-700 dark:text-gray-300">{windSpeed} m/s</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Min / Max</p>
            <p className="font-semibold text-gray-700 dark:text-gray-300">{minTemp}° / {maxTemp}°</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;