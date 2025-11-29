const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[300px]">
      <div className="animate-spin rounded-full h-12 w-12 border-2 border-black border-t-transparent"></div>
    </div>
  );
};

export default LoadingSpinner;
