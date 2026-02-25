function Loader() {
  return (
    <div className="flex flex-col justify-center items-center h-[70vh]">
      
      {/* Spinner */}
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-300 rounded-full"></div>

        <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full absolute top-0 left-0 animate-spin"></div>
      </div>

      {/* Loading text */}
      <p className="mt-4 text-gray-600 text-lg animate-pulse">
        Loading donors...
      </p>
    </div>
  );
}

export default Loader;