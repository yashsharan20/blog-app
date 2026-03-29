const DashboardLoading = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center 
    
    dark:from-gray-900 dark:to-black 
    text-center transition-colors duration-300">

      {/* Glow Spinner */}
   

      {/* Text */}
      <div className="mt-8 space-y-2">
        <h2 className="text-3xl font-bold 
        bg-linear-to-r from-indigo-500 to-purple-600 
        bg-clip-text text-transparent">
          Preparing Your Dashboard
        </h2>

        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Please wait while we load your data...
        </p>
      </div>

      {/* Animated dots */}
      <div className="mt-6 flex gap-2">
        <span className="h-3 w-3 animate-bounce rounded-full bg-indigo-500"></span>
        <span className="h-3 w-3 animate-bounce rounded-full bg-indigo-500 delay-150"></span>
        <span className="h-3 w-3 animate-bounce rounded-full bg-indigo-500 delay-300"></span>
      </div>

    </div>
  );
};

export default DashboardLoading;