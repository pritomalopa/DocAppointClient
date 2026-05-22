const LoadingSpinner = ({ fullPage = false, size = 'md' }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4',
  };

  const spinner = (
    <div
      className={`${sizes[size]} border-blue-100 border-t-primary-500 rounded-full animate-spin`}
    />
  );

  if (fullPage) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#F0F9FF]">
        {spinner}
        <p className="text-primary-500 font-medium animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">
      {spinner}
    </div>
  );
};

export default LoadingSpinner;
