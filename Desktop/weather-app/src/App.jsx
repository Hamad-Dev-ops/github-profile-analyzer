import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import WeatherList from './components/WeatherList';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';

const DEFAULT_CITIES = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai'];

function App() {
  const {
    weatherData,
    loading,
    error,
    searchAndAddCity,
    removeCity,
    refreshData,
  } = useWeather(DEFAULT_CITIES);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌤️</span>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Weather Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Live weather for cities around the world</p>
              </div>
            </div>
            <button
              onClick={refreshData}
              disabled={loading}
              className={`
                px-4 py-2 rounded-lg font-medium transition-colors
                ${loading 
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
                }
              `}
            >
              {loading ? 'Refreshing...' : '🔄 Refresh All'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-8">
        {/* Search Bar */}
        <SearchBar 
          onSearch={searchAndAddCity}
          loading={loading}
          error={error}
        />

        {/* Content Area */}
        {loading && weatherData.length === 0 ? (
          <LoadingState />
        ) : error && weatherData.length === 0 ? (
          <ErrorState message={error} onRetry={refreshData} />
        ) : (
          <>
            {/* City count */}
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Showing {weatherData.length} cities
            </p>
            <WeatherList 
              cities={weatherData}
              onRemove={removeCity}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 py-4 mt-8">
        <div className="container-custom text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Built with React + Tailwind CSS • Data from OpenWeatherMap
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;