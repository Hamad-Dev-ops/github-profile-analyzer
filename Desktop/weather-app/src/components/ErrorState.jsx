const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
        Oops! Something went wrong
      </h3>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-6">
        {message || 'Unable to load weather data. Please try again.'}
      </p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
      >
        🔄 Try Again
      </button>
    </div>
  );
};

export default ErrorState;