import WeatherCard from './WeatherCard';

const WeatherList = ({ cities, onRemove }) => {
  if (cities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          🌤️ No cities yet. Search for a city to add it!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cities.map((city) => (
        <WeatherCard key={city.id} data={city} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default WeatherList;