function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-black bg-opacity-60 z-50 backdrop-blur-sm">
      <div className="w-24 h-24 border-8 border-t-transparent border-blue-400 rounded-full animate-spin"></div>
      <div className="text-white text-2xl mt-4 font-semibold animate-pulse">
        Generating Slides...
      </div>
    </div>
  );
}

export default LoadingScreen;