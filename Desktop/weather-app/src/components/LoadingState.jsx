const LoadingState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 rounded-full animate-spin border-t-primary-600"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="text-2xl">🌤️</span>
        </div>
      </div>
      <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium">
        Loading weather data...
      </p>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        This may take a moment
      </p>
    </div>
  );
};

export default LoadingState;